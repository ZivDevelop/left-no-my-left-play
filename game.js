var d0=Object.defineProperty;var f0=(i,t)=>{for(var e in t)d0(i,e,{get:t[e],enumerable:!0})};var Ad=0,fh=1,Rd=2;var ph=1,Wa=2,di=3,Ci=0,$e=1,de=2,ei=0,vs=1,fi=2,mh=3,gh=4,Cd=5,$i=100,Pd=101,Id=102,Ld=103,Dd=104,Ud=200,Nd=201,Fd=202,Bd=203,ga=204,xa=205,Od=206,zd=207,Hd=208,kd=209,Vd=210,Gd=211,Wd=212,Xd=213,qd=214,Xa=0,qa=1,Ya=2,_s=3,$a=4,Za=5,Ja=6,Ka=7,Qa=0,Yd=1,$d=2,Di=0,ja=1,tl=2,el=3,Ui=4,nl=5,il=6,sl=7,eh="attached",Zd="detached",xh=300,As=301,Rs=302,rl=303,ol=304,wo=306,Mn=1e3,ci=1001,va=1002,bn=1003,Jd=1004;var To=1005;var ti=1006,al=1007;var pi=1008;var ni=1009,vh=1010,_h=1011,pr=1012,ll=1013,ts=1014,Gn=1015,gn=1016,cl=1017,hl=1018,mr=1020,yh=35902,Mh=35899,bh=1021,Eh=1022,Fn=1023,ir=1026,gr=1027,ul=1028,dl=1029,Sh=1030,fl=1031;var pl=1033,Ao=33776,Ro=33777,Co=33778,Po=33779,ml=35840,gl=35841,xl=35842,vl=35843,_l=36196,yl=37492,Ml=37496,bl=37808,El=37809,Sl=37810,wl=37811,Tl=37812,Al=37813,Rl=37814,Cl=37815,Pl=37816,Il=37817,Ll=37818,Dl=37819,Ul=37820,Nl=37821,Fl=36492,Bl=36494,Ol=36495,zl=36283,Hl=36284,kl=36285,Vl=36286;var Zr=2300,_a=2301,ma=2302,nh=2400,ih=2401,sh=2402;var Kd=3200,Qd=3201;var Gl=0,jd=1,Ni="",ge="srgb",ys="srgb-linear",Jr="linear",xe="srgb";var gs=7680;var rh=519,tf=512,ef=513,nf=514,wh=515,sf=516,rf=517,of=518,af=519,oh=35044;var Th="300 es",jn=2e3,Kr=2001;var Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wc=Math.PI/180,ya=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function p0(i,t){return(i%t+t)%t}function Tc(i,t,e){return(1-e)*i+e*t}function Or(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(h!==x||l!==d||c!==f||u!==m){let g=1-a,p=l*d+c*f+u*m+h*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let S=Math.sqrt(_),E=Math.atan2(S,p*y);g=Math.sin(g*E)/S,a=Math.sin(a*E)/S}let v=a*y;if(l=l*g+d*v,c=c*g+f*v,u=u*g+m*v,h=h*g+x*v,g===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*f-c*d,t[e+1]=l*m+u*d+c*h-a*f,t[e+2]=c*m+u*f+a*d-l*h,t[e+3]=u*m-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new L,Zu=new je,ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],_=s[4],v=s[7],S=s[2],E=s[5],T=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*g+a*_+l*E,r[6]=o*p+a*v+l*T,r[1]=c*x+u*y+h*S,r[4]=c*g+u*_+h*E,r[7]=c*p+u*v+h*T,r[2]=d*x+f*y+m*S,r[5]=d*g+f*_+m*E,r[8]=d*p+f*v+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=e*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Rc.makeScale(t,e)),this}rotate(t){return this.premultiply(Rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new ne;function Ah(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){let i=Qr("canvas");return i.style.display="block",i}var Ju={};function sr(i){i in Ju||(Ju[i]=!0,console.warn(i))}function cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ku=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:Ku,fromXYZ:Qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Ku,fromXYZ:Qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),i}var ae=m0();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,Ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gs===void 0&&(Gs=Qr("canvas")),Gs.width=t.width,Gs.height=t.height;let s=Gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},g0=0,rr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cc(s[o].image)):r.push(Cc(s[o]))}else r=Cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var x0=0,Pc=new L,sn=class i extends Pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=ti,o=pi,a=Fn,l=ni,c=i.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Cs(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mn:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mn:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=xh;sn.DEFAULT_ANISOTROPY=1;var le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(f+1)/2,S=(p+1)/2,E=(u+d)/4,T=(h+x)/4,P=(m+g)/4;return _>v&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=T/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=P/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=T/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends Pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new sn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jr=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(t.matrixWorld),this.union(qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),Yo.subVectors(this.max,zr),Ws.subVectors(t.a,zr),Xs.subVectors(t.b,zr),qs.subVectors(t.c,zr),ki.subVectors(Xs,Ws),Vi.subVectors(qs,Xs),ds.subVectors(Ws,qs);let e=[0,-ki.z,ki.y,0,-Vi.z,Vi.y,0,-ds.z,ds.y,ki.z,0,-ki.x,Vi.z,0,-Vi.x,ds.z,0,-ds.x,-ki.y,ki.x,0,-Vi.y,Vi.x,0,-ds.y,ds.x,0];return!Ic(e,Ws,Xs,qs,Yo)||(e=[1,0,0,0,1,0,0,0,1],!Ic(e,Ws,Xs,qs,Yo))?!1:($o.crossVectors(ki,Vi),e=[$o.x,$o.y,$o.z],Ic(e,Ws,Xs,qs,Yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ei=[new L,new L,new L,new L,new L,new L,new L,new L],Jn=new L,qo=new In,Ws=new L,Xs=new L,qs=new L,ki=new L,Vi=new L,ds=new L,zr=new L,Yo=new L,$o=new L,fs=new L;function Ic(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),u=n.dot(fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var v0=new In,Hr=new L,Lc=new L,hi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):v0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Lc)),this.expandByPoint(Hr.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Si=new L,Dc=new L,Zo=new L,Gi=new L,Uc=new L,Jo=new L,Nc=new L,to=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dc.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(Dc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zo),a=Gi.dot(this.direction),l=-Gi.dot(Zo),c=Gi.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Dc).addScaledVector(Zo,d),f}intersectSphere(t,e){Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,s,r){Uc.subVectors(e,t),Jo.subVectors(n,t),Nc.crossVectors(Uc,Jo);let o=this.direction.dot(Nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,t);let l=a*this.direction.dot(Jo.crossVectors(Gi,Jo));if(l<0)return null;let c=a*this.direction.dot(Uc.cross(Gi));if(c<0||l+c>o)return null;let u=-a*Gi.dot(Nc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,x,g)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),o=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,m=c*u,x=c*h;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,m=c*u,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;e[0]=l*u,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=x-d*h,e[8]=m*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+m,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=o*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_0,t,y0)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Wi.crossVectors(n,Cn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Wi.crossVectors(n,Cn)),Wi.normalize(),Ko.crossVectors(Cn,Wi),s[0]=Wi.x,s[4]=Ko.x,s[8]=Cn.x,s[1]=Wi.y,s[5]=Ko.y,s[9]=Cn.y,s[2]=Wi.z,s[6]=Ko.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],_=n[7],v=n[11],S=n[15],E=s[0],T=s[4],P=s[8],M=s[12],b=s[1],C=s[5],U=s[9],B=s[13],Y=s[2],O=s[6],$=s[10],at=s[14],q=s[3],mt=s[7],xt=s[11],Et=s[15];return r[0]=o*E+a*b+l*Y+c*q,r[4]=o*T+a*C+l*O+c*mt,r[8]=o*P+a*U+l*$+c*xt,r[12]=o*M+a*B+l*at+c*Et,r[1]=u*E+h*b+d*Y+f*q,r[5]=u*T+h*C+d*O+f*mt,r[9]=u*P+h*U+d*$+f*xt,r[13]=u*M+h*B+d*at+f*Et,r[2]=m*E+x*b+g*Y+p*q,r[6]=m*T+x*C+g*O+p*mt,r[10]=m*P+x*U+g*$+p*xt,r[14]=m*M+x*B+g*at+p*Et,r[3]=y*E+_*b+v*Y+S*q,r[7]=y*T+_*C+v*O+S*mt,r[11]=y*P+_*U+v*$+S*xt,r[15]=y*M+_*B+v*at+S*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=h*g*c-x*d*c+x*l*f-a*g*f-h*l*p+a*d*p,_=m*d*c-u*g*c-m*l*f+o*g*f+u*l*p-o*d*p,v=u*x*c-m*h*c+m*a*f-o*x*f-u*a*p+o*h*p,S=m*h*l-u*x*l-m*a*d+o*x*d+u*a*g-o*h*g,E=e*y+n*_+s*v+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=y*T,t[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*p-n*d*p)*T,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*T,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*T,t[4]=_*T,t[5]=(u*g*r-m*d*r+m*s*f-e*g*f-u*s*p+e*d*p)*T,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*T,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*T,t[8]=v*T,t[9]=(m*h*r-u*x*r-m*n*f+e*x*f+u*n*p-e*h*p)*T,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*T,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*T,t[12]=S*T,t[13]=(u*x*s-m*h*s+m*n*d-e*x*d-u*n*g+e*h*g)*T,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*T,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,y=l*c,_=l*u,v=l*h,S=n.x,E=n.y,T=n.z;return s[0]=(1-(x+p))*S,s[1]=(f+v)*S,s[2]=(m-_)*S,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+_)*T,s[9]=(g-y)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),a=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);let c=1/r,u=1/o,h=1/a;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,e.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=jn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===jn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Kr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=jn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===jn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Kr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ys=new L,Kn=new Kt,_0=new L(0,0,0),y0=new L(1,1,1),Wi=new L,Ko=new L,Cn=new L,ju=new Kt,td=new je,tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return td.setFromEuler(this),this.setFromQuaternion(td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},M0=0,ed=new L,$s=new je,wi=new Kt,Qo=new L,kr=new L,b0=new L,E0=new je,nd=new L(1,0,0),id=new L(0,1,0),sd=new L(0,0,1),rd={type:"added"},S0={type:"removed"},Zs={type:"childadded",child:null},Fc={type:"childremoved",child:null},Ae=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new tn,n=new je,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ne}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(nd,t)}rotateY(t){return this.rotateOnAxis(id,t)}rotateZ(t){return this.rotateOnAxis(sd,t)}translateOnAxis(t,e){return ed.copy(t).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nd,t)}translateY(t){return this.translateOnAxis(id,t)}translateZ(t){return this.translateOnAxis(sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qo.copy(t):Qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(kr,Qo,this.up):wi.lookAt(Qo,kr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(wi),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rd),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S0),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rd),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,b0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,E0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ae.DEFAULT_UP=new L(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new L,Ti=new L,Bc=new L,Ai=new L,Js=new L,Ks=new L,od=new L,Oc=new L,zc=new L,Hc=new L,kc=new le,Vc=new le,Gc=new le,Yi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Ti.subVectors(n,e),Bc.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(Ti),l=Qn.dot(Bc),c=Ti.dot(Ti),u=Ti.dot(Bc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return kc.setScalar(0),Vc.setScalar(0),Gc.setScalar(0),kc.fromBufferAttribute(t,e),Vc.fromBufferAttribute(t,n),Gc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(kc,r.x),o.addScaledVector(Vc,r.y),o.addScaledVector(Gc,r.z),o}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Ti.subVectors(t,e),Qn.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Qn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),Ks.subVectors(r,n),Oc.subVectors(t,n);let l=Js.dot(Oc),c=Ks.dot(Oc);if(l<=0&&c<=0)return e.copy(n);zc.subVectors(t,s);let u=Js.dot(zc),h=Ks.dot(zc);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Js,o);Hc.subVectors(t,r);let f=Js.dot(Hc),m=Ks.dot(Hc);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ks,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return od.subVectors(r,s),a=(h-u)/(h-u+(f-m)),e.copy(s).addScaledVector(od,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Js,o).addScaledVector(Ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=p0(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Wc(o,r,t+1/3),this.g=Wc(o,r,t),this.b=Wc(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let n=hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return ae.workingToColorSpace(an.copy(this),t),Math.round(re(an.r*255,0,255))*65536+Math.round(re(an.g*255,0,255))*256+Math.round(re(an.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=ge){ae.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(jo);let n=Tc(Xi.h,jo.h,e),s=Tc(Xi.s,jo.s,e),r=Tc(Xi.l,jo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new It;It.NAMES=hf;var w0=0,Ii=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=vs,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=xa,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ga&&(n.blendSrc=this.blendSrc),this.blendDst!==xa&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pn=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new L,ta=new ot,T0=0,qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oh,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Or(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Or(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Or(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Or(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Or(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oh&&(t.usage=this.usage),t}};var Ms=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Nt=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},A0=0,Hn=new Kt,Xc=new Ae,Qs=new L,Pn=new In,Vr=new In,Qe=new L,pe=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ah(t)?no:Ms)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return Xc.lookAt(t),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Pn.min,Vr.min),Pn.expandByPoint(Qe),Qe.addVectors(Pn.max,Vr.max),Pn.expandByPoint(Qe)):(Pn.expandByPoint(Vr.min),Pn.expandByPoint(Vr.max))}Pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qe.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(t,c),Qe.add(Qs)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new L,l[P]=new L;let c=new L,u=new L,h=new L,d=new ot,f=new ot,m=new ot,x=new L,g=new L;function p(P,M,b){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(C),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(C),a[P].add(x),a[M].add(x),a[b].add(x),l[P].add(g),l[M].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,M=y.length;P<M;++P){let b=y[P],C=b.start,U=b.count;for(let B=C,Y=C+U;B<Y;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let _=new L,v=new L,S=new L,E=new L;function T(P){S.fromBufferAttribute(s,P),E.copy(S);let M=a[P];_.copy(M),_.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(E,M);let C=v.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,C)}for(let P=0,M=y.length;P<M;++P){let b=y[P],C=b.start,U=b.count;for(let B=C,Y=C+U;B<Y;B+=3)T(t.getX(B+0)),T(t.getX(B+1)),T(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new qe(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ad=new Kt,ps=new to,ea=new hi,ld=new L,na=new L,ia=new L,sa=new L,qc=new L,ra=new L,cd=new L,oa=new L,V=class extends Ae{constructor(t=new pe,e=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(qc.fromBufferAttribute(h,t),o?ra.addScaledVector(qc,u):ra.addScaledVector(qc.sub(e),u))}e.add(ra)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(ea.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ea,ld)===null||ps.origin.distanceToSquared(ld)>(t.far-t.near)**2))&&(ad.copy(r).invert(),ps.copy(t.ray).applyMatrix4(ad),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=_;v<S;v+=3){let E=a.getX(v),T=a.getX(v+1),P=a.getX(v+2);s=aa(this,p,t,n,c,u,h,E,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=aa(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=_;v<S;v+=3){let E=v,T=v+1,P=v+2;s=aa(this,p,t,n,c,u,h,E,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,v=g+2;s=aa(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function R0(i,t,e,n,s,r,o,a){let l;if(t.side===$e?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ci,a),l===null)return null;oa.copy(a),oa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oa);return c<e.near||c>e.far?null:{distance:c,point:oa.clone(),object:i}}function aa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,na),i.getVertexPosition(l,ia),i.getVertexPosition(c,sa);let u=R0(i,t,e,n,na,ia,sa,cd);if(u){let h=new L;Yi.getBarycoord(cd,na,ia,sa,h),s&&(u.uv=Yi.getInterpolatedAttribute(s,a,l,c,h,new ot)),r&&(u.uv1=Yi.getInterpolatedAttribute(r,a,l,c,h,new ot)),o&&(u.normal=Yi.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Yi.getNormal(na,ia,sa,d.normal),u.face=d,u.barycoord=h}return u}var _e=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(h,2));function m(x,g,p,y,_,v,S,E,T,P,M){let b=v/T,C=S/P,U=v/2,B=S/2,Y=E/2,O=T+1,$=P+1,at=0,q=0,mt=new L;for(let xt=0;xt<$;xt++){let Et=xt*C-B;for(let Ft=0;Ft<O;Ft++){let Zt=Ft*b-U;mt[x]=Zt*y,mt[g]=Et*_,mt[p]=Y,c.push(mt.x,mt.y,mt.z),mt[x]=0,mt[g]=0,mt[p]=E>0?1:-1,u.push(mt.x,mt.y,mt.z),h.push(Ft/T),h.push(1-xt/P),at+=1}}for(let xt=0;xt<P;xt++)for(let Et=0;Et<T;Et++){let Ft=d+Et+O*xt,Zt=d+Et+O*(xt+1),k=d+(Et+1)+O*(xt+1),j=d+(Et+1)+O*xt;l.push(Ft,Zt,j),l.push(Zt,k,j),q+=6}a.addGroup(f,q,M),f+=q,d+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=Ps(i[e]);for(let s in n)t[s]=n[s]}return t}function C0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Fi={clone:Ps,merge:hn},P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=C0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},io=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new L,hd=new ot,ud=new ot,He=class extends io{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ya*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ya*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,hd,ud),e.subVectors(ud,hd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},js=-90,tr=1,Sa=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(js,tr,t,e);s.layers=this.layers,this.add(s);let r=new He(js,tr,t,e);r.layers=this.layers,this.add(r);let o=new He(js,tr,t,e);o.layers=this.layers,this.add(o);let a=new He(js,tr,t,e);a.layers=this.layers,this.add(a);let l=new He(js,tr,t,e);l.layers=this.layers,this.add(l);let c=new He(js,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},so=class extends sn{constructor(t=[],e=As,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wa=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new so(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _e(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ei});r.uniforms.tEquirect.value=e;let o=new V(s,r),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=ti),new Sa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Rt=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},L0={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ui=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var dd=new L,fd=new le,pd=new le,D0=new L,md=new Kt,la=new L,Yc=new hi,gd=new Kt,$c=new to,ro=class extends V{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eh,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,la),this.boundingBox.expandByPoint(la)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,la),this.boundingSphere.expandByPoint(la)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yc.copy(this.boundingSphere),Yc.applyMatrix4(s),t.ray.intersectsSphere(Yc)!==!1&&(gd.copy(s).invert(),$c.copy(t.ray).applyMatrix4(gd),!(this.boundingBox!==null&&$c.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,$c)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===eh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;fd.fromBufferAttribute(s.attributes.skinIndex,t),pd.fromBufferAttribute(s.attributes.skinWeight,t),dd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=pd.getComponent(r);if(o!==0){let a=fd.getComponent(r);md.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(D0.copy(dd).applyMatrix4(md),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ar=class extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},oo=class extends sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=bn,u=bn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xd=new Kt,U0=new Kt,ao=class i{constructor(t=[],e=[]){this.uuid=Cs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:U0;xd.multiplyMatrices(a,e[r]),xd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new oo(e,t,t,Fn,Gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ar),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},lr=class extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new Kt,vd=new Kt,ca=[],_d=new In,N0=new Kt,Gr=new V,Wr=new hi,ln=class extends V{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,N0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),_d.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(_d)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Wr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),vd.multiplyMatrices(n,er),Gr.matrixWorld=vd,Gr.raycast(t,ca);for(let o=0,a=ca.length;o<a;o++){let l=ca[o];l.instanceId=r,l.object=this,e.push(l)}ca.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(s*this.count),s,this.count,ul,Gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zc=new L,F0=new L,B0=new ne,kn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zc.subVectors(n,e).cross(F0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Zc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||B0.getNormalMatrix(t),s=this.coplanarPoint(Zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new hi,O0=new ot(.5,.5),ha=new L,cr=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],_=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,f-u,p-m,S-y).normalize(),s[1].setComponents(c+o,f+u,p+m,S+y).normalize(),s[2].setComponents(c+a,f+h,p+x,S+_).normalize(),s[3].setComponents(c-a,f-h,p-x,S-_).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,p-g,S-v).normalize();else if(s[4].setComponents(c-l,f-d,p-g,S-v).normalize(),e===jn)s[5].setComponents(c+l,f+d,p+g,S+v).normalize();else if(e===Kr)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=O0.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ha.x=s.normal.x>0?t.max.x:t.min.x,ha.y=s.normal.y>0?t.max.y:t.min.y,ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ln=class extends sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lo=class extends sn{constructor(t,e,n=ts,s,r,o,a=bn,l=bn,c,u=ir,h=1){if(u!==ir&&u!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},co=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Dn=class i extends pe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,m=n*2+r,x=s+1,g=new L,p=new L;for(let y=0;y<=m;y++){let _=0,v=0,S=0,E=0;if(y<=n){let M=y/n,b=M*Math.PI/2;v=-u-t*Math.cos(b),S=t*Math.sin(b),E=-t*Math.cos(b),_=M*h}else if(y<=n+r){let M=(y-n)/r;v=-u+M*e,S=t,E=0,_=h+M*d}else{let M=(y-n-r)/n,b=M*Math.PI/2;v=u+t*Math.sin(b),S=t*Math.cos(b),E=t*Math.sin(b),_=h+d+M*h}let T=Math.max(0,Math.min(1,_/f)),P=0;y===0?P=.5/s:y===m&&(P=-.5/s);for(let M=0;M<=s;M++){let b=M/s,C=b*Math.PI*2,U=Math.sin(C),B=Math.cos(C);p.x=-S*B,p.y=v,p.z=S*U,a.push(p.x,p.y,p.z),g.set(-S*B,E,S*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(b+P,T)}if(y>0){let M=(y-1)*x;for(let b=0;b<s;b++){let C=M+b,U=M+b+1,B=y*x+b,Y=y*x+b+1;o.push(C,U,B),o.push(U,Y,B)}}}this.setIndex(o),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Zi=class i extends pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,u=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},en=class i extends pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function y(){let v=new L,S=new L,E=0,T=(e-t)/n;for(let P=0;P<=r;P++){let M=[],b=P/r,C=b*(e-t)+t;for(let U=0;U<=s;U++){let B=U/s,Y=B*l+a,O=Math.sin(Y),$=Math.cos(Y);S.x=C*O,S.y=-b*n+g,S.z=C*$,h.push(S.x,S.y,S.z),v.set(O,T,$).normalize(),d.push(v.x,v.y,v.z),f.push(B,1-b),M.push(m++)}x.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){let b=x[M][P],C=x[M+1][P],U=x[M+1][P+1],B=x[M][P+1];(t>0||M!==0)&&(u.push(b,C,B),E+=3),(e>0||M!==r-1)&&(u.push(C,U,B),E+=3)}c.addGroup(p,E,0),p+=E}function _(v){let S=m,E=new ot,T=new L,P=0,M=v===!0?t:e,b=v===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;let C=m;for(let U=0;U<=s;U++){let Y=U/s*l+a,O=Math.cos(Y),$=Math.sin(Y);T.x=M*$,T.y=g*b,T.z=M*O,h.push(T.x,T.y,T.z),d.push(0,b,0),E.x=O*.5+.5,E.y=$*.5*b+.5,f.push(E.x,E.y),m++}for(let U=0;U<s;U++){let B=S+U,Y=C+U;v===!0?u.push(Y,Y+1,B):u.push(Y+1,Y,B),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ot:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new Kt;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},hr=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ta=class extends hr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ua=new L,Jc=new Ch,Kc=new Ch,Qc=new Ch,En=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ua.subVectors(s[0],s[1]).add(s[0]),c=ua);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ua.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ua),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Jc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,x,g),Kc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,x,g),Qc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Jc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Kc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Qc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Jc.calc(l),Kc.calc(l),Qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function z0(i,t){let e=1-i;return e*e*t}function H0(i,t){return 2*(1-i)*i*t}function k0(i,t){return i*i*t}function Yr(i,t,e,n){return z0(i,t)+H0(i,e)+k0(i,n)}function V0(i,t){let e=1-i;return e*e*e*t}function G0(i,t){let e=1-i;return 3*e*e*i*t}function W0(i,t){return 3*(1-i)*i*i*t}function X0(i,t){return i*i*i*t}function $r(i,t,e,n,s){return V0(i,t)+G0(i,e)+W0(i,n)+X0(i,s)}var ho=class extends Un{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends Un{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y),$r(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends Un{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Un{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Un{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Un{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y),Yr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(yd(a,l.x,c.x,u.x,h.x),yd(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},Ca=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:En,CubicBezierCurve:ho,CubicBezierCurve3:Aa,EllipseCurve:hr,LineCurve:uo,LineCurve3:Ra,QuadraticBezierCurve:fo,QuadraticBezierCurve3:po,SplineCurve:mo}),Pa=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ca[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ca[s.type]().fromJSON(s))}return this}},go=class extends Pa{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new uo(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fo(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ho(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new mo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new hr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ur=class extends go{constructor(t){super(t),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new go().fromJSON(s))}return this}};function q0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=uf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=K0(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return xo(r,o,e,a,l,c,0),o}function uf(i,t,e,n,s){let r;if(s===lm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Md(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Md(o/n|0,i[o],i[o+1],r);return r&&dr(r,r.next)&&(_o(r),r=r.next),r}function bs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(dr(e,e.next)||Ne(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&nm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$0(i,n,s,r):Y0(i)){t.push(l.i,i.i,c.i),_o(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Z0(bs(i),t),xo(i,t,e,n,s,r,2)):o===2&&J0(i,t,e,n,s,r):xo(bs(i),t,e,n,s,r,1);break}}}function Y0(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&qr(s,a,r,l,o,c,m.x,m.y)&&Ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ne(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(u,h,d),x=Math.max(a,l,c),g=Math.max(u,h,d),p=ah(f,m,t,e,n),y=ah(x,g,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&qr(a,u,l,h,c,d,_.x,_.y)&&Ne(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&qr(a,u,l,h,c,d,v.x,v.y)&&Ne(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&qr(a,u,l,h,c,d,_.x,_.y)&&Ne(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&qr(a,u,l,h,c,d,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Z0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!dr(n,s)&&ff(n,e,e.next,s)&&vo(n,s)&&vo(s,n)&&(t.push(n.i,e.i,s.i),_o(e),_o(e.next),e=i=s),e=e.next}while(e!==i);return bs(e)}function J0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rm(o,a)){let l=pf(o,a);o=bs(o,o.next),l=bs(l,l.next),xo(o,t,e,n,s,r,0),xo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function K0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=uf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(sm(c))}s.sort(Q0);for(let r=0;r<s.length;r++)e=j0(s[r],e);return e}function Q0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function j0(i,t){let e=tm(i,t);if(!e)return t;let n=pf(e,i);return bs(n,n.next),bs(e,e.next)}function tm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(dr(i,e))return e;do{if(dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&df(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);vo(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&em(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function em(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function nm(i,t,e,n){let s=i;do s.z===0&&(s.z=ah(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,im(s)}function im(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ah(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function sm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function df(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&df(i,t,e,n,s,r,o,a)}function rm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!om(i,t)&&(vo(i,t)&&vo(t,i)&&am(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||dr(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function dr(i,t){return i.x===t.x&&i.y===t.y}function ff(i,t,e,n){let s=fa(Ne(i,t,e)),r=fa(Ne(i,t,n)),o=fa(Ne(e,n,i)),a=fa(Ne(e,n,t));return!!(s!==r&&o!==a||s===0&&da(i,e,t)||r===0&&da(i,n,t)||o===0&&da(e,i,n)||a===0&&da(e,t,n))}function da(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fa(i){return i>0?1:i<0?-1:0}function om(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ff(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function vo(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function am(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pf(i,t){let e=lh(i.i,i.x,i.y),n=lh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Md(i,t,e,n){let s=lh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ch=class{static triangulate(t,e,n=2){return q0(t,e,n)}},xs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bd(t),Ed(n,t);let o=t.length;e.forEach(bd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ed(n,e[l]);let a=ch.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ed(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var yo=class i extends pe{constructor(t=new ur([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Nt(s,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:cm,_,v=!1,S,E,T,P;p&&(_=p.getSpacedPoints(u),v=!0,d=!1,S=p.computeFrenetFrames(u,!1),E=new L,T=new L,P=new L),d||(g=0,f=0,m=0,x=0);let M=a.extractPoints(c),b=M.shape,C=M.holes;if(!xs.isClockWise(b)){b=b.reverse();for(let Z=0,it=C.length;Z<it;Z++){let Q=C[Z];xs.isClockWise(Q)&&(C[Z]=Q.reverse())}}function B(Z){let Q=10000000000000001e-36,K=Z[0];for(let ut=1;ut<=Z.length;ut++){let ft=ut%Z.length,ht=Z[ft],Dt=ht.x-K.x,Vt=ht.y-K.y,I=Dt*Dt+Vt*Vt,w=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(K.x),Math.abs(K.y)),W=Q*w*w;if(I<=W){Z.splice(ft,1),ut--;continue}K=ht}}B(b),C.forEach(B);let Y=C.length,O=b;for(let Z=0;Z<Y;Z++){let it=C[Z];b=b.concat(it)}function $(Z,it,Q){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(it,Q)}let at=b.length;function q(Z,it,Q){let K,ut,ft,ht=Z.x-it.x,Dt=Z.y-it.y,Vt=Q.x-Z.x,I=Q.y-Z.y,w=ht*ht+Dt*Dt,W=ht*I-Dt*Vt;if(Math.abs(W)>Number.EPSILON){let st=Math.sqrt(w),pt=Math.sqrt(Vt*Vt+I*I),rt=it.x-Dt/st,kt=it.y+ht/st,bt=Q.x-I/pt,Ot=Q.y+Vt/pt,zt=((bt-rt)*I-(Ot-kt)*Vt)/(ht*I-Dt*Vt);K=rt+ht*zt-Z.x,ut=kt+Dt*zt-Z.y;let vt=K*K+ut*ut;if(vt<=2)return new ot(K,ut);ft=Math.sqrt(vt/2)}else{let st=!1;ht>Number.EPSILON?Vt>Number.EPSILON&&(st=!0):ht<-Number.EPSILON?Vt<-Number.EPSILON&&(st=!0):Math.sign(Dt)===Math.sign(I)&&(st=!0),st?(K=-Dt,ut=ht,ft=Math.sqrt(w)):(K=ht,ut=Dt,ft=Math.sqrt(w/2))}return new ot(K/ft,ut/ft)}let mt=[];for(let Z=0,it=O.length,Q=it-1,K=Z+1;Z<it;Z++,Q++,K++)Q===it&&(Q=0),K===it&&(K=0),mt[Z]=q(O[Z],O[Q],O[K]);let xt=[],Et,Ft=mt.concat();for(let Z=0,it=Y;Z<it;Z++){let Q=C[Z];Et=[];for(let K=0,ut=Q.length,ft=ut-1,ht=K+1;K<ut;K++,ft++,ht++)ft===ut&&(ft=0),ht===ut&&(ht=0),Et[K]=q(Q[K],Q[ft],Q[ht]);xt.push(Et),Ft=Ft.concat(Et)}let Zt;if(g===0)Zt=xs.triangulateShape(O,C);else{let Z=[],it=[];for(let Q=0;Q<g;Q++){let K=Q/g,ut=f*Math.cos(K*Math.PI/2),ft=m*Math.sin(K*Math.PI/2)+x;for(let ht=0,Dt=O.length;ht<Dt;ht++){let Vt=$(O[ht],mt[ht],ft);J(Vt.x,Vt.y,-ut),K===0&&Z.push(Vt)}for(let ht=0,Dt=Y;ht<Dt;ht++){let Vt=C[ht];Et=xt[ht];let I=[];for(let w=0,W=Vt.length;w<W;w++){let st=$(Vt[w],Et[w],ft);J(st.x,st.y,-ut),K===0&&I.push(st)}K===0&&it.push(I)}}Zt=xs.triangulateShape(Z,it)}let k=Zt.length,j=m+x;for(let Z=0;Z<at;Z++){let it=d?$(b[Z],Ft[Z],j):b[Z];v?(T.copy(S.normals[0]).multiplyScalar(it.x),E.copy(S.binormals[0]).multiplyScalar(it.y),P.copy(_[0]).add(T).add(E),J(P.x,P.y,P.z)):J(it.x,it.y,0)}for(let Z=1;Z<=u;Z++)for(let it=0;it<at;it++){let Q=d?$(b[it],Ft[it],j):b[it];v?(T.copy(S.normals[Z]).multiplyScalar(Q.x),E.copy(S.binormals[Z]).multiplyScalar(Q.y),P.copy(_[Z]).add(T).add(E),J(P.x,P.y,P.z)):J(Q.x,Q.y,h/u*Z)}for(let Z=g-1;Z>=0;Z--){let it=Z/g,Q=f*Math.cos(it*Math.PI/2),K=m*Math.sin(it*Math.PI/2)+x;for(let ut=0,ft=O.length;ut<ft;ut++){let ht=$(O[ut],mt[ut],K);J(ht.x,ht.y,h+Q)}for(let ut=0,ft=C.length;ut<ft;ut++){let ht=C[ut];Et=xt[ut];for(let Dt=0,Vt=ht.length;Dt<Vt;Dt++){let I=$(ht[Dt],Et[Dt],K);v?J(I.x,I.y+_[u-1].y,_[u-1].x+Q):J(I.x,I.y,h+Q)}}}N(),z();function N(){let Z=s.length/3;if(d){let it=0,Q=at*it;for(let K=0;K<k;K++){let ut=Zt[K];X(ut[2]+Q,ut[1]+Q,ut[0]+Q)}it=u+g*2,Q=at*it;for(let K=0;K<k;K++){let ut=Zt[K];X(ut[0]+Q,ut[1]+Q,ut[2]+Q)}}else{for(let it=0;it<k;it++){let Q=Zt[it];X(Q[2],Q[1],Q[0])}for(let it=0;it<k;it++){let Q=Zt[it];X(Q[0]+at*u,Q[1]+at*u,Q[2]+at*u)}}n.addGroup(Z,s.length/3-Z,0)}function z(){let Z=s.length/3,it=0;D(O,it),it+=O.length;for(let Q=0,K=C.length;Q<K;Q++){let ut=C[Q];D(ut,it),it+=ut.length}n.addGroup(Z,s.length/3-Z,1)}function D(Z,it){let Q=Z.length;for(;--Q>=0;){let K=Q,ut=Q-1;ut<0&&(ut=Z.length-1);for(let ft=0,ht=u+g*2;ft<ht;ft++){let Dt=at*ft,Vt=at*(ft+1),I=it+K+Dt,w=it+ut+Dt,W=it+ut+Vt,st=it+K+Vt;tt(I,w,W,st)}}}function J(Z,it,Q){l.push(Z),l.push(it),l.push(Q)}function X(Z,it,Q){lt(Z),lt(it),lt(Q);let K=s.length/3,ut=y.generateTopUV(n,s,K-3,K-2,K-1);R(ut[0]),R(ut[1]),R(ut[2])}function tt(Z,it,Q,K){lt(Z),lt(it),lt(K),lt(it),lt(Q),lt(K);let ut=s.length/3,ft=y.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);R(ft[0]),R(ft[1]),R(ft[3]),R(ft[1]),R(ft[2]),R(ft[3])}function lt(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function R(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ca[s.type]().fromJSON(s)),new i(n,t.options)}},cm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ot(r,o),new ot(a,l),new ot(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-h),new ot(d,1-m),new ot(x,1-p)]:[new ot(a,1-l),new ot(u,1-h),new ot(f,1-m),new ot(g,1-p)]}};function hm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Li=class i extends pe{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new L,d=new ot,f=new L,m=new L,x=new L,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){let _=n+y*u*s,v=Math.sin(_),S=Math.cos(_);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*v,h.y=t[E].y,h.z=t[E].x*S,o.push(h.x,h.y,h.z),d.x=y/e,d.y=E/(t.length-1),a.push(d.x,d.y);let T=l[3*E+0]*v,P=l[3*E+1],M=l[3*E+0]*S;c.push(T,P,M)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,S=v,E=v+t.length,T=v+t.length+1,P=v+1;r.push(S,E,P),r.push(T,P,E)}this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("uv",new Nt(a,2)),this.setAttribute("normal",new Nt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var we=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*d-o;for(let _=0;_<c;_++){let v=_*h-r;m.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),S=y+1+c*(p+1),E=y+1+c*p;f.push(_,v,E),f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Es=class i extends pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/s,f=new L,m=new ot;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,_=y,v=y+n+1,S=y+n+2,E=y+1;a.push(_,v,E),a.push(v,S,E)}}this.setIndex(a),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var he=class i extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,d=new L,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let E=S/e;h.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(E+v,1-_),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=u[p][y+1],v=u[p][y],S=u[p+1][y],E=u[p+1][y+1];(p!==0||o>0)&&f.push(_,v,E),(p!==n-1||l<Math.PI)&&f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mn=class i extends pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Vn=class i extends pe{constructor(t=new po(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new ot,u=new L,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),p()}function g(_){u=t.getPointAt(_/e,u);let v=o.normals[_],S=o.binormals[_];for(let E=0;E<=s;E++){let T=E/s*Math.PI*2,P=Math.sin(T),M=-Math.cos(T);l.x=M*v.x+P*S.x,l.y=M*v.y+P*S.y,l.z=M*v.z+P*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let S=(s+1)*(_-1)+(v-1),E=(s+1)*_+(v-1),T=(s+1)*_+v,P=(s+1)*(_-1)+v;m.push(S,E,P),m.push(E,T,P)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Mo=class extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jt=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cn=class extends jt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var bo=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ia=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},La=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function pa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function um(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Da=class extends Ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:r=t,a=2*e-n;break;case sh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=t,l=2*n-e;break;case sh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let S=0;S!==a;++S)r[S]=p*o[u+S]+y*o[c+S]+_*o[l+S]+v*o[h+S];return r}},Ua=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Na=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pa(e,this.TimeBufferType),this.values=pa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pa(t.times,Array),values:pa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Da(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&um(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=e[h+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=_a;var Ji=class extends Nn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Zr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="color";var Ba=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="number";var Oa=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)je.slerpFlat(r,0,o,c-a,o,c,l);return r}},Eo=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Nn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Zr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="vector";var Ha=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mf=new Ha,ka=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Qi=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},jc=new Kt,Sd=new L,wd=new L,Va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sd),wd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wd),e.updateMatrixWorld(),jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Td=new Kt,Xr=new L,th=new L,hh=class extends Va{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xr),th.copy(n.position),th.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(th),n.updateMatrixWorld(),s.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Td,n.coordinateSystem,n.reversedDepth)}},ws=class extends fr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ts=class extends io{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uh=class extends Va{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new uh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ga=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},So=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Ph="\\[\\]\\.:\\/",dm=new RegExp("["+Ph+"]","g"),Ih="[^"+Ph+"]",fm="[^"+Ph.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",Ih),mm=/(WCOD+)?/.source.replace("WCOD",fm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),vm=new RegExp("^"+pm+mm+gm+xm+"$"),_m=["material","materials","bones","map"],dh=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=vm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=dh;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var by=new Float32Array(1);function Lh(i,t,e,n){let s=ym(n);switch(e){case bh:return i*t;case ul:return i*t/s.components*s.byteLength;case dl:return i*t/s.components*s.byteLength;case Sh:return i*t*2/s.components*s.byteLength;case fl:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case pl:return i*t*4/s.components*s.byteLength;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case ml:case xl:return Math.max(i,8)*Math.max(t,8)/2;case _l:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fl:case Bl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ym(i){switch(i){case ni:case vh:return{byteLength:1,components:1};case pr:case _h:case gn:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case ts:case ll:case Gn:return{byteLength:4,components:1};case yh:case Mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Am(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,Qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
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
#endif`,Tg=`struct PhysicalMaterial {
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
}`,Ag=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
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
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,Kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dx=`float getShadowMask() {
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
}`,fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rx=`uniform sampler2D t2D;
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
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
}`,Ux=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Fx=`#define DISTANCE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#define LAMBERT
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define MATCAP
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
}`,Yx=`#define NORMAL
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
}`,$x=`#define NORMAL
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
}`,Zx=`#define PHONG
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
}`,Jx=`#define PHONG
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
}`,Kx=`#define STANDARD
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
}`,Qx=`#define STANDARD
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
}`,jx=`#define TOON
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
}`,t1=`#define TOON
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
}`,e1=`uniform float size;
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#include <common>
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
}`,s1=`uniform vec3 color;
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
}`,r1=`uniform float rotation;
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
}`,o1=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Rm,alphahash_pars_fragment:Cm,alphamap_fragment:Pm,alphamap_pars_fragment:Im,alphatest_fragment:Lm,alphatest_pars_fragment:Dm,aomap_fragment:Um,aomap_pars_fragment:Nm,batching_pars_vertex:Fm,batching_vertex:Bm,begin_vertex:Om,beginnormal_vertex:zm,bsdfs:Hm,iridescence_fragment:km,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Gm,clipping_planes_pars_fragment:Wm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:qm,color_fragment:Ym,color_pars_fragment:$m,color_pars_vertex:Zm,color_vertex:Jm,common:Km,cube_uv_reflection_fragment:Qm,defaultnormal_vertex:jm,displacementmap_pars_vertex:tg,displacementmap_vertex:eg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:sg,colorspace_pars_fragment:rg,envmap_fragment:og,envmap_common_pars_fragment:ag,envmap_pars_fragment:lg,envmap_pars_vertex:cg,envmap_physical_pars_fragment:yg,envmap_vertex:hg,fog_vertex:ug,fog_pars_vertex:dg,fog_fragment:fg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:vg,lights_pars_begin:_g,lights_toon_fragment:Mg,lights_toon_pars_fragment:bg,lights_phong_fragment:Eg,lights_phong_pars_fragment:Sg,lights_physical_fragment:wg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Ag,lights_fragment_maps:Rg,lights_fragment_end:Cg,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Lg,logdepthbuf_vertex:Dg,map_fragment:Ug,map_pars_fragment:Ng,map_particle_fragment:Fg,map_particle_pars_fragment:Bg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:zg,morphinstance_vertex:Hg,morphcolor_vertex:kg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Gg,morphtarget_vertex:Wg,normal_fragment_begin:Xg,normal_fragment_maps:qg,normal_pars_fragment:Yg,normal_pars_vertex:$g,normal_vertex:Zg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:jg,iridescence_pars_fragment:tx,opaque_fragment:ex,packing:nx,premultiplied_alpha_fragment:ix,project_vertex:sx,dithering_fragment:rx,dithering_pars_fragment:ox,roughnessmap_fragment:ax,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:hx,shadowmap_vertex:ux,shadowmask_pars_fragment:dx,skinbase_vertex:fx,skinning_pars_vertex:px,skinning_vertex:mx,skinnormal_vertex:gx,specularmap_fragment:xx,specularmap_pars_fragment:vx,tonemapping_fragment:_x,tonemapping_pars_fragment:yx,transmission_fragment:Mx,transmission_pars_fragment:bx,uv_pars_fragment:Ex,uv_pars_vertex:Sx,uv_vertex:wx,worldpos_vertex:Tx,background_vert:Ax,background_frag:Rx,backgroundCube_vert:Cx,backgroundCube_frag:Px,cube_vert:Ix,cube_frag:Lx,depth_vert:Dx,depth_frag:Ux,distanceRGBA_vert:Nx,distanceRGBA_frag:Fx,equirect_vert:Bx,equirect_frag:Ox,linedashed_vert:zx,linedashed_frag:Hx,meshbasic_vert:kx,meshbasic_frag:Vx,meshlambert_vert:Gx,meshlambert_frag:Wx,meshmatcap_vert:Xx,meshmatcap_frag:qx,meshnormal_vert:Yx,meshnormal_frag:$x,meshphong_vert:Zx,meshphong_frag:Jx,meshphysical_vert:Kx,meshphysical_frag:Qx,meshtoon_vert:jx,meshtoon_frag:t1,points_vert:e1,points_frag:n1,shadow_vert:i1,shadow_frag:s1,sprite_vert:r1,sprite_frag:o1},wt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},mi={basic:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new It(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:hn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:hn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new It(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:hn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:hn([wt.points,wt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:hn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:hn([wt.common,wt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:hn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:hn([wt.sprite,wt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:hn([wt.common,wt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:hn([wt.lights,wt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};mi.physical={uniforms:hn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Wl={r:0,b:0,g:0},Is=new tn,a1=new Kt;function l1(i,t,e,n,s,r,o){let a=new It(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,S=m(_);S===null?p(a,l):S&&S.isColor&&(p(S,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){let S=m(v);S&&(S.isCubeTexture||S.mapping===wo)?(u===void 0&&(u=new V(new _e(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:Ps(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Is.copy(v.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(a1.makeRotationFromEuler(Is)),u.material.toneMapped=ae.getTransfer(S.colorSpace)!==xe,(h!==S||d!==S.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new V(new we(2,2),new Oe({name:"BackgroundMaterial",uniforms:Ps(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ae.getTransfer(S.colorSpace)!==xe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(Wl,Rh(i)),n.buffers.color.setClear(Wl.r,Wl.g,Wl.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g,dispose:y}}function c1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,C,U,B,Y){let O=!1,$=h(B,U,C);r!==$&&(r=$,c(r.object)),O=f(b,B,U,Y),O&&m(b,B,U,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(b,C,U,B),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,C,U){let B=U.wireframe===!0,Y=n[b.id];Y===void 0&&(Y={},n[b.id]=Y);let O=Y[C.id];O===void 0&&(O={},Y[C.id]=O);let $=O[B];return $===void 0&&($=d(l()),O[B]=$),$}function d(b){let C=[],U=[],B=[];for(let Y=0;Y<e;Y++)C[Y]=0,U[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:B,object:b,attributes:{},index:null}}function f(b,C,U,B){let Y=r.attributes,O=C.attributes,$=0,at=U.getAttributes();for(let q in at)if(at[q].location>=0){let xt=Y[q],Et=O[q];if(Et===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(Et=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(Et=b.instanceColor)),xt===void 0||xt.attribute!==Et||Et&&xt.data!==Et.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function m(b,C,U,B){let Y={},O=C.attributes,$=0,at=U.getAttributes();for(let q in at)if(at[q].location>=0){let xt=O[q];xt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor));let Et={};Et.attribute=xt,xt&&xt.data&&(Et.data=xt.data),Y[q]=Et,$++}r.attributes=Y,r.attributesNum=$,r.index=B}function x(){let b=r.newAttributes;for(let C=0,U=b.length;C<U;C++)b[C]=0}function g(b){p(b,0)}function p(b,C){let U=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;U[b]=1,B[b]===0&&(i.enableVertexAttribArray(b),B[b]=1),Y[b]!==C&&(i.vertexAttribDivisor(b,C),Y[b]=C)}function y(){let b=r.newAttributes,C=r.enabledAttributes;for(let U=0,B=C.length;U<B;U++)C[U]!==b[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function _(b,C,U,B,Y,O,$){$===!0?i.vertexAttribIPointer(b,C,U,Y,O):i.vertexAttribPointer(b,C,U,B,Y,O)}function v(b,C,U,B){x();let Y=B.attributes,O=U.getAttributes(),$=C.defaultAttributeValues;for(let at in O){let q=O[at];if(q.location>=0){let mt=Y[at];if(mt===void 0&&(at==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),at==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor)),mt!==void 0){let xt=mt.normalized,Et=mt.itemSize,Ft=t.get(mt);if(Ft===void 0)continue;let Zt=Ft.buffer,k=Ft.type,j=Ft.bytesPerElement,N=k===i.INT||k===i.UNSIGNED_INT||mt.gpuType===ll;if(mt.isInterleavedBufferAttribute){let z=mt.data,D=z.stride,J=mt.offset;if(z.isInstancedInterleavedBuffer){for(let X=0;X<q.locationSize;X++)p(q.location+X,z.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let X=0;X<q.locationSize;X++)g(q.location+X);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let X=0;X<q.locationSize;X++)_(q.location+X,Et/q.locationSize,k,xt,D*j,(J+Et/q.locationSize*X)*j,N)}else{if(mt.isInstancedBufferAttribute){for(let z=0;z<q.locationSize;z++)p(q.location+z,mt.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let z=0;z<q.locationSize;z++)g(q.location+z);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let z=0;z<q.locationSize;z++)_(q.location+z,Et/q.locationSize,k,xt,Et*j,Et/q.locationSize*z*j,N)}}else if($!==void 0){let xt=$[at];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(q.location,xt);break;case 3:i.vertexAttrib3fv(q.location,xt);break;case 4:i.vertexAttrib4fv(q.location,xt);break;default:i.vertexAttrib1fv(q.location,xt)}}}}y()}function S(){P();for(let b in n){let C=n[b];for(let U in C){let B=C[U];for(let Y in B)u(B[Y].object),delete B[Y];delete C[U]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let U in C){let B=C[U];for(let Y in B)u(B[Y].object),delete B[Y];delete C[U]}delete n[b.id]}function T(b){for(let C in n){let U=n[C];if(U[b.id]===void 0)continue;let B=U[b.id];for(let Y in B)u(B[Y].object),delete B[Y];delete U[b.id]}}function P(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function h1(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function u1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let P=T===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ni&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Gn&&!P)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:S,maxSamples:E}}function d1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new kn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=u(m,d,_,f);for(let S=0;S!==_;++S)v[S]=e[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function f1(i){let t=new WeakMap;function e(o,a){return a===rl?o.mapping=As:a===ol&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===rl||a===ol)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new wa(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var vr=4,gf=[.125,.215,.35,.446,.526,.582],Us=20,Dh=new Ts,xf=new It,Uh=null,Nh=0,Fh=0,Bh=!1,Ds=(1+Math.sqrt(5))/2,xr=1/Ds,vf=[new L(-Ds,xr,0),new L(Ds,xr,0),new L(-xr,0,Ds),new L(xr,0,Ds),new L(0,Ds,-xr),new L(0,Ds,xr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],p1=new L,yr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=p1}=r;Uh=this._renderer.getRenderTarget(),Nh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uh,Nh,Fh),this._renderer.xr.enabled=Bh,t.scissorTest=!1,Xl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uh=this._renderer.getRenderTarget(),Nh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:gn,format:Fn,colorSpace:ys,depthBuffer:!1},s=_f(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_f(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m1(r)),this._blurMaterial=g1(r,t,e)}return s}_compileMaterial(t){let e=new V(this._lodPlanes[0],t);this._renderer.compile(e,Dh)}_sceneToCubeUV(t,e,n,s,r){let l=new He(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(xf),h.toneMapping=Di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new pn({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new V(new _e,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(xf),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let S=this._cubeSize;Xl(s,v*S,_>2?S:0,S,S),h.setRenderTarget(s),p&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===As||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new V(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Xl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Dh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vf[(s-r-1)%vf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new V(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Us-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Us;g>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Us}`);let p=[],y=0;for(let T=0;T<Us;++T){let P=T/x,M=Math.exp(-P*P/2);p.push(M),T===0?y+=M:T<g&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let v=this._sizeLods[s],S=3*v*(s>_-vr?s-_+vr:0),E=4*(this._cubeSize-v);Xl(e,S,E,3*v,2*v),l.setRenderTarget(e),l.render(h,Dh)}};function m1(i){let t=[],e=[],n=[],s=i,r=i-vr+1+gf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-vr?l=gf[o-i+vr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),_=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,P=E>2?0:-1,M=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(M,x*m*E),_.set(d,g*m*E);let b=[E,E,E,E,E,E];v.set(b,p*m*E)}let S=new pe;S.setAttribute("position",new qe(y,x)),S.setAttribute("uv",new qe(_,g)),S.setAttribute("faceIndex",new qe(v,p)),t.push(S),s>vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _f(i,t,e){let n=new Ye(i,t,e);return n.texture.mapping=wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function g1(i,t,e){let n=new Float32Array(Us),s=new L(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function yf(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Mf(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Yh(){return`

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
	`}function x1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===rl||l===ol,u=l===As||l===Rs;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new yr(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new yr(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function v1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _1(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let S=y[_+0],E=y[_+1],T=y[_+2];d.push(S,E,E,T,T,S)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let S=_+0,E=_+1,T=_+2;d.push(S,E,E,T,T,S)}}else return;let g=new(Ah(d)?no:Ms)(d,1);g.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function y1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function u(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function h(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function M1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function b1(i,t,e){let n=new WeakMap,s=new le;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*S*4*h),T=new jr(E,v,S,h);T.type=Gn,T.needsUpdate=!0;let P=_*4;for(let b=0;b<h;b++){let C=g[b],U=p[b],B=y[b],Y=v*S*4*b;for(let O=0;O<C.count;O++){let $=O*P;f===!0&&(s.fromBufferAttribute(C,O),E[Y+$+0]=s.x,E[Y+$+1]=s.y,E[Y+$+2]=s.z,E[Y+$+3]=0),m===!0&&(s.fromBufferAttribute(U,O),E[Y+$+4]=s.x,E[Y+$+5]=s.y,E[Y+$+6]=s.z,E[Y+$+7]=0),x===!0&&(s.fromBufferAttribute(B,O),E[Y+$+8]=s.x,E[Y+$+9]=s.y,E[Y+$+10]=s.z,E[Y+$+11]=B.itemSize===4?s.w:1)}}d={count:h,texture:T,size:new ot(v,S)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function E1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Hf=new sn,bf=new lo(1,1),kf=new jr,Vf=new Ea,Gf=new so,Ef=[],Sf=[],wf=new Float32Array(16),Tf=new Float32Array(9),Af=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yl(i,t){let e=Sf[t];e===void 0&&(e=new Int32Array(t),Sf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function R1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Af.set(n),i.uniformMatrix2fv(this.addr,!1,Af),Je(e,n)}}function C1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Tf.set(n),i.uniformMatrix3fv(this.addr,!1,Tf),Je(e,n)}}function P1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;wf.set(n),i.uniformMatrix4fv(this.addr,!1,wf),Je(e,n)}}function I1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function N1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bf.compareFunction=wh,r=bf):r=Hf,e.setTexture2D(t||r,s)}function H1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vf,s)}function k1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Gf,s)}function V1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kf,s)}function G1(i){switch(i){case 5126:return S1;case 35664:return w1;case 35665:return T1;case 35666:return A1;case 35674:return R1;case 35675:return C1;case 35676:return P1;case 5124:case 35670:return I1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return U1;case 5125:return N1;case 36294:return F1;case 36295:return B1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return V1}}function W1(i,t){i.uniform1fv(this.addr,t)}function X1(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function q1(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function Y1(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function $1(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z1(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J1(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K1(i,t){i.uniform1iv(this.addr,t)}function Q1(i,t){i.uniform2iv(this.addr,t)}function j1(i,t){i.uniform3iv(this.addr,t)}function tv(i,t){i.uniform4iv(this.addr,t)}function ev(i,t){i.uniform1uiv(this.addr,t)}function nv(i,t){i.uniform2uiv(this.addr,t)}function iv(i,t){i.uniform3uiv(this.addr,t)}function sv(i,t){i.uniform4uiv(this.addr,t)}function rv(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hf,r[o])}function ov(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vf,r[o])}function av(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gf,r[o])}function lv(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kf,r[o])}function cv(i){switch(i){case 5126:return W1;case 35664:return X1;case 35665:return q1;case 35666:return Y1;case 35674:return $1;case 35675:return Z1;case 35676:return J1;case 5124:case 35670:return K1;case 35667:case 35671:return Q1;case 35668:case 35672:return j1;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return lv}}var zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G1(e.type)}},Hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cv(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function Rf(i,t){i.seq.push(t),i.map[t.id]=t}function hv(i,t,e){let n=i.name,s=n.length;for(Oh.lastIndex=0;;){let r=Oh.exec(n),o=Oh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rf(e,c===void 0?new zh(a,i,t):new Hh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new kh(a),Rf(e,h)),e=h}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);hv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var uv=37297,dv=0;function fv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Pf=new ne;function pv(i){ae._getMatrix(Pf,ae.workingColorSpace,i);let t=`mat3( ${Pf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Jr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function If(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+fv(i.getShaderSource(t),a)}else return r}function mv(i,t){let e=pv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gv(i,t){let e;switch(t){case ja:e="Linear";break;case tl:e="Reinhard";break;case el:e="Cineon";break;case Ui:e="ACESFilmic";break;case il:e="AgX";break;case sl:e="Neutral";break;case nl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ql=new L;function xv(){ae.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),t=ql.y.toFixed(4),e=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function _v(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Io(i){return i!==""}function Lf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(i){return i.replace(Mv,Ev)}var bv=new Map;function Ev(i,t){let e=ie[t];if(e===void 0){let n=bv.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vh(e)}var Sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(i){return i.replace(Sv,wv)}function wv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Tv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ph?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wa?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function Av(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Rs:t="ENVMAP_TYPE_CUBE";break;case wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function Cv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qa:t="ENVMAP_BLENDING_MULTIPLY";break;case Yd:t="ENVMAP_BLENDING_MIX";break;case $d:t="ENVMAP_BLENDING_ADD";break}return t}function Pv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Iv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Tv(e),c=Av(e),u=Rv(e),h=Cv(e),d=Pv(e),f=vv(e),m=_v(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Io).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Io).join(`
`),p.length>0&&(p+=`
`)):(g=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),p=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?ie.tonemapping_pars_fragment:"",e.toneMapping!==Di?gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,mv("linearToOutputTexel",e.outputColorSpace),xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),o=Vh(o),o=Lf(o,e),o=Df(o,e),a=Vh(a),a=Lf(a,e),a=Df(a,e),o=Uf(o),a=Uf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+g+o,v=y+p+a,S=Cf(s,s.VERTEX_SHADER,_),E=Cf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(S)||"",Y=s.getShaderInfoLog(E)||"",O=U.trim(),$=B.trim(),at=Y.trim(),q=!0,mt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,E);else{let xt=If(s,S,"vertex"),Et=If(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+xt+`
`+Et)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):($===""||at==="")&&(mt=!1);mt&&(C.diagnostics={runnable:q,programLog:O,vertexShader:{log:$,prefix:g},fragmentShader:{log:at,prefix:p}})}s.deleteShader(S),s.deleteShader(E),P=new _r(s,x),M=yv(s,x)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,uv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=E,this}var Lv=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wh(t),e.set(t,n)),n}},Wh=class{constructor(t){this.id=Lv++,this.code=t,this.usedTimes=0}};function Dv(i,t,e,n,s,r,o){let a=new eo,l=new Gh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,b,C,U,B){let Y=U.fog,O=B.geometry,$=M.isMeshStandardMaterial?U.environment:null,at=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),q=at&&at.mapping===wo?at.image.height:null,mt=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let xt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Et=xt!==void 0?xt.length:0,Ft=0;O.morphAttributes.position!==void 0&&(Ft=1),O.morphAttributes.normal!==void 0&&(Ft=2),O.morphAttributes.color!==void 0&&(Ft=3);let Zt,k,j,N;if(mt){let ve=mi[mt];Zt=ve.vertexShader,k=ve.fragmentShader}else Zt=M.vertexShader,k=M.fragmentShader,l.update(M),j=l.getVertexShaderID(M),N=l.getFragmentShaderID(M);let z=i.getRenderTarget(),D=i.state.buffers.depth.getReversed(),J=B.isInstancedMesh===!0,X=B.isBatchedMesh===!0,tt=!!M.map,lt=!!M.matcap,R=!!at,Z=!!M.aoMap,it=!!M.lightMap,Q=!!M.bumpMap,K=!!M.normalMap,ut=!!M.displacementMap,ft=!!M.emissiveMap,ht=!!M.metalnessMap,Dt=!!M.roughnessMap,Vt=M.anisotropy>0,I=M.clearcoat>0,w=M.dispersion>0,W=M.iridescence>0,st=M.sheen>0,pt=M.transmission>0,rt=Vt&&!!M.anisotropyMap,kt=I&&!!M.clearcoatMap,bt=I&&!!M.clearcoatNormalMap,Ot=I&&!!M.clearcoatRoughnessMap,zt=W&&!!M.iridescenceMap,vt=W&&!!M.iridescenceThicknessMap,Ct=st&&!!M.sheenColorMap,Jt=st&&!!M.sheenRoughnessMap,Gt=!!M.specularMap,Tt=!!M.specularColorMap,se=!!M.specularIntensityMap,F=pt&&!!M.transmissionMap,Mt=pt&&!!M.thicknessMap,St=!!M.gradientMap,Ut=!!M.alphaMap,_t=M.alphaTest>0,dt=!!M.alphaHash,Ht=!!M.extensions,ee=Di;M.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ee=i.toneMapping);let Te={shaderID:mt,shaderType:M.type,shaderName:M.name,vertexShader:Zt,fragmentShader:k,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:N,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:X,batchingColor:X&&B._colorsTexture!==null,instancing:J,instancingColor:J&&B.instanceColor!==null,instancingMorph:J&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ys,alphaToCoverage:!!M.alphaToCoverage,map:tt,matcap:lt,envMap:R,envMapMode:R&&at.mapping,envMapCubeUVHeight:q,aoMap:Z,lightMap:it,bumpMap:Q,normalMap:K,displacementMap:d&&ut,emissiveMap:ft,normalMapObjectSpace:K&&M.normalMapType===jd,normalMapTangentSpace:K&&M.normalMapType===Gl,metalnessMap:ht,roughnessMap:Dt,anisotropy:Vt,anisotropyMap:rt,clearcoat:I,clearcoatMap:kt,clearcoatNormalMap:bt,clearcoatRoughnessMap:Ot,dispersion:w,iridescence:W,iridescenceMap:zt,iridescenceThicknessMap:vt,sheen:st,sheenColorMap:Ct,sheenRoughnessMap:Jt,specularMap:Gt,specularColorMap:Tt,specularIntensityMap:se,transmission:pt,transmissionMap:F,thicknessMap:Mt,gradientMap:St,opaque:M.transparent===!1&&M.blending===vs&&M.alphaToCoverage===!1,alphaMap:Ut,alphaTest:_t,alphaHash:dt,combine:M.combine,mapUv:tt&&x(M.map.channel),aoMapUv:Z&&x(M.aoMap.channel),lightMapUv:it&&x(M.lightMap.channel),bumpMapUv:Q&&x(M.bumpMap.channel),normalMapUv:K&&x(M.normalMap.channel),displacementMapUv:ut&&x(M.displacementMap.channel),emissiveMapUv:ft&&x(M.emissiveMap.channel),metalnessMapUv:ht&&x(M.metalnessMap.channel),roughnessMapUv:Dt&&x(M.roughnessMap.channel),anisotropyMapUv:rt&&x(M.anisotropyMap.channel),clearcoatMapUv:kt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:bt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&x(M.sheenRoughnessMap.channel),specularMapUv:Gt&&x(M.specularMap.channel),specularColorMapUv:Tt&&x(M.specularColorMap.channel),specularIntensityMapUv:se&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:Mt&&x(M.thicknessMap.channel),alphaMapUv:Ut&&x(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(K||Vt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(tt||Ut),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:D,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Ft,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:tt&&M.map.isVideoTexture===!0&&ae.getTransfer(M.map.colorSpace)===xe,decodeVideoTextureEmissive:ft&&M.emissiveMap.isVideoTexture===!0&&ae.getTransfer(M.emissiveMap.colorSpace)===xe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===de,flipSided:M.side===$e,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ht&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&M.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)b.push(C),b.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=m[M.type],C;if(b){let U=mi[b];C=Fi.clone(U.uniforms)}else C=M.uniforms;return C}function S(M,b){let C;for(let U=0,B=u.length;U<B;U++){let Y=u[U];if(Y.cacheKey===b){C=Y,++C.usedTimes;break}}return C===void 0&&(C=new Iv(i,b,M,r),u.push(C)),C}function E(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function T(M){l.remove(M)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:E,releaseShaderCache:T,programs:u,dispose:P}}function Uv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Nv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,m,x,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),t++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||Nv),n.length>1&&n.sort(d||Ff),s.length>1&&s.sort(d||Ff)}function u(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Fv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bf,i.set(n,[o])):s>=r.length?(o=new Bf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new It};break;case"SpotLight":e={position:new L,direction:new L,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zv=0;function Hv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kv(i){let t=new Bv,e=Ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Kt,o=new Kt;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,_=0,v=0,S=0,E=0,T=0;c.sort(Hv);for(let M=0,b=c.length;M<b;M++){let C=c[M],U=C.color,B=C.intensity,Y=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=U.r*B,h+=U.g*B,d+=U.b*B;else if(C.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(C.sh.coefficients[$],B);T++}else if(C.isDirectionalLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let at=C.shadow,q=e.get(C);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=$,f++}else if(C.isSpotLight){let $=t.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(U).multiplyScalar(B),$.distance=Y,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,n.spot[x]=$;let at=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,at.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[x]=at.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=O,v++}x++}else if(C.isRectAreaLight){let $=t.get(C);$.color.copy(U).multiplyScalar(B),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=$,g++}else if(C.isPointLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){let at=C.shadow,q=e.get(C);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,q.shadowCameraNear=at.camera.near,q.shadowCameraFar=at.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=C.shadow.matrix,_++}n.point[m]=$,m++}else if(C.isHemisphereLight){let $=t.get(C);$.skyColor.copy(C.color).multiplyScalar(B),$.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[p]=$,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==_||P.numSpotShadows!==v||P.numSpotMaps!==S||P.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,P.directionalLength=f,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=_,P.numSpotShadows=v,P.numSpotMaps=S,P.numLightProbes=T,n.version=zv++)}function l(c,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Of(i){let t=new kv(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Vv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Of(i),t.set(s,[a])):r>=o.length?(a=new Of(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wv=`uniform sampler2D shadow_pass;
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
}`;function Xv(i,t,e){let n=new cr,s=new ot,r=new ot,o=new le,a=new Ia({depthPacking:Qd}),l=new La,c={},u=e.maxTextureSize,h={[Ci]:$e,[$e]:Ci,[de]:de},d=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Gv,fragmentShader:Wv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new pe;m.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new V(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ph;let p=this.type;this.render=function(E,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ei),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=p!==di&&this.type===di,Y=p===di&&this.type!==di;for(let O=0,$=E.length;O<$;O++){let at=E[O],q=at.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let mt=q.getFrameExtents();if(s.multiply(mt),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/mt.x),s.x=r.x*mt.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/mt.y),s.y=r.y*mt.y,q.mapSize.y=r.y)),q.map===null||B===!0||Y===!0){let Et=this.type!==di?{minFilter:bn,magFilter:bn}:{};q.map!==null&&q.map.dispose(),q.map=new Ye(s.x,s.y,Et),q.map.texture.name=at.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let xt=q.getViewportCount();for(let Et=0;Et<xt;Et++){let Ft=q.getViewport(Et);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),U.viewport(o),q.updateMatrices(at,Et),n=q.getFrustum(),v(T,P,q.camera,at,this.type)}q.isPointLightShadow!==!0&&this.type===di&&y(q,P),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,C)};function y(E,T){let P=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ye(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,P,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,P,f,x,null)}function _(E,T,P,M){let b=null,C=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)b=C;else if(b=P.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=b.uuid,B=T.uuid,Y=c[U];Y===void 0&&(Y={},c[U]=Y);let O=Y[B];O===void 0&&(O=b.clone(),Y[B]=O,T.addEventListener("dispose",S)),b=O}if(b.visible=T.visible,b.wireframe=T.wireframe,M===di?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:h[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=P}return b}function v(E,T,P,M,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===di)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let B=t.update(E),Y=E.material;if(Array.isArray(Y)){let O=B.groups;for(let $=0,at=O.length;$<at;$++){let q=O[$],mt=Y[q.materialIndex];if(mt&&mt.visible){let xt=_(E,mt,M,b);E.onBeforeShadow(i,E,T,P,B,xt,q),i.renderBufferDirect(P,null,B,xt,E,q),E.onAfterShadow(i,E,T,P,B,xt,q)}}}else if(Y.visible){let O=_(E,Y,M,b);E.onBeforeShadow(i,E,T,P,B,O,null),i.renderBufferDirect(P,null,B,O,E,null),E.onAfterShadow(i,E,T,P,B,O,null)}}let U=E.children;for(let B=0,Y=U.length;B<Y;B++)v(U[B],T,P,M,b)}function S(E){E.target.removeEventListener("dispose",S);for(let P in c){let M=c[P],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var qv={[Xa]:qa,[Ya]:Ja,[$a]:Ka,[_s]:Za,[qa]:Xa,[Ja]:Ya,[Ka]:$a,[Za]:_s};function Yv(i,t){function e(){let F=!1,Mt=new le,St=null,Ut=new le(0,0,0,0);return{setMask:function(_t){St!==_t&&!F&&(i.colorMask(_t,_t,_t,_t),St=_t)},setLocked:function(_t){F=_t},setClear:function(_t,dt,Ht,ee,Te){Te===!0&&(_t*=ee,dt*=ee,Ht*=ee),Mt.set(_t,dt,Ht,ee),Ut.equals(Mt)===!1&&(i.clearColor(_t,dt,Ht,ee),Ut.copy(Mt))},reset:function(){F=!1,St=null,Ut.set(-1,0,0,0)}}}function n(){let F=!1,Mt=!1,St=null,Ut=null,_t=null;return{setReversed:function(dt){if(Mt!==dt){let Ht=t.get("EXT_clip_control");dt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Mt=dt;let ee=_t;_t=null,this.setClear(ee)}},getReversed:function(){return Mt},setTest:function(dt){dt?z(i.DEPTH_TEST):D(i.DEPTH_TEST)},setMask:function(dt){St!==dt&&!F&&(i.depthMask(dt),St=dt)},setFunc:function(dt){if(Mt&&(dt=qv[dt]),Ut!==dt){switch(dt){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=dt}},setLocked:function(dt){F=dt},setClear:function(dt){_t!==dt&&(Mt&&(dt=1-dt),i.clearDepth(dt),_t=dt)},reset:function(){F=!1,St=null,Ut=null,_t=null,Mt=!1}}}function s(){let F=!1,Mt=null,St=null,Ut=null,_t=null,dt=null,Ht=null,ee=null,Te=null;return{setTest:function(ve){F||(ve?z(i.STENCIL_TEST):D(i.STENCIL_TEST))},setMask:function(ve){Mt!==ve&&!F&&(i.stencilMask(ve),Mt=ve)},setFunc:function(ve,bi,li){(St!==ve||Ut!==bi||_t!==li)&&(i.stencilFunc(ve,bi,li),St=ve,Ut=bi,_t=li)},setOp:function(ve,bi,li){(dt!==ve||Ht!==bi||ee!==li)&&(i.stencilOp(ve,bi,li),dt=ve,Ht=bi,ee=li)},setLocked:function(ve){F=ve},setClear:function(ve){Te!==ve&&(i.clearStencil(ve),Te=ve)},reset:function(){F=!1,Mt=null,St=null,Ut=null,_t=null,dt=null,Ht=null,ee=null,Te=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,S=null,E=null,T=new It(0,0,0),P=0,M=!1,b=null,C=null,U=null,B=null,Y=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,at=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=at>=1):q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=at>=2);let mt=null,xt={},Et=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),Zt=new le().fromArray(Et),k=new le().fromArray(Ft);function j(F,Mt,St,Ut){let _t=new Uint8Array(4),dt=i.createTexture();i.bindTexture(F,dt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<St;Ht++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(Mt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return dt}let N={};N[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),N[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),N[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(_s),Q(!1),K(fh),z(i.CULL_FACE),Z(ei);function z(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function D(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function J(F,Mt){return h[F]!==Mt?(i.bindFramebuffer(F,Mt),h[F]=Mt,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Mt),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function X(F,Mt){let St=f,Ut=!1;if(F){St=d.get(Mt),St===void 0&&(St=[],d.set(Mt,St));let _t=F.textures;if(St.length!==_t.length||St[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ht=_t.length;dt<Ht;dt++)St[dt]=i.COLOR_ATTACHMENT0+dt;St.length=_t.length,Ut=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(St)}function tt(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let lt={[$i]:i.FUNC_ADD,[Pd]:i.FUNC_SUBTRACT,[Id]:i.FUNC_REVERSE_SUBTRACT};lt[Ld]=i.MIN,lt[Dd]=i.MAX;let R={[Ud]:i.ZERO,[Nd]:i.ONE,[Fd]:i.SRC_COLOR,[ga]:i.SRC_ALPHA,[Vd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[Od]:i.DST_ALPHA,[Bd]:i.ONE_MINUS_SRC_COLOR,[xa]:i.ONE_MINUS_SRC_ALPHA,[kd]:i.ONE_MINUS_DST_COLOR,[zd]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[Wd]:i.ONE_MINUS_CONSTANT_COLOR,[Xd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(F,Mt,St,Ut,_t,dt,Ht,ee,Te,ve){if(F===ei){x===!0&&(D(i.BLEND),x=!1);return}if(x===!1&&(z(i.BLEND),x=!0),F!==Cd){if(F!==g||ve!==M){if((p!==$i||v!==$i)&&(i.blendEquation(i.FUNC_ADD),p=$i,v=$i),ve)switch(F){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,_=null,S=null,E=null,T.set(0,0,0),P=0,g=F,M=ve}return}_t=_t||Mt,dt=dt||St,Ht=Ht||Ut,(Mt!==p||_t!==v)&&(i.blendEquationSeparate(lt[Mt],lt[_t]),p=Mt,v=_t),(St!==y||Ut!==_||dt!==S||Ht!==E)&&(i.blendFuncSeparate(R[St],R[Ut],R[dt],R[Ht]),y=St,_=Ut,S=dt,E=Ht),(ee.equals(T)===!1||Te!==P)&&(i.blendColor(ee.r,ee.g,ee.b,Te),T.copy(ee),P=Te),g=F,M=!1}function it(F,Mt){F.side===de?D(i.CULL_FACE):z(i.CULL_FACE);let St=F.side===$e;Mt&&(St=!St),Q(St),F.blending===vs&&F.transparent===!1?Z(ei):Z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ut=F.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ft(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):D(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function K(F){F!==Ad?(z(i.CULL_FACE),F!==C&&(F===fh?i.cullFace(i.BACK):F===Rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):D(i.CULL_FACE),C=F}function ut(F){F!==U&&($&&i.lineWidth(F),U=F)}function ft(F,Mt,St){F?(z(i.POLYGON_OFFSET_FILL),(B!==Mt||Y!==St)&&(i.polygonOffset(Mt,St),B=Mt,Y=St)):D(i.POLYGON_OFFSET_FILL)}function ht(F){F?z(i.SCISSOR_TEST):D(i.SCISSOR_TEST)}function Dt(F){F===void 0&&(F=i.TEXTURE0+O-1),mt!==F&&(i.activeTexture(F),mt=F)}function Vt(F,Mt,St){St===void 0&&(mt===null?St=i.TEXTURE0+O-1:St=mt);let Ut=xt[St];Ut===void 0&&(Ut={type:void 0,texture:void 0},xt[St]=Ut),(Ut.type!==F||Ut.texture!==Mt)&&(mt!==St&&(i.activeTexture(St),mt=St),i.bindTexture(F,Mt||N[F]),Ut.type=F,Ut.texture=Mt)}function I(){let F=xt[mt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(F){Zt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Zt.copy(F))}function Jt(F){k.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),k.copy(F))}function Gt(F,Mt){let St=c.get(Mt);St===void 0&&(St=new WeakMap,c.set(Mt,St));let Ut=St.get(F);Ut===void 0&&(Ut=i.getUniformBlockIndex(Mt,F.name),St.set(F,Ut))}function Tt(F,Mt){let Ut=c.get(Mt).get(F);l.get(Mt)!==Ut&&(i.uniformBlockBinding(Mt,Ut,F.__bindingPointIndex),l.set(Mt,Ut))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},mt=null,xt={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,S=null,E=null,T=new It(0,0,0),P=0,M=!1,b=null,C=null,U=null,B=null,Y=null,Zt.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:D,bindFramebuffer:J,drawBuffers:X,useProgram:tt,setBlending:Z,setMaterial:it,setFlipSided:Q,setCullFace:K,setLineWidth:ut,setPolygonOffset:ft,setScissorTest:ht,activeTexture:Dt,bindTexture:Vt,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:W,texImage2D:zt,texImage3D:vt,updateUBOMapping:Gt,uniformBlockBinding:Tt,texStorage2D:bt,texStorage3D:Ot,texSubImage2D:st,texSubImage3D:pt,compressedTexSubImage2D:rt,compressedTexSubImage3D:kt,scissor:Ct,viewport:Jt,reset:se}}function $v(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return f?new OffscreenCanvas(I,w):Qr("canvas")}function x(I,w,W){let st=1,pt=Vt(I);if((pt.width>W||pt.height>W)&&(st=W/Math.max(pt.width,pt.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let rt=Math.floor(st*pt.width),kt=Math.floor(st*pt.height);h===void 0&&(h=m(rt,kt));let bt=w?m(rt,kt):h;return bt.width=rt,bt.height=kt,bt.getContext("2d").drawImage(I,0,0,rt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+rt+"x"+kt+")."),bt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,w,W,st,pt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let rt=w;if(w===i.RED&&(W===i.FLOAT&&(rt=i.R32F),W===i.HALF_FLOAT&&(rt=i.R16F),W===i.UNSIGNED_BYTE&&(rt=i.R8)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(rt=i.R8UI),W===i.UNSIGNED_SHORT&&(rt=i.R16UI),W===i.UNSIGNED_INT&&(rt=i.R32UI),W===i.BYTE&&(rt=i.R8I),W===i.SHORT&&(rt=i.R16I),W===i.INT&&(rt=i.R32I)),w===i.RG&&(W===i.FLOAT&&(rt=i.RG32F),W===i.HALF_FLOAT&&(rt=i.RG16F),W===i.UNSIGNED_BYTE&&(rt=i.RG8)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(rt=i.RG8UI),W===i.UNSIGNED_SHORT&&(rt=i.RG16UI),W===i.UNSIGNED_INT&&(rt=i.RG32UI),W===i.BYTE&&(rt=i.RG8I),W===i.SHORT&&(rt=i.RG16I),W===i.INT&&(rt=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),W===i.UNSIGNED_INT&&(rt=i.RGB32UI),W===i.BYTE&&(rt=i.RGB8I),W===i.SHORT&&(rt=i.RGB16I),W===i.INT&&(rt=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),W===i.UNSIGNED_INT&&(rt=i.RGBA32UI),W===i.BYTE&&(rt=i.RGBA8I),W===i.SHORT&&(rt=i.RGBA16I),W===i.INT&&(rt=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),w===i.RGBA){let kt=pt?Jr:ae.getTransfer(st);W===i.FLOAT&&(rt=i.RGBA32F),W===i.HALF_FLOAT&&(rt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(rt=kt===xe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function v(I,w){let W;return I?w===null||w===ts||w===mr?W=i.DEPTH24_STENCIL8:w===Gn?W=i.DEPTH32F_STENCIL8:w===pr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ts||w===mr?W=i.DEPTH_COMPONENT24:w===Gn?W=i.DEPTH_COMPONENT32F:w===pr&&(W=i.DEPTH_COMPONENT16),W}function S(I,w){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==bn&&I.minFilter!==ti?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function E(I){let w=I.target;w.removeEventListener("dispose",E),P(w),w.isVideoTexture&&u.delete(w)}function T(I){let w=I.target;w.removeEventListener("dispose",T),b(w)}function P(I){let w=n.get(I);if(w.__webglInit===void 0)return;let W=I.source,st=d.get(W);if(st){let pt=st[w.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&M(I),Object.keys(st).length===0&&d.delete(W)}n.remove(I)}function M(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let W=I.source,st=d.get(W);delete st[w.__cacheKey],o.memory.textures--}function b(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(w.__webglFramebuffer[st]))for(let pt=0;pt<w.__webglFramebuffer[st].length;pt++)i.deleteFramebuffer(w.__webglFramebuffer[st][pt]);else i.deleteFramebuffer(w.__webglFramebuffer[st]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[st])}else{if(Array.isArray(w.__webglFramebuffer))for(let st=0;st<w.__webglFramebuffer.length;st++)i.deleteFramebuffer(w.__webglFramebuffer[st]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let st=0;st<w.__webglColorRenderbuffer.length;st++)w.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[st]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=I.textures;for(let st=0,pt=W.length;st<pt;st++){let rt=n.get(W[st]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(W[st])}n.remove(I)}let C=0;function U(){C=0}function B(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function Y(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function O(I,w){let W=n.get(I);if(I.isVideoTexture&&ht(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let st=I.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(W,I,w);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function $(I,w){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){N(W,I,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function at(I,w){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){N(W,I,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function q(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){z(W,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let mt={[Mn]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},xt={[bn]:i.NEAREST,[Jd]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[al]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},Et={[tf]:i.NEVER,[af]:i.ALWAYS,[ef]:i.LESS,[wh]:i.LEQUAL,[nf]:i.EQUAL,[of]:i.GEQUAL,[sf]:i.GREATER,[rf]:i.NOTEQUAL};function Ft(I,w){if(w.type===Gn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ti||w.magFilter===al||w.magFilter===To||w.magFilter===pi||w.minFilter===ti||w.minFilter===al||w.minFilter===To||w.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,mt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,mt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,mt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,xt[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,xt[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Et[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bn||w.minFilter!==To&&w.minFilter!==pi||w.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Zt(I,w){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",E));let st=w.source,pt=d.get(st);pt===void 0&&(pt={},d.set(st,pt));let rt=Y(w);if(rt!==I.__cacheKey){pt[rt]===void 0&&(pt[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),pt[rt].usedTimes++;let kt=pt[I.__cacheKey];kt!==void 0&&(pt[I.__cacheKey].usedTimes--,kt.usedTimes===0&&M(w)),I.__cacheKey=rt,I.__webglTexture=pt[rt].texture}return W}function k(I,w,W){return Math.floor(Math.floor(I/W)/w)}function j(I,w,W,st){let rt=I.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,st,w.data);else{rt.sort((vt,Ct)=>vt.start-Ct.start);let kt=0;for(let vt=1;vt<rt.length;vt++){let Ct=rt[kt],Jt=rt[vt],Gt=Ct.start+Ct.count,Tt=k(Jt.start,w.width,4),se=k(Ct.start,w.width,4);Jt.start<=Gt+1&&Tt===se&&k(Jt.start+Jt.count-1,w.width,4)===Tt?Ct.count=Math.max(Ct.count,Jt.start+Jt.count-Ct.start):(++kt,rt[kt]=Jt)}rt.length=kt+1;let bt=i.getParameter(i.UNPACK_ROW_LENGTH),Ot=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let vt=0,Ct=rt.length;vt<Ct;vt++){let Jt=rt[vt],Gt=Math.floor(Jt.start/4),Tt=Math.ceil(Jt.count/4),se=Gt%w.width,F=Math.floor(Gt/w.width),Mt=Tt,St=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,se),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,se,F,Mt,St,W,st,w.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,bt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function N(I,w,W){let st=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=i.TEXTURE_3D);let pt=Zt(I,w),rt=w.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+W);let kt=n.get(rt);if(rt.version!==kt.__version||pt===!0){e.activeTexture(i.TEXTURE0+W);let bt=ae.getPrimaries(ae.workingColorSpace),Ot=w.colorSpace===Ni?null:ae.getPrimaries(w.colorSpace),zt=w.colorSpace===Ni||bt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let vt=x(w.image,!1,s.maxTextureSize);vt=Dt(w,vt);let Ct=r.convert(w.format,w.colorSpace),Jt=r.convert(w.type),Gt=_(w.internalFormat,Ct,Jt,w.colorSpace,w.isVideoTexture);Ft(st,w);let Tt,se=w.mipmaps,F=w.isVideoTexture!==!0,Mt=kt.__version===void 0||pt===!0,St=rt.dataReady,Ut=S(w,vt);if(w.isDepthTexture)Gt=v(w.format===gr,w.type),Mt&&(F?e.texStorage2D(i.TEXTURE_2D,1,Gt,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,vt.width,vt.height,0,Ct,Jt,null));else if(w.isDataTexture)if(se.length>0){F&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ut,Gt,se[0].width,se[0].height);for(let _t=0,dt=se.length;_t<dt;_t++)Tt=se[_t],F?St&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Tt.width,Tt.height,Ct,Jt,Tt.data):e.texImage2D(i.TEXTURE_2D,_t,Gt,Tt.width,Tt.height,0,Ct,Jt,Tt.data);w.generateMipmaps=!1}else F?(Mt&&e.texStorage2D(i.TEXTURE_2D,Ut,Gt,vt.width,vt.height),St&&j(w,vt,Ct,Jt)):e.texImage2D(i.TEXTURE_2D,0,Gt,vt.width,vt.height,0,Ct,Jt,vt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Gt,se[0].width,se[0].height,vt.depth);for(let _t=0,dt=se.length;_t<dt;_t++)if(Tt=se[_t],w.format!==Fn)if(Ct!==null)if(F){if(St)if(w.layerUpdates.size>0){let Ht=Lh(Tt.width,Tt.height,w.format,w.type);for(let ee of w.layerUpdates){let Te=Tt.data.subarray(ee*Ht/Tt.data.BYTES_PER_ELEMENT,(ee+1)*Ht/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,ee,Tt.width,Tt.height,1,Ct,Te)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Tt.width,Tt.height,vt.depth,Ct,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,Gt,Tt.width,Tt.height,vt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Tt.width,Tt.height,vt.depth,Ct,Jt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,Gt,Tt.width,Tt.height,vt.depth,0,Ct,Jt,Tt.data)}else{F&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ut,Gt,se[0].width,se[0].height);for(let _t=0,dt=se.length;_t<dt;_t++)Tt=se[_t],w.format!==Fn?Ct!==null?F?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,Tt.width,Tt.height,Ct,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,Gt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?St&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Tt.width,Tt.height,Ct,Jt,Tt.data):e.texImage2D(i.TEXTURE_2D,_t,Gt,Tt.width,Tt.height,0,Ct,Jt,Tt.data)}else if(w.isDataArrayTexture)if(F){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Gt,vt.width,vt.height,vt.depth),St)if(w.layerUpdates.size>0){let _t=Lh(vt.width,vt.height,w.format,w.type);for(let dt of w.layerUpdates){let Ht=vt.data.subarray(dt*_t/vt.data.BYTES_PER_ELEMENT,(dt+1)*_t/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,vt.width,vt.height,1,Ct,Jt,Ht)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Ct,Jt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,vt.width,vt.height,vt.depth,0,Ct,Jt,vt.data);else if(w.isData3DTexture)F?(Mt&&e.texStorage3D(i.TEXTURE_3D,Ut,Gt,vt.width,vt.height,vt.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Ct,Jt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,vt.width,vt.height,vt.depth,0,Ct,Jt,vt.data);else if(w.isFramebufferTexture){if(Mt)if(F)e.texStorage2D(i.TEXTURE_2D,Ut,Gt,vt.width,vt.height);else{let _t=vt.width,dt=vt.height;for(let Ht=0;Ht<Ut;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,Gt,_t,dt,0,Ct,Jt,null),_t>>=1,dt>>=1}}else if(se.length>0){if(F&&Mt){let _t=Vt(se[0]);e.texStorage2D(i.TEXTURE_2D,Ut,Gt,_t.width,_t.height)}for(let _t=0,dt=se.length;_t<dt;_t++)Tt=se[_t],F?St&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Ct,Jt,Tt):e.texImage2D(i.TEXTURE_2D,_t,Gt,Ct,Jt,Tt);w.generateMipmaps=!1}else if(F){if(Mt){let _t=Vt(vt);e.texStorage2D(i.TEXTURE_2D,Ut,Gt,_t.width,_t.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Jt,vt)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Ct,Jt,vt);g(w)&&p(st),kt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function z(I,w,W){if(w.image.length!==6)return;let st=Zt(I,w),pt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let rt=n.get(pt);if(pt.version!==rt.__version||st===!0){e.activeTexture(i.TEXTURE0+W);let kt=ae.getPrimaries(ae.workingColorSpace),bt=w.colorSpace===Ni?null:ae.getPrimaries(w.colorSpace),Ot=w.colorSpace===Ni||kt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let zt=w.isCompressedTexture||w.image[0].isCompressedTexture,vt=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let dt=0;dt<6;dt++)!zt&&!vt?Ct[dt]=x(w.image[dt],!0,s.maxCubemapSize):Ct[dt]=vt?w.image[dt].image:w.image[dt],Ct[dt]=Dt(w,Ct[dt]);let Jt=Ct[0],Gt=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),se=_(w.internalFormat,Gt,Tt,w.colorSpace),F=w.isVideoTexture!==!0,Mt=rt.__version===void 0||st===!0,St=pt.dataReady,Ut=S(w,Jt);Ft(i.TEXTURE_CUBE_MAP,w);let _t;if(zt){F&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,se,Jt.width,Jt.height);for(let dt=0;dt<6;dt++){_t=Ct[dt].mipmaps;for(let Ht=0;Ht<_t.length;Ht++){let ee=_t[Ht];w.format!==Fn?Gt!==null?F?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,ee.width,ee.height,Gt,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,se,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,ee.width,ee.height,Gt,Tt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,se,ee.width,ee.height,0,Gt,Tt,ee.data)}}}else{if(_t=w.mipmaps,F&&Mt){_t.length>0&&Ut++;let dt=Vt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,se,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(vt){F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Ct[dt].width,Ct[dt].height,Gt,Tt,Ct[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,se,Ct[dt].width,Ct[dt].height,0,Gt,Tt,Ct[dt].data);for(let Ht=0;Ht<_t.length;Ht++){let Te=_t[Ht].image[dt].image;F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,Te.width,Te.height,Gt,Tt,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,se,Te.width,Te.height,0,Gt,Tt,Te.data)}}else{F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Gt,Tt,Ct[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,se,Gt,Tt,Ct[dt]);for(let Ht=0;Ht<_t.length;Ht++){let ee=_t[Ht];F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,Gt,Tt,ee.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,se,Gt,Tt,ee.image[dt])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),rt.__version=pt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function D(I,w,W,st,pt,rt){let kt=r.convert(W.format,W.colorSpace),bt=r.convert(W.type),Ot=_(W.internalFormat,kt,bt,W.colorSpace),zt=n.get(w),vt=n.get(W);if(vt.__renderTarget=w,!zt.__hasExternalTextures){let Ct=Math.max(1,w.width>>rt),Jt=Math.max(1,w.height>>rt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,rt,Ot,Ct,Jt,w.depth,0,kt,bt,null):e.texImage2D(pt,rt,Ot,Ct,Jt,0,kt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,pt,vt.__webglTexture,0,ut(w)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,pt,vt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(I,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let st=w.depthTexture,pt=st&&st.isDepthTexture?st.type:null,rt=v(w.stencilBuffer,pt),kt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=ut(w);ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,rt,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,rt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,I)}else{let st=w.textures;for(let pt=0;pt<st.length;pt++){let rt=st[pt],kt=r.convert(rt.format,rt.colorSpace),bt=r.convert(rt.type),Ot=_(rt.internalFormat,kt,bt,rt.colorSpace),zt=ut(w);W&&ft(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Ot,w.width,w.height):ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,Ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function X(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(w.depthTexture);st.__renderTarget=w,(!st.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let pt=st.__webglTexture,rt=ut(w);if(w.depthTexture.format===ir)ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(w.depthTexture.format===gr)ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function tt(I){let w=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let pt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",pt)};st.addEventListener("dispose",pt),w.__depthDisposeCallback=pt}w.__boundDepthTexture=st}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let st=I.texture.mipmaps;st&&st.length>0?X(w.__webglFramebuffer[0],I):X(w.__webglFramebuffer,I)}else if(W){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=i.createRenderbuffer(),J(w.__webglDepthbuffer[st],I,!1);else{let pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,rt)}}else{let st=I.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),J(w.__webglDepthbuffer,I,!1);else{let pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,rt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(I,w,W){let st=n.get(I);w!==void 0&&D(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&tt(I)}function R(I){let w=I.texture,W=n.get(I),st=n.get(w);I.addEventListener("dispose",T);let pt=I.textures,rt=I.isWebGLCubeRenderTarget===!0,kt=pt.length>1;if(kt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=w.version,o.memory.textures++),rt){W.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[bt]=[];for(let Ot=0;Ot<w.mipmaps.length;Ot++)W.__webglFramebuffer[bt][Ot]=i.createFramebuffer()}else W.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let bt=0;bt<w.mipmaps.length;bt++)W.__webglFramebuffer[bt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(kt)for(let bt=0,Ot=pt.length;bt<Ot;bt++){let zt=n.get(pt[bt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ft(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let bt=0;bt<pt.length;bt++){let Ot=pt[bt];W.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[bt]);let zt=r.convert(Ot.format,Ot.colorSpace),vt=r.convert(Ot.type),Ct=_(Ot.internalFormat,zt,vt,Ot.colorSpace,I.isXRRenderTarget===!0),Jt=ut(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Ct,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,W.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),J(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,w);for(let bt=0;bt<6;bt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ot=0;Ot<w.mipmaps.length;Ot++)D(W.__webglFramebuffer[bt][Ot],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ot);else D(W.__webglFramebuffer[bt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let bt=0,Ot=pt.length;bt<Ot;bt++){let zt=pt[bt],vt=n.get(zt),Ct=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ct=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,vt.__webglTexture),Ft(Ct,zt),D(W.__webglFramebuffer,I,zt,i.COLOR_ATTACHMENT0+bt,Ct,0),g(zt)&&p(Ct)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(bt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,st.__webglTexture),Ft(bt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ot=0;Ot<w.mipmaps.length;Ot++)D(W.__webglFramebuffer[Ot],I,w,i.COLOR_ATTACHMENT0,bt,Ot);else D(W.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,bt,0);g(w)&&p(bt),e.unbindTexture()}I.depthBuffer&&tt(I)}function Z(I){let w=I.textures;for(let W=0,st=w.length;W<st;W++){let pt=w[W];if(g(pt)){let rt=y(I),kt=n.get(pt).__webglTexture;e.bindTexture(rt,kt),p(rt),e.unbindTexture()}}}let it=[],Q=[];function K(I){if(I.samples>0){if(ft(I)===!1){let w=I.textures,W=I.width,st=I.height,pt=i.COLOR_BUFFER_BIT,rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(I),bt=w.length>1;if(bt)for(let zt=0;zt<w.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);let Ot=I.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let zt=0;zt<w.length;zt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);let vt=n.get(w[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,W,st,0,0,W,st,pt,i.NEAREST),l===!0&&(it.length=0,Q.length=0,it.push(i.COLOR_ATTACHMENT0+zt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(it.push(rt),Q.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let zt=0;zt<w.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);let vt=n.get(w[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ut(I){return Math.min(s.maxSamples,I.samples)}function ft(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ht(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Dt(I,w){let W=I.colorSpace,st=I.format,pt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==ys&&W!==Ni&&(ae.getTransfer(W)===xe?(st!==Fn||pt!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Vt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=$,this.setTexture3D=at,this.setTextureCube=q,this.rebindTextures=lt,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=D,this.useMultisampledRTT=ft}function Zv(i,t){function e(n,s=Ni){let r,o=ae.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vh)return i.BYTE;if(n===_h)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===Eh)return i.RGB;if(n===Fn)return i.RGBA;if(n===ir)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===Sh)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===Ao||n===Ro||n===Co||n===Po)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===xl||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===yl||n===Ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===yl)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bl||n===El||n===Sl||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===Nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Bl||n===Ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fl)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Hl||n===kl||n===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:Jv,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new V(new we(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends Pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Xh,p={},y=e.getContextAttributes(),_=null,v=null,S=[],E=[],T=new ot,P=null,M=new He;M.viewport=new le;let b=new He;b.viewport=new le;let C=[M,b],U=new Ga,B=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let z=S[N];return z===void 0&&(z=new or,S[N]=z),z.getTargetRaySpace()},this.getControllerGrip=function(N){let z=S[N];return z===void 0&&(z=new or,S[N]=z),z.getGripSpace()},this.getHand=function(N){let z=S[N];return z===void 0&&(z=new or,S[N]=z),z.getHandSpace()};function O(N){let z=E.indexOf(N.inputSource);if(z===-1)return;let D=S[z];D!==void 0&&(D.update(N.inputSource,N.frame,c||o),D.dispatchEvent({type:N.type,data:N.inputSource}))}function $(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",at);for(let N=0;N<S.length;N++){let z=E[N];z!==null&&(E[N]=null,S[N].disconnect(z))}B=null,Y=null,g.reset();for(let N in p)delete p[N];t.setRenderTarget(_),f=null,d=null,h=null,s=null,v=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",$),s.addEventListener("inputsourceschange",at),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let D=null,J=null,X=null;y.depth&&(X=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,D=y.stencil?gr:ir,J=y.stencil?mr:ts);let tt={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ye(d.textureWidth,d.textureHeight,{format:Fn,type:ni,depthTexture:new lo(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let D={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,D),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ye(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function at(N){for(let z=0;z<N.removed.length;z++){let D=N.removed[z],J=E.indexOf(D);J>=0&&(E[J]=null,S[J].disconnect(D))}for(let z=0;z<N.added.length;z++){let D=N.added[z],J=E.indexOf(D);if(J===-1){for(let tt=0;tt<S.length;tt++)if(tt>=E.length){E.push(D),J=tt;break}else if(E[tt]===null){E[tt]=D,J=tt;break}if(J===-1)break}let X=S[J];X&&X.connect(D)}}let q=new L,mt=new L;function xt(N,z,D){q.setFromMatrixPosition(z.matrixWorld),mt.setFromMatrixPosition(D.matrixWorld);let J=q.distanceTo(mt),X=z.projectionMatrix.elements,tt=D.projectionMatrix.elements,lt=X[14]/(X[10]-1),R=X[14]/(X[10]+1),Z=(X[9]+1)/X[5],it=(X[9]-1)/X[5],Q=(X[8]-1)/X[0],K=(tt[8]+1)/tt[0],ut=lt*Q,ft=lt*K,ht=J/(-Q+K),Dt=ht*-Q;if(z.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Dt),N.translateZ(ht),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),X[10]===-1)N.projectionMatrix.copy(z.projectionMatrix),N.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let Vt=lt+ht,I=R+ht,w=ut-Dt,W=ft+(J-Dt),st=Z*R/I*Vt,pt=it*R/I*Vt;N.projectionMatrix.makePerspective(w,W,st,pt,Vt,I),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function Et(N,z){z===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(z.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let z=N.near,D=N.far;g.texture!==null&&(g.depthNear>0&&(z=g.depthNear),g.depthFar>0&&(D=g.depthFar)),U.near=b.near=M.near=z,U.far=b.far=M.far=D,(B!==U.near||Y!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,Y=U.far),U.layers.mask=N.layers.mask|6,M.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let J=N.parent,X=U.cameras;Et(U,J);for(let tt=0;tt<X.length;tt++)Et(X[tt],J);X.length===2?xt(U,M,b):U.projectionMatrix.copy(M.projectionMatrix),Ft(N,U,J)};function Ft(N,z,D){D===null?N.matrix.copy(z.matrixWorld):(N.matrix.copy(D.matrixWorld),N.matrix.invert(),N.matrix.multiply(z.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(z.projectionMatrix),N.projectionMatrixInverse.copy(z.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ya*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(N){return p[N]};let Zt=null;function k(N,z){if(u=z.getViewerPose(c||o),m=z,u!==null){let D=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let J=!1;D.length!==U.cameras.length&&(U.cameras.length=0,J=!0);for(let R=0;R<D.length;R++){let Z=D[R],it=null;if(f!==null)it=f.getViewport(Z);else{let K=h.getViewSubImage(d,Z);it=K.viewport,R===0&&(t.setRenderTargetTextures(v,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(v))}let Q=C[R];Q===void 0&&(Q=new He,Q.layers.enable(R),Q.viewport=new le,C[R]=Q),Q.matrix.fromArray(Z.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Z.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(it.x,it.y,it.width,it.height),R===0&&(U.matrix.copy(Q.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),J===!0&&U.cameras.push(Q)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let R=h.getDepthInformation(D[0]);R&&R.isValid&&R.texture&&g.init(R,s.renderState)}if(X&&X.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let R=0;R<D.length;R++){let Z=D[R].camera;if(Z){let it=p[Z];it||(it=new co,p[Z]=it);let Q=h.getCameraImage(Z);it.sourceTexture=Q}}}}for(let D=0;D<S.length;D++){let J=E[D],X=S[D];J!==null&&X!==void 0&&X.update(J,z,c||o)}Zt&&Zt(N,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),m=null}let j=new zf;j.setAnimationLoop(k),this.setAnimationLoop=function(N){Zt=N},this.dispose=function(){}}},Ls=new tn,Qv=new Kt;function jv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Rh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===$e&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===$e&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,Ls.copy(v),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),g.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(Ls)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(m(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(y,S);let E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function u(y){let _=h();y.__bindingPointIndex=_;let v=i.createBuffer(),S=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,T=v.length;E<T;E++){let P=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,b=P.length;M<b;M++){let C=P[M];if(f(C,E,M,S)===!0){let U=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],Y=0;for(let O=0;O<B.length;O++){let $=B[O],at=x($);typeof $=="number"||typeof $=="boolean"?(C.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,U+Y,C.__data)):$.isMatrix3?(C.__data[0]=$.elements[0],C.__data[1]=$.elements[1],C.__data[2]=$.elements[2],C.__data[3]=0,C.__data[4]=$.elements[3],C.__data[5]=$.elements[4],C.__data[6]=$.elements[5],C.__data[7]=0,C.__data[8]=$.elements[6],C.__data[9]=$.elements[7],C.__data[10]=$.elements[8],C.__data[11]=0):($.toArray(C.__data,Y),Y+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,v,S){let E=y.value,T=_+"_"+v;if(S[T]===void 0)return typeof E=="number"||typeof E=="boolean"?S[T]=E:S[T]=E.clone(),!0;{let P=S[T];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return S[T]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function m(y){let _=y.uniforms,v=0,S=16;for(let T=0,P=_.length;T<P;T++){let M=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,C=M.length;b<C;b++){let U=M[b],B=Array.isArray(U.value)?U.value:[U.value];for(let Y=0,O=B.length;Y<O;Y++){let $=B[Y],at=x($),q=v%S,mt=q%at.boundary,xt=q+mt;v+=mt,xt!==0&&S-xt<at.storage&&(v+=S-xt),U.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=at.storage}}}let E=v%S;return E>0&&(v+=S-E),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ns=class{constructor(t={}){let{canvas:e=lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=ge;let E=0,T=0,P=null,M=-1,b=null,C=new le,U=new le,B=null,Y=new It(0),O=0,$=e.width,at=e.height,q=1,mt=null,xt=null,Et=new le(0,0,$,at),Ft=new le(0,0,$,at),Zt=!1,k=new cr,j=!1,N=!1,z=new Kt,D=new L,J=new le,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function lt(){return P===null?q:1}let R=n;function Z(A,H){return e.getContext(A,H)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",_t,!1),R===null){let H="webgl2";if(R=Z(H,A),R===null)throw Z(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let it,Q,K,ut,ft,ht,Dt,Vt,I,w,W,st,pt,rt,kt,bt,Ot,zt,vt,Ct,Jt,Gt,Tt,se;function F(){it=new v1(R),it.init(),Gt=new Zv(R,it),Q=new u1(R,it,t,Gt),K=new Yv(R,it),Q.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),ut=new M1(R),ft=new Uv,ht=new $v(R,it,K,ft,Q,Gt,ut),Dt=new f1(v),Vt=new x1(v),I=new Am(R),Tt=new c1(R,I),w=new _1(R,I,ut,Tt),W=new E1(R,w,I,ut),vt=new b1(R,Q,ht),bt=new d1(ft),st=new Dv(v,Dt,Vt,it,Q,Tt,bt),pt=new jv(v,ft),rt=new Fv,kt=new Vv(it),zt=new l1(v,Dt,Vt,K,W,f,l),Ot=new Xv(v,W,Q),se=new t_(R,ut,Q,K),Ct=new h1(R,it,ut),Jt=new y1(R,it,ut),ut.programs=st.programs,v.capabilities=Q,v.extensions=it,v.properties=ft,v.renderLists=rt,v.shadowMap=Ot,v.state=K,v.info=ut}F();let Mt=new qh(v,R);this.xr=Mt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let A=it.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=it.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize($,at,!1))},this.getSize=function(A){return A.set($,at)},this.setSize=function(A,H,et=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=A,at=H,e.width=Math.floor(A*q),e.height=Math.floor(H*q),et===!0&&(e.style.width=A+"px",e.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set($*q,at*q).floor()},this.setDrawingBufferSize=function(A,H,et){$=A,at=H,q=et,e.width=Math.floor(A*et),e.height=Math.floor(H*et),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(Et)},this.setViewport=function(A,H,et,nt){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,H,et,nt),K.viewport(C.copy(Et).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(Ft)},this.setScissor=function(A,H,et,nt){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,H,et,nt),K.scissor(U.copy(Ft).multiplyScalar(q).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(A){K.setScissorTest(Zt=A)},this.setOpaqueSort=function(A){mt=A},this.setTransparentSort=function(A){xt=A},this.getClearColor=function(A){return A.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,et=!0){let nt=0;if(A){let G=!1;if(P!==null){let yt=P.texture.format;G=yt===pl||yt===fl||yt===dl}if(G){let yt=P.texture.type,At=yt===ni||yt===ts||yt===pr||yt===mr||yt===cl||yt===hl,Bt=zt.getClearColor(),Lt=zt.getClearAlpha(),$t=Bt.r,Qt=Bt.g,Xt=Bt.b;At?(m[0]=$t,m[1]=Qt,m[2]=Xt,m[3]=Lt,R.clearBufferuiv(R.COLOR,0,m)):(x[0]=$t,x[1]=Qt,x[2]=Xt,x[3]=Lt,R.clearBufferiv(R.COLOR,0,x))}else nt|=R.COLOR_BUFFER_BIT}H&&(nt|=R.DEPTH_BUFFER_BIT),et&&(nt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),zt.dispose(),rt.dispose(),kt.dispose(),ft.dispose(),Dt.dispose(),Vt.dispose(),W.dispose(),Tt.dispose(),se.dispose(),st.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",li),Mt.removeEventListener("sessionend",Gu),hs.stop()};function St(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let A=ut.autoReset,H=Ot.enabled,et=Ot.autoUpdate,nt=Ot.needsUpdate,G=Ot.type;F(),ut.autoReset=A,Ot.enabled=H,Ot.autoUpdate=et,Ot.needsUpdate=nt,Ot.type=G}function _t(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function dt(A){let H=A.target;H.removeEventListener("dispose",dt),Ht(H)}function Ht(A){ee(A),ft.remove(A)}function ee(A){let H=ft.get(A).programs;H!==void 0&&(H.forEach(function(et){st.releaseProgram(et)}),A.isShaderMaterial&&st.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,et,nt,G,yt){H===null&&(H=X);let At=G.isMesh&&G.matrixWorld.determinant()<0,Bt=o0(A,H,et,nt,G);K.setMaterial(nt,At);let Lt=et.index,$t=1;if(nt.wireframe===!0){if(Lt=w.getWireframeAttribute(et),Lt===void 0)return;$t=2}let Qt=et.drawRange,Xt=et.attributes.position,oe=Qt.start*$t,Me=(Qt.start+Qt.count)*$t;yt!==null&&(oe=Math.max(oe,yt.start*$t),Me=Math.min(Me,(yt.start+yt.count)*$t)),Lt!==null?(oe=Math.max(oe,0),Me=Math.min(Me,Lt.count)):Xt!=null&&(oe=Math.max(oe,0),Me=Math.min(Me,Xt.count));let Be=Me-oe;if(Be<0||Be===1/0)return;Tt.setup(G,nt,Bt,et,Lt);let Re,Se=Ct;if(Lt!==null&&(Re=I.get(Lt),Se=Jt,Se.setIndex(Re)),G.isMesh)nt.wireframe===!0?(K.setLineWidth(nt.wireframeLinewidth*lt()),Se.setMode(R.LINES)):Se.setMode(R.TRIANGLES);else if(G.isLine){let Yt=nt.linewidth;Yt===void 0&&(Yt=1),K.setLineWidth(Yt*lt()),G.isLineSegments?Se.setMode(R.LINES):G.isLineLoop?Se.setMode(R.LINE_LOOP):Se.setMode(R.LINE_STRIP)}else G.isPoints?Se.setMode(R.POINTS):G.isSprite&&Se.setMode(R.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Se.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Yt=G._multiDrawStarts,De=G._multiDrawCounts,fe=G._multiDrawCount,An=Lt?I.get(Lt).bytesPerElement:1,Vs=ft.get(nt).currentProgram.getUniforms();for(let Rn=0;Rn<fe;Rn++)Vs.setValue(R,"_gl_DrawID",Rn),Se.render(Yt[Rn]/An,De[Rn])}else if(G.isInstancedMesh)Se.renderInstances(oe,Be,G.count);else if(et.isInstancedBufferGeometry){let Yt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,De=Math.min(et.instanceCount,Yt);Se.renderInstances(oe,Be,De)}else Se.render(oe,Be)};function Te(A,H,et){A.transparent===!0&&A.side===de&&A.forceSinglePass===!1?(A.side=$e,A.needsUpdate=!0,Xo(A,H,et),A.side=Ci,A.needsUpdate=!0,Xo(A,H,et),A.side=de):Xo(A,H,et)}this.compile=function(A,H,et=null){et===null&&(et=A),p=kt.get(et),p.init(H),_.push(p),et.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),A!==et&&A.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let nt=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let yt=G.material;if(yt)if(Array.isArray(yt))for(let At=0;At<yt.length;At++){let Bt=yt[At];Te(Bt,et,G),nt.add(Bt)}else Te(yt,et,G),nt.add(yt)}),p=_.pop(),nt},this.compileAsync=function(A,H,et=null){let nt=this.compile(A,H,et);return new Promise(G=>{function yt(){if(nt.forEach(function(At){ft.get(At).currentProgram.isReady()&&nt.delete(At)}),nt.size===0){G(A);return}setTimeout(yt,10)}it.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ve=null;function bi(A){ve&&ve(A)}function li(){hs.stop()}function Gu(){hs.start()}let hs=new zf;hs.setAnimationLoop(bi),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(A){ve=A,Mt.setAnimationLoop(A),A===null?hs.stop():hs.start()},Mt.addEventListener("sessionstart",li),Mt.addEventListener("sessionend",Gu),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(H),H=Mt.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,H,P),p=kt.get(A,_.length),p.init(H),_.push(p),z.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),k.setFromProjectionMatrix(z,jn,H.reversedDepth),N=this.localClippingEnabled,j=bt.init(this.clippingPlanes,N),g=rt.get(A,y.length),g.init(),y.push(g),Mt.enabled===!0&&Mt.isPresenting===!0){let yt=v.xr.getDepthSensingMesh();yt!==null&&Ec(yt,H,-1/0,v.sortObjects)}Ec(A,H,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(mt,xt),tt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,tt&&zt.addToRenderList(g,A),this.info.render.frame++,j===!0&&bt.beginShadows();let et=p.state.shadowsArray;Ot.render(et,A,H),j===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=g.opaque,G=g.transmissive;if(p.setupLights(),H.isArrayCamera){let yt=H.cameras;if(G.length>0)for(let At=0,Bt=yt.length;At<Bt;At++){let Lt=yt[At];Xu(nt,G,A,Lt)}tt&&zt.render(A);for(let At=0,Bt=yt.length;At<Bt;At++){let Lt=yt[At];Wu(g,A,Lt,Lt.viewport)}}else G.length>0&&Xu(nt,G,A,H),tt&&zt.render(A),Wu(g,A,H);P!==null&&T===0&&(ht.updateMultisampleRenderTarget(P),ht.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(v,A,H),Tt.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],j===!0&&bt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ec(A,H,et,nt){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)et=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||k.intersectsSprite(A)){nt&&J.setFromMatrixPosition(A.matrixWorld).applyMatrix4(z);let At=W.update(A),Bt=A.material;Bt.visible&&g.push(A,At,Bt,et,J.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||k.intersectsObject(A))){let At=W.update(A),Bt=A.material;if(nt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),J.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),J.copy(At.boundingSphere.center)),J.applyMatrix4(A.matrixWorld).applyMatrix4(z)),Array.isArray(Bt)){let Lt=At.groups;for(let $t=0,Qt=Lt.length;$t<Qt;$t++){let Xt=Lt[$t],oe=Bt[Xt.materialIndex];oe&&oe.visible&&g.push(A,At,oe,et,J.z,Xt)}}else Bt.visible&&g.push(A,At,Bt,et,J.z,null)}}let yt=A.children;for(let At=0,Bt=yt.length;At<Bt;At++)Ec(yt[At],H,et,nt)}function Wu(A,H,et,nt){let G=A.opaque,yt=A.transmissive,At=A.transparent;p.setupLightsView(et),j===!0&&bt.setGlobalState(v.clippingPlanes,et),nt&&K.viewport(C.copy(nt)),G.length>0&&Wo(G,H,et),yt.length>0&&Wo(yt,H,et),At.length>0&&Wo(At,H,et),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Xu(A,H,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new Ye(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?gn:ni,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let yt=p.state.transmissionRenderTarget[nt.id],At=nt.viewport||C;yt.setSize(At.z*v.transmissionResolutionScale,At.w*v.transmissionResolutionScale);let Bt=v.getRenderTarget(),Lt=v.getActiveCubeFace(),$t=v.getActiveMipmapLevel();v.setRenderTarget(yt),v.getClearColor(Y),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),tt&&zt.render(et);let Qt=v.toneMapping;v.toneMapping=Di;let Xt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),j===!0&&bt.setGlobalState(v.clippingPlanes,nt),Wo(A,et,nt),ht.updateMultisampleRenderTarget(yt),ht.updateRenderTargetMipmap(yt),it.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Me=0,Be=H.length;Me<Be;Me++){let Re=H[Me],Se=Re.object,Yt=Re.geometry,De=Re.material,fe=Re.group;if(De.side===de&&Se.layers.test(nt.layers)){let An=De.side;De.side=$e,De.needsUpdate=!0,qu(Se,et,nt,Yt,De,fe),De.side=An,De.needsUpdate=!0,oe=!0}}oe===!0&&(ht.updateMultisampleRenderTarget(yt),ht.updateRenderTargetMipmap(yt))}v.setRenderTarget(Bt,Lt,$t),v.setClearColor(Y,O),Xt!==void 0&&(nt.viewport=Xt),v.toneMapping=Qt}function Wo(A,H,et){let nt=H.isScene===!0?H.overrideMaterial:null;for(let G=0,yt=A.length;G<yt;G++){let At=A[G],Bt=At.object,Lt=At.geometry,$t=At.group,Qt=At.material;Qt.allowOverride===!0&&nt!==null&&(Qt=nt),Bt.layers.test(et.layers)&&qu(Bt,H,et,Lt,Qt,$t)}}function qu(A,H,et,nt,G,yt){A.onBeforeRender(v,H,et,nt,G,yt),A.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(v,H,et,nt,A,yt),G.transparent===!0&&G.side===de&&G.forceSinglePass===!1?(G.side=$e,G.needsUpdate=!0,v.renderBufferDirect(et,H,nt,G,A,yt),G.side=Ci,G.needsUpdate=!0,v.renderBufferDirect(et,H,nt,G,A,yt),G.side=de):v.renderBufferDirect(et,H,nt,G,A,yt),A.onAfterRender(v,H,et,nt,G,yt)}function Xo(A,H,et){H.isScene!==!0&&(H=X);let nt=ft.get(A),G=p.state.lights,yt=p.state.shadowsArray,At=G.state.version,Bt=st.getParameters(A,G.state,yt,H,et),Lt=st.getProgramCacheKey(Bt),$t=nt.programs;nt.environment=A.isMeshStandardMaterial?H.environment:null,nt.fog=H.fog,nt.envMap=(A.isMeshStandardMaterial?Vt:Dt).get(A.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,$t===void 0&&(A.addEventListener("dispose",dt),$t=new Map,nt.programs=$t);let Qt=$t.get(Lt);if(Qt!==void 0){if(nt.currentProgram===Qt&&nt.lightsStateVersion===At)return $u(A,Bt),Qt}else Bt.uniforms=st.getUniforms(A),A.onBeforeCompile(Bt,v),Qt=st.acquireProgram(Bt,Lt),$t.set(Lt,Qt),nt.uniforms=Bt.uniforms;let Xt=nt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xt.clippingPlanes=bt.uniform),$u(A,Bt),nt.needsLights=l0(A),nt.lightsStateVersion=At,nt.needsLights&&(Xt.ambientLightColor.value=G.state.ambient,Xt.lightProbe.value=G.state.probe,Xt.directionalLights.value=G.state.directional,Xt.directionalLightShadows.value=G.state.directionalShadow,Xt.spotLights.value=G.state.spot,Xt.spotLightShadows.value=G.state.spotShadow,Xt.rectAreaLights.value=G.state.rectArea,Xt.ltc_1.value=G.state.rectAreaLTC1,Xt.ltc_2.value=G.state.rectAreaLTC2,Xt.pointLights.value=G.state.point,Xt.pointLightShadows.value=G.state.pointShadow,Xt.hemisphereLights.value=G.state.hemi,Xt.directionalShadowMap.value=G.state.directionalShadowMap,Xt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Xt.spotShadowMap.value=G.state.spotShadowMap,Xt.spotLightMatrix.value=G.state.spotLightMatrix,Xt.spotLightMap.value=G.state.spotLightMap,Xt.pointShadowMap.value=G.state.pointShadowMap,Xt.pointShadowMatrix.value=G.state.pointShadowMatrix),nt.currentProgram=Qt,nt.uniformsList=null,Qt}function Yu(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=_r.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function $u(A,H){let et=ft.get(A);et.outputColorSpace=H.outputColorSpace,et.batching=H.batching,et.batchingColor=H.batchingColor,et.instancing=H.instancing,et.instancingColor=H.instancingColor,et.instancingMorph=H.instancingMorph,et.skinning=H.skinning,et.morphTargets=H.morphTargets,et.morphNormals=H.morphNormals,et.morphColors=H.morphColors,et.morphTargetsCount=H.morphTargetsCount,et.numClippingPlanes=H.numClippingPlanes,et.numIntersection=H.numClipIntersection,et.vertexAlphas=H.vertexAlphas,et.vertexTangents=H.vertexTangents,et.toneMapping=H.toneMapping}function o0(A,H,et,nt,G){H.isScene!==!0&&(H=X),ht.resetTextureUnits();let yt=H.fog,At=nt.isMeshStandardMaterial?H.environment:null,Bt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ys,Lt=(nt.isMeshStandardMaterial?Vt:Dt).get(nt.envMap||At),$t=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Qt=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Xt=!!et.morphAttributes.position,oe=!!et.morphAttributes.normal,Me=!!et.morphAttributes.color,Be=Di;nt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Be=v.toneMapping);let Re=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Se=Re!==void 0?Re.length:0,Yt=ft.get(nt),De=p.state.lights;if(j===!0&&(N===!0||A!==b)){let fn=A===b&&nt.id===M;bt.setState(nt,A,fn)}let fe=!1;nt.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==De.state.version||Yt.outputColorSpace!==Bt||G.isBatchedMesh&&Yt.batching===!1||!G.isBatchedMesh&&Yt.batching===!0||G.isBatchedMesh&&Yt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Yt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Yt.instancing===!1||!G.isInstancedMesh&&Yt.instancing===!0||G.isSkinnedMesh&&Yt.skinning===!1||!G.isSkinnedMesh&&Yt.skinning===!0||G.isInstancedMesh&&Yt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Yt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Yt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Yt.instancingMorph===!1&&G.morphTexture!==null||Yt.envMap!==Lt||nt.fog===!0&&Yt.fog!==yt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==bt.numPlanes||Yt.numIntersection!==bt.numIntersection)||Yt.vertexAlphas!==$t||Yt.vertexTangents!==Qt||Yt.morphTargets!==Xt||Yt.morphNormals!==oe||Yt.morphColors!==Me||Yt.toneMapping!==Be||Yt.morphTargetsCount!==Se)&&(fe=!0):(fe=!0,Yt.__version=nt.version);let An=Yt.currentProgram;fe===!0&&(An=Xo(nt,H,G));let Vs=!1,Rn=!1,Br=!1,Ue=An.getUniforms(),On=Yt.uniforms;if(K.useProgram(An.program)&&(Vs=!0,Rn=!0,Br=!0),nt.id!==M&&(M=nt.id,Rn=!0),Vs||b!==A){K.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ue.setValue(R,"projectionMatrix",A.projectionMatrix),Ue.setValue(R,"viewMatrix",A.matrixWorldInverse);let _n=Ue.map.cameraPosition;_n!==void 0&&_n.setValue(R,D.setFromMatrixPosition(A.matrixWorld)),Q.logarithmicDepthBuffer&&Ue.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ue.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Rn=!0,Br=!0)}if(G.isSkinnedMesh){Ue.setOptional(R,G,"bindMatrix"),Ue.setOptional(R,G,"bindMatrixInverse");let fn=G.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ue.setValue(R,"boneTexture",fn.boneTexture,ht))}G.isBatchedMesh&&(Ue.setOptional(R,G,"batchingTexture"),Ue.setValue(R,"batchingTexture",G._matricesTexture,ht),Ue.setOptional(R,G,"batchingIdTexture"),Ue.setValue(R,"batchingIdTexture",G._indirectTexture,ht),Ue.setOptional(R,G,"batchingColorTexture"),G._colorsTexture!==null&&Ue.setValue(R,"batchingColorTexture",G._colorsTexture,ht));let zn=et.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&vt.update(G,et,An),(Rn||Yt.receiveShadow!==G.receiveShadow)&&(Yt.receiveShadow=G.receiveShadow,Ue.setValue(R,"receiveShadow",G.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(On.envMap.value=Lt,On.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&H.environment!==null&&(On.envMapIntensity.value=H.environmentIntensity),Rn&&(Ue.setValue(R,"toneMappingExposure",v.toneMappingExposure),Yt.needsLights&&a0(On,Br),yt&&nt.fog===!0&&pt.refreshFogUniforms(On,yt),pt.refreshMaterialUniforms(On,nt,q,at,p.state.transmissionRenderTarget[A.id]),_r.upload(R,Yu(Yt),On,ht)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(_r.upload(R,Yu(Yt),On,ht),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ue.setValue(R,"center",G.center),Ue.setValue(R,"modelViewMatrix",G.modelViewMatrix),Ue.setValue(R,"normalMatrix",G.normalMatrix),Ue.setValue(R,"modelMatrix",G.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let fn=nt.uniformsGroups;for(let _n=0,Sc=fn.length;_n<Sc;_n++){let us=fn[_n];se.update(us,An),se.bind(us,An)}}return An}function a0(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function l0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,H,et){let nt=ft.get(A);nt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),ft.get(A.texture).__webglTexture=H,ft.get(A.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:et,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let et=ft.get(A);et.__webglFramebuffer=H,et.__useDefaultFramebuffer=H===void 0};let c0=R.createFramebuffer();this.setRenderTarget=function(A,H=0,et=0){P=A,E=H,T=et;let nt=!0,G=null,yt=!1,At=!1;if(A){let Lt=ft.get(A);if(Lt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(R.FRAMEBUFFER,null),nt=!1;else if(Lt.__webglFramebuffer===void 0)ht.setupRenderTarget(A);else if(Lt.__hasExternalTextures)ht.rebindTextures(A,ft.get(A.texture).__webglTexture,ft.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xt=A.depthTexture;if(Lt.__boundDepthTexture!==Xt){if(Xt!==null&&ft.has(Xt)&&(A.width!==Xt.image.width||A.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(A)}}let $t=A.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(At=!0);let Qt=ft.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qt[H])?G=Qt[H][et]:G=Qt[H],yt=!0):A.samples>0&&ht.useMultisampledRTT(A)===!1?G=ft.get(A).__webglMultisampledFramebuffer:Array.isArray(Qt)?G=Qt[et]:G=Qt,C.copy(A.viewport),U.copy(A.scissor),B=A.scissorTest}else C.copy(Et).multiplyScalar(q).floor(),U.copy(Ft).multiplyScalar(q).floor(),B=Zt;if(et!==0&&(G=c0),K.bindFramebuffer(R.FRAMEBUFFER,G)&&nt&&K.drawBuffers(A,G),K.viewport(C),K.scissor(U),K.setScissorTest(B),yt){let Lt=ft.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+H,Lt.__webglTexture,et)}else if(At){let Lt=H;for(let $t=0;$t<A.textures.length;$t++){let Qt=ft.get(A.textures[$t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+$t,Qt.__webglTexture,et,Lt)}}else if(A!==null&&et!==0){let Lt=ft.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Lt.__webglTexture,et)}M=-1},this.readRenderTargetPixels=function(A,H,et,nt,G,yt,At,Bt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt){K.bindFramebuffer(R.FRAMEBUFFER,Lt);try{let $t=A.textures[Bt],Qt=$t.format,Xt=$t.type;if(!Q.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-nt&&et>=0&&et<=A.height-G&&(A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Bt),R.readPixels(H,et,nt,G,Gt.convert(Qt),Gt.convert(Xt),yt))}finally{let $t=P!==null?ft.get(P).__webglFramebuffer:null;K.bindFramebuffer(R.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(A,H,et,nt,G,yt,At,Bt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt)if(H>=0&&H<=A.width-nt&&et>=0&&et<=A.height-G){K.bindFramebuffer(R.FRAMEBUFFER,Lt);let $t=A.textures[Bt],Qt=$t.format,Xt=$t.type;if(!Q.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,oe),R.bufferData(R.PIXEL_PACK_BUFFER,yt.byteLength,R.STREAM_READ),A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Bt),R.readPixels(H,et,nt,G,Gt.convert(Qt),Gt.convert(Xt),0);let Me=P!==null?ft.get(P).__webglFramebuffer:null;K.bindFramebuffer(R.FRAMEBUFFER,Me);let Be=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await cf(R,Be,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,oe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,yt),R.deleteBuffer(oe),R.deleteSync(Be),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,et=0){let nt=Math.pow(2,-et),G=Math.floor(A.image.width*nt),yt=Math.floor(A.image.height*nt),At=H!==null?H.x:0,Bt=H!==null?H.y:0;ht.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,et,0,0,At,Bt,G,yt),K.unbindTexture()};let h0=R.createFramebuffer(),u0=R.createFramebuffer();this.copyTextureToTexture=function(A,H,et=null,nt=null,G=0,yt=null){yt===null&&(G!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=G,G=0):yt=0);let At,Bt,Lt,$t,Qt,Xt,oe,Me,Be,Re=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(et!==null)At=et.max.x-et.min.x,Bt=et.max.y-et.min.y,Lt=et.isBox3?et.max.z-et.min.z:1,$t=et.min.x,Qt=et.min.y,Xt=et.isBox3?et.min.z:0;else{let zn=Math.pow(2,-G);At=Math.floor(Re.width*zn),Bt=Math.floor(Re.height*zn),A.isDataArrayTexture?Lt=Re.depth:A.isData3DTexture?Lt=Math.floor(Re.depth*zn):Lt=1,$t=0,Qt=0,Xt=0}nt!==null?(oe=nt.x,Me=nt.y,Be=nt.z):(oe=0,Me=0,Be=0);let Se=Gt.convert(H.format),Yt=Gt.convert(H.type),De;H.isData3DTexture?(ht.setTexture3D(H,0),De=R.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ht.setTexture2DArray(H,0),De=R.TEXTURE_2D_ARRAY):(ht.setTexture2D(H,0),De=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,H.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,H.unpackAlignment);let fe=R.getParameter(R.UNPACK_ROW_LENGTH),An=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Vs=R.getParameter(R.UNPACK_SKIP_PIXELS),Rn=R.getParameter(R.UNPACK_SKIP_ROWS),Br=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Re.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Re.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,$t),R.pixelStorei(R.UNPACK_SKIP_ROWS,Qt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Xt);let Ue=A.isDataArrayTexture||A.isData3DTexture,On=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let zn=ft.get(A),fn=ft.get(H),_n=ft.get(zn.__renderTarget),Sc=ft.get(fn.__renderTarget);K.bindFramebuffer(R.READ_FRAMEBUFFER,_n.__webglFramebuffer),K.bindFramebuffer(R.DRAW_FRAMEBUFFER,Sc.__webglFramebuffer);for(let us=0;us<Lt;us++)Ue&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ft.get(A).__webglTexture,G,Xt+us),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ft.get(H).__webglTexture,yt,Be+us)),R.blitFramebuffer($t,Qt,At,Bt,oe,Me,At,Bt,R.DEPTH_BUFFER_BIT,R.NEAREST);K.bindFramebuffer(R.READ_FRAMEBUFFER,null),K.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||ft.has(A)){let zn=ft.get(A),fn=ft.get(H);K.bindFramebuffer(R.READ_FRAMEBUFFER,h0),K.bindFramebuffer(R.DRAW_FRAMEBUFFER,u0);for(let _n=0;_n<Lt;_n++)Ue?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,zn.__webglTexture,G,Xt+_n):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,zn.__webglTexture,G),On?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,fn.__webglTexture,yt,Be+_n):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,fn.__webglTexture,yt),G!==0?R.blitFramebuffer($t,Qt,At,Bt,oe,Me,At,Bt,R.COLOR_BUFFER_BIT,R.NEAREST):On?R.copyTexSubImage3D(De,yt,oe,Me,Be+_n,$t,Qt,At,Bt):R.copyTexSubImage2D(De,yt,oe,Me,$t,Qt,At,Bt);K.bindFramebuffer(R.READ_FRAMEBUFFER,null),K.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else On?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(De,yt,oe,Me,Be,At,Bt,Lt,Se,Yt,Re.data):H.isCompressedArrayTexture?R.compressedTexSubImage3D(De,yt,oe,Me,Be,At,Bt,Lt,Se,Re.data):R.texSubImage3D(De,yt,oe,Me,Be,At,Bt,Lt,Se,Yt,Re):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,yt,oe,Me,At,Bt,Se,Yt,Re.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,yt,oe,Me,Re.width,Re.height,Se,Re.data):R.texSubImage2D(R.TEXTURE_2D,yt,oe,Me,At,Bt,Se,Yt,Re);R.pixelStorei(R.UNPACK_ROW_LENGTH,fe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,An),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Vs),R.pixelStorei(R.UNPACK_SKIP_ROWS,Rn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Br),yt===0&&H.generateMipmaps&&R.generateMipmap(De),K.unbindTexture()},this.initRenderTarget=function(A){ft.get(A).__webglFramebuffer===void 0&&ht.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ht.setTextureCube(A,0):A.isData3DTexture?ht.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ht.setTexture2DArray(A,0):ht.setTexture2D(A,0),K.unbindTexture()},this.resetState=function(){E=0,T=0,P=null,K.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};function Fs(i,t){let e=[];for(let n=0;n<t;n++){let s=[];for(let r=0;r<i;r++)s.push(r===0||n===0||r===i-1||n===t-1?"W":"#");e.push(s)}return e}function Wt(i,t,e,n,s,r){for(let o=e;o<=s;o++)for(let a=t;a<=n;a++)i[o][a]=r}function Bs(i,t){for(let[e,n,s]of t)i[s][n]=e}function e_(){let i=Fs(34,26);return Wt(i,1,15,13,24,"."),Wt(i,5,4,7,14,"."),Wt(i,5,1,32,3,"."),Wt(i,22,5,32,13,";"),Wt(i,10,5,19,13,","),Wt(i,25,9,27,11,"G"),Bs(i,[["D",25,4],["D",26,4],["d",14,4],["d",15,4],["S",6,22],["Q",9,17],["Q",10,17],["Q",11,17],["B",2,19],["B",2,22],["P",1,15],["P",13,15],["P",13,24],["C",11,21],["C",11,22],["C",11,23],["n",10,18],["N",14,2],["N",24,2],["n",6,10],["Y",18,3],["T",31,3],["I",7,5],["P",32,1],["H",20,1],["X",29,9],["M",32,6],["M",32,12],["n",30,11],["b",11,6],["b",11,10],["b",18,6],["b",18,10],["n",13,8],["V",12,13],["N",4,18]]),{id:1,title:"The Skier",patient:"Sven",age:34,feature:"cast",story:"Skied straight into a ski-lift pylon. His leg cast is the size of a canoe.",dest:"X-Ray",floors:[{grid:i,labels:[[25.5,4,"X-Ray","Radiology"],[14.5,4,"Ward 3",""],[6,15,"Main corridor",""]]}],start:{x:6,z:22,h:0,floor:0},goalFloor:0,gags:[],skin:[.98,.83,.74],hint:!0}}function n_(){let i=Fs(46,32);return Wt(i,1,22,10,30,","),Wt(i,12,1,14,30,"."),Wt(i,12,1,44,3,"."),Wt(i,12,14,44,16,"."),Wt(i,42,1,44,30,"."),Wt(i,12,28,44,30,"."),Wt(i,16,5,26,12,","),Wt(i,30,18,40,26,";"),Wt(i,16,18,27,26,","),Wt(i,34,21,36,23,"G"),Bs(i,[["d",11,25],["d",11,26],["D",12,9],["D",13,9],["D",14,9],["D",28,14],["D",28,15],["D",28,16],["D",30,1],["D",30,2],["D",30,3],["d",20,13],["d",21,13],["d",22,13],["D",34,17],["D",35,17],["d",20,17],["d",21,17],["d",21,27],["d",22,27],["S",5,26],["b",2,23],["b",2,28],["b",8,23],["n",4,23],["I",3,25],["P",10,30],["A",21,6],["c",18,8],["c",19,8],["c",23,8],["c",24,8],["c",18,10],["c",19,10],["c",23,10],["c",24,10],["g",17,9],["g",25,9],["g",18,11],["g",24,11],["g",20,6],["g",22,6],["P",16,5],["P",26,5],["k",18,20],["k",22,20],["k",25,20],["k",18,24],["k",22,24],["k",25,23],["n",19,21],["n",23,23],["N",20,22],["V",27,18],["N",13,20],["N",13,6],["N",18,15],["N",25,15],["N",33,15],["N",40,15],["n",31,14],["Y",24,16],["T",38,16],["H",16,14],["P",44,14],["N",30,29],["N",43,20],["K",36,2],["P",12,1],["I",41,14],["E",38,22],["M",40,18],["M",40,26],["n",37,24],["B",26,16],["B",32,14]]),{id:2,title:"The Hot Dog Champion",patient:"Barry",age:51,feature:"belly",story:"Won the county hot-dog contest. Then the belly won. It wobbles with every bump.",dest:"Endoscopy",floors:[{grid:i,labels:[[13,9,"West wing",""],[21,13,"Chapel","wedding today"],[34.5,17,"Endoscopy","Gastro"],[21,17,"Canteen",""],[11,25.5,"Ward 5",""],[28,15,"Clinics",""],[30,2,"North wing",""]]}],start:{x:5,z:26,h:90,floor:0},goalFloor:0,gags:[{x:21,z:15,floor:0}],skin:[.95,.78,.68]}}function i_(){let i=Fs(40,28),t=Fs(40,28);return Wt(i,3,24,36,26,"."),Wt(i,18,20,20,23,"."),Wt(i,14,16,24,19,"."),Wt(i,18,12,20,14,"L"),Wt(i,3,12,15,21,","),Wt(i,23,8,36,13,","),Wt(i,25,15,36,22,";"),Bs(i,[["l",18,15],["l",19,15],["l",20,15],["d",16,20],["d",17,20],["d",9,22],["d",10,22],["d",9,23],["d",10,23],["d",30,23],["d",31,23],["d",25,18],["d",25,19],["S",34,25],["C",5,13],["C",6,13],["C",7,13],["C",5,16],["C",6,16],["C",7,16],["C",11,13],["C",12,13],["n",6,14],["n",12,17],["Q",13,20],["b",27,16],["b",31,16],["b",35,16],["n",29,19],["I",28,17],["M",36,21],["B",14,18],["B",24,18],["P",14,16],["P",24,16],["n",22,17],["V",24,19],["N",26,25],["N",12,25],["Y",22,24],["H",5,26],["T",36,24],["P",3,24],["N",19,21],["I",33,26]]),Wt(t,18,12,20,14,"L"),Wt(t,14,7,24,10,"."),Wt(t,18,4,20,6,"."),Wt(t,2,1,37,3,"."),Wt(t,3,5,12,12,";"),Wt(t,5,7,7,9,"G"),Wt(t,26,5,37,12,","),Wt(t,26,15,37,25,","),Wt(t,2,15,15,25,","),Bs(t,[["l",18,11],["l",19,11],["l",20,11],["D",6,4],["D",7,4],["D",30,4],["D",31,4],["D",12,1],["D",12,2],["D",12,3],["E",9,8],["M",3,11],["M",12,6],["n",10,10],["b",4,11],["b",28,6],["b",33,6],["n",30,9],["I",34,9],["P",37,1],["B",14,9],["B",24,9],["P",14,7],["P",24,7],["n",16,8],["N",22,2],["N",8,2],["N",30,2],["T",2,3],["K",16,3],["Y",15,1],["H",26,3]]),{id:3,title:"The Beehive",patient:"Rosa",age:78,feature:"hair",story:"Fainted at her hair appointment. The beehive is a metre tall and it is not coming down.",dest:"Cardiology",floors:[{grid:i,labels:[[19,15,"Lifts","all floors"],[16.5,20,"Outpatients",""],[30.5,23,"A&E","emergency"],[25,18.5,"Bays 1\u20136",""]]},{grid:t,labels:[[19,11,"Floor 2",""],[6.5,4,"Cardiology","heart centre"],[30.5,4,"Maternity",""],[12,2,"West wing",""]]}],start:{x:34,z:25,h:270,floor:0},goalFloor:1,gags:[],skin:[.96,.82,.74],lift:{x0:18,z0:12,x1:20,z1:14,doors:[{floor:0,side:"S"},{floor:1,side:"N"}]}}}function s_(){let i=Fs(48,30);return Wt(i,1,1,40,3,"."),Wt(i,38,1,40,14,"."),Wt(i,8,12,40,14,"."),Wt(i,18,8,28,18,","),Wt(i,8,12,10,27,"."),Wt(i,8,25,46,27,"."),Wt(i,36,17,46,23,";"),Wt(i,40,19,42,21,"G"),Wt(i,12,17,16,23,","),Wt(i,30,4,36,10,";"),Wt(i,2,5,16,10,","),Bs(i,[["S",3,2],["D",20,1],["D",20,2],["D",20,3],["D",38,8],["D",39,8],["D",40,8],["D",22,25],["D",22,26],["D",22,27],["D",40,24],["D",41,24],["d",33,3],["d",34,3],["d",9,4],["d",10,4],["d",11,17],["d",11,18],["k",20,9],["k",24,9],["k",27,10],["k",20,17],["k",24,17],["k",27,16],["n",21,10],["n",25,16],["N",23,11],["N",21,16],["N",26,13],["V",28,8],["V",18,18],["P",18,8],["P",28,18],["N",10,2],["N",28,2],["N",34,2],["Y",15,2],["Y",39,11],["K",24,3],["H",36,1],["T",30,14],["N",34,13],["N",13,13],["Y",9,20],["N",9,16],["N",15,26],["N",28,26],["N",36,26],["K",32,25],["I",44,25],["P",46,25],["n",42,26],["E",44,20],["M",46,18],["n",38,22],["I",38,18],["b",4,6],["b",8,6],["b",12,6],["n",6,8],["M",32,5],["n",33,8],["P",1,1],["B",6,3]]),{id:4,title:"The DIY Thumb",patient:"Hank",age:45,feature:"thumb",story:"Missed the nail. Hit the thumb. The thumb is now the size of a pineapple and it throbs.",dest:"Hand Surgery",floors:[{grid:i,labels:[[20,2,"East wing",""],[39,8,"Canteen","this way"],[22,26,"Surgery",""],[40.5,24,"Hand Surgery","plastics"],[33.5,3,"Pharmacy",""],[9.5,4,"Ward 7",""]]}],start:{x:3,z:2,h:90,floor:0},goalFloor:0,gags:[{x:23,z:13,floor:0}],skin:[.88,.7,.58]}}function r_(){let i=Fs(52,28),t=Fs(52,28);return Wt(i,2,8,18,26,"."),Wt(i,19,14,32,16,"."),Wt(i,34,14,36,16,"L"),Wt(i,20,18,31,25,","),Wt(i,22,4,32,11,";"),Bs(i,[["l",33,14],["l",33,15],["l",33,16],["S",9,24],["Q",12,18],["Q",13,18],["Q",14,18],["n",13,17],["P",2,8],["P",18,8],["P",2,26],["P",18,26],["B",3,12],["B",3,16],["B",3,20],["B",17,22],["V",18,12],["N",6,14],["N",10,10],["N",15,22],["n",5,20],["n",12,13],["n",16,11],["H",7,18],["I",15,15],["N",24,15],["N",29,15],["Y",21,16],["d",25,17],["d",26,17],["d",27,13],["d",28,13],["C",22,20],["C",23,20],["C",24,20],["n",28,22],["b",24,6],["b",29,6],["n",26,9]]),Wt(t,37,14,48,16,"."),Wt(t,34,14,36,16,"L"),Wt(t,46,1,48,16,"."),Wt(t,14,1,48,3,"."),Wt(t,18,5,38,12,","),Wt(t,27,7,29,9,"G"),Wt(t,2,5,13,12,","),Wt(t,37,18,50,25,","),Bs(t,[["l",37,14],["l",37,15],["l",37,16],["D",46,8],["D",47,8],["D",48,8],["D",27,4],["D",28,4],["D",29,4],["D",14,1],["D",14,2],["D",14,3],["A",28,6],["c",22,8],["c",23,8],["c",24,8],["c",32,8],["c",33,8],["c",34,8],["c",22,10],["c",23,10],["c",24,10],["c",32,10],["c",33,10],["c",34,10],["g",21,9],["g",25,9],["g",31,9],["g",35,9],["g",22,11],["g",34,11],["g",26,6],["g",30,6],["g",19,6],["g",37,6],["P",18,5],["P",38,5],["P",18,12],["P",38,12],["N",42,15],["N",47,5],["N",40,2],["N",32,2],["N",22,2],["Y",44,14],["T",48,12],["K",36,3],["H",47,1],["n",40,16],["d",42,17],["d",43,17],["b",39,20],["b",44,20],["n",46,23],["I",40,23]]),{id:5,title:"The Groom",patient:"Kevin",age:29,feature:"nose",story:"Broke his nose at his own stag do. The wedding starts in two minutes, upstairs in the hospital chapel.",dest:"Chapel",floors:[{grid:i,labels:[[33,15,"Lifts","chapel floor 2"],[26.5,17,"Clinic",""],[27.5,13,"Imaging",""]]},{grid:t,labels:[[37,15,"Floor 2",""],[47,8,"North wing",""],[28,4,"Chapel","wedding 12:00"],[14,2,"West wing",""],[42.5,17,"Ward 9",""]]}],start:{x:9,z:24,h:0,floor:0},goalFloor:1,gags:[{x:47,z:10,floor:1}],skin:[.92,.76,.64],lift:{x0:34,z0:14,x1:36,z1:16,doors:[{floor:0,side:"W"},{floor:1,side:"E"}]}}}var es=[e_(),n_(),i_(),s_(),r_()],Sn=i=>i==="#"||i==="W",Wf=new Set([".",",",";","D","d","L","l","S","G"]);function $h(i,t,e){let n=i[e][t];if(n==="."||n===","||n===";")return n;if(n==="G")return";";if(n==="L")return"L";let s={".":0,",":0,";":0};for(let a=1;a<=2;a++)for(let l=-a;l<=a;l++)for(let c=-a;c<=a;c++){let u=i[e+l]?.[t+c];u in s?s[u]++:u==="G"&&s[";"]++}let r=".",o=-1;for(let a in s)s[a]>o&&(o=s[a],r=a);return r}function Pe(i=1){let t=i>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var Lo=new Uint8Array(512);{let i=Pe(1337),t=[...Array(256).keys()];for(let e=255;e>0;e--){let n=i()*(e+1)|0;[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)Lo[e]=t[e&255]}var $l=i=>i*i*(3-2*i);function o_(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=(f,m)=>Lo[Lo[f&255]+m&255]/255,a=$l(s),l=$l(r),c=o(e,n),u=o(e+1,n),h=o(e,n+1),d=o(e+1,n+1);return c+(u-c)*a+(h-c)*l+(c-u-h+d)*a*l}function nn(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=x=>(x%e+e)%e,l=(x,g)=>Lo[Lo[a(x)]+a(g)&255]/255,c=$l(r),u=$l(o),h=l(n,s),d=l(n+1,s),f=l(n,s+1),m=l(n+1,s+1);return h+(d-h)*c+(f-h)*u+(h-d-f+m)*c*u}function ii(i,t,e=4,n=0){let s=0,r=.5,o=1,a=0;for(let l=0;l<e;l++)s+=r*(n?nn(i*o,t*o,n*o):o_(i*o,t*o)),a+=r,r*=.5,o*=2;return s/a}var ye=(i,t,e)=>i<t?t:i>e?e:i,a_=(i,t,e)=>i+(t-i)*e,wn=(i,t,e,n)=>a_(i,t,1-Math.exp(-e*n)),ns=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};var xi=typeof document<"u",Yf=8;function $f(i){Yf=i}function Wn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function is(i,t=!0,e=!0){let n=new Ln(i);return t&&(n.colorSpace=ge),e&&(n.wrapS=n.wrapT=Mn),n.anisotropy=Yf,n.generateMipmaps=!0,n.minFilter=pi,n}function Xn(){let i=new sn;return i.wrapS=i.wrapT=Mn,i}function qn(i,t,e,n=2){if(!xi)return{map:Xn(),normalMap:Xn(),roughnessMap:Xn()};let s=Wn(i,t),r=Wn(i,t),o=Wn(i,t),a=s.getContext("2d").createImageData(i,t),l=r.getContext("2d").createImageData(i,t),c=o.getContext("2d").createImageData(i,t),u=new Float32Array(i*t);for(let h=0;h<t;h++)for(let d=0;d<i;d++){let f=e(d/i,h/t,d,h),m=h*i+d;a.data[m*4]=f[0],a.data[m*4+1]=f[1],a.data[m*4+2]=f[2],a.data[m*4+3]=255,u[m]=f[3];let x=ye(f[4],0,1)*255;c.data[m*4]=x,c.data[m*4+1]=x,c.data[m*4+2]=x,c.data[m*4+3]=255}for(let h=0;h<t;h++)for(let d=0;d<i;d++){let f=u[h*i+(d-1+i)%i],m=u[h*i+(d+1)%i],x=u[(h-1+t)%t*i+d],g=u[(h+1)%t*i+d],p=(f-m)*n,y=(x-g)*n,_=1,v=Math.hypot(p,y,_),S=(h*i+d)*4;l.data[S]=(p/v*.5+.5)*255,l.data[S+1]=(y/v*.5+.5)*255,l.data[S+2]=(_/v*.5+.5)*255,l.data[S+3]=255}return s.getContext("2d").putImageData(a,0,0),r.getContext("2d").putImageData(l,0,0),o.getContext("2d").putImageData(c,0,0),{map:is(s),normalMap:is(r,!1),roughnessMap:is(o,!1)}}function Zl(i=[214,222,214],t=3){let e=Pe(t),n=768,s=4,r=new Map,o=[];for(let u=0;u<2600;u++)o.push([e()*n,e()*n,.6+e()*1.8,e()]);let a=new Float32Array(n*n);for(let[u,h,d,f]of o){let m=Math.floor(u-d),x=Math.ceil(u+d),g=Math.floor(h-d),p=Math.ceil(h+d);for(let y=g;y<=p;y++)for(let _=m;_<=x;_++)Math.hypot(_-u,y-h)<d&&(a[(y+n)%n*n+(_+n)%n]=f<.55?-1:f<.85?1:2)}let l=[];for(let u=0;u<s*s;u++)l.push((e()-.5)*7);let c=n/s;return qn(n,n,(u,h,d,f)=>{let m=Math.floor(d/c),x=Math.floor(f/c),g=d-m*c,p=f-x*c,_=Math.min(g,p,c-1-g,c-1-p)<1.2?1:0,v=ii(u*6,h*6,4,6),S=nn(u*40,h*40,40),E=i[0]+l[x*s+m]+(v-.5)*14+(S-.5)*5,T=E,P=i[1]+(E-i[0]),M=i[2]+(E-i[0]),b=a[f*n+d];b===-1?(T-=55,P-=50,M-=48):b===1?(T+=22,P+=24,M+=24):b===2&&(T-=20,P+=5,M+=18);let C=1,U=.16+v*.12+(nn(u*3,h*3,3)>.62?.12:0);return _&&(T*=.72,P*=.74,M*=.74,C=.2,U=.7),[ye(T,0,255),ye(P,0,255),ye(M,0,255),C,U]},3)}function Zf(i=5){let t=Pe(i),e=768,n=12,s=e/n,r=[],o=[];for(let a=0;a<n;a++)r.push(t()*e),o.push((t()-.5)*26);return qn(e,e,(a,l,c,u)=>{let h=Math.floor(u/s),d=u-h*s,f=(c+r[h])%e,m=Math.floor(f/(e/2)),x=f%(e/2),g=ii(a*2+m*3.1,l*60+h,4),p=Math.sin(g*18+x*.01)*.5+.5,y=168+o[h]+(m?10:-6)+p*18-g*20,_=y,v=y*.74,S=y*.52,E=1,T=.32+g*.15;return(d<1.3||x<1.3)&&(_*=.55,v*=.55,S*=.55,E=.3,T=.8),[_,v,S,E,T]},2)}function Do(i=[126,186,176],t=[238,234,224],e=7){let n=Pe(e),s=512,r=683,o=[];for(let a=0;a<26;a++)o.push([n()*s,r*(.7+n()*.25),6+n()*40,1+n()*3,n()]);return qn(s,r,(a,l,c,u)=>{let h=(1-l)*3.2,d=ii(a*8,l*10,4,8),f=nn(a*120,l*160,120),m,x=.62+f*.15,g=.5+f*.15;h<.12?(m=[70,84,82],x=.35,g=.6):h<1.02?(m=i.slice(),x=.45+f*.1,h>.99&&(m=m.map(T=>T*.8))):h<1.06?(m=[250,248,240],x=.3,g=.8):m=t.slice();let p=(d-.5)*10,y=m[0]+p,_=m[1]+p,v=m[2]+p;for(let[T,P,M,b,C]of o){let U=Math.abs(c-T),B=Math.abs(u-P);if(U<M&&B<b){let Y=(1-U/M)*.35*(C>.5?1:.5);y-=60*Y,_-=60*Y,v-=55*Y}}let S=Math.min(1,h/.25)*.15+.85,E=Math.min(1,(3.2-h)/.3)*.12+.88;return[y*S*E,_*S*E,v*S*E,g,x]},1.5)}function Jf(i=9){return qn(512,512,(n,s,r,o)=>{let a=r%256,l=o%256,c=Math.min(a,l,255-a,255-l),u=nn(n*90,s*90,90),d=236+(ii(n*4,s*4,3,4)-.5)*8-(u<.22?30:0),f=u<.22?.4:.7,m=.9;return c<3&&(d=205,f=.2,m=.4),[d,d,d-3,f,m]},2)}function Kf(i=[168,198,224]){return qn(256,256,(e,n,s,r)=>{let o=s%16-8,a=r%16-8,l=Math.max(Math.abs(o),Math.abs(a)),c=Math.sin(s*1.6)*Math.sin(r*1.6)*.5+.5,u=l<4?.15:1,h=nn(e*16,n*16,16),d=.78+u*.2+c*.06+(h-.5)*.08;return[i[0]*d,i[1]*d,i[2]*d,u*.7+c*.3,.95]},3)}function Qf(){return qn(512,512,(e,n)=>{let s=nn(e*150,n*150,150),r=nn(e*230+7,n*230+3,230),o=Math.pow(Math.max(0,s-.62)/.38,2)+.6*Math.pow(Math.max(0,r-.7)/.3,2),a=nn(e*400+11,n*400,400),l=ii(e*6,n*6,4,6),c=ii(e*14+5,n*14+9,3,14),u=Math.max(0,nn(e*60+3,n*60+1,60)-.82)*4,h=250-o*10-u*14+(l-.5)*6,d=244-o*16-(c-.45)*30-u*26+(l-.5)*8,f=240-o*16-(c-.45)*26-u*32+(l-.5)*8;return[h,d,f,-o*.9+a*.18+l*.25,.8+o*.2-(l-.5)*.12]},1.6)}function jf(){return qn(256,256*2,(t,e)=>{let n=ii(t*3,e*40,4),s=Math.sin(n*20)*.5+.5,r=150+s*25-n*30;return[r,r*.72,r*.5,s,.45]},1)}function tp(){return qn(256,256,(t,e)=>{let n=ii(t*10,e*10,4,10),s=nn(t*64,e*64,64);return[70+n*40+s*20,120+n*50+s*25,50+n*20,s,.9]},2)}function ep(i,{bg:t="#14507a",fg:e="#ffffff",arrow:n="",w:s=1024,h:r=256,accent:o="#f2c230"}={}){if(!xi)return{tex:Xn(),aspect:s/r};let a=Wn(s,r),l=a.getContext("2d");l.fillStyle=t,l.fillRect(0,0,s,r),l.fillStyle=o,l.fillRect(0,r-r*.07,s,r*.07),l.fillStyle=e,l.textBaseline="middle";let c=Array.isArray(i)?i:[i],u=n?r*.62:0,h=r*.18;n==="left"&&(Xf(l,h,r/2,u,-1),h+=u+r*.1);let d=c.length>1?r*.34:r*.48;return l.font=`600 ${d}px "Inter Tight", "Helvetica Neue", Arial, sans-serif`,c.forEach((m,x)=>{l.globalAlpha=x?.82:1,l.font=`${x?500:650} ${x?d*.7:d}px "Inter Tight", Arial, sans-serif`,l.fillText(m,h,r/2+(c.length>1?x?d*.62:-d*.42:0))}),l.globalAlpha=1,n==="right"&&Xf(l,s-r*.18-u,r/2,u,1),n==="up"&&l_(l,s-r*.18-u,r/2,u),{tex:is(a,!0,!1),aspect:s/r}}function Xf(i,t,e,n,s){i.save(),i.translate(t+n/2,e),i.scale(s,1),i.beginPath(),i.moveTo(-n/2,-n*.12),i.lineTo(n*.05,-n*.12),i.lineTo(n*.05,-n*.4),i.lineTo(n/2,0),i.lineTo(n*.05,n*.4),i.lineTo(n*.05,n*.12),i.lineTo(-n/2,n*.12),i.closePath(),i.fill(),i.restore()}function l_(i,t,e,n){i.save(),i.translate(t+n/2,e),i.rotate(-Math.PI/2),i.beginPath(),i.moveTo(-n/2,-n*.12),i.lineTo(n*.05,-n*.12),i.lineTo(n*.05,-n*.4),i.lineTo(n/2,0),i.lineTo(n*.05,n*.4),i.lineTo(n*.05,n*.12),i.lineTo(-n/2,n*.12),i.closePath(),i.fill(),i.restore()}var qf=[["Wash your hands","for 20 seconds","#e9f2f7","#1f6f8b","hands"],["Walk, don\u2019t run","corridors are shared","#fff3d6","#c2571a","walk"],["Stay hydrated","water is free on every floor","#e7f6ec","#2c8a4b","drop"],["Smile","it\u2019s good for your heart","#fde8ea","#c23b52","heart"],["Visiting hours","10:00 \u2013 20:00","#eef0fa","#3b4aa8","clock"]];function np(i){if(!xi)return Xn();let[t,e,n,s,r]=qf[i%qf.length],o=Wn(256,360),a=o.getContext("2d");if(a.fillStyle="#fafafa",a.fillRect(0,0,256,360),a.fillStyle=n,a.fillRect(10,10,236,340),a.fillStyle=s,a.strokeStyle=s,a.lineWidth=10,a.lineCap="round",a.save(),a.translate(128,130),r==="heart")a.beginPath(),a.moveTo(0,40),a.bezierCurveTo(-90,-20,-40,-90,0,-40),a.bezierCurveTo(40,-90,90,-20,0,40),a.fill();else if(r==="drop")a.beginPath(),a.moveTo(0,-70),a.quadraticCurveTo(55,0,45,25),a.arc(0,25,45,0,Math.PI),a.quadraticCurveTo(-55,0,0,-70),a.fill();else if(r==="clock")a.beginPath(),a.arc(0,0,60,0,Math.PI*2),a.stroke(),a.beginPath(),a.moveTo(0,0),a.lineTo(0,-40),a.moveTo(0,0),a.lineTo(28,10),a.stroke();else if(r==="walk")a.beginPath(),a.arc(0,-60,14,0,7),a.fill(),a.beginPath(),a.moveTo(0,-40),a.lineTo(-6,10),a.lineTo(-30,60),a.moveTo(-6,10),a.lineTo(22,60),a.moveTo(-3,-30),a.lineTo(-35,-5),a.moveTo(-3,-30),a.lineTo(30,-10),a.stroke();else{for(let l=-1;l<=1;l+=2)a.beginPath(),a.ellipse(l*30,0,26,50,l*.3,0,7),a.fill();a.fillStyle="#9fd3e8";for(let l=0;l<6;l++)a.beginPath(),a.arc(-60+l*24,-70+l%2*14,7,0,7),a.fill()}return a.restore(),a.fillStyle=s,a.textAlign="center",a.font='700 30px "Inter Tight", Arial',a.fillText(t,128,262),a.globalAlpha=.75,a.font='500 18px "Inter Tight", Arial',a.fillText(e,128,296),is(o,!0,!1)}function ip(){if(!xi)return Xn();let i=Wn(128,128),t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(.5,"rgba(0,0,0,0.25)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),is(i,!1,!1)}function sp(){if(!xi)return Xn();let i=Wn(64,80),t=i.getContext("2d");t.fillStyle="#fbfbf7",t.fillRect(0,0,64,80),t.fillStyle="#9aa3ad";for(let e=0;e<9;e++)t.fillRect(8,10+e*7,30+e*13%18,2);return t.fillStyle="#2a6fb0",t.fillRect(8,4,24,3),is(i,!0,!1)}function rp(){if(!xi)return Xn();let i=Wn(16,16),t=i.getContext("2d");return t.fillStyle="#fff",t.fillRect(0,0,16,16),is(i,!0,!1)}function Zh(i,t){let e=i*374761393+t*668265263|0;return e=(e^e>>>13)*1274126177|0,((e^e>>>16)>>>0)/4294967295}function Jl(i,{print:t=null,printCol:e=[40,70,120],grain:n=1,seed:s=1}={}){return qn(256,256,(o,a,l,c)=>{let u=l&1^c&1?1:0,h=Zh(l+s*31,c)*.5+u*.5,d=nn(o*64,a*8,64)*.5+nn(o*8,a*64,8)*.5,f=ii(o*4,a*4,3,4),m=.93+(h-.5)*.06*n+(d-.5)*.05+(f-.5)*.06,x=i;if(t==="gown"){let g=l%32,p=c%32,y=(c/32|0)%2*16,_=Math.abs((l+y)%32-16),v=Math.abs(p-16),S=_+v;if(S<5){let E=S<3?1:.5;x=[i[0]+(e[0]-i[0])*E,i[1]+(e[1]-i[1])*E,i[2]+(e[2]-i[2])*E]}g===0&&p===0&&(x=x.map(E=>E*.9))}return[x[0]*m,x[1]*m,x[2]*m,h*.35+d*.25+f*.4,.88+(h-.5)*.08]},.9)}function op(i=3){return qn(512,128,(n,s,r,o)=>{let a=nn(n*180,s*3,180),l=nn(n*60,s*2,60),c=Zh(r,7),u=.72+a*.3+l*.18+(c-.5)*.12;return[255*Math.min(1,u),255*Math.min(1,u),255*Math.min(1,u),a*.6+l*.4,.42+(1-a)*.25]},2.2)}function ap(i){if(!xi)return Xn();let t=128,e=Wn(t,t),n=e.getContext("2d"),s="#"+i.toString(16).padStart(6,"0"),r=Pe(i),o=t/2,a=t*.26,l=n.createRadialGradient(o,o,a*1.05,o,o,t*.5);l.addColorStop(0,"#f7f4ef"),l.addColorStop(.6,"#f1e9e3"),l.addColorStop(1,"#e9dbd5"),n.fillStyle=l,n.fillRect(0,0,t,t);for(let h=0;h<14;h++){let d=r()*6.283;n.strokeStyle="rgba(200,90,90,0.18)",n.lineWidth=.7,n.beginPath(),n.moveTo(o+Math.cos(d)*t*.5,o+Math.sin(d)*t*.5),n.quadraticCurveTo(o+Math.cos(d+.2)*a*1.8,o+Math.sin(d+.2)*a*1.8,o+Math.cos(d)*a*1.25,o+Math.sin(d)*a*1.25),n.stroke()}n.fillStyle=s,n.beginPath(),n.arc(o,o,a,0,7),n.fill();for(let h=0;h<160;h++){let d=r()*6.283;n.strokeStyle=`rgba(${r()<.5?"255,240,210":"0,0,0"},${.1+r()*.15})`,n.lineWidth=1,n.beginPath(),n.moveTo(o+Math.cos(d)*a*.35,o+Math.sin(d)*a*.35),n.lineTo(o+Math.cos(d)*a*.95,o+Math.sin(d)*a*.95),n.stroke()}let c=n.createRadialGradient(o,o,a*.75,o,o,a*1.05);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(.7,"rgba(10,10,10,0.55)"),c.addColorStop(1,"rgba(244,241,236,0)"),n.fillStyle=c,n.beginPath(),n.arc(o,o,a*1.05,0,7),n.fill(),n.fillStyle="#080808",n.beginPath(),n.arc(o,o,a*.36,0,7),n.fill();let u=new Ln(e);return u.colorSpace=ge,u}function lp(){return qn(256,256,(t,e,n,s)=>{let r=nn(t*32,e*128,32),o=Zh(n,s),a=.9+r*.08+(o-.5)*.04;return[246*a,238*a,224*a,r*.8+o*.2,.95]},1.2)}function Jh(i=1,t=.28){if(!xi)return Xn();let e=256,n=Wn(e,e),s=n.getContext("2d"),r=Pe(i*17+3);for(let a=0;a<260;a++){let l=r()*6.283,c=Math.sqrt(r())*e*.42,u=e/2+Math.cos(l)*c,h=e/2+Math.sin(l)*c,d=10+r()*12,f=d*.45,m=r()*6.283,x=22+r()*26+(1-c/(e*.42))*-8;s.save(),s.translate(u,h),s.rotate(m),s.fillStyle=`hsl(${(t+(r()-.5)*.05)*360},${45+r()*20}%,${x}%)`,s.beginPath(),s.moveTo(0,-d),s.quadraticCurveTo(f,0,0,d),s.quadraticCurveTo(-f,0,0,-d),s.fill(),s.restore()}let o=new Ln(n);return o.colorSpace=ge,o.generateMipmaps=!0,o}function cp(){return qn(128,256,(e,n)=>{let s=ii(e*6,n*1.5,4,6),r=nn(e*24,n*4,24),o=.55+s*.35+r*.15;return[110*o,92*o,76*o,s*.5+r*.5,.95]},3)}function hp(i=11){if(!xi)return Xn();let t=128,e=512,n=Wn(t,e),s=n.getContext("2d"),r=Pe(i);s.clearRect(0,0,t,e);for(let c=0;c<260;c++){let u=r()*t,h=e*(.45+r()*.55),d=(r()-.5)*6,f=150+r()*105,m=.6+r()*1.3;s.strokeStyle=`rgba(${f},${f},${f},${.55+r()*.45})`,s.lineWidth=m,s.beginPath();for(let x=0;x<=24;x++){let g=x/24,p=g*h,y=u+Math.sin(g*3+c)*d*g;x?s.lineTo(y,p):s.moveTo(y,p)}s.stroke()}let o=s.getImageData(0,0,t,e),a=o.data;for(let c=0;c<e;c++){let u=c/e,h=u<.8?1:Math.max(0,1-(u-.8)/.2);for(let d=0;d<t;d++)a[(c*t+d)*4+3]*=h}s.putImageData(o,0,0);let l=new Ln(n);return l.colorSpace=ge,l.wrapS=Mn,l.anisotropy=4,l.flipY=!1,l}function Kh(i=5){if(!xi)return Xn();let t=512,e=128,n=Wn(t,e),s=n.getContext("2d"),r=Pe(i);for(let a=0;a<1700;a++){let l=Math.pow(r(),.75),c=l*t,u=1-l*.6;if(r()>u)continue;let h=.8-l*.4,d=e*(.5+(r()-.5)*h),f=l<.15?-1.35+r()*.45:-.28-r()*.22+l*.25,m=14+r()*20,x=150+r()*105;s.strokeStyle=`rgba(${x},${x},${x},${.45+r()*.55})`,s.lineWidth=.9+r()*1.2,s.lineCap="round",s.beginPath(),s.moveTo(c,d),s.quadraticCurveTo(c+Math.cos(f)*m*.6,d+Math.sin(f)*m*.6,c+Math.cos(f)*m,d+Math.sin(f)*m+3),s.stroke()}let o=new Ln(n);return o.colorSpace=ge,o.flipY=!1,o.anisotropy=4,o}var c_=ie.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`float nlRaw = dot( geometryNormal, directLight.direction );
	vec3 wrapW = vec3( 0.3, 0.17, 0.14 );
	vec3 wrapped = clamp( ( vec3( nlRaw ) + wrapW ) / ( 1.0 + wrapW ), 0.0, 1.0 );
	reflectedLight.directDiffuse += wrapped * directLight.color * BRDF_Lambert( material.diffuseColor );`);function up(i){return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_physical_pars_fragment>",c_)},i.customProgramCacheKey=()=>"skin-sss",i}function dp(i=()=>{}){let t={},e=_=>new jt(_),n=Zl([212,220,210],3);i("floors"),t.vinyl=e({...n,roughness:1,metalness:0,normalScale:new ot(.6,.6)});let s=Zl([200,214,222],11);t.clinical=e({...s,roughness:1,normalScale:new ot(.5,.5)});let r=Zf(5);i("wood"),t.woodFloor=e({...r,roughness:1,normalScale:new ot(.7,.7)});let o=Zl([92,96,100],21);t.liftFloor=e({...o,roughness:1,metalness:.2}),t.wallSets=[Do([126,186,176],[240,236,226],7),Do([150,182,214],[238,238,232],8),Do([232,196,140],[244,238,226],9),Do([196,176,210],[242,238,232],10)].map(_=>e({..._,roughness:1,normalScale:new ot(.4,.4)})),i("walls"),t.wall=t.wallSets[0];let a=Jf();t.ceiling=e({...a,roughness:1}),t.panel=e({color:16777215,emissive:16774888,emissiveIntensity:2.2,roughness:.4}),t.panelFrame=e({color:14672870,roughness:.4,metalness:.6}),t.steel=e({color:12173510,roughness:.32,metalness:.9}),t.chrome=e({color:15659765,roughness:.12,metalness:1}),t.darkSteel=e({color:4870744,roughness:.45,metalness:.8}),t.liftSteel=e({color:14278371,roughness:.3,metalness:.55}),t.white=e({color:15921902,roughness:.45}),t.offWhite=e({color:15000282,roughness:.55}),t.rubber=e({color:1908513,roughness:.85}),t.greyPlastic=e({color:9147547,roughness:.5}),t.bluePlastic=e({color:3108789,roughness:.4}),t.yellow=e({color:16106776,roughness:.4}),t.red=e({color:13120043,roughness:.45}),t.green=e({color:3116891,roughness:.5}),t.terracotta=e({color:12084287,roughness:.8}),t.soil=e({color:3877405,roughness:1}),t.leaf=new jt({color:4164154,roughness:.55,side:de}),t.leafDark=new jt({color:2845491,roughness:.6,side:de});let l=jf();t.doorWood=e({...l,roughness:1}),t.woodDark=e({color:7031343,roughness:.5}),t.woodLight=e({color:11831902,roughness:.45}),t.rail=e({color:12884588,roughness:.35}),t.glass=new jt({color:14216437,roughness:.04,metalness:0,transparent:!0,opacity:.16,envMapIntensity:2,depthWrite:!1}),t.doorGlass=new jt({color:13624556,roughness:.05,transparent:!0,opacity:.35,depthWrite:!1}),t.mattress=e({color:2908038,roughness:.6});let c=Kf();t.blanket=e({...c,roughness:1,normalScale:new ot(1.2,1.2)});let u=Jl([244,244,240],{seed:4});t.sheet=e({...u,roughness:1});let h=Jl([176,206,222],{print:"gown",printCol:[52,84,130]});t.gown=e({...h,roughness:1,side:de,normalScale:new ot(.5,.5)}),t.pillow=e({...u,roughness:1,color:16777215});let d=Jl([255,255,255]);t.fabric=_=>e({...d,map:d.map,color:new It().setRGB(_[0]/255,_[1]/255,_[2]/255,ge),roughness:1,side:de,normalScale:new ot(.6,.6)});let f=Qf();t.skinNormal=f.normalMap,t.skin=_=>up(new cn({color:new It().setRGB(_[0],_[1],_[2],ge),roughness:.58,map:f.map,roughnessMap:f.roughnessMap,normalMap:f.normalMap,normalScale:new ot(.3,.3),sheen:.5,sheenRoughness:.6,sheenColor:new It(.9,.35,.3),clearcoat:.08,clearcoatRoughness:.5}));let m=op();t.hair=_=>new cn({color:_,map:m.map,normalMap:m.normalMap,roughnessMap:m.roughnessMap,roughness:.75,sheen:.6,sheenRoughness:.35,sheenColor:new It(_).lerp(new It(16777215),.35),side:de});let x=new Map,g=_=>{let v=_.clone();return v.repeat.set(4.6,2.3),v.needsUpdate=!0,v},p={map:g(f.map),normalMap:g(f.normalMap),roughnessMap:g(f.roughnessMap)};t.skinHead=_=>{if(!x.has(_)){let v=up(_.clone());v.vertexColors=!0,Object.assign(v,p),v.normalScale=new ot(.2,.2),x.set(_,v)}return x.get(_)};let y=new Map;return t.irisMat=_=>{if(!y.has(_)){let v=ap(_);v.wrapS=v.wrapT=ci,v.repeat.set(3.13,1.57),v.offset.set(.5-.5*3.13,.5-.5*1.57),y.set(_,new cn({map:v,color:15130844,roughness:.25,clearcoat:1,clearcoatRoughness:.03}))}return y.get(_)},t.lash=e({color:3022873,roughness:.7,side:de}),t.leather=e({color:2760988,roughness:.38,metalness:.05}),t.lens=new cn({color:16777215,roughness:.02,transmission:0,transparent:!0,opacity:.12,depthWrite:!1}),t.eyeWhite=e({color:16184302,roughness:.15}),t.iris=_=>e({color:_,roughness:.1}),t.pupil=e({color:328965,roughness:.05}),t.lip=e({color:11690330,roughness:.45}),t.cast=e({color:15986662,roughness:.85}),t.bandage=e({...lp(),roughness:1,normalScale:new ot(.8,.8)}),t.grass=e({...tp(),roughness:1}),t.blob=new pn({map:ip(),transparent:!0,depthWrite:!1,color:0,opacity:1}),t.blob.color.set(16777215),t.outsideWall=e({color:14274496,roughness:.85}),t.screen=e({color:659220,emissive:3843288,emissiveIntensity:.9,roughness:.2}),t.flowerW=e({color:16777215,roughness:.6}),t.flowerP=e({color:15902397,roughness:.6}),i("materials"),t}function si(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new pe,c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=fp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let m=fp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function fp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new qe(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<e;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var h_=new Set([...Wf,"N","n"]);function pp(i){let t=i.length,e=i[0].length,n=new Uint8Array(e*t),s=new Float32Array(e*t).fill(1e9),r=[];for(let a=0;a<t;a++)for(let l=0;l<e;l++){let c=a*e+l;n[c]=h_.has(i[a][l])?1:0,n[c]||(s[c]=0,r.push(c))}for(let a=0;a<r.length;a++){let l=r[a],c=l%e,u=l/e|0;for(let[h,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=c+h,m=u+d;if(f<0||m<0||f>=e||m>=t)continue;let x=m*e+f;s[x]>s[l]+1&&(s[x]=s[l]+1,r.push(x))}}function o(a,l,c,u){let h=new Float32Array(e*t).fill(1e9),d=new Int32Array(e*t).fill(-1),f=[],m=l*e+a,x=u*e+c;h[m]=0,f.push([Math.hypot(c-a,u-l),m]);let g=new Uint8Array(e*t);for(;f.length;){let y=0;for(let E=1;E<f.length;E++)f[E][0]<f[y][0]&&(y=E);let[,_]=f[y];if(f[y]=f[f.length-1],f.pop(),g[_])continue;if(g[_]=1,_===x)break;let v=_%e,S=_/e|0;for(let[E,T]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let P=v+E,M=S+T;if(P<0||M<0||P>=e||M>=t)continue;let b=M*e+P;if(!n[b]||E&&T&&(!n[S*e+P]||!n[M*e+v]))continue;let C=Math.hypot(E,T)*(1+2.2/Math.max(1,s[b])**2);h[_]+C<h[b]&&(h[b]=h[_]+C,d[b]=_,f.push([h[b]+Math.hypot(c-P,u-M),b]))}}if(d[x]<0&&m!==x)return null;let p=[];for(let y=x;y>=0&&(p.push([y%e,y/e|0]),y!==m);y=d[y]);return p.reverse()}return{W:e,H:t,pass:n,dist:s,path:o,cleared:(a,l)=>s[l*e+a]}}function Ql(i){if(!i||i.length<3)return i||[];let t=[i[0]];for(let e=1;e<i.length-1;e++){let n=i[e-1],s=i[e],r=i[e+1],o=[s[0]-n[0],s[1]-n[1]],a=[r[0]-s[0],r[1]-s[1]];(o[0]!==a[0]||o[1]!==a[1])&&t.push(s)}return t.push(i[i.length-1]),t}var un=3.2,Qh=2.3,u_=new Set([".",",",";","D","d","L","l","S","G","P","B","V","Q","I","H","T","Y","C","b","k","K","X","E","A","c","g","N","n","M"]),vi=new Set(["D","d","l"]),_i=class{constructor(){this.p=[],this.n=[],this.u=[],this.i=[]}quad(t,e,n,s,r,o,a,l,c){let u=this.p.length/3;for(let h of[t,e,n,s])this.p.push(h[0],h[1],h[2]);for(let h=0;h<4;h++)this.n.push(r[0],r[1],r[2]);for(let h of[o,a,l,c])this.u.push(h[0],h[1]);this.i.push(u,u+1,u+2,u,u+2,u+3)}geo(){if(!this.p.length)return null;let t=new pe;return t.setAttribute("position",new Nt(this.p,3)),t.setAttribute("normal",new Nt(this.n,3)),t.setAttribute("uv",new Nt(this.u,2)),t.setIndex(this.i),t}};function mp(i,t,e,n={}){let s=i.floors[t].grid,r=s.length,o=s[0].length,a=new Rt;a.name="floor"+t;let l=(k,j)=>k<0||j<0||k>=o||j>=r?"W":s[j][k],c=(k,j)=>u_.has(l(k,j)),u=(k,j)=>Sn(l(k,j)),h=pp(s),d=1.2,f={".":new _i,",":new _i,";":new _i,L:new _i},m=new _i,x=2.4;for(let k=0;k<r;k++)for(let j=0;j<o;j++){if(!c(j,k))continue;let N=$h(s,j,k),z=f[N]||f["."],D=j*d,J=D+d,X=k*d,tt=X+d;z.quad([D,0,tt],[J,0,tt],[J,0,X],[D,0,X],[0,1,0],[D/x,-tt/x],[J/x,-tt/x],[J/x,-X/x],[D/x,-X/x]),vi.has(l(j,k))||m.quad([D,un,X],[J,un,X],[J,un,tt],[D,un,tt],[0,-1,0],[D/x,X/x],[J/x,X/x],[J/x,tt/x],[D/x,tt/x])}let g=[],p={".":e.vinyl,",":e.woodFloor,";":e.clinical,L:e.liftFloor};for(let k in f){let j=f[k].geo();if(!j)continue;let N=new V(j,p[k]);N.receiveShadow=!0,N.userData.isFloor=!0,a.add(N),g.push(N)}let y=m.geo();if(y){let k=new V(y,e.ceiling);k.receiveShadow=!0,a.add(k)}let _=e.wallSets[(i.id-1)%e.wallSets.length],v=e.wallSets[i.id%e.wallSets.length],S=new Map,E=k=>(S.has(k)||S.set(k,new _i),S.get(k)),T=[],P=[],M=new _i,b=new _i,C=[],U=[{dx:0,dz:-1,n:[0,0,-1],seg:(k,j)=>[[(k+1)*d,j*d],[k*d,j*d]]},{dx:0,dz:1,n:[0,0,1],seg:(k,j)=>[[k*d,(j+1)*d],[(k+1)*d,(j+1)*d]]},{dx:-1,dz:0,n:[-1,0,0],seg:(k,j)=>[[k*d,j*d],[k*d,(j+1)*d]]},{dx:1,dz:0,n:[1,0,0],seg:(k,j)=>[[(k+1)*d,(j+1)*d],[(k+1)*d,j*d]]}],B=(k,j,N,z,D,J,X,tt)=>k.quad([j[0],z,j[1]],[N[0],z,N[1]],[N[0],D,N[1]],[j[0],D,j[1]],J,[X,z/un],[tt,z/un],[tt,D/un],[X,D/un]);for(let k=0;k<r;k++)for(let j=0;j<o;j++){let N=l(j,k);if(Sn(N))for(let z of U){let D=j+z.dx,J=k+z.dz;if(!c(D,J))continue;let X=l(D,J),[tt,lt]=z.seg(j,k),R=z.dx===0?[tt[0],lt[0]]:[tt[1],lt[1]],Z=R[0]/2.4,it=R[1]/2.4,Q=$h(s,D,J),K=Q==="."?_:Q===";"?e.wallSets[1]:v;X==="L"&&(K=e.liftSteel);let ut=N==="W"&&!vi.has(X)&&X!=="L"&&(j+k)%5!==0,ft=E(K);if(ut){B(ft,tt,lt,0,.9,z.n,Z,it),B(ft,tt,lt,2.75,un,z.n,Z,it);let ht=z.n[0]*.02,Dt=z.n[2]*.02;M.quad([tt[0]-ht,.9,tt[1]-Dt],[lt[0]-ht,.9,lt[1]-Dt],[lt[0]-ht,2.75,lt[1]-Dt],[tt[0]-ht,2.75,tt[1]-Dt],z.n,[0,0],[1,0],[1,1],[0,1]);let Vt=(tt[0]+lt[0])/2,I=(tt[1]+lt[1])/2,w=z.dx===0?0:Math.PI/2;P.push([Vt+z.n[0]*.06,.88,I+z.n[2]*.06,w]),T.push([tt[0]+z.n[0]*.02,tt[1]+z.n[2]*.02,w]),T.push([Vt+z.n[0]*.02,I+z.n[2]*.02,w,1])}else if(B(ft,tt,lt,0,un,z.n,Z,it),X!=="L"&&!vi.has(X)&&(Q==="."||Q===";")){let Dt=[tt[0]+z.n[0]*.06,tt[1]+z.n[2]*.06],Vt=[lt[0]+z.n[0]*.06,lt[1]+z.n[2]*.06];b.quad([Dt[0],.86,Dt[1]],[Vt[0],.86,Vt[1]],[Vt[0],.96,Vt[1]],[Dt[0],.96,Dt[1]],z.n,[0,0],[1,0],[1,1],[0,1]),b.quad([Dt[0],.96,Dt[1]],[Vt[0],.96,Vt[1]],[lt[0],.96,lt[1]],[tt[0],.96,tt[1]],[0,1,0],[0,0],[1,0],[1,1],[0,1]),b.quad([tt[0],.86,tt[1]],[lt[0],.86,lt[1]],[Vt[0],.86,Vt[1]],[Dt[0],.86,Dt[1]],[0,-1,0],[0,0],[1,0],[1,1],[0,1]),(j+k)%2===0&&C.push([(tt[0]+lt[0])/2+z.n[0]*.03,(tt[1]+lt[1])/2+z.n[2]*.03])}}}let Y=E(_),O=[];for(let k=0;k<r;k++)for(let j=0;j<o;j++){let N=l(j,k);if(!vi.has(N))continue;let z=(u(j-1,k)||vi.has(l(j-1,k)))&&(u(j+1,k)||vi.has(l(j+1,k)));O.push({x:j,z:k,ch:N,axisZ:z});let D=j*d,J=D+d,X=k*d,tt=X+d,lt=N==="l"?2.4:Qh;Y.quad([D,lt,X],[J,lt,X],[J,lt,tt],[D,lt,tt],[0,-1,0],[0,.72],[.5,.72],[.5,.75],[0,.75]),z?(B(Y,[J,X],[D,X],lt,un,[0,0,-1],J/2.4,D/2.4),B(Y,[D,tt],[J,tt],lt,un,[0,0,1],D/2.4,J/2.4)):(B(Y,[D,X],[D,tt],lt,un,[-1,0,0],X/2.4,tt/2.4),B(Y,[J,tt],[J,X],lt,un,[1,0,0],tt/2.4,X/2.4))}for(let[k,j]of S){let N=j.geo();if(!N)continue;let z=new V(N,k);z.castShadow=!0,z.receiveShadow=!0,a.add(z)}let $=M.geo();if($){let k=new V($,e.glass);k.renderOrder=2,k.userData.noReflect=!1,a.add(k)}let at=b.geo();if(at){let k=new V(at,e.rail);k.castShadow=!0,k.receiveShadow=!0,a.add(k)}if(T.length){let k=new _e(.07,1.9,.08);k.translate(0,1.825,0);let j=new ln(k,e.white,T.length),N=new Ae;T.forEach((J,X)=>{N.position.set(J[0],0,J[1]),N.rotation.set(0,J[2],0),N.updateMatrix(),j.setMatrixAt(X,N.matrix)}),j.castShadow=!0,a.add(j);let z=new _e(d,.05,.16),D=new ln(z,e.white,P.length);P.forEach((J,X)=>{N.position.set(J[0],J[1],J[2]),N.rotation.set(0,J[3],0),N.updateMatrix(),D.setMatrixAt(X,N.matrix)}),D.receiveShadow=!0,a.add(D)}if(C.length){let k=new en(.015,.015,.1,6),j=new ln(k,e.steel,C.length),N=new Ae;C.forEach((z,D)=>{N.position.set(z[0],.84,z[1]),N.updateMatrix(),j.setMatrixAt(D,N.matrix)}),a.add(j)}let q=[];for(let k of O){if(k.ch==="l")continue;let j=(k.x+.5)*d,N=(k.z+.5)*d;k.axisZ?(u(k.x-1,k.z)&&q.push([k.x*d,N,0]),u(k.x+1,k.z)&&q.push([(k.x+1)*d,N,0])):(u(k.x,k.z-1)&&q.push([j,k.z*d,1]),u(k.x,k.z+1)&&q.push([j,(k.z+1)*d,1]))}if(q.length){let k=new _e(.08,Qh,d+.04);k.translate(0,Qh/2,0);let j=new ln(k,e.steel,q.length),N=new Ae;q.forEach((z,D)=>{N.position.set(z[0],0,z[1]),N.rotation.set(0,z[2]?Math.PI/2:0,0),N.updateMatrix(),j.setMatrixAt(D,N.matrix)}),j.castShadow=!0,a.add(j)}let mt=[],xt=new Set;for(let k of O){if(k.ch!=="D"||xt.has(k.x+","+k.z))continue;let j=[k];xt.add(k.x+","+k.z);let N=k.axisZ?1:0,z=k.axisZ?0:1;for(let tt=1;;tt++){let lt=O.find(R=>R.x===k.x+N*tt&&R.z===k.z+z*tt&&R.ch==="D");if(!lt)break;j.push(lt),xt.add(lt.x+","+lt.z)}let D=k.axisZ?k.x*d:k.z*d,J=k.axisZ?(k.x+j.length)*d:(k.z+j.length)*d,X=k.axisZ?(k.z+.5)*d:(k.x+.5)*d;mt.push(d_(e,k.axisZ,D,J,X,a))}let Et=[];{let k=O.filter(j=>j.ch==="l");if(k.length){let j=k[0],N=j.axisZ,z=k.map(tt=>N?tt.x:tt.z),D=Math.min(...z)*d,J=(Math.max(...z)+1)*d,X=N?(j.z+.5)*d:(j.x+.5)*d;Et.push(f_(e,N,D,J,X,a))}}let Ft=[];for(let k=0;k<r;k++)for(let j=0;j<o;j++){let N=l(j,k);if(!c(j,k)||vi.has(N))continue;if(N==="L"){j===Math.floor((i.lift?.x0+i.lift?.x1)/2)&&k===Math.floor((i.lift?.z0+i.lift?.z1)/2)&&Ft.push([(j+.5)*d,(k+.5)*d,0]);continue}if(h.dist[k*o+j]>=2&&j%3===1&&k%3===1){let D=c(j-2,k)&&c(j+2,k);Ft.push([(j+.5)*d,(k+.5)*d,D?1:0])}}if(Ft.length){let k=new _e(.6,.03,1.2),j=new _e(.68,.02,1.28),N=new ln(k,e.panel,Ft.length),z=new ln(j,e.panelFrame,Ft.length),D=new Ae;Ft.forEach((J,X)=>{D.position.set(J[0],un-.03,J[1]),D.rotation.set(0,J[2]?Math.PI/2:0,0),D.updateMatrix(),N.setMatrixAt(X,D.matrix),D.position.y=un-.01,D.updateMatrix(),z.setMatrixAt(X,D.matrix)}),a.add(N,z)}let Zt=[];for(let[k,j,N,z]of i.floors[t].labels||[]){let D=Math.floor(k),J=Math.floor(j),X=(u(D-1,J)||vi.has(l(D-1,J)))&&(u(D+1,J)||vi.has(l(D+1,J))),tt=gp(e,[N,z].filter(Boolean),X?0:Math.PI/2,"","#1d5f8a"),lt=(vi.has(l(D,J)),0);tt.position.set((k+.5)*d,2.62,(j+.5)*d+lt),a.add(tt),Zt.push(tt)}return{group:a,grid:s,W:o,H:r,nav:h,doors:mt,liftDoors:Et,panels:Ft,signs:Zt,floorMeshes:g,at:l,open:c}}function jl(i,t,e,n){let s=1.2,r=[],o=Ql(e),a=-99;for(let l=1;l<o.length-1;l++){let c=o[l-1],u=o[l],h=o[l+1],d=[Math.sign(u[0]-c[0]),Math.sign(u[1]-c[1])],f=[Math.sign(h[0]-u[0]),Math.sign(h[1]-u[1])];if(Math.abs(d[0])+Math.abs(d[1])!==1||Math.abs(f[0])+Math.abs(f[1])!==1)continue;let m=Math.abs(u[0]-c[0])+Math.abs(u[1]-c[1]);if(m<4)continue;let x=d[0]*f[1]-d[1]*f[0],g=Math.min(3,m-1),p=u[0]-d[0]*g,y=u[1]-d[1]*g;if(Math.hypot(p-a,y)<3)continue;let _=Math.atan2(-d[0],-d[1]),v=gp(t,[n],_,x>0?"right":"left","#14507a",!0);v.position.set((p+.5)*s,2.6,(y+.5)*s),i.group.add(v),r.push(v),a=p}return r}function gp(i,t,e,n,s,r){let o=new Rt,{tex:a,aspect:l}=ep(t,{arrow:n,bg:s}),c=1.5,u=c/l,h=new jt({map:a,roughness:.4,emissive:16777215,emissiveMap:a,emissiveIntensity:.35}),d=new V(new _e(c+.04,u+.04,.04),i.darkSteel);o.add(d);let f=new V(new we(c,u),h);if(f.position.z=.021,o.add(f),!r){let m=new V(new we(c,u),h);m.position.z=-.021,m.rotation.y=Math.PI,o.add(m)}for(let m of[-.6,.6]){let x=new V(new en(.006,.006,.6,4),i.steel);x.position.set(m,u/2+.3,0),o.add(x)}return o.rotation.y=e,o.userData.swing=0,o.userData.swingV=0,o.userData.baseYaw=e,o}function d_(i,t,e,n,s,r){let o=1.2,a=(n-e)/2-.03,l=[];for(let c of[0,1]){let u=new Rt,h=t?c?n:e:s,d=t?s:c?n:e;u.position.set(h,0,d);let f=new Rt,m=c?-1:1,x=2.2,g=new V(new _e(a,x,.045),i.doorWood);g.position.set(m*a/2,x/2+.03,0),g.castShadow=!0;let p=new V(new we(.3,.55),i.doorGlass);p.position.set(m*a*.5,1.5,.024);let y=p.clone();y.position.z=-.024,y.rotation.y=Math.PI;let _=new V(new _e(a*.96,.3,.05),i.steel);_.position.set(m*a/2,.18,0);let v=new V(new _e(.1,.3,.055),i.steel);v.position.set(m*(a-.12),1.1,0),f.add(g,p,y,_,v),t||(f.rotation.y=-Math.PI/2),u.add(f),r.add(u),l.push({hinge:u,side:c,angle:0,w:0,len:a,hx:h,hz:d,dir:c?-1:1})}return{axisZ:t,a0:e,a1:n,line:s,leaves:l,slam:0}}function f_(i,t,e,n,s,r){let o=[],a=(n-e)/2;for(let h of[0,1]){let d=new V(new _e(a,2.4,.06),i.liftSteel);d.castShadow=!0,t||(d.rotation.y=Math.PI/2),r.add(d),o.push({mesh:d,side:h})}let l=new V(new _e(.5,.16,.03),new jt({color:1118481,emissive:16747050,emissiveIntensity:0,roughness:.3})),c=(e+n)/2;t?l.position.set(c,2.75,s):(l.position.set(s,2.75,c),l.rotation.y=Math.PI/2),r.add(l);let u={axisZ:t,a0:e,a1:n,line:s,panels:o,open:0,ind:l};return jh(u,0),u}function jh(i,t){i.open=t;let e=(i.a1-i.a0)/2,n=(i.a0+i.a1)/2;i.panels.forEach(s=>{let r=s.side?1:-1,o=n+r*(e/2+t*e*.95);i.axisZ?s.mesh.position.set(o,1.2,i.line):s.mesh.position.set(i.line,1.2,o)})}var hu={};f0(hu,{arch:()=>lu,bench:()=>tu,box:()=>Pt,cabinet:()=>ru,cafeTable:()=>M_,cleanCart:()=>b_,compact:()=>Fe,cyl:()=>be,desk:()=>iu,disposeTree:()=>Bi,ivPole:()=>g_,plant:()=>p_,poster:()=>S_,rbox:()=>ri,scanner:()=>au,sph:()=>ec,tree:()=>cu,trolley:()=>v_,vending:()=>nu,waitChair:()=>eu,wardBed:()=>su,weddingChair:()=>E_,wetSign:()=>__,wheelchair:()=>x_,xray:()=>ou});var Pt=(i,t,e,n,s=0,r=0,o=0)=>{let a=new V(new _e(i,t,e),n);return a.position.set(s,r,o),a},be=(i,t,e,n,s=0,r=0,o=0,a=16)=>{let l=new V(new en(i,t,e,a),n);return l.position.set(s,r,o),l},ec=(i,t,e=0,n=0,s=0)=>{let r=new V(new he(i,16,12),t);return r.position.set(e,n,s),r};function ri(i,t,e,n,s){let r=new ur,o=-i/2,a=-t/2;n=Math.min(n,i/2,t/2),r.moveTo(o+n,a),r.lineTo(o+i-n,a),r.quadraticCurveTo(o+i,a,o+i,a+n),r.lineTo(o+i,a+t-n),r.quadraticCurveTo(o+i,a+t,o+i-n,a+t),r.lineTo(o+n,a+t),r.quadraticCurveTo(o,a+t,o,a+t-n),r.lineTo(o,a+n),r.quadraticCurveTo(o,a,o+n,a);let l=new yo(r,{depth:e,bevelEnabled:!0,bevelThickness:Math.min(.02,e/3),bevelSize:Math.min(.02,n/2),bevelSegments:2,curveSegments:6});return l.translate(0,0,-e/2),new V(l,s)}function Bi(i){i.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose()})}function Fe(i,t=!0){i.updateMatrixWorld(!0);let e=new Kt().copy(i.matrixWorld).invert(),n=new Map,s=[];i.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.userData.keep){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.attributes.uv||a.setAttribute("uv",new Nt(new Float32Array(a.attributes.position.count*2),2));for(let l of Object.keys(a.attributes))["position","normal","uv"].includes(l)||a.deleteAttribute(l);a.applyMatrix4(new Kt().multiplyMatrices(e,o.matrixWorld)),n.has(o.material)||n.set(o.material,[]),n.get(o.material).push(a)}else o!==i&&o.userData.keep&&s.push(o)});let r=new Rt;r.position.copy(i.position),r.rotation.copy(i.rotation),r.scale.copy(i.scale);for(let[o,a]of n){let l=si(a,!1),c=new V(l,o);c.castShadow=t&&!o.transparent,c.receiveShadow=!0,r.add(c)}for(let o of s)o.removeFromParent(),r.add(o);return r}function xp(i,t,e,n=.04){for(let[s,r]of e){i.add(be(.012,.012,.08,t.steel,s,n+.06,r,6));let o=be(n,n,.03,t.rubber,s,n,r,12);o.rotation.z=Math.PI/2,i.add(o)}}function p_(i,t){let e=Pe(t*7+3),n=new Rt,s=new V(new Li([new ot(0,0),new ot(.17,0),new ot(.22,.45),new ot(.25,.5),new ot(.23,.52),new ot(0,.47)],20),e()<.5?i.terracotta:i.white);n.add(s);let r=be(.21,.21,.02,i.soil,0,.47,0);n.add(r);let o=[],a=22+(e()*10|0);for(let c=0;c<a;c++){let u=.35+e()*.35,h=.1+e()*.08,d=m_(u,h),f=.5+e()*.9,m=e()*Math.PI*2,x=.3+e()*.9;d.rotateX(-x),d.rotateY(m),d.translate(Math.sin(m)*.05,f,Math.cos(m)*.05),o.push(d);let g=new en(.008,.012,f-.45,4);g.translate(0,.45+(f-.45)/2,0),o.push(g.toNonIndexed())}let l=new V(si(o.map(c=>c.index?c.toNonIndexed():c)),e()<.5?i.leaf:i.leafDark);return l.castShadow=!0,n.add(l),n}function m_(i,t){let n=[],s=[],r=[];for(let a=0;a<=6;a++){let l=a/6,c=Math.sin(l*Math.PI)*t*(1-l*.3),u=l*i,h=-l*l*i*.45;for(let d of[-1,0,1])n.push(d*c,h+(d===0?.01:-Math.abs(d)*c*.25),u),r.push((d+1)/2,l)}for(let a=0;a<6;a++)for(let l=0;l<2;l++){let c=a*3+l,u=c+1,h=c+3,d=c+4;s.push(c,h,u,u,h,d)}let o=new pe;return o.setAttribute("position",new Nt(n,3)),o.setAttribute("uv",new Nt(r,2)),o.setIndex(s),o.computeVertexNormals(),o.toNonIndexed()}function tu(i){let t=new Rt;for(let e=0;e<4;e++)t.add(Pt(1.6,.03,.09,i.woodLight,0,.45,-.15+e*.1));for(let e=0;e<3;e++)t.add(Pt(1.6,.08,.025,i.woodLight,0,.6+e*.12,-.23));for(let e of[-.7,.7])t.add(Pt(.04,.45,.4,i.darkSteel,e,.22,0)),t.add(Pt(.04,.4,.04,i.darkSteel,e,.65,-.22));return Fe(t)}function eu(i,t){let e=new Rt,n=t&&t.isMaterial?t:i.bluePlastic,s=ri(.46,.44,.05,.08,n);s.rotation.x=-Math.PI/2,s.position.y=.45,e.add(s);let r=ri(.46,.42,.04,.1,n);r.position.set(0,.7,-.21),r.rotation.x=-.12,e.add(r);for(let[o,a]of[[-.2,-.18],[.2,-.18],[-.2,.18],[.2,.18]])e.add(be(.012,.012,.45,i.chrome,o,.22,a,6));return Fe(e)}function nu(i){let t=new Rt;t.add(Pt(.9,1.85,.75,i.red,0,.925,0));let e=Pt(.62,1.2,.02,new jt({color:547,emissive:16777215,emissiveIntensity:.25,roughness:.1}),-.08,1.15,.38);t.add(e);let n=[15909424,3108789,14240314,3842911,15658734,9064383];for(let s=0;s<5;s++)for(let r=0;r<5;r++)t.add(Pt(.08,.16,.08,new jt({color:n[(s*3+r)%6],roughness:.4}),-.32+r*.12,.7+s*.22,.3));return t.add(Pt(.14,.5,.03,i.darkSteel,.33,1.2,.38)),t.add(Pt(.5,.12,.05,i.darkSteel,-.08,.3,.38)),Fe(t)}function iu(i,t){let e=new Rt;e.add(Pt(t,1.05,.12,i.woodLight,0,.525,.3)),e.add(Pt(t+.05,.04,.35,i.white,0,1.08,.3)),e.add(Pt(t,.03,.7,i.offWhite,0,.74,-.05));for(let n=0;n<Math.max(1,Math.floor(t/1.3));n++){let s=-t/2+.6+n*1.3,r=Pt(.5,.32,.03,i.screen,s,1.02,-.1);r.rotation.y=Math.PI,e.add(r),e.add(Pt(.52,.34,.02,i.rubber,s,1.02,-.085)),e.add(be(.02,.02,.2,i.darkSteel,s,.84,-.06,6))}return Fe(e)}function g_(i){let t=new Rt;t.add(be(.012,.012,1.9,i.chrome,0,1.03,0,8));for(let n=0;n<5;n++){let s=n/5*Math.PI*2,r=Pt(.26,.02,.025,i.chrome,Math.cos(s)*.13,.08,Math.sin(s)*.13);r.rotation.y=-s,t.add(r),t.add(ec(.025,i.rubber,Math.cos(s)*.26,.03,Math.sin(s)*.26))}t.add(Pt(.3,.012,.012,i.chrome,0,1.96,0));let e=new V(new he(.07,12,10),new jt({color:15267071,transparent:!0,opacity:.6,roughness:.1}));return e.scale.set(1,1.6,.5),e.position.set(.12,1.8,0),t.add(e),t.add(be(.003,.003,.6,i.white,.12,1.4,0,4)),Fe(t)}function x_(i){let t=new Rt;for(let e of[-1,1]){let n=new V(new mn(.29,.02,8,32),i.rubber);n.position.set(e*.3,.31,.05),n.rotation.y=Math.PI/2,t.add(n);let s=new V(new mn(.26,.008,6,32),i.chrome);s.position.copy(n.position),s.rotation.y=Math.PI/2,t.add(s);for(let r=0;r<6;r++){let o=Pt(.005,.52,.005,i.chrome,e*.3,.31,.05);o.rotation.x=r/6*Math.PI,t.add(o)}t.add(Pt(.025,.025,.55,i.chrome,e*.22,.48,0)),t.add(Pt(.025,.55,.025,i.chrome,e*.22,.75,-.22)),t.add(Pt(.025,.3,.025,i.chrome,e*.22,.32,.3)),t.add(be(.05,.05,.03,i.rubber,e*.22,.05,.32,10).rotateZ(Math.PI/2)),t.add(Pt(.05,.03,.12,i.rubber,e*.22,1.02,-.28))}return t.add(Pt(.44,.04,.42,new jt({color:2042422,roughness:.8}),0,.5,0)),t.add(Pt(.44,.4,.03,new jt({color:2042422,roughness:.8}),0,.75,-.22)),t.add(Pt(.36,.02,.12,i.darkSteel,0,.12,.36)),Fe(t)}function v_(i,t=0){let e=new Rt,n=t?i.bluePlastic:i.red;e.add(Pt(.7,.85,.5,n,0,.55,0));for(let s=0;s<4;s++)e.add(Pt(.66,.012,.02,i.darkSteel,0,.3+s*.2,.255)),e.add(Pt(.18,.025,.02,i.steel,0,.38+s*.2,.265));return e.add(Pt(.74,.04,.54,i.greyPlastic,0,1,0)),e.add(Pt(.03,.15,.03,i.steel,.32,1.1,-.22)),e.add(Pt(.03,.15,.03,i.steel,-.32,1.1,-.22)),e.add(Pt(.67,.03,.03,i.steel,0,1.17,-.22)),e.add(Pt(.22,.12,.16,i.yellow,-.15,1.08,.05)),e.add(Pt(.12,.08,.2,i.white,.18,1.06,.1)),xp(e,i,[[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]]),Fe(e)}function __(i){let t=new Rt,e=typeof document<"u"?y_():null,n=e?new jt({map:e,roughness:.4}):i.yellow;for(let s of[-1,1]){let r=Pt(.3,.62,.015,n,0,.3,s*.1);r.rotation.x=s*.2,t.add(r)}return t.add(Pt(.06,.05,.06,i.yellow,0,.62,0)),Fe(t)}var Uo;function y_(){if(typeof document>"u")return null;if(Uo)return Uo;let i=document.createElement("canvas");i.width=128,i.height=256;let t=i.getContext("2d");return t.fillStyle="#f5c518",t.fillRect(0,0,128,256),t.fillStyle="#111",t.font="700 20px Arial",t.textAlign="center",t.fillText("CAUTION",64,40),t.font="600 15px Arial",t.fillText("Wet floor",64,228),t.beginPath(),t.moveTo(64,70),t.lineTo(108,150),t.lineTo(20,150),t.closePath(),t.lineWidth=6,t.stroke(),t.beginPath(),t.arc(60,100,7,0,7),t.fill(),t.fillRect(52,110,10,22),t.fillRect(40,132,40,6),Uo=new Ln(i),Uo.colorSpace=ge,Uo}function su(i,t){return t(i,{ward:!0})}function M_(i){let t=new Rt;return t.add(be(.45,.45,.03,i.white,0,.74,0,24)),t.add(be(.03,.03,.72,i.darkSteel,0,.37,0,8)),t.add(be(.25,.25,.02,i.darkSteel,0,.01,0,16)),t.add(be(.04,.035,.1,i.white,.1,.8,.05,10)),t.add(Pt(.18,.02,.12,i.offWhite,-.15,.76,-.1)),Fe(t)}function b_(i){let t=new Rt;t.add(Pt(.8,.08,.5,i.yellow,0,.12,0)),t.add(be(.18,.15,.3,i.blue||i.bluePlastic,-.2,.31,0,16)),t.add(be(.18,.15,.3,i.red,.2,.31,0,16)),t.add(Pt(.04,.9,.04,i.yellow,.38,.6,0)),t.add(Pt(.04,.04,.5,i.yellow,.38,1.05,0));let e=be(.012,.012,1.4,i.woodLight,-.25,.9,.05,6);return e.rotation.z=.25,t.add(e),xp(t,i,[[-.35,-.2],[.35,-.2],[-.35,.2],[.35,.2]],.035),Fe(t)}function ru(i){let t=new Rt;t.add(Pt(1,1.9,.45,i.offWhite,0,.95,0));for(let e of[-.25,.25])t.add(Pt(.46,1,.01,i.doorGlass,e,1.3,.23)),t.add(Pt(.03,.18,.03,i.steel,e+(e<0?.19:-.19),1,.25));for(let e=0;e<3;e++)for(let n=0;n<6;n++)t.add(Pt(.1,.18,.1,n%2?i.white:i.bluePlastic,-.4+n*.16,.95+e*.32,0));return t.add(Pt(.96,.5,.02,i.offWhite,0,.35,.23)),Fe(t)}function ou(i){let t=new Rt;t.add(Pt(.8,.75,2.1,i.offWhite,0,.38,0)),t.add(Pt(.85,.06,2.2,i.white,0,.78,0)),t.add(Pt(.25,2.6,.25,i.white,-.9,1.3,0));let e=Pt(1.1,.22,.3,i.white,-.4,2.05,0);return t.add(e),t.add(Pt(.45,.35,.45,i.greyPlastic,0,1.85,0)),t.add(Pt(.3,.05,.3,i.darkSteel,0,1.66,0)),t.add(Pt(.6,.6,.06,i.offWhite,.55,1.4,-1.6)),Fe(t)}function au(i){let t=new Rt,e=new V(new mn(.75,.32,16,40),i.white);e.position.set(0,1.1,0),e.scale.z=1.4,t.add(e),t.add(Pt(1.9,1,.7,i.white,0,.5,0).translateY(0)),t.add(Pt(.5,.65,2.2,i.offWhite,0,.33,1.2)),t.add(Pt(.55,.05,2.2,i.bluePlastic,0,.68,1.2));let n=new V(new Zi(.5,32),i.darkSteel);return n.position.set(0,1.1,.46),t.add(n),Fe(t)}function E_(i){let t=new Rt,e=i.white;t.add(Pt(.42,.04,.4,e,0,.46,0));for(let[n,s]of[[-.18,-.17],[.18,-.17],[-.18,.17],[.18,.17]])t.add(be(.015,.012,.46,e,n,.23,s,6));for(let n of[-.18,.18])t.add(be(.015,.015,.5,e,n,.72,-.18,6));for(let n=0;n<4;n++)t.add(Pt(.36,.015,.015,e,0,.6+n*.12,-.18));return t.add(ec(.06,i.flowerP,0,.86,-.19)),Fe(t)}function lu(i){let t=new Rt;for(let r of[-1,1])t.add(be(.05,.05,2.2,i.white,r,1.1,0,10));let e=new V(new mn(1,.05,8,24,Math.PI),i.white);e.position.y=2.2,t.add(e);let n=[],s=Pe(42);for(let r=0;r<120;r++){let o=s()*Math.PI,a=r<50,l,c;a?(l=(r%2?1:-1)*1,c=.4+s()*1.8):(l=Math.cos(o)*1,c=2.2+Math.sin(o)*1),n.push([l+(s()-.5)*.12,c+(s()-.5)*.12,(s()-.5)*.12,s()])}for(let[r,o,a,l]of n)t.add(ec(.05+l*.04,l<.45?i.flowerW:l<.75?i.flowerP:i.leaf,r,o,a));return Fe(t)}function S_(i,t){return new V(new we(.5,.7),new jt({map:np(t),roughness:.5}))}function w_(i){if(i._treeMats)return i._treeMats;let t=cp();for(let r of[t.map,t.normalMap,t.roughnessMap])r.wrapS=r.wrapT=Mn;let e=new jt({map:t.map,normalMap:t.normalMap,roughnessMap:t.roughnessMap,roughness:1,normalScale:new ot(1.4,1.4)}),n=[.26,.29,.31].map((r,o)=>new jt({map:Jh(o+2,r),alphaTest:.45,side:de,roughness:.78,color:16777215})),s=[.26,.29,.31].map((r,o)=>new jt({map:Jh(o+11,r),alphaTest:.45,side:de,roughness:.9,color:5662796}));return i._treeMats={barkM:e,leaves:n,inner:s}}var tc=new Map;function cu(i,t){let e=(t%9+9)%9;if(tc.has(e)&&tc.get(e).M===i)return tc.get(e).g.clone();let n=T_(i,e+1);return n.traverse(s=>{s.geometry&&(s.geometry.userData.shared=!0)}),tc.set(e,{M:i,g:n}),n.clone()}function T_(i,t){let e=Pe(t),n=w_(i),s=e()*3|0,r=2.6+e()*2.2,o=(e()-.5)*.25,a=[],l=[],c=[],u=(v,S,E,T,P,M,b,C)=>{let U=new L(v,S,E),B=new L(T,P,M),Y=B.clone().sub(U),O=Y.length(),$=new en(C,b,O,9,3,!0);$.translate(0,O/2,0);let at=$.attributes.uv;for(let q=0;q<at.count;q++)at.setXY(q,at.getX(q)*2,at.getY(q)*O*.8);$.applyQuaternion(new je().setFromUnitVectors(new L(0,1,0),Y.normalize())),$.translate(v,S,E),a.push($)},h=[[0,-.05,0,.26],[o*.3,.5,0,.17],[o*.7,r*.55,o*.2,.14],[o,r,o*.3,.09]];for(let v=0;v<h.length-1;v++)u(h[v][0],h[v][1],h[v][2],h[v+1][0],h[v+1][1],h[v+1][2],h[v][3],h[v+1][3]);let d=[[o,r+.4,o*.3]],f=5+(e()*3|0);for(let v=0;v<f;v++){let S=v/f*Math.PI*2+e()*.6,E=r*(.5+e()*.45),T=1+e()*1,P=.5+e()*.5,M=Math.cos(S)*T,b=Math.sin(S)*T,C=E+T*P;u(o*.7,E,0,M,C,b,.075,.03);let U=S+(e()-.5)*1.2;u(M*.6,E+(C-E)*.6,b*.6,M*.6+Math.cos(U)*.7,C+.35,b*.6+Math.sin(U)*.7,.035,.015),d.push([M,C+.15,b],[M*.6+Math.cos(U)*.7,C+.45,b*.6+Math.sin(U)*.7])}let m=new je,x=new tn;for(let[v,S,E]of d){let T=.75+e()*.45;for(let M=0;M<14;M++){let b=e()*2-1,C=e()*Math.PI*2,U=T*.5*Math.cbrt(e()),B=Math.sqrt(1-b*b),Y=.8+e()*.5,O=new we(Y,Y);x.set((e()-.5)*2.4,e()*Math.PI*2,(e()-.5)*2.4),O.applyQuaternion(m.setFromEuler(x)),O.translate(v+Math.cos(C)*B*U,S+b*U*.8,E+Math.sin(C)*B*U),c.push(O)}let P=22;for(let M=0;M<P;M++){let b=e()*2-1,C=e()*Math.PI*2,U=T*(.55+.45*Math.cbrt(e())),B=Math.sqrt(1-b*b),Y=v+Math.cos(C)*B*U,O=S+b*U*.8,$=E+Math.sin(C)*B*U,at=.75+e()*.55,q=new we(at,at);x.set((e()-.5)*2.4,e()*Math.PI*2,(e()-.5)*2.4),q.applyQuaternion(m.setFromEuler(x)),q.translate(Y,O,$),l.push(q)}}let g=new Rt,p=new V(si(a.map(v=>v.index?v.toNonIndexed():v)),n.barkM);p.castShadow=!0,p.receiveShadow=!0,g.add(p);let y=new V(si(c.map(v=>v.index?v.toNonIndexed():v)),n.inner[s]);y.castShadow=!0,y.receiveShadow=!0,g.add(y);let _=new V(si(l.map(v=>v.index?v.toNonIndexed():v)),n.leaves[s]);return _.castShadow=!0,_.receiveShadow=!0,g.add(_),g}function ue(i,{seg:t=24,pow:e=2,fold:n=null,caps:s=!0,tile:r=.2,arc:o=null}={}){let a=i.length,l=[],c=[],u=[],h=0;for(let y of i)h=Math.max(h,y[1],y[2]);let d=Math.max(1,Math.round(Math.PI*2*h/r)),f=o?o[0]:0,m=o?o[1]:Math.PI*2,x=t+1,g=0;for(let y=0;y<a;y++){let[_,v,S,E=0,T=0]=i[y];y>0&&(g+=Math.hypot(_-i[y-1][0],v-i[y-1][1]));let P=y/(a-1);for(let M=0;M<x;M++){let b=f+(m-f)*M/t,C=Math.cos(b),U=Math.sin(b),B=2/e,Y=Math.sign(C)*Math.pow(Math.abs(C),B),O=Math.sign(U)*Math.pow(Math.abs(U),B),$=n?1+n(b,P,y):1;l.push(T+O*v*$,_,E+Y*S*$),c.push(M/t*d,g/r)}}for(let y=0;y<a-1;y++)for(let _=0;_<t;_++){let v=y*x+_,S=v+1,E=v+x,T=E+1;u.push(v,E,S,S,E,T)}let p=new pe;if(p.setAttribute("position",new Nt(l,3)),p.setAttribute("uv",new Nt(c,2)),p.setIndex(u),i[0][0]<i[a-1][0]){let y=p.index.array;for(let _=0;_<y.length;_+=3){let v=y[_+1];y[_+1]=y[_+2],y[_+2]=v}}return p.computeVertexNormals(),p}var xu=(i,t,e=0,n=0,s=0)=>{let r=new V(i,t);return r.position.set(e,n,s),r};function A_(i){let t=i.attributes.position,e=i.attributes.normal,n=new Map;for(let r=0;r<t.count;r++){let o=`${Math.round(t.getX(r)*1e5)},${Math.round(t.getY(r)*1e5)},${Math.round(t.getZ(r)*1e5)}`,a=n.get(o);a||n.set(o,a=[]),a.push(r)}let s=new L;for(let r of n.values())if(!(r.length<2)){s.set(0,0,0);for(let o of r)s.x+=e.getX(o),s.y+=e.getY(o),s.z+=e.getZ(o);s.normalize();for(let o of r)e.setXYZ(o,s.x,s.y,s.z)}e.needsUpdate=!0}var Ve=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Oi=(i,t,e)=>-Ve(-i,-t,e);function ke(i,t,e,n,s,r,o,a,l){let c=(i-n)/o,u=(t-s)/a,h=(e-r)/l;return(Math.sqrt(c*c+u*u+h*h)-1)*Math.min(o,a,l)}function vp(i,t,e,n,s,r,o,a,l,c,u=2){let h=Math.abs(i-n)/o,d=Math.abs(t-s)/(t>s?a:l),f=Math.abs(e-r)/c;return(Math.pow(Math.pow(h,u)+Math.pow(d,u)+Math.pow(f,u),1/u)-1)*Math.min(o,c)}function ss(i,t,e,n,s,r,o,a,l,c,u,h=1,d=1,f=1){let m=o-n,x=a-s,g=l-r,p=m*m+x*x+g*g,y=Math.max(0,Math.min(1,((i-n)*m+(t-s)*x+(e-r)*g)/p)),_=(i-n-m*y)*h,v=(t-s-x*y)*d,S=(e-r-g*y)*f;return Math.sqrt(_*_+v*v+S*S)-(c+(u-c)*y)}var xn={eyeX:.0312,eyeY:.004,eyeZ:.0742,eyeR:.0118,browY:.021,noseTipY:-.027,noseTipZ:.112,mouthY:-.0545,mouthZ:.0985,earY:-.007,earZ:-.022},R_=[{jaw:1,chin:1,cheek:1,nose:1,brow:1,lip:1},{jaw:1.07,chin:1.12,cheek:.94,nose:1.06,brow:1.1,lip:.92},{jaw:.93,chin:.92,cheek:1.07,nose:.94,brow:.92,lip:1.1}];function Sp(i){let t=i.f,e=i.nq||1,n=i.old,s=R_[i.v||0],r=(t?.92:1)*s.jaw,o=(t?.85:1)*s.chin,a=(t?.55:1)*s.brow,{eyeX:l,eyeY:c}=xn,u=(g,p,y)=>{let S=1+(e-1)*.3,E=g/e,T=.012+(p-.012)/S,P=.083+(y-.083)/e,M=s.nose,b=ss(E,T,P,0,.012,.0835,0,-.019,.0995*M+(1-M)*.096,.0052,.0072,1,1,.82);b=Ve(b,ke(E,T,P,0,-.0262,.1005*(.6+.4*M),.0098,.0092,.0115),.006);for(let C of[-1,1])b=Ve(b,ke(E,T,P,C*.0105,-.0315,.093,.0072,.0068,.0095),.0035);b=Ve(b,ss(E,T,P,0,-.034,.105,0,-.0365,.094,.0032,.003),.003);for(let C of[-1,1])b=Oi(b,-ke(E,T,P,C*.0068,-.0368,.1,.0042,.0022,.0056),.0016);return b*Math.min(e,S*1.1)},h=(g,p,y)=>{let _=Math.abs(g),v=vp(g,p,y,0,.028,-.01,.0745,.084,.088,.096,2.25);v=Ve(v,ke(g,p,y,0,-.036,-.026,.05,.04,.052),.016),v=Ve(v,ke(g,p,y,0,-.064,.006,.046,.032,.052),.016),v=Ve(v,ke(g,p,y,0,.018,.062,.057,.0145+.002*a,.0335+.0015*a),.012),v=Ve(v,ke(g,p,y,0,.042,.022,.06,.058,.066),.014),v=Ve(v,ke(_,p,y,.036,-.04,.03,.018,.024,.03),.016),v=Ve(v,ke(g,p,y,0,-.024,.02,.0655*s.cheek,.045,.069),.014),v=Ve(v,ke(_,p,y,.041,-.012,.053,.023*s.cheek,.0155,.024),.012),v=Ve(v,ke(g,p,y,0,-.052,.038,.034,.03,.0555),.012),v=Ve(v,ke(g,p,y,0,-.083,.067,.0205*o*(t?1:1.08),.0185,.0245*(.85+.15*o)),.012);let S=.041*r,E=-.078+(t?.004:0);v=Ve(v,ss(_,p,y,.014,-.092,.062,S,E,-.008,.0095,.0115*r),.013),v=Ve(v,ss(_,p,y,S,E,-.008,.049,-.028,-.016,.0115*r,.009),.012),v=Ve(v,u(g,p,y),.0045);let T=s.lip;v=Ve(v,ss(_,p,y,0,-.0478,.0915,.019,-.0518,.0865,.0058*T,.0022),.004),v=Ve(v,ss(_,p,y,0,-.0612,.089,.0175,-.0568,.0855,.0068*T*(t?1.08:1),.0024),.004),v=Oi(v,-ke(g,p,y,0,-.0546,.1,.0255,.0011,.0095),.0014),v=Oi(v,-ke(g,p,y,0,-.0705,.0965,.016,.0038,.0055),.004),v=Oi(v,-ss(g,p,y,0,-.038,.097,0,-.045,.098,.0016,.0013,2.2,1,1),.003);for(let P of[-1,1])v=Oi(v,-ke(g,p,y,P*l,c-5e-4,.0935,.0182,.0102,.0172),.0045),v=Oi(v,-ss(g,p,y,P*.0215,-.03,.088,P*.031,-.059,.084,.0013,.0016),n?.0045:.003),v=Oi(v,-ke(g,p,y,P*.026,-.0545,.093,.0035,.0035,.004),.003),v=Oi(v,-ke(g,p,y,P*.067,.03,.034,.011,.024,.026),.012);return v},d=.15,f=(g,p,y)=>{let _=d,v=.0022;for(;_>.02&&h(g*_,p*_,y*_)>0;)_-=v;let S=_,E=Math.min(d,_+v);for(let T=0;T<16;T++){let P=(S+E)/2;h(g*P,p*P,y*P)>0?E=P:S=P}return(S+E)/2},m=(g,p,y)=>{let _=vp(g,p,y,0,.028,-.01,.0745,.084,.088,.096,2.25);_=Ve(_,ke(g,p,y,0,-.036,-.026,.05,.04,.052),.016),_=Ve(_,ke(g,p,y,0,.018,.062,.057,.0145+.002*a,.0335+.0015*a),.012),_=Ve(_,ke(g,p,y,0,.042,.022,.06,.058,.066),.014);for(let v of[-1,1])_=Oi(_,-ke(g,p,y,v*.067,.03,.034,.011,.024,.026),.012);return _};return{F:h,cast:f,castSkull:(g,p,y)=>{let _=.14;for(;_>.02&&m(g*_,p*_,y*_)>0;)_-=.002;let v=_,S=_+.002;for(let E=0;E<14;E++){let T=(v+S)/2;m(g*T,p*T,y*T)>0?S=T:v=T}return(v+S)/2}}}function wp(i,t,e){let n=i*.074,s=t*.112,r=e*(e<0?.105:.1),o=Math.hypot(n,s,r)||1;return[n/o,s/o,r/o]}var uu=new Map;function Tp(i){let t=[i.sex,i.quirk==="nose",i.age>.75,No(i)].join("|");return uu.has(t)||uu.set(t,Sp({f:i.sex==="f",nq:i.quirk==="nose"?1.4:1,old:i.age>.75,v:No(i)})),uu.get(t)}var No=i=>((i.seed??0)%3+3)%3,_p=Sp({f:!1});function Ap(i,t,e,n){let[s,r,o]=wp(i,t,e),a=_p.castSkull(s,r,o)*n,l=.035-.135*Math.min(1,Math.max(0,(o-.72)/.12)),c=Math.min(1,Math.max(0,(n-.955)/.03));return l>-.1&&c>0&&(a=Math.max(a,c*_p.cast(s,r,o)*(n+l))),[s*a,r*a,o*a]}var du=new Map;function C_(i,t,e=[72,96]){let n=i.sex==="f",s=i.age>.75,r=Tp(i),o=new he(1,e[0],e[1]),a=[i.sex,i.quirk==="nose",s,No(i),e].join("|");du.has(a)||du.set(a,new Float32Array(o.attributes.position.count));let l=du.get(a);o.rotateX(Math.PI/2);let c=o.attributes.position,u=new Float32Array(c.count*3),h=o.attributes.uv,{eyeX:d,eyeY:f}=xn,m=(x,g,p)=>{let y=Math.min(1,Math.max(0,(p-x)/(g-x)));return y*y*(3-2*y)};for(let x=0;x<c.count;x++){let g=c.getX(x),p=c.getY(x),y=c.getZ(x),_=Math.acos(Math.max(-1,Math.min(1,y))),v=Math.PI*(.5*(_/Math.PI)+.5*Math.pow(_/Math.PI,1.6)),S=Math.hypot(g,p);if(S>1e-9){let N=Math.sin(v)/S;g*=N,p*=N}y=Math.cos(v);let[E,T,P]=wp(g,p,y),M=l[x];M>0||(l[x]=M=r.cast(E,T,P));let b=E*M,C=T*M,U=P*M;c.setXYZ(x,b*t,C*t,U*t);let B=m(.02,.07,U),Y=Math.abs(b),O=0;for(let N of[-1,1]){let z=(b-N*d)/.019,D=(C-f)/.012,J=Math.sqrt(z*z+D*D);O+=.55*Math.exp(-Math.pow((J-1.05)/.32,2))*B*(C>f?1:.6),O+=.25*Math.exp(-((b-N*.032)**2/25e-5+(C-.0125)**2/1e-5))*B,O+=.45*Math.exp(-((b-N*.026)**2/4e-5+(C+.0545)**2/3e-5))*B;let X=Math.exp(-(((b-N*(.0215+.0095*(-.03-C)/.029))/.0035)**2))*m(-.064,-.05,C)*m(-.024,-.034,C)*B;O+=X*(s?.6:.35)}O+=.8*Math.exp(-((b/.012)**2+((C+.0375)/.0035)**2))*B;for(let N of[-1,1])O+=1.2*Math.exp(-(((b-N*.0068)/.004)**2+((C+.0368)/.0025)**2))*B;O+=.7*Math.exp(-((b/.024)**2+((C+.0546)/.0014)**2))*B,O+=.3*Math.exp(-((b/.016)**2+((C+.0705)/.004)**2))*B,O+=.35*Math.exp(-((b/.03)**2+((C+.104)/.008)**2))*m(.02,.05,U);for(let N of[-1,1])O+=.3*Math.exp(-(((b-N*.012)/.006)**2+((C-0)/.012)**2))*B;let $=Math.exp(-((b/.021)**6+((C+.049)/.006)**4)),at=Math.exp(-((b/.02)**6+((C+.0605)/.0068)**4)),q=Math.min(1,($+at)*1.1)*B,mt=1,xt=1,Et=1;mt-=q*.1,xt-=q*.55,Et-=q*.45;let Ft=(Math.exp(-(((b-.044)/.022)**2+((C+.016)/.02)**2))+Math.exp(-(((b+.044)/.022)**2+((C+.016)/.02)**2)))*B;mt+=Ft*.02,xt-=Ft*.11,Et-=Ft*.1;let Zt=Math.exp(-((b/.014)**2+((C+.024)/.012)**2))*B;xt-=Zt*.09,Et-=Zt*.08;let k=(Math.exp(-(((b-.031)/.014)**2+((C+.011)/.005)**2))+Math.exp(-(((b+.031)/.014)**2+((C+.011)/.005)**2)))*B*(s?.2:.08);mt-=k*.8,xt-=k*1.1,Et-=k*.7;let j=m(.05,.072,Y)*m(-.04,0,U);xt-=j*.06,Et-=j*.06;{let N=(Math.exp(-(((b-.034)/.02)**2+((C-.021)/.005)**2))+Math.exp(-(((b+.034)/.02)**2+((C-.021)/.005)**2)))*B;mt-=N*.08,xt-=N*.12,Et-=N*.11}if(O=Math.min(1,O),mt*=1-O*.2,xt*=1-O*.3,Et*=1-O*.3,i.hair&&i.hair!=="bald"){let N=nc(i.hair,g,p,y),z=p-N,D=Math.pow(Math.max(0,Math.min(1,(z+.14)/.14)),1.6);mt*=1-D*.16,xt*=1-D*.24,Et*=1-D*.28}if(i.beard||i.stubble){let N=m(-.03,-.05,C)*m(-.03,0,U)*(1-q)*(1-m(-.034,-.02,C)*0),z=Math.exp(-((b/.026)**2+((C+.043)/.005)**2))*B*(1-q),D=Math.min(1,N+z);mt-=D*.2,xt-=D*.22,Et-=D*.2}u[x*3]=mt,u[x*3+1]=xt,u[x*3+2]=Et,h.setXY(x,Math.atan2(b,U)/(Math.PI*2)+.5,.5+C/.22)}return o.setAttribute("color",new qe(u,3)),o.computeVertexNormals(),A_(o),o}var fu=new Map,pu=new Map,mu=null;function yp(i,t,e=0){let n=t.uuid+e;if(!pu.has(n)){mu=mu||[Kh(5),Kh(19)];let s=t.color.clone().multiplyScalar(e?.8:1);pu.set(n,new jt({color:s,map:mu[e],alphaTest:.3,alphaToCoverage:!0,side:de,roughness:.65,polygonOffset:!0,polygonOffsetFactor:-2-e}))}return pu.get(n)}function P_(i){if(!fu.has(i)){let t=i.clone();t.vertexColors=!0,t.color.multiply(new It(1,.88,.85)),i.onBeforeCompile&&(t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey),fu.set(i,t)}return fu.get(i)}var gu={};function Mp(i=!1){if(gu[i])return gu[i];let t=i?14:34,e=i?3:10,n=[],s=[],r=[],o=[],a=m=>Math.exp(-m*m),l=(m,x,g)=>{let p=Math.min(1,Math.max(0,(g-m)/(x-m)));return p*p*(3-2*p)},c=m=>{let x=Math.sin(m),g=Math.cos(m),p=1-.38*Math.pow(Math.max(0,-x),2),y=g<0?1.06:1;return[.34*g*p*y,.5*x*(x>0?1:.96)]},u=(m,x)=>{let g=Math.atan2(Math.sin(x),Math.cos(x)),p=Math.max(l(.15,.5,g),l(-1.75,-2.2,g)),y=Math.max(l(1,1.5,g),l(-1.3,-1.7,g))*(1-l(-2.9,-2.4,g)*0),_=l(-.8,-1.25,g)*l(-2.4,-1.9,g),v=.075*a((m-.88)/.1)*p;return v+=.05*a((m-.56)/.1)*y,v-=.075*a(m/.42)*(1-_*l(.25,.55,m)),v+=.06*a((m-.78)/.12)*a((g+.15)/.3),v+=.045*l(.35,.65,m)*_,v+.02},h=(m,x)=>{let g=Math.atan2(Math.sin(x),Math.cos(x)),p=Math.max(l(.15,.5,g),l(-1.75,-2.2,g)),y=.45*a(m/.38)+.3*a((m-.72)/.06)*p+.15*a((m-.4)/.08)*l(.9,1.4,g);return[1-y*.42,1-y*.62,1-y*.58]},d=[];for(let m=0;m<=e;m++)d.push({r:Math.max(.015,m/e),side:1});d.push({r:1.035,side:0});for(let m=e;m>=0;m--)d.push({r:Math.max(.015,m/e),side:-1});for(let m of d)for(let x=0;x<t;x++){let g=x/t*Math.PI*2,[p,y]=c(g),_=u(Math.min(1,m.r),g),v=m.side>0?_:m.side<0?-.02-.012*(1-m.r*m.r):(u(1,g)-.02)*.5-.004;n.push(v,y*m.r-.02,p*m.r),o.push(.5+p*m.r*1.2+(m.side<0?.37:0),.5+y*m.r*1.2);let S=m.side>0?h(m.r,g):[.94,.86,.84],E=.1*a((m.r-.98)/.1);s.push(S[0],S[1]*(1-E),S[2]*(1-E))}for(let m=0;m<d.length-1;m++)for(let x=0;x<t;x++){let g=(x+1)%t,p=m*t;r.push(p+x,p+g,p+t+x,p+g,p+t+g,p+t+x)}let f=new pe;return f.setAttribute("position",new Nt(n,3)),f.setAttribute("color",new Nt(s,3)),f.setAttribute("uv",new Nt(o,2)),f.setIndex(r),f.computeVertexNormals(),f.userData.shared=!0,gu[i]=f,f}var bp=new Map;function I_(i){let t=bp.get(i);return t||(t=new cn({color:i.color.clone().multiply(new It(1,.84,.84)),roughness:.3,clearcoat:.6,clearcoatRoughness:.15}),t.emissive=t.color.clone().multiplyScalar(.22),bp.set(i,t)),t}var Ep=new Map;function L_(i){let t=Ep.get(i);return t||(t=i.clone(),t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey,t.color=i.color.clone().multiply(new It(.9,.82,.8)),Ep.set(i,t)),t}function Rp(i,t,e,n,s,r){let o=new Rt,a=t.sex==="f",l=Tp(t),c=i.irisMat(t.eye),{eyeX:u,eyeY:h,eyeZ:d,eyeR:f}=xn,m=(x,g,p,y=0)=>{let _=Math.hypot(x,g,p),v=l.cast(x/_,g/_,p/_)+y;return new L(x/_*v*e,n+g/_*v*e,p/_*v*e)};for(let x of[-1,1]){let g=f*e,p=new Rt;p.position.set(x*u*e,n+h*e,d*e),p.scale.set(1.14,1,1),p.rotation.z=x*.07,o.add(p);let y=new V(new he(g,28,18),c);y.rotation.y=-Math.PI/2+x*.05,p.add(y);let _=new V(new he(g*.42,14,10),I_(s));_.scale.set(1.15,.85,1),_.position.set(-x*g*.86,-g*.06,g*.66),p.add(_);let v=L_(s),S=.5*Math.PI,E=-.29,T=.56*Math.PI,P=.28,M=new V(new he(g*1.07,32,12,0,Math.PI*2,0,S),v);M.rotation.x=E,p.add(M);let b=new V(new he(g*1.05,32,10,0,Math.PI*2,T,Math.PI-T),v);b.rotation.x=P,p.add(b);let C=(lt,R,Z,it,Q)=>{let K=[];for(let ut=0;ut<=14;ut++){let ft=Math.PI*(it+(Q-it)*ut/14);K.push(new L(-Math.cos(ft)*Math.sin(lt),Math.cos(lt),Math.sin(ft)*Math.sin(lt)).applyAxisAngle(new L(1,0,0),R).multiplyScalar(Z))}return K};p.add(new V(new Vn(new En(C(S,E,g*1.06,.12,.88)),20,.0011*e,5),v)),p.add(new V(new Vn(new En(C(T,P,g*1.04,.12,.88)),20,9e-4*e,5),v));let U=[],B=[],Y=g*1.08,O=14;for(let lt=0;lt<=O;lt++){let R=Math.PI*(.16+.68*lt/O),Z=Math.sin(Math.PI*lt/O),it=x>0?lt/O:1-lt/O,Q=new L(-Math.cos(R)*Math.sin(S),Math.cos(S),Math.sin(R)*Math.sin(S)).applyAxisAngle(new L(1,0,0),E),K=Q.clone().multiplyScalar(1+.06*(.5+.5*Z)*(.7+.5*it)).add(new L(0,(.08*Z+.03)*(a?1.25:1),.04));for(let ut of[Q.multiplyScalar(Y/g),K.multiplyScalar(Y/g)])U.push(ut.x*g,ut.y*g,ut.z*g);if(lt<O){let ut=lt*2;B.push(ut,ut+1,ut+2,ut+1,ut+3,ut+2)}}let $=new pe;$.setAttribute("position",new Nt(U,3)),$.setIndex(B),$.computeVertexNormals(),p.add(new V($,i.lash));let at=C(S,E,g*1.075,.14,.86);p.add(new V(new Vn(new En(at),16,6e-4*e,4),i.lash));let q=t.quirk==="brows"?1.8:1,mt=[];for(let lt=0;lt<=10;lt++){let R=lt/10,Z=x*(.012+R*.041),it=xn.browY+(a?.003:0)+Math.sin(Math.min(1,R*1.35)*Math.PI*.85)*(a?.0065:.0045)-R*R*.004;mt.push(m(Z,it,.08,7e-4))}let xt=new En(mt),Et=.0043*e*q*(a?.78:1.05),Ft=[],Zt=[],k=[],j=18;for(let lt=0;lt<=j;lt++){let R=lt/j,Z=xt.getPoint(R),it=Et*(1.08-.62*R*R)*(R<.08?.7+R*3.7:1),Q=Z.clone().sub(new L(0,n,0)).normalize();for(let K of[-1,1]){let ut=Z.clone();ut.y+=K*it,ut.addScaledVector(Q,K>0?-2e-4*e:3e-4*e),Ft.push(ut.x,ut.y,ut.z),Zt.push(R,K>0?0:1)}if(lt<j){let K=lt*2;k.push(K,K+1,K+2,K+1,K+3,K+2)}}let N=new pe;N.setAttribute("position",new Nt(Ft,3)),N.setAttribute("uv",new Nt(Zt,2)),N.setIndex(k),N.computeVertexNormals(),o.add(new V(N,yp(i,r,0)));{let lt=N.clone(),R=lt.attributes.position;for(let Z=0;Z<R.count;Z+=2){let it=(R.getY(Z)+R.getY(Z+1))/2;for(let Q of[Z,Z+1])R.setY(Q,it+(R.getY(Q)-it)*.78+3e-4*e),R.setZ(Q,R.getZ(Q)+8e-4*e)}R.needsUpdate=!0,o.add(new V(lt,yp(i,r,1)))}let z=t.quirk==="ears"?1.45:1,D=P_(s),J=m(x*.08,xn.earY,xn.earZ,-.0025*z),X=new V(Mp(),D),tt=.061*e*z;X.position.copy(J),X.rotation.set(-.18,-x*(.22+(z-1)*.5),-x*.04),X.scale.set(x*tt,tt,tt*.86),X.userData.keep=!0,X.userData.lod=[X.geometry,Mp(!0)],o.add(X)}return o}function nc(i,t,e,n){let s=i==="long"||i==="bob",r=h=>h*h*(3-2*h),o=(s||i==="fringe"?.5:.62)-.22*t*t+(i==="crop"?.06:0),a=s?[[0,o],[.75,o],[1.02,-.05],[1.3,-.6],[2.2,-.75],[3.2,-.95]]:[[0,o],[.8,Math.min(o,.45)],[1.05,.3],[1.3,-.02],[1.45,.3],[1.85,.3],[2.1,-.1],[2.45,-.62],[3.2,-.62]],l=Math.atan2(Math.abs(t),n),c=a[a.length-1][1];for(let h=0;h<a.length-1;h++)if(l<=a[h+1][0]){let d=(l-a[h][0])/(a[h+1][0]-a[h][0]);c=a[h][1]+(a[h+1][1]-a[h][1])*r(Math.max(0,d));break}let u=Math.atan2(t,n);return c+=.01*Math.sin(u*17+1.3)+.005*Math.sin(u*41+.4),n>.3&&(c-=.04*Math.exp(-t*t/.004)),i==="bald"&&(c=n>-.2?1.5:Math.max(-.62,-.1)),c}var D_=i=>i==="curly"?1.14:i==="short"||i==="crop"?1.05:1.08;function Cp(i,t,e,n,s,r){let o=i==="long"||i==="bob",a=Ap(t,e,n,s);if(o&&e<.1&&n<.35&&r>=0){let l=Math.min(1,(.1-e)*1.5);a[0]+=t*.06*l*.074,a[2]-=.06*l*.1}return a}function U_(i){let t=[],e=[],n=[];if(i==="bald")return null;let s=D_(i)+(i==="curly"?.035:0),r=12,o=i==="crop"?30:38,a=7,l=()=>(a=a*16807%2147483647)/2147483647;for(let u of[0,1,2])for(let h=0;h<(u===2?Math.round(o*1.7):o);h++){let d=u===2?Math.round(o*1.7):o,f=(h+u*.5+(l()-.5)*.4)/d*Math.PI*2,m=Math.sin(f),x=Math.cos(f),g=T=>[Math.sin(T)*m,Math.cos(T),Math.sin(T)*x],p=Math.PI*.95;for(let T=.05;T<Math.PI*.95;T+=.01){let[P,M,b]=g(T);if(M-nc(i,P,M,b)<0){p=T;break}}if(p<.2)continue;let y=u===2?Math.max(.05,p-.3):.04+l()*.25+u*.1,_=p+(u===2?.02+l()*.07:.05+l()*.04),v=u===2?.045+l()*.02:.075+l()*.03,S=l(),E=t.length/3;for(let T=0;T<=r;T++){let P=T/r,M=y+(_-y)*P,[b,C,U]=g(M),B=C-nc(i,b,C,U),O=(B<0?1.012:.985+(s-.985)*Math.min(1,B/.16))+(u===2?.004:(.012+u*.014)*(1-P*P))+.006,$=v/Math.max(.35,Math.sin(M));for(let at of[-1,1]){let q=f+at*$,mt=Math.sin(q),xt=Math.cos(q),Et=Math.sin(M)*mt,Ft=Math.cos(M),Zt=Math.sin(M)*xt;t.push(...Cp(i,Et,Ft,Zt,O,B)),e.push(S+(at+1)*.25,P)}if(T<r){let at=E+T*2;n.push(at,at+2,at+1,at+1,at+2,at+3)}}}let c=new pe;return c.setAttribute("position",new Nt(t,3)),c.setAttribute("uv",new Nt(e,2)),c.setIndex(n),c.computeVertexNormals(),c}function N_(i,t,e,n=[96,68]){let s=new he(1,n[0],n[1]),r=s.attributes.position,o=e==="curly"?1.14:e==="short"||e==="crop"?1.05:1.08,a=e==="long"||e==="bob",l=(c,u,h)=>nc(e,c,u,h)+.1;for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getY(c),d=r.getZ(c),f=h-l(u,h,d),m;f<0?m=Math.max(.93,.985+f*.6):m=.985+(o-.985)*Math.min(1,f/.16),e==="curly"&&f>0&&(m+=.04*Math.sin(u*23)*Math.sin(h*19)*Math.sin(d*21));let x=Cp(e,u,h,d,m,f);r.setXYZ(c,x[0]*t,x[1]*t,x[2]*t)}return s.computeVertexNormals(),s}function Pp(i,t,e,n=.35){let s=new Rt,r=ue([[0,.026,.012],[-.03,.036,.014],[-.07,.04,.012],[-.088,.037,.01]].map(u=>[u[0]*t,u[1]*t,u[2]*t]),{seg:16,pow:3.2});s.add(xu(r,i));let o=[.072,.08,.076,.062];for(let u=0;u<4;u++){let h=(-.026+u*.0175)*t,d=o[u]*t,f=(.0085-u*6e-4)*t,m=new Rt;m.position.set(h,-.086*t,0),m.rotation.x=n*.6,m.rotation.z=(u-1.5)*-.04,s.add(m);let x=new V(new Dn(f,d*.5,4,8),i);x.position.y=-d*.28,m.add(x);let g=new Rt;g.position.y=-d*.52,g.rotation.x=n,m.add(g);let p=new V(new Dn(f*.92,d*.4,4,8),i);p.position.y=-d*.22,g.add(p)}let a=new Rt;a.position.set(-.034*t,-.025*t,.01*t),a.rotation.set(.5,0,-.55),s.add(a);let l=new V(new Dn(.011*t,.035*t,4,8),i);l.position.y=-.025*t,a.add(l);let c=new V(new Dn(.0095*t,.025*t,4,8),i);return c.position.set(0,-.058*t,.004*t),c.rotation.x=.3,a.add(c),s.scale.x=e,s}function Ip(i,t,e,n="shoe"){let s=new Rt,r=ue([[.035,.032,.04,-.01],[0,.04,.06,.02],[-.04,.045,.12,.045],[-.06,.045,.125,.045]].map(a=>[a[0]*e,a[1]*e,a[2]*e,a[3]*e]),{seg:20,pow:2.4});s.add(xu(r,i));let o=ue([[-.055,.047,.128,.045],[-.075,.046,.126,.045]].map(a=>[a[0]*e,a[1]*e,a[2]*e,a[3]*e]),{seg:20,pow:2.6});return s.add(xu(o,t)),s}function Yn(i,t=.06,e=9){let n=Pe(i),s=[n()*6,n()*6,n()*6,n()*6],r=(n()-.5)*2.2;return(o,a)=>{let l=Math.pow(a,1.2),c=o+r*a,u=Math.sin(c*e+s[0]);return t*l*(Math.sign(u)*Math.pow(Math.abs(u),.7)*.55+Math.sin(c*(e*.53)+s[1])*.35+Math.sin(o*17+s[2]+a*3)*.12+Math.sin(o*3+s[3])*.18)+t*.12*Math.sin(o*23+a*11+s[3])*(1-l)}}function Fo(i,t,e,{seg:n=28,rings:s=16,fold:r=null,tile:o=.2}={}){let a=[];for(let l=0;l<=s;l++){let c=l/s*Math.PI;a.push([Math.cos(c)*t,Math.max(1e-4,Math.sin(c)*i),Math.max(1e-4,Math.sin(c)*e)])}return ue(a,{seg:n,fold:r,tile:o})}var Tn=new Map;function ic(i,t=!1,e="bald"){t&&(e="bald");let n=[i.sex,i.quirk==="nose",i.age>.75,No(i),!!(i.beard||i.stubble),t,e].join("|");return Tn.has(n)||Tn.set(n,C_({sex:i.sex,quirk:i.quirk==="nose"?"nose":"none",age:i.age,seed:i.seed,beard:i.beard,stubble:i.stubble,hair:e},1,t?[32,38]:void 0)),Tn.get(n).userData.shared=!0,Tn.get(n)}function Lp(i){let t="c"+i;if(!Tn.has(t)){let e=U_(i);e&&(e.userData.shared=!0),Tn.set(t,e)}return Tn.get(t)}function vu(i,t=!1){let e="h"+i+t;return Tn.has(e)||Tn.set(e,N_({},1,i,t?[40,30]:void 0)),Tn.get(e).userData.shared=!0,Tn.get(e)}function Dp(i){let t="b"+[i.sex,i.quirk==="nose",i.age>.75,No(i)].join("|");if(Tn.has(t))return Tn.get(t);let e=ic({sex:i.sex,quirk:i.quirk,age:i.age,seed:i.seed},!1,"bald"),n=e.attributes.position,s=e.attributes.normal,r=(h,d,f)=>{let m=Math.min(1,Math.max(0,(f-h)/(d-h)));return m*m*(3-2*m)},o=new Float32Array(n.count),a=new Float32Array(n.count*3);for(let h=0;h<n.count;h++){let d=n.getX(h),f=n.getY(h),m=n.getZ(h),x=Math.abs(d),g=-.012-.03*r(-.02,.07,m)+.006*r(.03,0,x),p=r(g+.004,g-.006,f)*r(-.04,-.022,m),y=Math.exp(-((d/.028)**4+((f+.0425)/.0045)**4))*r(.07,.085,m);p=Math.max(p,y);let _=Math.exp(-((d/.022)**6+((f+.055)/.0105)**4))*r(.07,.085,m);p*=1-_,o[h]=p;let v=-.0015+.0058*p;a[h*3]=d+s.getX(h)*v,a[h*3+1]=f+s.getY(h)*v,a[h*3+2]=m+s.getZ(h)*v}let l=[],c=e.index.array;for(let h=0;h<c.length;h+=3){let d=c[h],f=c[h+1],m=c[h+2];(o[d]>.02||o[f]>.02||o[m]>.02)&&l.push(d,f,m)}let u=new pe;return u.setAttribute("position",new qe(a,3)),u.setAttribute("uv",e.attributes.uv),u.setIndex(l),u.computeVertexNormals(),u.userData.shared=!0,Tn.set(t,u),u}function Up(i=1,t=1.1){let e=new he(1,40,18,0,Math.PI*2,0,Math.PI*.5);e.rotateX(-.42);let n=e.attributes.position;for(let s=0;s<n.count;s++){let r=Ap(n.getX(s),n.getY(s),n.getZ(s),t);r[1]>.02&&(r[1]=.02+(r[1]-.02)*i),n.setXYZ(s,r[0],r[1],r[2])}return e.computeVertexNormals(),e}var F_=(i,t,e)=>new L(i,t,e),_u=new Map,yu=new Map,Mu=new Map;function B_(i,t){let e=t.map(n=>n.toFixed(2)).join();return _u.has(e)||_u.set(e,i.skin(t)),_u.get(e)}function ze(i,t){let e=t.join();return yu.has(e)||yu.set(e,i.fabric(t)),yu.get(e)}var bu=new Map,Eu=null;function O_(i,t){if(!bu.has(t)){Eu=Eu||hp();let e=new It(t);bu.set(t,new cn({color:e,map:Eu,alphaTest:.42,alphaToCoverage:!0,side:de,roughness:.62,sheen:.7,sheenRoughness:.32,sheenColor:e.clone().lerp(new It(16777215),.4)}))}return bu.get(t)}function z_(i,t){return Mu.has(t)||Mu.set(t,i.hair(t)),Mu.get(t)}function Os(i,t,e,n,s=0,r=0,o=0,a=20,l=14){let c=new V(new he(1,a,l),n);return c.scale.set(i,t,e),c.position.set(s,r,o),c}var H_=[[.98,.84,.74],[.93,.76,.64],[.82,.62,.48],[.62,.43,.31],[.44,.29,.2],[.97,.8,.68]],k_=[2759956,4862242,7162412,11569232,1381653,9276813,14276044,8010268],V_=[4863268,3103354,4156218,5981746];function rs(i,t){let e=Pe(i*131+7),n=o=>o[e()*o.length|0],s=e()<.5?"f":"m",r={seed:i,sex:s,height:s==="f"?1.58+e()*.16:1.68+e()*.2,build:e(),skin:n(H_),hairCol:n(k_),eye:n(V_),hair:n(s==="f"?["bun","long","bob","ponytail"]:["short","short","bald","crop","curly"]),role:t,outfit:t,beard:s==="m"&&e()<.25,glasses:e()<.1,quirk:n(["none","none","none","glasses","ears","brows","moustache","cap","nose"]),age:e()};return r.age>.8&&(r.hairCol=n([9276813,14276044,12433581])),t==="scrubs"&&(r.scrub=n([[46,128,140],[60,96,160],[110,80,150],[40,120,90]]),e()<.4&&(r.hat=!0)),t==="visitor"&&(r.top=n([[200,60,50],[240,200,80],[60,90,140],[230,230,225],[90,140,90],[180,120,160]]),r.bottom=n([[40,50,70],[70,60,50],[30,30,32],[120,110,90]])),t==="guest"&&(s==="f"&&(r.dress=n([[180,60,90],[60,90,170],[220,180,90],[70,140,120],[150,100,180]])),r.suit=n([[40,44,56],[70,70,75],[30,30,32],[90,70,50]])),r}var yi=class{constructor(t,e){this.look=e;let n=e,s=n.height/1.75;this.s=s;let r=B_(t,n.skin);this.skinM=r;let o=new Rt;this.root=o;let a=.93*s,l=.45*s,c=.42*s,u=.93+Math.pow(n.build,1.6)*.34;{let D=J=>(Math.sin((n.seed+1)*12.9898+J*78.233)*43758.5453%1+1)%1;this.stance={w:D(1)<.5?-1:1,wAmp:.6+D(2)*.4,slouch:D(3)*.07,arm:.06+D(4)*.08,elb:.12+D(5)*.22,tilt:(D(6)-.5)*.12,cross:D(7)<.12,pocket:D(8),look:D(9)*6.28,shift:.09+D(10)*.08}}let h,d,f=!1,m=t.rubber,x=!1,g=null,p=!1,y=[30,30,32];switch(n.outfit){case"scrubs":h=d=ze(t,n.scrub),m=t.white;break;case"doctor":h=ze(t,[170,200,230]),d=ze(t,[50,55,65]),x=!0,f=!0;break;case"porter":h=ze(t,[32,52,92]),d=ze(t,[32,36,44]);break;case"gown":h=t.gown,d=t.gown,p=!0,g=t.gown;break;case"groom":h=ze(t,[28,30,38]),d=ze(t,[28,30,38]),f=!0;break;case"bride":h=ze(t,[250,250,246]),d=ze(t,[250,250,246]),g=ze(t,[250,250,246]),p=!0;break;case"guest":n.dress?(h=ze(t,n.dress),g=h,d=h,p=!0):(h=ze(t,n.suit),d=h,f=!0);break;default:h=ze(t,n.top||[90,120,160]),d=ze(t,n.bottom||[40,50,70]),f=n.seed%3===0}this.topM=h;let _={};this.J=_;let v=(D,J,X,tt,lt)=>{let R=new ar;return R.name=D,R.position.set(X,tt,lt),J.add(R),_[D]=R,R};v("hips",o,0,a,0),v("spine",_.hips,0,.1*s,0),v("chest",_.spine,0,.2*s,0),v("neck",_.chest,0,.2*s,0),v("head",_.neck,0,.08*s,0);for(let[D,J]of[["L",1],["R",-1]])v("sh"+D,_.chest,J*.185*s*Math.sqrt(u)*(.96+this.stance.slouch*.9),.15*s,0),v("el"+D,_["sh"+D],0,-.29*s,0),v("wr"+D,_["el"+D],0,-.26*s,0),v("hip"+D,_.hips,J*.095*s*u,-.03*s,0),v("kn"+D,_["hip"+D],0,-l,0),v("an"+D,_["kn"+D],0,-c,0);let S={},E=D=>(S[D]||(S[D]=new Rt),S[D]),T=D=>D.map(J=>J.map((X,tt)=>X*s)),P=n.sex==="f",M=u,b=P?[[.475,.064,.058],[.46,.08,.066,-.004],[.44,.112,.072,-.007],[.42,.142,.077,-.007],[.395,.168,.086],[.34,.163,.114,.012],[.27,.148,.112,.015],[.18,.138,.1,.01],[.08,.124*M,.09*M,.006],[0,.128*M,.092*M],[-.08,.145,.1],[-.14,.155,.104]]:[[.475,.076,.07],[.46,.098,.078,-.005],[.44,.132,.08,-.008],[.42,.166,.083,-.008],[.395,.196,.09,-.004],[.34,.19,.108],[.27,.172*Math.sqrt(M),.118*M,.01+(M-1)*.1],[.18,.16*M,.114*M,.012+(M-1)*.2],[.08,.148*M,.105*M,.008+(M-1)*.25],[0,.143*M,.1*M,.005+(M-1)*.2],[-.08,.15*M,.104*M,(M-1)*.1],[-.14,.152*Math.sqrt(M),.105*Math.sqrt(M)]],C=x?ze(t,[168,200,230]):n.outfit==="groom"||n.outfit==="guest"&&!n.dress?ze(t,[246,246,242]):h;E("spine").add(new V(ue(T(b),{seg:32,pow:2.08,fold:Yn(n.seed+1,.026,9)}),C));let U=[[.08,.148*M,.103*M],[0,(P?.172:.16)*M,.108*M],[-.06,(P?.178:.165)*M,.108*M],[-.11,(P?.16:.15)*M,.1*M],[-.16,.1,.074]];if(E("hips").add(new V(ue(T(U),{seg:24,pow:2.2}),p&&g?g:d)),x){let D=P?1.07:1;E("hips").add(new V(ue(T([[.055,.158*D*M,.109*M],[.045,.164*D*M,.113*M],[0,.171*D*M,.117*M],[-.035,.17*D*M,.116*M],[-.05,.162*D*M,.11*M]]),{seg:28,pow:2.1}),t.leather))}{let D=P?.87:1;E("neck").add(new V(ue(T([[-.1,.1*D,.074*D,-.012],[-.03,.082*D,.068*D,-.01],[.03,.068*D,.062*D,-.008],[.08,.059*D,.053*D,-.013],[.13,.054*D,.05*D,-.017]]),{seg:24,pow:2.1}),r))}this.buildHead(t,E("head"),n,r,s);let B=!f;for(let D of["L","R"]){let J=D==="L"?1:-1,X=P?1:1.14,tt=[[.03,.05*M,.052*M],[-.02,.056*M,.054*M],[-.08,.048*M,.05*M,.004],[-.18,.043*M,.043*M],[-.27,.038,.037],[-.3,.036,.035]].map(ht=>[ht[0],ht[1]*X,ht[2]*X,ht[3]||0]),lt=[[.02,.036,.035],[-.05,.041,.038,.003],[-.13,.035,.03],[-.22,.027,.02],[-.26,.026,.019]].map(ht=>[ht[0],ht[1]*X,ht[2]*X,ht[3]||0]);E("sh"+D).add(new V(ue(T(tt),{seg:16}),f?h:r)),E("sh"+D).add(Os(.046*s*M,.056*s,.05*s*M,f||n.outfit!=="gown"&&!n.dress||n.outfit==="gown"?h:r,-J*.024*s,-.024*s,0,22,16)),B&&!(n.dress&&n.outfit!=="gown")&&E("sh"+D).add(new V(ue(T([[.062,.032*M*X,.036*M*X],[.05,.05*M*X,.054*M*X],[.025,.06*M*X,.062*M*X],[-.06,.059*M*X,.058*M*X],[-.14,.054*M*X,.052*M*X]]),{seg:16,fold:Yn(n.seed+D.length,.05,6)}),h)),E("el"+D).add(Os(.037*s,.037*s,.036*s,f?h:r)),f?(E("el"+D).add(new V(ue(T(lt.map(ht=>[ht[0],ht[1]+.008,ht[2]+.008,ht[3]||0]).slice(0,4)),{seg:16}),h)),E("el"+D).add(new V(ue(T([[-.2,.025,.019],[-.26,.026,.019]]),{seg:14}),r)),(x||n.outfit==="groom"||n.suit)&&E("el"+D).add(new V(ue(T([[-.19,.033,.028],[-.215,.033,.028]]),{seg:14}),x?ze(t,[168,200,230]):ze(t,[246,246,242])))):E("el"+D).add(new V(ue(T(lt),{seg:16}),r));let R=Pp(r,s,J,.3);R.rotation.y=J*Math.PI/2,R.position.y=-.004*s,E("wr"+D).add(R);let Z=[[.05,.085*M,.082*M],[-.04,.088*M,.084*M],[-.2,.074*M,.072*M,.004],[-l/s+.04,.058,.055],[-l/s,.054,.052]],it=[[.02,.054,.052],[-.07,.056,.058,-.012],[-.2,.046,.044,-.004],[-c/s+.05,.034,.032],[-c/s,.032,.03]],Q=!p,K=(ht,Dt)=>[ht[0],ht[1]+Dt,ht[2]+Dt,ht[3]||0];E("hip"+D).add(new V(ue(T(Q?Z.map(ht=>K(ht,.012)):Z),{seg:18,fold:Q?Yn(n.seed*3,.03,5):null}),Q?d:r)),E("kn"+D).add(Os(.058*s,.058*s,.056*s,Q?d:r));let ut=Q?[[.02,.07,.068],[-.1,.068,.066],[-c/s+.02,.062,.06],[-c/s-.03,.062,.062]]:it;E("kn"+D).add(new V(ue(T(ut),{seg:18,fold:Q?Yn(n.seed*5+1,.035,4):null}),Q?d:r)),E("an"+D).add(Os(.034*s,.034*s,.034*s,r));let ft=n.outfit==="scrubs"||n.outfit==="bride"?t.white:n.outfit==="gown"?ze(t,[200,200,205]):t.leather;E("an"+D).add(Ip(ft,t.rubber,s))}if(n.outfit==="gown"){let D=[[.44,.1,.07,-.004],[.4,.205,.1],[.3,.2,.125,.01],[.12,.19*M,.13*M,(M-1)*.2],[-.05,.19*M,.135*M],[-.25,.215,.155],[-.42,.235,.17],[-.55,.245,.178]];E("spine").add(new V(ue(T(D),{seg:48,pow:2.1,fold:Yn(n.seed,.085,8)}),h)),E("spine").add(new V(new mn(.012*s,.002*s,4,10),t.white).translateY(.43*s).translateZ(-.075*s))}else if(g){let D=n.outfit==="bride"?1:.5,J=[[-.02,.14,.1],[-.12,.19,.14],[-.12-D*.5,.24+D*.08,.2+D*.06],[-.12-D,.28+D*.2,.24+D*.18]];E("spine").add(new V(ue(T(J),{seg:48,fold:Yn(n.seed+9,.09,10)}),g))}if(n.outfit==="scrubs"){let D=[[.06,.17,.118],[-.08,.175,.122],[-.22,.185,.128],[-.27,.188,.13]];E("spine").add(new V(ue(T(D),{seg:28,fold:Yn(n.seed+2,.03,7)}),h));let J=new V(new Zi(.04*s,3),r);J.position.set(0,.41*s,.083*s),J.rotation.set(-.35,0,-Math.PI/2),J.scale.set(1,.7,1),E("spine").add(J);let X=new V(new we(.07*s,.07*s),ze(t,n.scrub.map(tt=>tt*.85)));X.position.set(.075*s,.27*s,.123*s),E("spine").add(X)}if(x||n.outfit==="groom"||n.outfit==="guest"&&!n.dress){let D=x?t.white:h,J=x?.66:.3,X=[[.455,.1,.085],[.425,.165,.088],[.39,.21,.1],[.3,.2,.125,.008],[.15,.185*M,.125*M,(M-1)*.2],[0,.19*M,.128*M,(M-1)*.15],[-.15,.208*M,.14*M],[-J,.2+J*.06,.14+J*.04]],tt=x?.42:.3;if(E("spine").add(new V(ue(T(X),{seg:32,arc:[tt,Math.PI*2-tt],fold:x?Yn(n.seed+4,.03,6):null}),D)),x){let lt=new V(new mn(.075*s,.005*s,6,24,Math.PI*1.2),t.rubber);lt.position.set(0,.4*s,.06*s),lt.rotation.set(Math.PI/2-.5,0,Math.PI*.9),E("spine").add(lt);let R=new V(new we(.06*s,.035*s),t.bluePlastic);R.position.set(-.11*s,.3*s,.13*s),R.rotation.y=-.3,E("spine").add(R)}else{let lt=new V(ue(T([[.42,.012,.006],[.38,.016,.006],[.12,.024,.006],[.09,.002,.004]]),{seg:8,pow:1.4}),ze(t,n.outfit==="groom"?[176,34,44]:[80,100,150]));lt.position.z=.112*s,E("spine").add(lt);for(let R of[-1,1]){let Z=new V(new we(.05*s,.2*s),D);Z.position.set(R*.055*s,.32*s,.118*s),Z.rotation.set(-.25,R*.3,R*.35),E("spine").add(Z)}n.outfit==="groom"&&E("spine").add(Os(.016*s,.016*s,.008*s,t.flowerW,.11*s,.33*s,.12*s))}}if(n.outfit==="porter"||n.outfit==="visitor"||!n.outfit){let D=[[.06,.165*M,.115*M],[-.1,.17*M,.12*M],[-.2,.172,.122]];if(E("spine").add(new V(ue(T(D),{seg:26,fold:Yn(n.seed+7,.02,6)}),h)),n.outfit==="porter"){let J=new V(ue(T([[.47,.064,.06],[.43,.085,.07,-.005]]),{seg:20}),h);E("spine").add(J)}}let Y=["spine","hips","neck","shL","shR","elL","elR","hipL","hipR","knL","knR"],O=(D,J,X)=>{let tt=Math.min(1,Math.max(0,(X-D)/(J-D)));return tt*tt*(3-2*tt)},$=Object.values(_),at=new Map(Object.keys(_).map((D,J)=>[D,J])),q=l/s,mt=.29,xt=.26,Et=D=>O(0,.12,D),Ft=D=>O(.23,.37,D),Zt=D=>O(.03,-.12,D),k=(D,J,X)=>{let tt=D.slice(-1),lt=[];if(D==="spine"||D==="hips"){let R=D==="spine"?X+.1:X,Z=Et(R),it=Ft(R),Q=D==="hips"?Zt(R)*O(0,.055,Math.abs(J))*.85:0;lt.push(["hips",(1-Z)*(1-Q)],[J>0?"hipL":"hipR",(1-Z)*Q],["spine",Z*(1-it)],["chest",Z*it])}else if(D==="neck"){let R=1-O(-.1,0,X),Z=.5*O(.06,.14,X);lt.push(["chest",R],["head",Z],["neck",1-R-Z])}else if(D.startsWith("sh")){let R=.6*O(-.06,.06,X),Z=O(-mt+.05,-mt-.05,X);lt.push(["chest",R*(1-Z)],["el"+tt,Z],["sh"+tt,(1-R)*(1-Z)])}else if(D.startsWith("el")){let R=O(-.05,.05,X),Z=.7*O(-xt+.05,-xt-.03,X);lt.push(["sh"+tt,R],["wr"+tt,Z*(1-R)],["el"+tt,(1-R)*(1-Z)])}else if(D.startsWith("hip")){let R=X-.03,Z=1-Zt(R),it=O(-q+.05,-q-.05,X);lt.push(["hips",Z*(1-it)],["kn"+tt,it],["hip"+tt,(1-Z)*(1-it)])}else if(D.startsWith("kn")){let R=1-O(.05,-.05,X);lt.push(["hip"+tt,R],["kn"+tt,1-R])}return lt.filter(R=>R[1]>.001).sort((R,Z)=>Z[1]-R[1]).slice(0,4)};o.updateMatrixWorld(!0);let j=new Map;for(let D of Y){let J=S[D];if(!J)continue;J.updateMatrixWorld(!0);let X=[];J.traverse(tt=>{tt.isMesh&&!tt.userData.keep&&X.push(tt)});for(let tt of X){let lt=tt.geometry.index?tt.geometry.toNonIndexed():tt.geometry.clone();lt.attributes.uv||lt.setAttribute("uv",new Nt(new Float32Array(lt.attributes.position.count*2),2));for(let K of Object.keys(lt.attributes))["position","normal","uv"].includes(K)||lt.deleteAttribute(K);lt.applyMatrix4(tt.matrixWorld);let R=lt.attributes.position,Z=R.count,it=new Uint16Array(Z*4),Q=new Float32Array(Z*4);for(let K=0;K<Z;K++){let ut=k(D,R.getX(K)/s,R.getY(K)/s),ft=0;for(let ht of ut)ft+=ht[1];ut.forEach((ht,Dt)=>{it[K*4+Dt]=at.get(ht[0]),Q[K*4+Dt]=ht[1]/ft})}lt.setAttribute("skinIndex",new Ms(it,4)),lt.setAttribute("skinWeight",new Nt(Q,4)),lt.applyMatrix4(_[D].matrixWorld),j.has(tt.material)||j.set(tt.material,[]),j.get(tt.material).push(lt),tt.removeFromParent()}}let N=new ao($);this.skinMeshes=[];for(let[D,J]of j){let X=si(J,!1);X.computeBoundingSphere();let tt=new ro(X,D);tt.castShadow=!0,tt.receiveShadow=!1,o.add(tt),tt.bind(N,new Kt),tt.boundingSphere=X.boundingSphere.clone(),tt.boundingSphere.radius*=1.6,this.skinMeshes.push(tt)}for(let D in S){if(!S[D].children.length)continue;let J=Fe(S[D]);J.traverse(X=>{X.isMesh&&(X.castShadow=!0,X.receiveShadow=!1)}),_[D].add(J)}let z=new V(new we(1,1),t.blob);z.rotation.x=-Math.PI/2,z.position.y=.01,z.scale.setScalar(.8*s),o.add(z),this.blob=z,this.rest={};for(let D in _)this.rest[D]=_[D].position.clone();this.phase=Math.random()*10,this.state="idle",this.t=0,this.speed=0,this.yaw=0,this.headYaw=0,this.mouth=0,this.say=null,this.sayT=0,this.legLen=a,this.rag=null}buildHead(t,e,n,s,r){let o=.11*r,a=z_(t,n.hairCol),l=n.sex==="f";n.sex==="m"&&!n.beard&&n.age>.3&&n.seed%3===0&&(n.stubble=!0);let c=n.hair==="bun"||n.hair==="ponytail"||n.hair==="beehive"?"short":n.hair,u=new V(ic(n,!1,n.hat?"bald":c),t.skinHead(s));u.scale.setScalar(r),u.position.y=o,u.userData.keep=!0,u.userData.lod=[u.geometry,ic(n,!0)],u.castShadow=!0,e.add(u),this.headMesh=u,e.add(Rp(t,n,r,o,s,a));let h=Os(.02*r,.001*r,.011*r,new jt({color:4857374,roughness:.7}),0,o+xn.mouthY*r,(xn.mouthZ-.011)*r);if(h.userData.keep=!0,e.add(h),this.mouthMesh=h,!(n.hat&&n.hair==="bald")){let d=new V(vu(c),a);d.scale.setScalar(r*(n.hat||n.quirk==="cap"?.95:1)),d.position.y=o,d.userData.keep=!0,d.userData.lod=[d.geometry,vu(c,!0)],d.castShadow=!0,e.add(d);let f=Lp(c);if(f&&!n.hat&&n.quirk!=="cap"){let m=new V(f,O_(t,n.hairCol));m.scale.setScalar(r),m.position.y=o,m.userData.keep=!0,m.userData.lod=[f,null],e.add(m)}}if(n.hair==="bun"&&!n.hat&&n.quirk!=="cap"&&e.add(Os(.042*r,.038*r,.042*r,a,0,o+.075*r,-.085*r)),n.hair==="ponytail"){let d=new V(ue([[0,.022,.022],[-.06,.028,.024],[-.16,.018,.016],[-.2,.004,.004]].map(m=>m.map(x=>x*r)),{seg:12}),a),f=n.hat||n.quirk==="cap";d.position.set(0,o+(f?-.03:.03)*r,(f?-.1:-.11)*r),d.rotation.x=.25,e.add(d)}if(n.hair==="beehive"){let d=new V(new Li([[0,.95],[.07,.9],[.11,.7],[.13,.42],[.125,.25],[.105,.12],[.082,.05],[.055,0]].map(f=>new ot(f[0]*r,f[1]*r)),32),a);d.position.set(0,o+.03*r,-.02*r),e.add(d)}if(n.quirk==="moustache"&&n.sex==="m"){let d=[];for(let f=0;f<=10;f++){let m=f/10*2-1,x=Math.abs(m);d.push(new L(m*.03*r,o+(-.0435-x*x*.011)*r,(.1005-x*x*.018)*r))}e.add(new V(new Vn(new En(d),16,.0042*r,6),a))}if(n.beard){let d=new V(Dp(n),a);d.scale.setScalar(r),d.userData.keep=!0,d.position.y=o,e.add(d)}if(n.glasses||n.quirk==="glasses"){let d=n.quirk==="glasses"?1.3:1,f=new jt({color:2761248,roughness:.35,metalness:.2});for(let x of[-1,1]){let g=new V(new mn(.0205*r*d,.0014*r,8,40),f);g.scale.set(1.18,.86,1),g.position.set(x*(xn.eyeX+.002)*r*Math.sqrt(d),o+(xn.eyeY+.001)*r,(.1035+.004*(d-1))*r),g.rotation.y=x*.12,e.add(g);let p=new V(new Zi(.0205*r*d,24),t.lens);p.scale.set(1.15,.85,1),p.position.copy(g.position),p.rotation.y=g.rotation.y,e.add(p);let y=(xn.eyeX+.002)*Math.sqrt(d)+.0205*d*1.18*.97,_=.1035+.004*(d-1)-.004,v=new L(x*y*r,o+(xn.eyeY+.003)*r,_*r),S=new L(x*Math.max(.079,y+.004)*r,o+(xn.eyeY+.006)*r,-.012*r),E=new V(new _e(.0022*r,.003*r,1),f);E.scale.z=v.distanceTo(S),E.position.copy(v).add(S).multiplyScalar(.5),E.quaternion.setFromUnitVectors(new L(0,0,1),S.clone().sub(v).normalize()),e.add(E);let T=new V(new _e(.006*r,.003*r,.003*r),f);T.position.set(x*(y-.002)*r,v.y,(_+.002)*r),T.rotation.y=x*.12,e.add(T)}let m=new V(new mn(.008*r,.0016*r,4,10,Math.PI),f);m.position.set(0,o+(xn.eyeY+.004)*r,.1005*r),e.add(m)}if(n.hat||n.quirk==="cap"){let d=n.quirk==="cap"?1.6:1,f=ze(t,n.scrub||[60,120,160]),m=new V(Up(d,c==="curly"?1.2:1.12),f);m.scale.setScalar(r),m.position.set(0,o,0),e.add(m)}}pose(t){let e=this.J,n=this.s;if(this.t+=t,this.rag)return this.ragStep(t);if(this.getup)return this.getupStep(t);let s=this.state,r=h=>h.rotation.set(0,0,0),o=s==="walk"||s==="dodge"?ye(this.speed/1.4,0,2):0;this.phase+=t*(s==="dodge"?11:6.2)*Math.min(1.4,Math.max(o,1e-4));let a=this.phase,l=Math.sin(a),c=Math.cos(a);for(let h in e)h!=="hips"&&r(e[h]);if(e.hips.position.copy(this.rest.hips),e.hips.rotation.set(0,0,0),s==="sit")e.hips.position.y=.48,e.hipL.rotation.x=e.hipR.rotation.x=-1.5,e.knL.rotation.x=e.knR.rotation.x=1.45,e.anL.rotation.x=e.anR.rotation.x=.05,e.shL.rotation.x=e.shR.rotation.x=-.45,e.elL.rotation.x=e.elR.rotation.x=-.9,e.shL.rotation.z=.12,e.shR.rotation.z=-.12,e.spine.rotation.x=.05;else if(s==="lie")e.hips.position.y=0,e.shL.rotation.z=.15,e.shR.rotation.z=-.15;else if(o>.01){let h=.5*Math.min(1,o)*(s==="dodge"?1.4:1);e.hipL.rotation.x=l*h,e.hipR.rotation.x=-l*h,e.knL.rotation.x=Math.max(0,-Math.sin(a+.9))*h*1.9+.05,e.knR.rotation.x=Math.max(0,Math.sin(a+.9))*h*1.9+.05,e.anL.rotation.x=-l*h*.3,e.anR.rotation.x=l*h*.3,e.shL.rotation.x=-l*h*.8,e.shR.rotation.x=l*h*.8,e.elL.rotation.x=-.25-Math.max(0,l)*h*.6,e.elR.rotation.x=-.25-Math.max(0,-l)*h*.6,e.shL.rotation.z=.07,e.shR.rotation.z=-.07,e.hips.position.y+=Math.abs(c)*.03*n-.015*n,e.hips.rotation.y=l*.08*h,e.chest.rotation.y=-l*.14*h,e.spine.rotation.x=.05+(s==="dodge"?.25:0)}else{let h=this.stance,d=this.t,f=Math.sin(d*1.5+this.phase),m=Math.tanh(Math.sin(d*h.shift+this.phase)*2.5)*h.w*h.wAmp;e.hips.position.x+=m*.022*n,e.hips.rotation.z=-m*.045,e.hips.position.y-=Math.abs(m)*.006*n;let x=p=>Math.max(0,p*m);e.hipL.rotation.z=-e.hips.rotation.z-m*.025,e.hipR.rotation.z=-e.hips.rotation.z-m*.025,e.hipL.rotation.x=-x(-1)*.12,e.hipR.rotation.x=-x(1)*.12,e.knL.rotation.x=x(-1)*.22,e.knR.rotation.x=x(1)*.22,e.anL.rotation.x=-x(-1)*.08,e.anR.rotation.x=-x(1)*.08,e.spine.rotation.z=m*.035,e.chest.rotation.z=m*.025,e.spine.rotation.x=h.slouch+f*.008,e.chest.rotation.x=h.slouch*.6+f*.012,e.neck.rotation.x=-h.slouch*1.2,e.neck.rotation.z=h.tilt*.5;let g=f*.012;e.shL.rotation.z=h.arm+g+m*.02,e.shR.rotation.z=-h.arm-g+m*.02,e.shL.rotation.x=.04,e.shR.rotation.x=.04,e.shL.rotation.y=-.12,e.shR.rotation.y=.12,e.elL.rotation.x=-h.elb,e.elR.rotation.x=-h.elb*.8,e.wrL.rotation.z=-.08,e.wrR.rotation.z=.08,e.wrL.rotation.x=-.1,e.wrR.rotation.x=-.1,h.cross&&s==="idle"&&(e.shL.rotation.x=-.32,e.shR.rotation.x=-.26,e.elL.rotation.x=-1.95,e.elR.rotation.x=-1.75,e.shL.rotation.y=-1.05,e.shR.rotation.y=1,e.shL.rotation.z=.2,e.shR.rotation.z=-.2,e.wrL.rotation.z=e.wrR.rotation.z=0),this.idleLook=Math.sin(d*.21+h.look)*.35+Math.sin(d*.53+h.look*2)*.12,s==="talk"&&(e.elR.rotation.x=-1.2+Math.sin(this.t*3)*.3,e.shR.rotation.x=-.4,this.mouth=Math.abs(Math.sin(this.t*9))*.6)}s==="cheer"&&(e.shL.rotation.z=2.6+Math.sin(this.t*8)*.2,e.shR.rotation.z=-2.6-Math.sin(this.t*8+1)*.2,e.elL.rotation.x=e.elR.rotation.x=-.3,e.hips.position.y+=Math.abs(Math.sin(this.t*7))*.08,this.mouth=.8),s==="gasp"&&(e.shL.rotation.x=e.shR.rotation.x=-1.9,e.elL.rotation.x=e.elR.rotation.x=-1.6,e.shL.rotation.z=-.3,e.shR.rotation.z=.3,this.mouth=1,e.spine.rotation.x=-.15),s==="flail"&&(e.shL.rotation.z=2.2+Math.sin(this.t*15)*.6,e.shR.rotation.z=-2.2+Math.sin(this.t*13)*.6,this.mouth=1);let u=this.headYaw+((s==="idle"||s==="talk")&&Math.abs(this.headYaw)<.05&&this.idleLook||0);this.idleLook=0,e.neck.rotation.y=u*.4,e.head.rotation.y=u*.6,e.head.rotation.x=s==="sit"?.05:e.head.rotation.x,e.head.rotation.z=s==="sit"?0:this.stance?this.stance.tilt:0,this.mouth=wn(this.mouth,0,4,t),this.mouthMesh&&(this.mouthMesh.scale.y=.001*this.s+this.mouth*.012*this.s)}startRagdoll(t,e,n,s=0){let r=this.J;this.root.updateMatrixWorld(!0);let a=["hips","chest","head","shL","elL","wrL","shR","elR","wrR","hipL","knL","anL","hipR","knR","anR"].map(d=>{let f=r[d].getWorldPosition(new L);return d==="head"&&(f.y+=.1*this.s),d.startsWith("wr")&&(f.y-=.05*this.s),d.startsWith("an")&&(f.y-=.05*this.s),f}),l=a.map((d,f)=>{let m=d.clone(),x=(d.y-.2)*s;return m.x-=(t+x*0)/60,m.y-=(e+x*.5)/60,m.z-=n/60,m}),u=[[0,1],[1,2],[1,3],[1,6],[3,6],[3,4],[4,5],[6,7],[7,8],[0,9],[0,12],[9,12],[9,10],[10,11],[12,13],[13,14],[3,9],[6,12],[3,12],[6,9],[2,3],[2,6]].map(([d,f])=>[d,f,a[d].distanceTo(a[f])]),h={};for(let d of["hips","chest","head","shL","elL","shR","elR","hipL","knL","hipR","knR"])h[d]=r[d].getWorldQuaternion(new je);if(this.rag={pts:a,prev:l,cons:u,quats:h,t:0,still:0},this.skinMeshes)for(let d of this.skinMeshes)d.frustumCulled=!1;this.state="rag",this.mouth=1}ragStep(t){let e=this.rag;e.t+=t;let n=-9.8*t*t,s=this.world,r=2,o=t/r;for(let a=0;a<r;a++){let l=0;for(let c=0;c<e.pts.length;c++){let u=e.pts[c],h=e.prev[c],d=(u.x-h.x)*.995,f=(u.y-h.y)*.995,m=(u.z-h.z)*.995;h.copy(u),u.x+=d,u.y+=f+n/(r*r),u.z+=m,l+=Math.abs(d)+Math.abs(f)+Math.abs(m);let x=c===2?.11:.06;if(u.y<x&&(u.y=x,h.x=u.x-d*.6,h.z=u.z-m*.6,h.y=u.y+f*.2),s){let g=Math.floor(u.x/1.2),p=Math.floor(u.z/1.2);if(Sn(s(g,p))){let y=u.x/1.2-g,_=u.z/1.2-p,v=[[y,-1,0],[1-y,1,0],[_,0,-1],[1-_,0,1]].filter(S=>!Sn(s(g+S[1],p+S[2]))).sort((S,E)=>S[0]-E[0]);if(v.length){let S=v[0];S[1]?(u.x=(g+(S[1]>0?1:0))*1.2+S[1]*.01,h.x=u.x+(u.x-h.x)*.3):(u.z=(p+(S[2]>0?1:0))*1.2+S[2]*.01,h.z=u.z+(u.z-h.z)*.3)}}}}e.move=l;for(let c=0;c<4;c++)for(let[u,h,d]of e.cons){let f=e.pts[u],m=e.pts[h],x=m.x-f.x,g=m.y-f.y,p=m.z-f.z,y=Math.hypot(x,g,p)||1e-6,_=(y-d)/y*.5;f.x+=x*_,f.y+=g*_,f.z+=p*_,m.x-=x*_,m.y-=g*_,m.z-=p*_}}this.applyRag(),e.still=e.move<.02?e.still+t:0,(e.still>.6&&e.t>1.8||e.t>6)&&this.beginGetup()}applyRag(){let t=this.rag,e=t.pts,n=this.J,s=t.quats,r=(y,_)=>{let v=y.clone().normalize(),S=_.clone().normalize(),E=new L().crossVectors(v,S).normalize(),T=new L().crossVectors(E,v);return new je().setFromRotationMatrix(new Kt().makeBasis(v,T,E))},o=r(e[9].clone().sub(e[12]),e[1].clone().sub(e[0])),a=r(e[3].clone().sub(e[6]),e[2].clone().sub(e[1])),l=(y,_,v)=>{let S=s[y],E=new L(0,-1,0).applyQuaternion(S),T=e[v].clone().sub(e[_]).normalize(),P=new je().setFromUnitVectors(E,T).multiply(S);return s[y]=P,P},c=l("shL",3,4),u=l("elL",4,5),h=l("shR",6,7),d=l("elR",7,8),f=l("hipL",9,10),m=l("knL",10,11),x=l("hipR",12,13),g=l("knR",13,14),p=y=>y.clone().invert();this.root.position.set(0,0,0),this.root.quaternion.identity(),n.hips.position.copy(e[0]),n.hips.quaternion.copy(o),n.spine.quaternion.identity(),n.chest.quaternion.copy(p(o).multiply(a)),n.neck.quaternion.identity(),n.head.quaternion.identity(),n.shL.quaternion.copy(p(a).multiply(c)),n.elL.quaternion.copy(p(c).multiply(u)),n.shR.quaternion.copy(p(a).multiply(h)),n.elR.quaternion.copy(p(h).multiply(d)),n.hipL.quaternion.copy(p(o).multiply(f)),n.knL.quaternion.copy(p(f).multiply(m)),n.hipR.quaternion.copy(p(o).multiply(x)),n.knR.quaternion.copy(p(x).multiply(g)),this.blob.position.set(0,.01-e[0].y+.01,0),this.blob.visible=!1}beginGetup(){let t=this.J,e={};for(let r in t)e[r]=t[r].quaternion.clone();let n=t.hips.position.clone(),s=this.rag.pts[2].clone().sub(this.rag.pts[0]);this.x=n.x,this.z=n.z,this.yaw=Math.atan2(s.x,s.z),this.getup={t:0,from:e,hp:n},this.rag=null,this.state="getup"}getupStep(t){let e=this.getup;e.t+=t;let n=Math.min(1,e.t/1.1),s=n*n*(3-2*n),r=this.J,o=new je;for(let a in r)a!=="hips"&&r[a].quaternion.copy(e.from[a]).slerp(o,s);if(r.hips.quaternion.copy(e.from.hips).slerp(new je().setFromAxisAngle(F_(0,1,0),this.yaw),s),this.root.position.set(0,0,0),r.hips.position.set(e.hp.x,e.hp.y+(this.legLen-e.hp.y)*s,e.hp.z),n>=1&&(this.getup=null,this.state="idle",this.root.position.set(this.x,0,this.z),this.root.rotation.set(0,this.yaw,0),r.hips.position.copy(this.rest.hips),r.hips.quaternion.identity(),this.blob.visible=!0,this.blob.position.set(0,.01,0),this.recovered=!0,this.skinMeshes))for(let a of this.skinMeshes)a.frustumCulled=!0}};var te={L:2.2,W:1,deck:.62,headZ:-.62,eye:[0,.62+.72,-.55]};function Su(i,t={}){let e=new Rt,n=new Rt;n.add(Pt(.86,.12,1.9,i.greyPlastic,0,.24,0)),n.add(Pt(.7,.18,.3,i.darkSteel,0,.36,0)),n.add(Pt(.9,.05,2.04,i.steel,0,te.deck-.03,0));let s=1.32,r=ri(.88,s,.14,.05,i.mattress);r.rotation.x=-Math.PI/2,r.position.set(0,te.deck+.07,1.02-s/2),n.add(r);let o=ri(.9,s+.02,.02,.04,i.sheet);o.rotation.x=-Math.PI/2,o.position.set(0,te.deck+.145,1.02-s/2),n.add(o);let a=new Rt;a.position.set(0,te.deck+.07,1.02-s),a.rotation.x=t.ward?.35:.62;let l=ri(.88,.7,.14,.05,i.mattress);l.rotation.x=-Math.PI/2,l.position.set(0,0,-.35),a.add(l);let c=ri(.9,.72,.02,.04,i.sheet);c.rotation.x=-Math.PI/2,c.position.set(0,.075,-.35),a.add(c);let u=new V(new he(1,20,12),i.pillow);u.scale.set(.34,.07,.2),u.position.set(0,.14,-.55),a.add(u),n.add(a);let h=ri(.92,.5,.05,.08,i.offWhite);h.position.set(0,te.deck+.32,-1.07),n.add(h);let d=ri(.92,.42,.05,.08,i.offWhite);d.position.set(0,te.deck+.26,1.06),n.add(d),n.add(Pt(.8,.06,.06,i.woodLight,0,te.deck+.5,1.06)),n.add(Pt(.7,.035,.035,i.chrome,0,te.deck+.62,-1.12));for(let y of[-.35,.35])n.add(be(.017,.017,.12,i.chrome,y,te.deck+.56,-1.12,8));for(let y of[-1,1])for(let[_,v]of[[-.95,-.15],[.05,.85]]){let S=(_+v)/2,E=v-_,T=te.deck+.18,P=te.deck+.42;n.add(be(.016,.016,E,i.chrome,y*.47,P,S,10).rotateX(Math.PI/2)),n.add(be(.012,.012,E,i.chrome,y*.47,T,S,8).rotateX(Math.PI/2));for(let M of[_+.05,S,v-.05])n.add(be(.012,.012,P-T,i.chrome,y*.47,(T+P)/2,M,6));n.add(Pt(.012,.16,E-.12,i.greyPlastic,y*.47,(T+P)/2,S))}let f=Pt(.24,.32,.01,i.white,.18,te.deck+.2,1.1);n.add(f),n.add(Pt(.06,.025,.02,i.steel,.18,te.deck+.35,1.105)),t.ward||(n.add(be(.012,.012,1.4,i.chrome,-.45,te.deck+.6,-1.05,8)),n.add(Pt(.25,.012,.012,i.chrome,-.45,te.deck+1.3,-1.05)));let m=Fe(n);e.add(m);let x=null;if(!t.ward){x=new Rt,x.position.set(-.36,te.deck+1.3,-1.05);let y=new V(new he(.07,12,10),new jt({color:15267071,transparent:!0,opacity:.55,roughness:.08}));y.scale.set(1,1.6,.45),y.position.y=-.13,x.add(y);let _=be(.003,.003,.8,i.white,0,-.6,0,4);x.add(_),e.add(x)}let g=[];for(let[y,_]of[[-.36,-.82],[.36,-.82],[-.36,.82],[.36,.82]]){let v=new Rt;v.position.set(y,.18,_);let S=Pt(.04,.12,.08,i.darkSteel,0,-.03,-.03);v.add(S);let E=new Rt;E.position.set(0,-.1,-.05);let T=be(.075,.075,.045,i.rubber,0,0,0,16);T.rotation.z=Math.PI/2,E.add(T);let P=be(.03,.03,.05,i.steel,0,0,0,8);P.rotation.z=Math.PI/2,E.add(P),v.add(E),e.add(v),g.push({piv:v,wh:E,yaw:0})}let p=new V(new we(1.3,2.6),i.blob);if(p.rotation.x=-Math.PI/2,p.position.y=.012,e.add(p),e.userData={casters:g,iv:x,back:a},t.ward){let y=ri(.92,1.3,.06,.05,i.blanket);y.rotation.x=-Math.PI/2,y.position.set(0,te.deck+.18,.35),y.castShadow=!0,e.add(y)}return e}function G_(i,t){let o=new we(1.14,1.55,34,44);o.rotateX(-Math.PI/2);let a=o.attributes.position,l=te.deck+.15;for(let h=0;h<a.count;h++){let d=a.getX(h),f=a.getZ(h)+.2,m=.02;for(let p of t.oneLeg?[-.12]:[-.12,.12]){let y=Math.abs(d-p),_=.09+(.97-f)*.04;m=Math.max(m,Math.sqrt(Math.max(0,_*_-y*y))*.9)}let x=.78;if(f>x-.12)for(let p of t.oneLeg?[-.12]:[-.12,.12]){let y=Math.hypot((d-p)*1.4,(f-x)*1);m=Math.max(m,.2*Math.exp(-y*y/.012))}m+=Math.sin(d*23+f*7)*.004+Math.sin(f*31)*.003;let g=Math.abs(d)-.42;g>0&&(m-=g*g*6+g*.4),f>.95&&(m-=(f-.95)*2.5),a.setY(h,l+m),a.setZ(h,f)}o.computeVertexNormals();let c=o.attributes.uv;for(let h=0;h<c.count;h++)c.setXY(h,c.getX(h)*1.14/.4,c.getY(h)*1.55/.4);let u=new V(o,i.blanket);return u.castShadow=!0,u.receiveShadow=!0,u}function Np(i,t,e,n){let s=new Rt,r=ue([[0,.04,.037],[-.06,.043,.039],[-.15,.036,.031],[-.24,.028,.021],[-.28,.027,.02]],{seg:20});r.rotateX(-Math.PI/2);let o=new V(r,n&&n.long?n:t);if(s.add(o),n){let x=ue(n.long?[[.02,.052,.05],[-.24,.036,.032],[-.25,.036,.032]]:[[.02,.07,.066],[-.06,.066,.062],[-.09,.066,.062]],{seg:20});x.rotateX(-Math.PI/2),s.add(new V(x,n))}if(n&&n.long){let x=ue([[-.22,.033,.03],[-.255,.032,.029]],{seg:18});x.rotateX(-Math.PI/2),s.add(new V(x,n.cuff))}let a=new Rt;a.position.z=.27,s.add(a);let l=ue([[0,.026,.014],[-.035,.038,.016],[-.075,.042,.013],[-.092,.039,.011]],{seg:18,pow:3});l.rotateX(-Math.PI/2);let c=new V(l,t);a.add(c);let u=[],h=[-.027,-.009,.009,.027],d=[.036,.042,.04,.032];for(let x=0;x<4;x++){let g=new Rt;g.position.set(h[x]*e*1.1,0,.088),a.add(g);let p=new V(new Dn(.0085,d[x]*.55,4,8),t);p.rotation.x=Math.PI/2,p.position.z=d[x]*.3,g.add(p);let y=new Rt;y.position.z=d[x]*.6,g.add(y);let _=new V(new Dn(.0078,d[x]*.45,4,8),t);_.rotation.x=Math.PI/2,_.position.z=d[x]*.25,y.add(_);let v=new V(new he(.006,8,6),i.lip);v.material=new jt({color:15319732,roughness:.2}),v.scale.set(1,.4,1.2),v.position.set(0,.007,d[x]*.45),y.add(v),u.push({f:g,j2:y})}let f=new Rt;f.position.set(-.04*e,-.005,.03),f.rotation.y=-.7*e,a.add(f);let m=new V(new Dn(.01,.04,4,8),t);return m.rotation.x=Math.PI/2,m.position.z=.025,f.add(m),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),{g:s,wrist:a,fingers:u,th:f}}var W_=(()=>{let i;return()=>{if(i)return i;if(typeof document>"u")return null;let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d");e.fillStyle="#f4f0e6",e.fillRect(0,0,512,256);let n=Pe(9),s=["#1d4fa0","#c2271f","#222","#1d8a4a","#8a2fb0"],r=["Get well Sven!","Ski you soon","Pylon 1 : Sven 0","xox Mum","Lars was here","OUCH"];for(let o=0;o<6;o++)e.save(),e.translate(20+o%3*160+n()*20,50+Math.floor(o/3)*110+n()*30),e.rotate((n()-.5)*.8),e.fillStyle=s[o%s.length],e.font=`${18+n()*14|0}px "Comic Sans MS", "Marker Felt", cursive`,e.fillText(r[o%r.length],0,0),e.restore();return e.strokeStyle="#c2271f",e.lineWidth=4,e.beginPath(),e.moveTo(300,60),e.bezierCurveTo(280,30,240,60,300,100),e.bezierCurveTo(360,60,320,30,300,60),e.stroke(),i=new Ln(t),i.colorSpace=ge,i.wrapS=i.wrapT=Mn,i}})();function Fp(i,t,e=1){let n=new Rt,s=new V(Fo(.05*e,.052*e,.045*e,{seg:24,rings:14}),t);s.position.set(.012*e,-.012*e,.006*e),n.add(s);for(let h=0;h<4;h++){let d=(.062-Math.abs(h-1.2)*.006)*e,f=new Dn(.0125*e,d,6,12);f.rotateZ(Math.PI/2);let m=new V(f,t);m.position.set(.016*e,(.026-h*.022)*e,-.036*e),m.rotation.y=-.12,n.add(m)}let r=new cn({color:t.color.clone().lerp(new It(13789274),.45),roughness:.32,clearcoat:.4,clearcoatRoughness:.25,emissive:9050644,emissiveIntensity:.15,normalMap:t.normalMap,normalScale:new ot(.2,.2),sheen:.4,sheenColor:new It(.9,.3,.3)}),o=ue([[0,.03,.03],[.05,.058,.055],[.12,.074,.07],[.19,.072,.068],[.24,.058,.055],[.275,.034,.032],[.29,.001,.001]].map(h=>h.map(d=>d*e)),{seg:28}),a=new V(o,r);a.position.set(.005*e,.03*e,.01*e),n.add(a);let l=new V(new he(1,20,12,0,Math.PI*2,0,Math.PI*.4),new cn({color:15250598,roughness:.2,clearcoat:1,clearcoatRoughness:.1}));l.scale.set(.04*e,.016*e,.05*e),l.rotation.x=-Math.PI/2,l.position.set(0,.226*e,-.05*e),a.add(l);let c=new Rt;n.add(c);{let h=ue([[.11,.066,.063],[.1,.071,.068],[0,.066,.063],[-.02,.06,.057],[-.03,.055,.052]].map(f=>f.map(m=>m*e)),{seg:28,tile:.08,fold:(f,m)=>.04*Math.sin(m*18+f*1)}),d=new V(h,i.bandage);d.position.set(.005*e,.03*e,.01*e),c.add(d)}let u=new V(new _e(.03*e,.06*e,.004*e),new jt({color:15326404,roughness:.7}));return u.position.set(0,.1*e,-.08*e),c.add(u),n.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),{g:n,thumb:a,wrap:c}}var br=class{constructor(t,e){this.g=new Rt,this.feature=e.feature;let n=t.skin(e.skin);this.skin=n;let s=e.feature,r=s==="cast";this.blanket=G_(t,{oneLeg:r}),this.g.add(this.blanket);let o=t.gown;s==="nose"&&(o=t.fabric([50,54,68]).clone(),o.long=!0,o.cuff=t.fabric([246,246,242]));let a=Fo(.24,.3,.12,{seg:36,rings:20,fold:(c,u)=>.02*Math.sin(c*7+u*4)});a.rotateX(Math.PI/2-.5);let l=new V(a,s==="nose"?o:t.gown);if(l.position.set(0,te.deck+.36,-.22),this.g.add(l),this.hands=[Np(t,n,1,o),Np(t,n,-1,o)],this.hands.forEach(c=>this.g.add(c.g)),this.grip=[0,0],this.raise=[0,0],this.t=0,this.feat=new Rt,this.g.add(this.feat),this.wob={a:0,v:0,b:0,vb:0},s==="cast"){let c=W_(),u=c?new jt({map:c,roughness:.85}):t.cast,h=new Rt;h.position.set(.25,te.deck+.25,-.25),this.feat.add(h),this.castLeg=h;let d=new en(.155,.135,1.05,28,6);d.rotateX(Math.PI/2),d.translate(0,0,.55);let f=new V(d,u);f.castShadow=!0,h.add(f);let m=new V(new he(1,20,14),u);m.scale.set(.14,.18,.17),m.position.set(0,.04,1.08),h.add(m);for(let g=0;g<5;g++){let p=new V(new he(.022-g*.0025,10,8),n);p.position.set(-.07+g*.035,.12-Math.abs(g-1)*.012,1.22),p.scale.z=1.3,h.add(p)}let x=new V(new he(1,16,10),t.pillow);x.scale.set(.28,.09,.25),x.position.set(.25,te.deck+.17,.55),this.g.add(x),h.rotation.x=-.05}else if(s==="belly"){let c=new V(Fo(1,1,1,{seg:40,rings:24,tile:.5263157894736842}),t.gown);c.scale.set(.38,.4,.19),c.rotation.x=Math.PI/2,c.castShadow=!0,this.belly=c,c.position.set(0,te.deck+.24,.04),this.feat.add(c);let u=new V(new he(.02,8,6),t.gown);u.position.set(0,te.deck+.425,.2),this.feat.add(u),this.navel=u}else if(s==="hair"){let c=new cn({color:6178358,roughness:.5,sheen:.9,sheenRoughness:.3,sheenColor:new It(13214334),side:de});this.curls=[];let u=new Rt;u.position.set(0,te.deck+.86,-.55),u.rotation.x=Math.PI/2,u.scale.set(1.15,1,.8),this.feat.add(u),this.fringe=u;let h=new jt({color:3812386,roughness:.9});u.add(new V(new mn(.2,.062,12,32,Math.PI),h));{let d=Pe(77),f=[];for(let x=0;x<130;x++){let g=d()*6.283,p=.05+d()*.022,y=(d()-.5)*3,_=[];for(let S=0;S<=24;S++){let E=S/24,T=E*Math.PI,P=g+E*y,M=.2+Math.cos(P)*p;_.push(new L(Math.cos(T)*M,Math.sin(T)*M,Math.sin(P)*p))}let v=new Vn(new En(_),40,.004+d()*.004,5);f.push(v)}let m=new V(si(f),c);m.castShadow=!0,u.add(m)}for(let[d,f]of[[-.2,.1],[.21,.12]]){let m=new Rt;m.position.set(d*1.15,te.deck+.86,-.36),this.feat.add(m);let x=[];for(let p=0;p<12;p++){let y=[],_=p*.52+p%3*.2,v=.013+p%4*.0025;for(let S=0;S<=40;S++){let E=S/40,T=1-E*.4;y.push(new L(Math.cos(E*16+_)*v*T+Math.sin(_)*.003,-E*f,Math.sin(E*16+_)*v*T))}x.push(new Vn(new En(y),90,.0022,4))}let g=new V(si(x),c);m.add(g),this.curls.push({piv:m,a:0,v:0,b:0,vb:0})}}else if(s==="thumb"){let c=new Rt;c.position.set(-.2,te.deck+.55,-.15),this.feat.add(c),this.thumb=c;let u=Fp(t,n,1);c.add(u.g),this.thumbBall=u.wrap,this.thumbTip=u.thumb;let h=ue([[.02,.034,.03],[-.02,.036,.031],[-.1,.042,.037],[-.22,.05,.045],[-.34,.054,.049]],{seg:24}),d=new V(h,n);d.position.set(.012,-.04,0),d.rotation.x=.75,c.add(d);let f=ue([[-.24,.07,.066],[-.3,.074,.07],[-.42,.078,.074]],{seg:24,fold:Yn(5,.05,7)}),m=new V(f,t.gown);m.position.copy(d.position),m.rotation.copy(d.rotation),c.add(m)}else if(s==="nose"){let c=new Rt;c.position.set(0,te.deck+.6,-.44),c.scale.setScalar(.5),this.feat.add(c),this.nose=c;let u=new V(new he(1,24,16),n);u.scale.set(.05,.07,.045),u.rotation.x=Math.PI/2,u.position.set(0,-.01,.03),c.add(u);let h=new V(new he(1,24,16),t.bandage);h.scale.set(.055,.06,.03),h.rotation.x=Math.PI/2,h.position.set(0,.01,.03),c.add(h);let d=new V(new he(1,12,8),t.red);d.scale.set(.06,.025,.02),d.position.set(0,te.deck+.47,-.3),this.feat.add(d);let f=new V(new he(1,16,12),t.white);f.scale.set(.08,.05,.2),f.position.set(0,te.deck+.42,-.24),f.rotation.x=.5,this.feat.add(f);let m=new Rt;m.position.set(.15,te.deck+.45,-.2);for(let x=0;x<7;x++){let g=new V(new he(.018,8,6),t.flowerW),p=x/7*6.28;g.position.set(Math.cos(p)*.022,Math.sin(p)*.022,0),m.add(g)}m.add(new V(new he(.014,8,6),t.yellow)),this.feat.add(m)}this.g.traverse(c=>{c.isMesh&&(c.receiveShadow=!0)})}update(t,e){this.t+=t;let n=this.t,s=ye(e.scared,0,1);for(let o=0;o<2;o++){if(this.feature==="thumb"&&o===1)continue;this.grip[o]=wn(this.grip[o],s,s>this.grip[o]?12:2.5,t);let a=this.hands[o],l=o===0?1:-1,c=this.grip[o],u=new L(l*.28,te.deck+.36,-.32),h=new L(l*.22,te.deck+.26,.12),d=new L(l*.47,te.deck+.42,-.02),f=c*(Math.sin(n*37+o)*.01+e.bump*.04),m=h.clone().lerp(d,c);m.y+=f,a.g.position.copy(u),a.g.lookAt(m.clone().applyMatrix4(this.g.matrixWorld));for(let x of a.fingers)x.f.rotation.x=.25+c*1.1,x.j2.rotation.x=.2+c*1.3;a.th.rotation.x=.2+c*.8}let r=this.wob;if(r.v+=(-r.a*120-r.v*7)*t+e.bump*9+e.lat*.6*t*60*.02,r.a+=r.v*t,r.vb+=(-r.b*90-r.vb*6)*t+e.lat*t*3,r.b+=r.vb*t,this.castLeg&&(this.castLeg.rotation.x=-.12+r.a*.15,this.castLeg.rotation.z=r.b*.2),this.belly){let o=r.a*.6;this.belly.scale.set(.38*(1-o*.3),.4*(1-o*.3),.19*(1+o)),this.belly.position.x=r.b*.08,this.navel.position.set(r.b*.08,te.deck+.425+o*.19,.2+Math.sin(n*2)*.003)}if(this.curls)for(let o of this.curls)o.v+=(-o.a*30-o.v*2)*t+e.lat*t*4+e.bump*5,o.a+=o.v*t,o.vb+=(-o.b*30-o.vb*2)*t-e.speedDelta*.5,o.b+=o.vb*t,o.piv.rotation.z=o.a,o.piv.rotation.x=o.b+Math.sin(n*1.3)*.05;if(this.thumb){let o=Math.pow(Math.max(0,Math.sin(n*7.5)),8);this.thumbBall.scale.setScalar(1+o*.03),this.thumbTip.scale.set(1+o*.09,1+o*.05,1+o*.09),this.thumbTip.material.emissiveIntensity=.15+o*.6,this.thumb.rotation.z=r.b*.6+Math.sin(n*1.1)*.05,this.thumb.rotation.x=r.a*.4-e.scared*.3}this.nose&&(this.nose.rotation.z=r.b*.3,this.nose.position.y=te.deck+.6+r.a*.01)}};function sc(i,t,e){let n=t.J,s=t.s;if(e==="cast"){let r=new V(new en(.17,.15,.85,20),i.cast);r.position.y=-.3,n.knR.add(r);let o=new V(new en(.2,.17,.5,20),i.cast);o.position.y=-.2,n.hipR.add(o)}if(e==="belly"){let r=new V(Fo(1,1,1,{seg:36,rings:20,tile:.5555555555555556}),i.gown);r.scale.set(.25,.27,.24),r.position.set(0,.02,.1),n.spine.add(r)}if(e==="hair"){let r=new V(new Li([[0,0],[.068,0],[.093,.03],[.122,.08],[.158,.18],[.178,.38],[.163,.62],[.113,.8],[.05,.88],[0,.9]].map(o=>new ot(o[0],o[1])),24),i.hair(7232074));r.position.set(0,.11*s+.028,-.03),n.head.add(r)}if(e==="thumb"){let r=Fp(i,t.skinM,s);r.g.position.set(0,-.06*s,0),r.g.rotation.x=Math.PI,r.g.scale.setScalar(.8),n.wrL.add(r.g)}if(e==="nose"){let r=new V(new he(1,16,12),i.bandage);r.scale.set(.024*s,.03*s,.03*s),r.position.set(0,.11*s-.016*s,.098*s),n.head.add(r)}t.root.traverse(r=>{r.isMesh&&(r.castShadow=!0)})}var Bp=[-.72,0,.72],Bo=.5,rc=class{constructor(t,e,n){this.x=t,this.z=e,this.h=n,this.vx=0,this.vz=0,this.w=0,this.m=1,this.I=.45,this.contacts=[],this.lastImpact=0}fwd(){return[Math.sin(this.h),-Math.cos(this.h)]}right(){return[Math.cos(this.h),Math.sin(this.h)]}speed(){let[t,e]=this.fwd();return this.vx*t+this.vz*e}circle(t){let[e,n]=this.fwd();return[this.x+e*Bp[t],this.z+n*Bp[t]]}drive(t,e,n,s,r=1){let[o,a]=this.fwd(),[l,c]=this.right(),u=this.vx*o+this.vz*a,h=this.vx*l+this.vz*c,d=s?8.2:6.2,f=s?6:4.6;e>0?u+=e*f*t*ye(1-u/d,0,1)*(u<0?2.2:1):e<0?(u+=e*(u>0?9:3)*t,u=Math.max(u,-2.6)):u*=Math.exp(-.9*t),u*=Math.exp(-.08*t),h*=Math.exp(-6.5*r*t);let m=Math.abs(u),x=n*(1.15+.7*Math.min(1,m/2.5))*(m>5?1-(m-5)*.07:1);this.w+=(x-this.w)*Math.min(1,t*7),h+=-this.w*u*.06*t*6,this.vx=o*u+l*h,this.vz=a*u+c*h,this.h+=this.w*t,this.x+=this.vx*t,this.z+=this.vz*t}impulse(t,e,n,s,r=.25,o=.2){let a=t-this.x,l=e-this.z,c=this.vx-this.w*l,u=this.vz+this.w*a,h=c*n+u*s;if(h>=0)return 0;let d=a*s-l*n,f=1/this.m+d*d/this.I,m=-(1+r)*h/f;this.vx+=m*n/this.m,this.vz+=m*s/this.m,this.w+=m*d/this.I*.6;let x=-s,g=n,p=c*x+u*g,y=ye(-p/(1/this.m+.5),-o*m,o*m);return this.vx+=y*x,this.vz+=y*g,-h}};function ac(i,t,e,n){let s=[],r=Math.floor(i/1.2),o=Math.floor(t/1.2);for(let a=o-1;a<=o+1;a++)for(let l=r-1;l<=r+1;l++){let c=n(l,a);if(!c)continue;let u=c===2?.14:0,h=l*1.2+u,d=(l+1)*1.2-u,f=a*1.2+u,m=(a+1)*1.2-u,x=ye(i,h,d),g=ye(t,f,m),p=i-x,y=t-g,_=Math.hypot(p,y);if(_===0){let v=[[i-h,-1,0],[d-i,1,0],[t-f,0,-1],[m-t,0,1]].sort((S,E)=>S[0]-E[0])[0];s.push([i,t,v[1],v[2],e+v[0],c]);continue}_<e&&s.push([x,g,p/_,y/_,e-_,c])}return s}function X_(i,t,e,n,s,r,o){let a=e-i,l=n-t,c=a*a+l*l||1e-9,u=ye(((s-i)*a+(r-t)*l)/c,0,1),h=i+a*u,d=t+l*u,f=s-h,m=r-d,x=Math.hypot(f,m);return x<o?{px:h,pz:d,nx:x?f/x:0,nz:x?m/x:1,pen:o-x,t:u}:null}function q_(i,t,e=t.angle){let n,s;return i.axisZ?(n=(t.side?-1:1)*Math.cos(e),s=Math.sin(e)):(n=Math.sin(e),s=(t.side?-1:1)*Math.cos(e)),[t.hx+n*t.len,t.hz+s*t.len]}function Y_(i,t){let e=i.axisZ?t.side?1:-1:t.side?-1:1;t.hinge.rotation.y=e*t.angle}function Op(i,t,e,n){let s=0,r=!0,o=0;for(let c of i.leaves)Math.abs(c.angle)>.25&&(r=!1);let a=i.axisZ?n[1]:n[0];for(let c of i.leaves){let u=c.angle;for(let[h,d,f]of e){let m=0;for(;m++<40;){let[x,g]=q_(i,c);if(!X_(c.hx,c.hz,x,g,h,d,f+.03))break;let y=i.axisZ?d-i.line:h-i.line,_=Math.abs(a)>.3?Math.sign(a):-Math.sign(y||1);if(Math.abs(c.angle)>.4&&(_=Math.sign(c.angle)),c.angle+=_*.06,Math.abs(c.angle)>1.75){c.angle=Math.sign(c.angle)*1.75;break}}}if(c.angle!==u){s++;let h=(c.angle-u)/Math.max(t,.001);c.w=Math.abs(h)>Math.abs(c.w)||Math.sign(h)!==Math.sign(c.w)?h:c.w,o=Math.max(o,Math.abs(h))}}for(let c of i.leaves)i.hold>0?c.w+=(Math.sign(c.angle||1)*1.55-c.angle)*30*t-c.w*6*t:c.w+=(-c.angle*22-c.w*2.4)*t,c.angle+=c.w*t,c.angle=ye(c.angle,-1.8,1.8),Math.abs(c.angle)>=1.8&&(c.w*=-.4),Y_(i,c);i.hold>0&&(i.hold-=t);let l=s&&r&&Math.abs(a)>2.6;if(l){let c=Math.sign(i.leaves.find(u=>Math.abs(u.angle)>.01)?.angle||a||1);for(let u of i.leaves){let h=Math.sign(u.angle)||c;u.w=h*Math.max(Math.abs(u.w),9+Math.abs(a)*1.4)}}return{hit:s,burst:l,closedBefore:r}}var oc=class{constructor(t,e,n,s,r={}){this.obj=t,this.x=e,this.z=n,this.y=0,this.r=s,this.vx=0,this.vz=0,this.vy=0,this.yaw=t.rotation.y,this.topple=r.topple??!0,this.light=r.light??1,this.tilt=0,this.tiltV=0,this.ax=1,this.az=0,this.yawV=0,this.asleep=!0,this.lieH=r.lieH??s,this.friction=r.friction??4,this.sat=null,this.hits=0}hit(t,e,n){let s=this.light;this.asleep=!1,this.hits++,this.vx=t*(1.1+.5*s)+(Math.random()-.5)*n*.6,this.vz=e*(1.1+.5*s)+(Math.random()-.5)*n*.6,this.vy=Math.min(5.5,n*(.35+.45*s))*(this.topple?1:.4);let r=Math.hypot(this.vx,this.vz)||1;this.ax=-this.vz/r,this.az=this.vx/r,this.tiltV=this.topple?n*(1.2+s):0,this.yawV=(Math.random()-.5)*n*2.2}step(t,e){if(this.asleep)return;this.vy-=9.8*t,this.y+=this.vy*t;let n=this.topple?this.lieH*Math.abs(Math.sin(this.tilt)):0,s=this.y<=n;if(s){this.y=n,this.vy<-1.5?this.vy*=-.3:this.vy=0;let o=Math.exp(-this.friction*t);this.vx*=o,this.vz*=o,this.yawV*=Math.exp(-3*t)}this.x+=this.vx*t,this.z+=this.vz*t,this.yaw+=this.yawV*t;for(let o of ac(this.x,this.z,this.r,e)){this.x+=o[2]*o[4],this.z+=o[3]*o[4];let a=this.vx*o[2]+this.vz*o[3];a<0&&(this.vx-=1.5*a*o[2],this.vz-=1.5*a*o[3])}if(this.topple&&(this.tilt+=this.tiltV*t,s)){let o=Math.abs(this.tilt)>.6?Math.sign(this.tilt)*Math.PI/2:0;Math.abs(this.tilt)>Math.PI/2&&(this.tilt=Math.sign(this.tilt)*Math.PI/2,this.tiltV*=-.25),this.tiltV+=(o-this.tilt)*40*t-this.tiltV*6*t}Math.abs(this.vx)+Math.abs(this.vz)+Math.abs(this.vy)+Math.abs(this.tiltV)+Math.abs(this.yawV)<.02&&s&&(this.asleep=!0),this.apply()}apply(){let t=this.obj;t.position.set(this.x,this.y,this.z),t.rotation.set(0,0,0),t.quaternion.setFromAxisAngle({x:this.ax,y:0,z:this.az,isVector3:!0},this.tilt);let e=t.quaternion.clone().setFromAxisAngle({x:0,y:1,z:0,isVector3:!0},this.yaw);t.quaternion.multiply(e)}};var Ge=1.2,Mi=(i,t)=>[(i+.5)*Ge,(t+.5)*Ge],$_={B:"bench",V:"vending",Q:"desk",b:"wardBed",X:"xray",E:"scanner",A:"arch",M:"cabinet"},zp={P:["plant",.3,.7,!0],I:["ivPole",.22,1.2,!0],H:["wheelchair",.38,.9,!1,1.2],T:["trolley",.42,.7,!1,1.6],Y:["wetSign",.2,1.6,!0],C:["waitChair",.28,1.1,!0],k:["cafeTable",.4,.5,!0],K:["cleanCart",.42,.6,!1,1.8],c:["weddingChair",.24,1.4,!0]},lc=["Whoa!","Mind out!","Oi!","Coming through?!","Watch it!","Not again!","Is that a bed?!","Brakes!","My coffee!","Slow down!"],Hp=["Ow!","Gently!","My back!","Was that a wall?","Mama!","Who taught you to drive?"],Z_={cast:["Mind the leg!","That cast cost more than my skis!","My toes are cold."],belly:["Seventy-two hot dogs. A record.","I think it moved.","Easy on the corners!"],hair:["Mind my hair, dear!","Forty years of hairspray, this.","Is it still up?"],thumb:["It throbs when you turn.","Do not touch the thumb.","Nail gun. Long story."],nose:["Can we go faster? I am getting married!","Does it look bad? Be honest.","She is going to kill me."]},Er=[["Sven","m","cast",34,[.98,.83,.74]],["Barry","m","belly",51,[.95,.78,.68]],["Rosa","f","hair",78,[.96,.82,.74]],["Hank","m","thumb",45,[.88,.7,.58]],["Kevin","m","nose",29,[.92,.76,.64]],["Doris","f","cast",71,[.97,.84,.76]],["Gary","m","thumb",38,[.78,.58,.44]],["Priya","f","belly",31,[.74,.55,.42]],["Nigel","m","nose",47,[.96,.8,.7]],["Wendy","f","hair",64,[.9,.74,.62]],["Mr Okafor","m","cast",56,[.45,.3,.22]],["Lou","f","thumb",27,[.85,.66,.52]],["Big Stan","m","belly",60,[.62,.44,.32]],["Mrs Chen","f","thumb",52,[.93,.8,.66]],["Clive","m","nose",41,[.84,.64,.5]]];function kp(i,t,e){let n=rs(e,t.feature==="nose"?"groom":"gown"),s=t.sex?t.sex==="f":t.feature==="hair";Object.assign(n,{sex:s?"f":"m",skin:t.skin,quirk:"none",glasses:t.feature==="hair",beard:!1,hair:t.feature==="hair"?"beehive":s?"short":n.hair,outfit:t.feature==="nose"?"groom":"gown",build:t.feature==="belly"?.9:.5,age:t.age>60?.9:.3}),t.feature==="hair"&&(n.hairCol=7232074);let r=new yi(i,n);return sc(i,r,t.feature),r}var Sr=class{constructor(t,e,n={}){if(this.L=t,this.M=e,this.mode=n.mode||"solo",this.events=[],this.t=0,this.time=0,this.state="intro",this.introT=0,this.timeScale=1,this.slow=0,this.stats={people:0,props:0,doors:0,flips:0,bumps:0},this.chaos={pts:0,chain:0,comboT:0,maxChain:0},this.panic=0,n.shift&&(this.L=t={...t,gags:[]},this.shift={clock:0,saved:0,last:null,job:null}),this.test=n.test||null,this.test?.patient&&!n.shift){let c=this.test.patient;this.L=t={...t,patient:c[0],sex:c[1],feature:c[2],age:c[3],skin:c[4]}}this.root=new Rt,this.floors=t.floors.map((c,u)=>mp(t,u,e)),this.floors.forEach((c,u)=>{c.group.visible=u===t.start.floor,this.root.add(c.group),c.dyn=[],c.people=[],c.staticCells=new Set,c.liftDoor=c.liftDoors[0]||null}),this.fi=t.start.floor,this.lift=t.lift?{...t.lift,car:1-t.start.floor,state:"idle",t:0,open:0,target:null,gagDone:!1,called:!1,ride:0}:null,this.lift&&t.floors.length<2&&(this.lift=null),this.goal=this.findCells(t.goalFloor,"G");let s=this.goal[Math.floor(this.goal.length/2)];if(this.goalCell=s,this.parPath=0,this.lift){let c=this.liftCell(),u=this.floors[this.fi].nav.path(t.start.x,t.start.z,c[0],c[1]),h=this.floors[t.goalFloor].nav.path(c[0],c[1],s[0],s[1]);u&&jl(this.floors[this.fi],e,u.slice(0,-2),"Lifts"),h&&!this.shift&&jl(this.floors[t.goalFloor],e,h,t.dest),this.parPath=(u?u.length:30)+(h?h.length:30)}else{let c=this.floors[0].nav.path(t.start.x,t.start.z,s[0],s[1]);c&&!this.shift&&jl(this.floors[0],e,c,t.dest),this.parPath=c?c.length:40}this.par=Math.round(this.parPath*Ge/4.6+8+(this.lift?12:0)),this.floors.forEach((c,u)=>this.populate(c,u));{let c=this.floors.reduce((h,d)=>h+d.doors.length,0),u=this.floors.reduce((h,d)=>h+d.people.length,0);this.chaosPar=Math.max(1200,Math.round((c*130+u*70+this.par*25)/100)*100)}let[r,o]=Mi(t.start.x,t.start.z),a=t.start.h*Math.PI/180;this.bed=new rc(r,o,a),this.bedObj=Su(e),this.root.add(this.bedObj),this.view=new br(e,t),this.bedObj.add(this.view.g);let l=rs(77,"porter");Object.assign(l,{sex:"m",height:1.86,build:.8,hair:"short",quirk:"moustache",beard:!1,glasses:!1,hairCol:2759700}),this.porter=new yi(e,l),this.porter.root.position.set(0,0,-1.62),this.bedObj.add(this.porter.root),this.porter.state="walk",this.pivot=new Rt,this.bedObj.add(this.pivot),this.makePatient(),this.setPatientLying(),this.showFull(!0),this.syncBed(0),this.nav={route:null,routeT:0,called:new Set,gagUsed:new Set,wrongT:0,stuckT:0,lastCall:-9,pending:[],arrow:0,next:null,liftCalled:!1,near:!1,hintI:0},this.pings=[],this.lastLine=-10,this.bubbles=[],this.wedding=this.floors.some(c=>c.weddingSet)?{triggered:!1}:null,this.eject=null,this.ejectCool=6,this.cam="intro",this.particles=[],this.shift&&this.shiftSetup(),this.say("nurse",this.introLine(),"intro")}introLine(){let t=this.L;return this.shift?`Night shift, Mo. ${t.patient} to ${t.dest} first. Go, go, go!`:`Right, ${t.patient} to ${t.dest}${this.lift?", upstairs":""}. I'll call the turns. Push, Mo!`}makePatient(){this.patient&&(this.pivot.remove(this.patient.root),Bi(this.patient.root)),this.patient=kp(this.M,this.L,this.L.id*13+5+(this.shift?this.shift.saved*31+7:0)),this.pivot.add(this.patient.root),this.patient.root.position.set(0,-.92*this.patient.s,0),this.patient.state="lie"}prewarmGroup(){let t=new Rt,e=new Set;for(let n of Er){let s=n[1]+n[2];if(e.has(s))continue;e.add(s);let r={...this.L,patient:n[0],sex:n[1],feature:n[2],age:n[3],skin:n[4]},o=new br(this.M,r);t.add(o.g);let a=kp(this.M,r,e.size*31);a.pose(.016),t.add(a.root)}return t}addChaos(t,e,n,s){if(this.state!=="play")return;let r=this.chaos;r.chain=r.comboT>0?r.chain+1:1,r.comboT=3.2,r.maxChain=Math.max(r.maxChain,r.chain);let o=Math.min(5,1+(r.chain-1)*.5),a=Math.round(e*o/5)*5;r.pts+=a,this.panic=Math.min(1,this.panic+.22),this.emit("chaos",{kind:t,gain:a,mult:o,chain:r.chain,total:r.pts,x:n??this.bed.x,z:s??this.bed.z})}chaosStars(t){let e=this.chaosPar;return t>=e?3:t>=e*.5?2:t>=e*.15?1:0}shiftSetup(){let t=this.floors[0],e=this.L.floors[0].grid;this.shift.depts=[];for(let[r,o,a]of this.L.floors[0].labels||[]){if(/lift|floor|corridor/i.test(a))continue;let l=null;for(let c=-4;c<=4;c++)for(let u=-4;u<=4;u++){let h=Math.round(r+u),d=Math.round(o+c);if(!t.nav.pass[d*t.W+h])continue;let f=e[d]?.[h];if(f==="D"||f==="d")continue;let m=Math.hypot(h-r,d-o+.6);(!l||m<l[0])&&(l=[m,h,d])}l&&this.shift.depts.push({name:a,cell:[l[1],l[2]]})}let n=new V(new en(.95,.95,4.5,40,1,!0),new pn({color:4063134,transparent:!0,opacity:.22,side:de,depthWrite:!1,blending:fi}));n.position.y=2.25;let s=new V(new Es(.75,1,48),new pn({color:4063134,transparent:!0,opacity:.8,depthWrite:!1,blending:fi}));s.rotation.x=-Math.PI/2,s.position.y=.03,this.beacon=new Rt,this.beacon.add(n,s),this.root.add(this.beacon),this.shiftJob(!0)}shiftJob(t){let e=this.shift,n=this.floors[0],s=this.bed,r=Math.floor(s.x/Ge),o=Math.floor(s.z/Ge),a=e.depts.filter(g=>g!==e.last).map(g=>({d:g,p:n.nav.path(r,o,g.cell[0],g.cell[1])})).filter(g=>g.p),l=a.filter(g=>g.p.length>=16),c=l.length?l:a.sort((g,p)=>p.p.length-g.p.length).slice(0,1),u=c[Math.random()*c.length|0];e.last=u.d;let h=Er[Math.random()*Er.length|0];Object.assign(this.L,{patient:h[0],sex:h[1],feature:h[2],age:h[3],skin:h[4],dest:u.d.name});let d=Math.round((u.p.length*Ge/4.2+6)*Math.max(.6,1-e.saved*.035));e.clock=t?d+14:e.clock+d,e.job={add:d,cells:u.p.length},this.goalCell=u.d.cell,this.goal=[u.d.cell];let[f,m]=Mi(u.d.cell[0],u.d.cell[1]);if(this.beacon.position.set(f,0,m),this.view){let g=this.view.g.visible;this.bedObj.remove(this.view.g),Bi(this.view.g),this.view=new br(this.M,this.L),this.view.g.visible=g,this.bedObj.add(this.view.g)}if(this.patient){let g=this.pivot.visible;this.makePatient(),this.setPatientLying(),this.pivot.visible=g}let x=this.nav;x&&(x.route=null,x.routeT=0,x.called.clear(),x.near=!1),t||this.emit("newjob",{patient:h[0],dest:u.d.name,add:d})}shiftDeliver(){let t=this.shift;t.saved++,this.stats.saved=t.saved;for(let n=0;n<50;n++)this.spawn("confetti",this.bed.x,2.6,this.bed.z,(Math.random()-.5)*4,Math.random()*2,(Math.random()-.5)*4);let e=this.L.patient;this.emit("deliver",{saved:t.saved,patient:e}),this.shiftJob(!1),this.say("nurse",[`${e} delivered! Next, ${this.L.patient} to ${this.L.dest}!`,`Done! Now ${this.L.patient}, ${this.L.dest}, quick!`,`Lovely. ${this.L.patient} needs ${this.L.dest}. Go!`][Math.random()*3|0],"line")}shiftOver(){let t=this.shift;this.state="finish",this.finT=0;let e=t.saved*1e3+this.chaos.pts;this.result={shift:!0,saved:t.saved,chaos:this.chaos.pts,maxChain:this.chaos.maxChain,score:e,time:this.time,stats:{...this.stats}},this.emit("finish",this.result),this.say("nurse",t.saved?`That's the shift! ${t.saved} patient${t.saved>1?"s":""} delivered. Tea?`:"That's the shift. Nobody delivered. Tea anyway?","finish")}findCells(t,e){let n=[];return this.L.floors[t].grid.forEach((s,r)=>s.forEach((o,a)=>o===e&&n.push([a,r]))),n}liftCell(){let t=this.lift;return[Math.round((t.x0+t.x1)/2),Math.round((t.z0+t.z1)/2)]}emit(t,e={}){this.events.push({type:t,...e})}say(t,e,n="line",s={}){this.emit("say",{who:t,text:e,kind:n,...s})}populate(t,e){let n=this.M,s=this.L.floors[e].grid,r=Pe(this.L.id*100+e*7+1),o=(c,u)=>{for(let[h,d]of[[0,-1],[1,0],[0,1],[-1,0]])if(Sn(t.at(c+h,u+d)))return[h,d];return null},a=(c,u)=>{let h=o(c,u);return h?Math.atan2(-h[0],-h[1]):r()*Math.PI*2},l=null;for(let c=0;c<t.H;c++)for(let u=0;u<t.W;u++)s[c][u]==="A"&&(l=[u,c]);for(let c=0;c<t.H;c++)for(let u=0;u<t.W;u++){let h=s[c][u],[d,f]=Mi(u,c);if($_[h]){let m,x=o(u,c);switch(h){case"B":m=tu(n);break;case"V":m=nu(n);break;case"Q":m=iu(n,Ge);break;case"b":m=su(n,Su),this.addWardPatient(m,r);break;case"X":m=ou(n);break;case"E":m=au(n);break;case"A":m=lu(n);break;case"M":m=ru(n);break}h!=="b"&&(m=Fe(m)),m.rotation.y=h==="A"?0:a(u,c),h==="b"&&x&&(m.rotation.y=Math.atan2(-x[0],-x[1]));let g=0,p=0;if(x&&"VMb".includes(h)){let y=h==="b"?.35:.25;g=x[0]*y,p=x[1]*y}m.position.set(d+g,0,f+p),t.group.add(m),h!=="A"&&t.staticCells.add(u+","+c),h==="A"&&(t.weddingSet=!0)}else if(zp[h]){let[m,x,g,p,y]=zp[h],_=h==="C"?eu(n,[[60,110,170],[200,90,60],[70,150,120]][(u+c)%3]):hu[m](n,u*7+c|0);_.rotation.y=l&&h==="c"?Math.atan2(l[0]-u,l[1]-c):a(u,c)+(h==="P"?r()*6:0),_=Fe(_),_.position.set(d,0,f),t.group.add(_);let v=new oc(_,d,f,x,{topple:p,light:g,lieH:y??(h==="P"?.25:x)});if(t.dyn.push(v),h==="c"&&r()<.55){let S=this.addPerson(t,e,u,c,"guest","sit",r);S.yaw=_.rotation.y,S.chair=v,S.p.root.position.set(d,0,f)}}else if(h==="N"||h==="n"){let m=["scrubs","scrubs","doctor","visitor","visitor","gown","porter"][r()*7|0],x=this.addPerson(t,e,u,c,m,h==="N"?"walk":r()<.5?"talk":"idle",r);x.yaw=r()*6.28}else if(h==="g"){let m=l&&Math.abs(u-l[0])<=1&&Math.abs(c-l[1])<=1,x="guest",g="idle";if(m){let y=u<l[0];x=this.L.feature==="nose"?y?"bride":"guest":y?"bride":"groom"}let p=this.addPerson(t,e,u,c,x,g,r);p.yaw=l?Math.atan2(l[0]-u,l[1]+3-c):0,m&&(p.yaw=Math.atan2(l[0]-u,1e-4),p.couple=!0)}}if(l){let[c,u]=l,h=this.addPerson(t,e,c,u,"doctor","talk",r);h.p.look.outfit="priest",h.yaw=0,h.priest=!0,h.x+=0,h.z-=.35}}addWardPatient(t,e){let n=rs(e()*1e6|0,"gown"),s=new yi(this.M,n);s.state="lie",s.root.rotation.x=-Math.PI/2,s.root.position.set(0,te.deck+.22,.95),t.add(s.root),s.pose(.016),t.userData.sleeper=s}addPerson(t,e,n,s,r,o,a){let l=rs(a()*1e6|0,r==="bride"||r==="groom"?"guest":r);r==="bride"&&Object.assign(l,{sex:"f",outfit:"bride",hair:"bun"}),r==="groom"&&Object.assign(l,{sex:"m",outfit:"groom",hair:"short"});let c=new yi(this.M,l);c.world=t.at,t.group.add(c.root);let[u,h]=Mi(n,s),d={p:c,x:u,z:h,yaw:0,home:[n,s],base:o,path:null,pi:0,dodge:0,dodgeDir:[0,0],cool:0,fi:e,wait:a()*3,role:r,bubbleT:0};return c.state=o,t.people.push(d),d}setPatientLying(){this.pivot.position.set(0,te.deck+.3,-.05),this.pivot.rotation.set(-Math.PI/2,0,0),this.patient.state="lie",this.patient.pose(.016)}showFull(t){this.pivot.visible=t,this.view.g.visible=!t}get F(){return this.floors[this.fi]}solidFn(t){let e=this.floors[t],n=this.lift;return(s,r)=>{let o=e.at(s,r);if(Sn(o))return 1;if(e.staticCells.has(s+","+r))return 2;if(o==="l"){let a=e.liftDoor;if(!a||a.open<.85)return 1}return o==="L"&&n&&n.car!==t?1:0}}update(t,e){this.events.length=0,t=Math.min(t,.05);let n=this.slow>0?this.eject?.45:.28:1;this.slow-=t,this.timeScale=wn(this.timeScale,n,this.slow>0?18:5,t);let s=t*this.timeScale;if(this.t+=s,this.state==="intro"&&(this.introT+=t,this.introT>3.4&&(this.state="go",this.showFull(!1),this.cam="fp",this.emit("go"))),this.state==="play"&&(this.time+=s,this.chaos.comboT>0&&(this.chaos.comboT-=s)<=0&&(this.emit("comboEnd",{chain:this.chaos.chain}),this.chaos.chain=0),this.panic=Math.max(0,this.panic-s*.06)),this.shift&&this.state==="play"&&(this.test?.freeze||(this.shift.clock-=s),this.shift.clock<=0&&(this.shift.clock=0,this.shiftOver())),this.beacon){let d=.5+.5*Math.sin(this.t*4);this.beacon.children[0].material.opacity=.3+d*.25,this.beacon.children[1].scale.setScalar(1+d*.12),this.beacon.visible=this.fi===0}this.state==="go"&&(this.state="play");let r=this.state==="play"&&!this.eject&&!(this.lift&&this.lift.ride>0),o=0,a=0,l=!1;r&&(o=e.thr||0,a=e.steer||0,l=!!e.sprint),this.state==="finish"&&(o=0);let c=this.bed,u=[c.vx,c.vz],h=c.speed();c.drive(s,o,a,l),this.collideBed(s,u),this.updateDoors(s),this.updateLift(s,e),this.updatePeople(s);for(let d of this.floors)for(let f of d.dyn)f.step(s,this.solidFn(this.floors.indexOf(d)));if(this.updateEject(s),this.updateParticles(s),this.syncBed(s),this.shift){if(this.state==="play"){let[d,f]=Mi(this.goalCell[0],this.goalCell[1]);Math.hypot(c.x-d,c.z-f)<Ge*1.25&&this.shiftDeliver()}}else if(this.state==="play"&&this.fi===this.L.goalFloor){let d=Math.floor(c.x/Ge),f=Math.floor(c.z/Ge);this.L.floors[this.fi].grid[f]?.[d]==="G"&&this.finish()}return this.state==="finish"&&(this.finT+=t,c.vx*=Math.exp(-3*s),c.vz*=Math.exp(-3*s),c.w*=Math.exp(-4*s)),this.state==="play"&&this.mode==="solo"&&this.navigatorAI(s),this.state==="play"&&this.navigatorTrack(s),this.patientChatter(s),this.pings=this.pings.filter(d=>(d.t+=t)<6),this.events}finish(){this.state="finish",this.finT=0;let t=this.time<=this.par?3:this.time<=this.par*1.4?2:1;this.result={time:this.time,par:this.par,stars:t,stats:{...this.stats},chaos:this.chaos.pts,chaosPar:this.chaosPar,chaosStars:this.chaosStars(this.chaos.pts),maxChain:this.chaos.maxChain},this.emit("finish",this.result),this.say("nurse",this.L.feature==="nose"?"Made it! Go get married, Kevin!":`${this.L.dest}! We made it. Lovely driving.`,"finish"),this.wedding&&this.fi===this.L.goalFloor&&this.L.feature==="nose"&&this.weddingCheer();for(let e=0;e<90;e++)this.spawn("confetti",this.bed.x,2.6,this.bed.z,(Math.random()-.5)*4,Math.random()*2,(Math.random()-.5)*4)}collideBed(t,e){let n=this.bed,s=this.solidFn(this.fi),r=0,o=null,a=0,l=Math.sign(n.speed()||1);for(let h=0;h<2;h++)for(let d=0;d<3;d++){let[f,m]=n.circle(d);for(let x of ac(f,m,Bo,s)){n.x+=x[2]*x[4]*.9,n.z+=x[3]*x[4]*.9;let g=n.impulse(x[0],x[1],x[2],x[3],.28,.25);if(g>r){r=g,o=[x[2],x[3]];let[p,y]=n.fwd();a=-(p*x[2]+y*x[3])*l}}}r>1.2&&(this.stats.bumps++,this.emit("bump",{power:r}),this.panic=Math.min(1,this.panic+.1),this.view.wob.v+=r*.6,this.view.scare=1,r>2.5&&this.t-this.lastLine>3&&this.say("patient",Hp[Math.random()*Hp.length|0],"ouch"),r>4.6&&a>.75&&this.ejectCool<=0&&!this.eject&&this.state==="play"&&this.startEject(r)),this.ejectCool-=t;let c=this.F;for(let h of c.dyn)for(let d=0;d<3;d++){let[f,m]=n.circle(d),x=h.x-f,g=h.z-m,p=Math.hypot(x,g),y=Bo+h.r*.8;if(p<y&&h.y<1){let _=x/(p||1),v=g/(p||1),S=n.vx*_+n.vz*v,E=Math.hypot(n.vx,n.vz);S>.6&&h.cool!==!0&&(h.hit(n.vx,n.vz,E),h.hits===1&&(this.stats.props++,this.addChaos("prop",40+Math.min(60,E*8),h.x,h.z)),this.emit("crash",{power:E,x:h.x,z:h.z,light:h.light}),n.vx*=.93,n.vz*=.93,E>3&&this.spawnBurst("paper",h.x,1,h.z,6),this.view.wob.v+=2),h.x=f+_*y,h.z=m+v*y,h.apply(),h.asleep=!1;for(let T of c.people)T.chair===h&&!T.p.rag&&E>1.5&&(this.knockPerson(T,n.vx,n.vz,E),T.chair=null)}}let u=[0,1,2].map(h=>{let[d,f]=n.circle(h);return[d,f,Bo*.92]});for(let h of c.doors){let d=Op(h,t,u,[n.vx,n.vz]);if(d.hit&&(n.vx*=Math.exp(-1.2*t),n.vz*=Math.exp(-1.2*t)),d.burst){this.stats.doors++,this.addChaos("door",150),h.burstT=this.t,this.slow=.75,this.emit("burst",{power:Math.hypot(n.vx,n.vz)});let f=h.axisZ?(h.a0+h.a1)/2:h.line,m=h.axisZ?h.line:(h.a0+h.a1)/2;this.spawnBurst("paper",f,1.6,m,46,[n.vx,n.vz]),n.vx*=.9,n.vz*=.9,this.view.scare=1}else d.hit&&d.closedBefore&&Math.hypot(n.vx,n.vz)>.8&&this.emit("doorpush",{})}if(this.L.feature==="hair"&&Math.abs(n.speed())>1){let[h,d]=this.eyeWorld(),f=c.at(Math.floor(h/Ge),Math.floor(d/Ge));(f==="D"||f==="d"||f==="l")&&this.t-(this.scrapeT||-9)>.9&&(this.scrapeT=this.t,this.emit("scrape"),this.t-(this.scrapeChaosT??-9)>2.5&&(this.scrapeChaosT=this.t,this.addChaos("scrape",60)),this.spawnBurst("hair",h,2.3,d,14),Math.random()<.6&&this.say("patient",["My hair!","Duck, Rosa, duck!","That was the doorframe, dear."][Math.random()*3|0],"ouch"))}}eyeWorld(){let[t,e]=this.bed.fwd();return[this.bed.x+t*te.eye[2],this.bed.z+e*te.eye[2]]}knockPerson(t,e,n,s){let r=t.p;r.rag||r.getup||(r.root.updateMatrixWorld(!0),r.startRagdoll(e*.9+(Math.random()-.5),2.2+s*.45,n*.9+(Math.random()-.5),1.2+s*.3),this.stats.people++,this.emit("hitPerson",{power:s,x:t.x,z:t.z}),this.addChaos("person",250,t.x,t.z),this.view.scare=1,t.knocked=!0)}updatePeople(t){let e=this.bed,n=this.F,[s,r]=e.fwd(),o=e.speed();for(let l of n.people){let c=l.p;if(c.rag||c.getup){c.pose(t),c.recovered&&(c.recovered=!1,l.x=c.x,l.z=c.z,l.yaw=c.yaw,l.cool=2.5,l.path=null,c.state=l.base==="sit"?"idle":l.base,l.base==="sit"&&(l.base="idle"),this.bubble(l,["Unbelievable.","Who drives like that?!","I was SITTING.","My hip!"][Math.random()*4|0]));continue}let u=l.x-e.x,h=l.z-e.z,d=u*s+h*r,f=u*r*-1+h*s,m=Math.hypot(u,h);for(let y=0;y<3;y++){let[_,v]=e.circle(y),S=l.x-_,E=l.z-v,T=Math.hypot(S,E),P=Bo+.28;if(T<P){let M=Math.hypot(e.vx,e.vz);if(M>2.1&&l.base!=="sit"){this.knockPerson(l,e.vx,e.vz,M);break}l.x=_+S/(T||1)*P,l.z=v+E/(T||1)*P,M>.8&&l.cool<=0&&(l.cool=2,this.bubble(l,lc[Math.random()*lc.length|0]),this.emit("nudge"))}}if(c.rag)continue;if(l.cool-=t,l.bubbleT-=t,l.base!=="sit"&&!l.couple&&!l.priest&&o>1.6&&d>.5&&d<3+o*.9&&Math.abs(f)<1.4&&l.dodge<=0){let y=f>=0?1:-1;l.dodge=.9,l.dodgeDir=[r*-1*y*-1,s*y],l.dodgeDir=[-r*y,s*y],l.cool<=0&&(l.cool=3,this.bubble(l,lc[Math.random()*lc.length|0]),this.emit("shout",{x:l.x,z:l.z})),c.state="dodge"}(l.couple||l.priest||l.base==="sit"||l.base==="idle")&&m<4&&o>1.2&&l.cool<=0&&!this.wedding?.triggered&&(c.state=l.base==="sit"?"sit":"gasp",l.gaspT=1.2);let x=0,g=0;if(l.dodge>0)l.dodge-=t,x=l.dodgeDir[0]*2.6,g=l.dodgeDir[1]*2.6,l.dodge<=0&&(c.state=l.base);else if(l.base==="walk")if(!l.path||l.pi>=l.path.length){if(l.wait-=t,c.state="idle",l.wait<=0){let y=this.randomCellNear(n,l.home,9),_=Math.floor(l.x/Ge),v=Math.floor(l.z/Ge);l.path=y?n.nav.path(_,v,y[0],y[1]):null,l.pi=1,l.wait=1+Math.random()*3}}else{let[y,_]=Mi(...l.path[l.pi]),v=y-l.x,S=_-l.z,E=Math.hypot(v,S);E<.25?l.pi++:(x=v/E*1.25,g=S/E*1.25),c.state="walk"}else l.gaspT>0&&(l.gaspT-=t,l.gaspT<=0&&(c.state=l.base==="sit"?"sit":l.couple||l.priest?"idle":l.base));if(x||g){let y=l.x+x*t,_=l.z+g*t,v=this.solidFn(this.fi);l.x=y,l.z=_;for(let S of ac(l.x,l.z,.28,v))l.x+=S[2]*S[4],l.z+=S[3]*S[4];l.yaw=ns(l.yaw+ns(Math.atan2(x,g)-l.yaw)*Math.min(1,t*8)),c.speed=Math.hypot(x,g)}else c.speed=0;let p=m<7?ns(Math.atan2(e.x-l.x,e.z-l.z)-l.yaw):0;l.headYaw=wn(l.headYaw||0,ye(p,-1.2,1.2),6,t),c.headYaw=l.headYaw,l.base==="sit"&&c.state!=="gasp"&&(c.state="sit"),c.root.position.set(l.x,0,l.z),c.root.rotation.set(0,l.yaw,0),m<30&&c.pose(t)}this.porter.speed=Math.abs(o),this.porter.state=Math.abs(o)>.2?"walk":"idle",this.porter.pose(t);let a=this.porter.J;a.shL.rotation.x=a.shR.rotation.x=-1.3,a.elL.rotation.x=a.elR.rotation.x=-.35,a.shL.rotation.z=.25,a.shR.rotation.z=-.25,a.spine.rotation.x=.18+Math.min(.25,Math.abs(o)*.04),this.cam!=="fp"&&(this.eject||this.patient.pose(t))}randomCellNear(t,[e,n],s){for(let r=0;r<12;r++){let o=e+Math.round((Math.random()-.5)*2*s),a=n+Math.round((Math.random()-.5)*2*s);if(o>0&&a>0&&o<t.W&&a<t.H&&t.nav.pass[a*t.W+o]&&t.nav.dist[a*t.W+o]>=1&&!"DdlL".includes(t.at(o,a)))return[o,a]}return null}bubble(t,e){t.bubbleT>0||(t.bubbleT=2.2,this.emit("bubble",{who:t,text:e}))}updateDoors(t){}openDoor(t){t.hold=4.5,this.emit("dooropen")}updateLift(t,e){let n=this.lift;if(!n)return;let s=this.bed,r=m=>this.floors[m].liftDoor;n.t+=t;let o=this.liftCell(),[a,l]=Mi(o[0],o[1]),c=r(this.fi),u=c?c.axisZ?[(c.a0+c.a1)/2,c.line]:[c.line,(c.a0+c.a1)/2]:[a,l],h=Math.hypot(s.x-u[0],s.z-u[1]),d=this.fi;n.state==="idle"&&n.car!==this.fi&&this.fi!==this.L.goalFloor&&(this.mode==="solo"&&h<9||h<2.4||n.called)&&this.callLift();let f=()=>{let m=n.x0*Ge+.15,x=(n.x1+1)*Ge-.15,g=n.z0*Ge+.15,p=(n.z1+1)*Ge-.15;for(let y=0;y<3;y++){let[_,v]=s.circle(y);if(_<m||_>x||v<g||v>p)return!1}return!0};switch(n.state){case"moving":n.t>3&&(n.car=n.target,n.state="opening",n.t=0,this.emit("ding"));break;case"opening":n.open=Math.min(1,n.t/1.1),n.open>=1&&(n.state="open",n.t=0);break;case"open":{if(!n.gagDone&&n.car===this.fi&&h<4.5&&h>1.6&&Math.abs(s.speed())>.8){n.gagDone=!0,n.state="closing",n.t=0,n.reopen=!0,this.say("nurse","Hold the lift! HOLD THE LIFT!","gag"),this.emit("liftgag");break}if(n.car===this.fi&&f()&&this.fi!==this.L.goalFloor&&n.t>.6){n.state="closing",n.t=0,n.ride=1,this.emit("liftride"),this.say("nurse","In! Floor two, please.","line");break}n.t>7&&!f()&&(n.state="closing",n.t=0);break}case"closing":{if(n.open=Math.max(0,1-n.t/1),n.ride===0&&c&&n.car===this.fi&&h<1.25&&n.open>.05){n.state="opening",n.t=n.open*1.1,this.emit("bonk");break}n.open<=0&&(n.ride?(n.state="riding",n.t=0,this.emit("liftmove")):n.reopen?(n.reopen=!1,n.state="reopenWait",n.t=0):n.state="idle");break}case"reopenWait":n.t>2.2&&(n.state="opening",n.t=0,this.emit("ding"),this.say("nurse","Phew. Thank you, lift.","line"));break;case"riding":{if(n.t>2.6){let m=this.L.goalFloor;this.floors[this.fi].group.visible=!1,this.fi=m,this.floors[m].group.visible=!0,n.car=m,n.ride=0,n.state="opening",n.t=0,this.emit("ding"),this.emit("arrive",{floor:m}),this.nav.route=null,this.nav.called.clear(),this.say("nurse","Floor two! Out, out, out!","line")}break}}this.floors.forEach((m,x)=>{let g=m.liftDoor;if(!g)return;let p=n.car===x&&(n.state==="opening"||n.state==="open"||n.state==="closing")?n.open:0;jh(g,p),g.ind.material.emissiveIntensity=n.car===x?2.5:n.state==="moving"?1.2+Math.sin(this.t*8):.3})}callLift(){let t=this.lift;if(t){if(t.car===this.fi&&t.state==="idle"){t.state="opening",t.t=0,this.emit("ding");return}t.state==="idle"&&t.car!==this.fi&&(t.state="moving",t.t=0,t.target=this.fi,this.emit("liftcall"),this.mode==="solo"&&this.say("nurse","I've pressed the button. Lifts are straight ahead!","line")),t.called=!1}}startEject(t){this.eject={t:0,T:1.5,h:1.3+Math.min(1,t/8)*.8},this.ejectCool=9,this.stats.flips++,this.slow=2.2,this.addChaos("flip",400),this.showFull(!0),this.cam="eject",this.patient.state="flail",this.emit("eject"),this.say("patient",["Wheeeee!","AAAAAH!","Not the leg!","Wahey!"][Math.random()*4|0],"ouch")}updateEject(t){let e=this.eject;if(!e)return;e.t+=t;let n=Math.min(1,e.t/e.T),s=4*e.h*n*(1-n);this.pivot.position.set(0,te.deck+.3+s,-.05);let r=2*Math.PI*(n<.08?0:Math.min(1,(n-.08)/.85))**1.1;this.pivot.rotation.set(-Math.PI/2+r,0,Math.sin(n*Math.PI)*.4),this.patient.state=n<.9?"flail":"lie",this.patient.pose(t),n>=1&&(this.eject=null,this.setPatientLying(),this.showFull(!1),this.cam="fp",this.emit("land"),this.addChaos("land",200),this.view.wob.v+=6,this.say("nurse",`${this.L.patient} sticks the landing! Keep going!`,"line"),this.slow=0)}spawn(t,e,n,s,r,o,a){this.particles.length>400||this.particles.push({kind:t,x:e,y:n,z:s,vx:r,vy:o,vz:a,life:t==="confetti"?7:6,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,sp:(Math.random()-.5)*12,c:Math.random()*6|0})}spawnBurst(t,e,n,s,r,o=[0,0]){for(let a=0;a<r;a++)this.spawn(t,e+(Math.random()-.5)*.8,n+Math.random()*.6,s+(Math.random()-.5)*.8,o[0]*(.4+Math.random()*.8)+(Math.random()-.5)*5,1+Math.random()*4,o[1]*(.4+Math.random()*.8)+(Math.random()-.5)*5)}updateParticles(t){for(let e of this.particles){let n=e.kind==="hair"?1.5:2.6;e.vx*=Math.exp(-n*t),e.vz*=Math.exp(-n*t),e.y>.01?(e.vy-=9.8*t*(e.kind==="hair"?.6:.16),e.vy*=Math.exp(-1.2*t),e.vx+=Math.sin(this.t*3+e.rx)*t*1.5,e.rx+=e.sp*t,e.ry+=e.sp*.7*t):(e.vx=e.vz=e.vy=0,e.y=.005,e.rx=Math.PI/2,e.ry=0),e.x+=e.vx*t,e.y=Math.max(.005,e.y+e.vy*t),e.z+=e.vz*t,e.life-=t}this.particles=this.particles.filter(e=>e.life>0)}weddingTrigger(){if(!(!this.wedding||this.wedding.triggered)){this.wedding.triggered=!0,this.emit("wedding");for(let t of this.F.people)!t.p.rag&&(t.role==="guest"||t.couple||t.priest)&&(t.p.state="gasp",t.gaspT=1.4);this.say("nurse","Wrong room! WRONG ROOM! Sorry! Congratulations!","gag"),setTimeout?.call,this.weddingCheerAt=this.t+1.6}}weddingCheer(){for(let t of this.F.people)!t.p.rag&&(t.role==="guest"||t.couple||t.priest||t.role==="bride"||t.role==="groom")&&(t.p.state="cheer",t.base=t.base==="sit"?"sit":"cheer");this.emit("cheer")}target(){return this.fi!==this.L.goalFloor&&this.lift?this.liftCell():this.goalCell}navigatorTrack(t){let e=this.nav,n=this.bed,s=this.F;e.routeT-=t;let r=Math.floor(n.x/Ge),o=Math.floor(n.z/Ge);if(e.routeT<=0||!e.route){e.routeT=.35;let[m,x]=this.target(),g=r,p=o;if(!s.nav.pass[p*s.W+g]){let y=null;for(let _=-1;_<=1;_++)for(let v=-1;v<=1;v++)if(s.nav.pass[(o+_)*s.W+r+v]){let S=Math.hypot(v,_);(!y||S<y[0])&&(y=[S,r+v,o+_])}y&&(g=y[1],p=y[2])}e.route=s.nav.path(g,p,m,x)}let a=e.route;if(!a||a.length<2){e.next=null;return}let l=Math.min(a.length-1,3),[c,u]=Mi(a[l][0],a[l][1]),[h,d]=n.fwd(),f=ns(Math.atan2(c-n.x,-(u-n.z))-n.h);e.arrow=f,e.next=[c,u],e.distLeft=a.length*Ge,this.wedding&&!this.wedding.triggered&&this.fi!==void 0&&this.L.floors[this.fi].grid[o]?.[r]===","&&this.F.weddingSet&&this.nearArch(r,o)&&this.weddingTrigger(),this.weddingCheerAt&&this.t>this.weddingCheerAt&&(this.weddingCheerAt=0,this.weddingCheer())}nearArch(t,e){let n=this.L.floors[this.fi].grid;for(let s=-9;s<=9;s++)for(let r=-9;r<=9;r++)if(n[e+s]?.[t+r]==="A")return!0;return!1}navigatorAI(t){let e=this.nav,n=this.bed,s=e.route;if(!s)return;let[r,o]=n.fwd(),a=n.speed(),l=Ql(s),c=null;for(let h=1;h<l.length-1;h++){let d=l[h],f=l[h+1],[m,x]=Mi(d[0],d[1]),g=Math.hypot(m-n.x,x-n.z);if(g>9)break;let p=f[0]-d[0],y=f[1]-d[1],_=Math.hypot(p,y)||1,v=r*(y/_)-o*(p/_);if(!(r*p/_+o*y/_>.6)&&!(g<1.2)){c={key:d[0]+","+d[1]+","+this.fi,dir:v>0?"right":"left",d:g,c:d};break}}if(c&&!e.called.has(c.key)&&c.d<3.4+Math.max(0,a)*1.25){e.called.add(c.key),e.calls=(e.calls||0)+1;let h=(this.L.gags||[]).some(g=>g.floor===this.fi&&Math.hypot(g.x-c.c[0],g.z-c.c[1])<6),d=ye(Math.max(0,a)/7,0,1),f=.14+this.panic*.32+d*.16+(this.shift?Math.min(.15,this.shift.saved*.03):0)+(h?.45:0);!e.mixes&&e.calls>=3&&(f+=.25*(e.calls-2));let m=this.t-(e.lastMix??-99)>6&&c.d>2.2,x=this.test;x&&(x.mix==="off"&&(f=0),x.mix==="always"&&(f=1,m=this.t-(e.lastMix??-99)>1.6&&c.d>2.2),x.forceMix&&c.d>2.2&&(x.forceMix=!1,f=1,m=!0)),m&&Math.random()<(x&&f>=1?1:Math.min(.85,f))?this.mixup(c):this.navCall(c.dir,!1,c.d)}for(let h of e.pending)h.t-=t;let u=e.pending.filter(h=>h.t<=0);if(e.pending=e.pending.filter(h=>h.t>0),u.forEach(h=>h.fn()),s.length>2){let[h,d]=Mi(s[Math.min(2,s.length-1)][0],s[Math.min(2,s.length-1)][1]),f=h-n.x,m=d-n.z,x=Math.hypot(f,m)||1,g=(f*r+m*o)/x;e.wrongT=g<-.2&&a>.5?e.wrongT+t:0,e.wrongT>1.4&&this.t-e.lastCall>3&&(e.lastCall=this.t,e.wrongT=0,this.say("nurse",["Wrong way! Turn round!","Other way, Mo!","Where are you going?!"][Math.random()*3|0],"line"))}e.stuckT=Math.abs(a)<.25&&this.state==="play"?e.stuckT+t:0,e.stuckT>4&&this.t-e.lastCall>4&&(e.lastCall=this.t,e.stuckT=0,this.say("nurse","Back up a little and turn, love.","line")),e.distLeft<9&&!e.near&&this.fi===this.L.goalFloor&&(e.near=!0,this.say("nurse",`There's ${this.L.dest}! In you go!`,"line"))}mixup(t){let e=this.nav;e.mixes=(e.mixes||0)+1,e.lastMix=this.t;let n=t.dir==="left"?"right":"left",s=["Erm\u2026 go\u2026","Ooh, it's\u2026 ","Hang on, it's\u2026","Wait, wait\u2026"][Math.random()*4|0];this.say("nurse",s,"tell"),this.emit("tell"),e.pending.push({t:.42,fn:()=>this.navCall(n,!0)});let r=[`No! MY ${n}! YOUR ${t.dir.toUpperCase()}!`,`${t.dir.toUpperCase()}! The other ${t.dir}! Sorry!`,`Not that ${n}! ${t.dir.toUpperCase()}!`,`Oh, my other ${t.dir}! ${t.dir.toUpperCase()}!`][Math.random()*4|0];e.pending.push({t:1.25,fn:()=>{this.say("nurse",r,"gag",{dir:t.dir}),this.emit("call",{dir:t.dir,gag:!0})}})}navCall(t,e=!1,n=4){let s={left:["LEFT!","Left here!","Hard left!","Left, left, left!"],right:["RIGHT!","Right here!","Hard right!","Right, right!"],straight:["Straight on!","Keep going!"],stop:["STOP!","Brakes!"]}[t],r=e?t==="left"?"LEFT!":"RIGHT!":s[Math.random()*s.length|0];this.nav.lastCall=this.t,this.say("nurse",r,"call",{dir:t}),this.emit("call",{dir:t,gag:e})}ping(t,e){this.pings.push({x:t,z:e,t:0,fi:this.fi}),this.emit("ping")}patientChatter(t){if(this.chatT=(this.chatT??9)-t,this.chatT<=0&&this.state==="play"){this.chatT=14+Math.random()*10;let e=Z_[this.L.feature];this.say("patient",e[Math.random()*e.length|0],"chat")}}syncBed(t){let e=this.bed,n=this.bedObj;n.position.set(e.x,0,e.z),n.rotation.set(0,Math.PI-e.h,0);let s=e.speed(),[r,o]=e.right(),a=e.vx*r+e.vz*o;for(let h of n.userData.casters){let d=Math.atan2(-a-e.w*h.piv.position.z,Math.abs(s)>.05?s:.05)*.9;h.yaw=wn(h.yaw,Math.abs(s)+Math.abs(a)>.1?d:h.yaw,8,t),h.piv.rotation.y=-h.yaw,h.wh.rotation.x+=s*t/.075}let l=n.userData.iv;l&&(this.ivA=this.ivA||0,this.ivV=(this.ivV||0)+(-this.ivA*30-this.ivV*2)*t-(s-(this.lastSp??s))*.8,this.ivA+=this.ivV*t,l.rotation.x=this.ivA,l.rotation.z=e.w*.15);let c=t>0?(s-(this.lastSp??s))/t:0;this.lastSp=s,this.accel=c,this.view.scare=Math.max(0,(this.view.scare||0)-t*.8);let u=Math.max(this.view.scare,ye((Math.abs(s)-4)/3,0,1),ye(Math.abs(e.w)-1.2,0,1));this.view.update(t,{speed:s,lat:a+e.w*s*.3,bump:0,scared:u,speedDelta:c*t})}};function wu(i,t){let e=i.ap||(i.ap={stuck:0,rev:0}),n=i.nav,s=i.bed.speed();if(e.rev>0)return e.rev-=t,{thr:-1,steer:-Math.sign(n.arrow||1)};let r=n.arrow||0;return e.stuck=Math.abs(s)<.3&&i.state==="play"&&!(i.lift&&(i.lift.ride||i.lift.state==="moving"||i.lift.state==="opening"||i.lift.state==="reopenWait"))?e.stuck+t:0,e.stuck>1.6&&(e.stuck=0,e.rev=.9),{thr:i.lift&&i.fi!==i.L.goalFloor&&i.lift.car!==i.fi&&(n.distLeft??99)<7?0:Math.abs(r)<.5?1:Math.abs(r)<1.2?.45:.1,steer:Math.max(-1,Math.min(1,r*2.4)),sprint:!1}}var wr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Bn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},J_=new Ts(-1,1,1,-1,0,1),Tu=class extends pe{constructor(){super(),this.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nt([0,2,0,0,2,0],2))}},K_=new Tu,os=class{constructor(t){this._mesh=new V(K_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,J_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Tr=class extends Bn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Fi.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new os(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Oo=class extends Bn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},cc=class extends Bn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var hc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ot);this._width=n.width,this._height=n.height,e=new Ye(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tr(wr),this.copyPass.material.blending=ei,this.clock=new So}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Oo!==void 0&&(o instanceof Oo?n=!0:o instanceof cc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var uc=class extends Bn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Vp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ar=class i extends Bn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ye(r,o,{type:gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Ye(r,o,{type:gn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Ye(r,o,{type:gn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Vp;this.highPassUniforms=Fi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ot(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fi.clone(wr.uniforms),this.blendMaterial=new Oe({uniforms:this.copyUniforms,vertexShader:wr.vertexShader,fragmentShader:wr.fragmentShader,blending:fi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new pn,this._fsQuad=new os(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Oe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Oe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ar.BlurDirectionX=new ot(1,0);Ar.BlurDirectionY=new ot(0,1);var zo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var dc=class extends Bn{constructor(){super(),this.uniforms=Fi.clone(zo.uniforms),this.material=new Mo({name:zo.name,uniforms:this.uniforms,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader}),this._fsQuad=new os(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ja?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===el?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ui?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===il?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===nl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var fc=class extends ui{constructor(){super();let t=new _e;t.deleteAttribute("uv");let e=new jt({side:$e}),n=new jt,s=new ws(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new V(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ln(t,n,6),a=new Ae;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new V(t,Rr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new V(t,Rr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new V(t,Rr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new V(t,Rr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new V(t,Rr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new V(t,Rr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Rr(i){return new bo({color:0,emissive:16777215,emissiveIntensity:i})}var Q_={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:.32},uAb:{value:0},uSlow:{value:0},uFade:{value:0},uFlash:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uVig, uAb, uSlow, uFade, uFlash; varying vec2 vUv;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uTime) * 43758.5453); }
  void main(){ vec2 c = vUv - 0.5; float r = dot(c,c);
    vec2 off = c * uAb * 0.018 * (0.3 + r * 3.0);
    vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
    float l = dot(col, vec3(0.299,0.587,0.114)); col = mix(col, vec3(l) * vec3(1.04,1.0,0.94) + (col - vec3(l)) * 0.35, uSlow * 0.55);
    col = pow(max(col, vec3(0.0)), vec3(1.07)) * vec3(1.07, 1.02, 0.95); // warm, a touch more contrast
    col *= 1.0 - uVig * smoothstep(0.08, 0.55, r) - uSlow * 0.25 * smoothstep(0.05, 0.4, r);
    col += (h(vUv * 913.0) - 0.5) * 0.018;
    col = mix(col, vec3(0.0), uFade); col += uFlash;
    gl_FragColor = vec4(col, 1.0); }`},pc=class{constructor(t){let e=new Ns({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:location.search.includes("test")});e.outputColorSpace=ge,e.toneMapping=Ui,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Wa,this.r=e,this.scene=new ui,this.camera=new He(74,1,.05,180),this.quality=2,this.dpr=Math.min(window.devicePixelRatio||1,1.75);let n=new yr(e);this.scene.environment=n.fromScene(new fc,.04).texture,this.scene.environmentIntensity=.55;let s=new Oe({side:$e,depthWrite:!1,uniforms:{sunDir:{value:new L}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`varying vec3 vD; uniform vec3 sunDir; void main(){ float y = max(vD.y, -0.2); vec3 top = vec3(0.18,0.42,0.86), hor = vec3(0.78,0.88,0.97);
        vec3 c = mix(hor, top, pow(max(y,0.0), 0.55)); float s = max(dot(normalize(vD), sunDir), 0.0); c += vec3(1.0,0.9,0.7) * (pow(s, 700.0) * 30.0 + pow(s, 12.0) * 0.35);
        float cl = sin(vD.x*9.0+vD.z*4.0)*sin(vD.z*7.0-vD.x*3.0); c = mix(c, vec3(1.0), smoothstep(0.55,0.95,cl) * smoothstep(0.05,0.25,y) * 0.35); gl_FragColor = vec4(c * 1.6, 1.0); }`});this.sky=new V(new he(150,32,16),s),this.sky.frustumCulled=!1,this.scene.add(this.sky),this.hemi=new Qi(15134719,11573888,.95),this.scene.add(this.hemi),this.sun=new ji(16770240,5),this.sunDir=new L(-.55,.62,.42).normalize(),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let r=this.sun.shadow.camera;r.left=r.bottom=-16,r.right=r.top=16,r.near=1,r.far=70,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target),s.uniforms.sunDir.value.copy(this.sunDir),this.points=[];for(let c=0;c<7;c++){let u=new ws(16774374,7,8.5,1.6);u.castShadow=!1,this.scene.add(u),this.points.push(u)}this.refl={rt:new Ye(512,512,{type:gn}),cam:new He,mat:new Kt,on:!0,uniforms:null},this.refl.uniforms={tRefl:{value:this.refl.rt.texture},uReflMat:{value:this.refl.mat},uReflOn:{value:1}};let o=new hc(e,new Ye(1,1,{type:gn,samples:4}));this.renderPass=new uc(this.scene,this.camera),o.addPass(this.renderPass),this.bloom=new Ar(new ot(256,256),.32,.55,.92),o.addPass(this.bloom),this.fx=new Tr(Q_),o.addPass(this.fx),o.addPass(new dc),this.comp=o;let a=new we(.21,.28);this.paper=new ln(a,new jt({map:sp(),side:de,roughness:.7}),260),this.paper.frustumCulled=!1,this.paper.castShadow=!0,this.conf=new ln(new we(.05,.08),new jt({map:rp(),side:de,roughness:.4,metalness:.3}),300),this.conf.frustumCulled=!1;let l=[16731501,16765503,3919532,5084927,16777215,13073919];for(let c=0;c<300;c++)this.conf.setColorAt(c,new It(l[c%l.length]));this.hair=new ln(new we(.02,.12),new jt({color:7232074,side:de,roughness:.6}),120),this.hair.frustumCulled=!1,this.scene.add(this.paper,this.conf,this.hair),this.beacon=new V(new en(.45,.45,3,24,1,!0),new pn({color:6091007,transparent:!0,opacity:.35,side:de,depthWrite:!1,blending:fi})),this.beacon.position.y=1.5,this.beaconRing=new V(new Es(.45,.62,32),new pn({color:6091007,transparent:!0,opacity:.8,depthWrite:!1})),this.beaconRing.rotation.x=-Math.PI/2,this.beaconRing.position.y=.02,this.beaconG=new Rt,this.beaconG.add(this.beacon,this.beaconRing),this.beaconG.visible=!1,this.scene.add(this.beaconG),this.tmp=new Ae,this.ft=[],this.fps=60}patchFloor(t,e=1){if(t.userData.refl)return;t.userData.refl=!0;let n=this.refl.uniforms;t.onBeforeCompile=s=>{Object.assign(s.uniforms,n,{uReflK:{value:e}}),s.vertexShader=`uniform mat4 uReflMat; varying vec4 vReflUv;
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
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"refl"+e,t.needsUpdate=!0}buildOutside(t){this.outside&&(this.scene.remove(this.outside),Bi(this.outside));let e=new Rt,n=t.floors[0],s=n.W*1.2,r=n.H*1.2,o=new V(new we(400,400),t.M.grass);o.rotation.x=-Math.PI/2,o.position.set(s/2,-.05,r/2),o.receiveShadow=!0;let a=o.material;a.map&&(a.map.repeat.set(80,80),a.map.wrapS=a.map.wrapT=Mn),e.add(o);let l=new V(new we(s+8,3),new jt({color:13616821,roughness:.9}));l.rotation.x=-Math.PI/2,l.position.set(s/2,-.03,-2.5),e.add(l);let c=Pe(t.L.id*3+1);for(let h=0;h<46;h++){let d=h%4,f=c(),m,x,g=6+c()*22;d===0?(m=f*s,x=-g):d===1?(m=f*s,x=r+g):d===2?(m=-g,x=f*r):(m=s+g,x=f*r);let p=cu(t.M,h+t.L.id*50);p.position.set(m,0,x),p.scale.setScalar(.9+c()*.7),p.traverse(y=>{y.isMesh&&(y.castShadow=g<12)}),e.add(p)}let u=new V(new _e(40,14,16),new jt({color:15261906,roughness:.8}));u.position.set(s+50,7,r/2),e.add(u);for(let h=0;h<8;h++){let d=new V(new _e(2.4,1.6,.2),new jt({color:9417932,roughness:.1,metalness:.4}));d.position.set(s+30-.15,3+h%2*4,r/2-6+Math.floor(h/2)*4),d.rotation.y=Math.PI/2,e.add(d)}this.outside=e,this.scene.add(e)}setQuality(t){this.quality=t;let e=this.r,n=[.75,1,this.dpr][t];e.setPixelRatio(n),this.resize(this.w||800,this.h||600,this.vp),this.sun.shadow.mapSize.set(t===2?2048:1024,t===2?2048:1024),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.refl.on=t>0,this.refl.uniforms.uReflOn.value=t>0?1:0,this.bloom.enabled=t>0,this.points.forEach((s,r)=>s.visible=r<[3,5,7][t])}resize(t,e,n){this.w=t,this.h=e,this.vp=n||[0,0,t,e];let[,,s,r]=this.vp;this.r.setSize(t,e,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix();let o=this.r.getPixelRatio();this.comp.setPixelRatio(o),this.comp.setSize(s,r);let a=this.quality===2?.5:.35;this.refl.rt.setSize(Math.max(64,s*o*a|0),Math.max(64,r*o*a|0))}attach(t){this.game&&this.scene.remove(this.game.root),this.game=t,this.scene.add(t.root),this.buildOutside(t);for(let e of[t.M.vinyl,t.M.clinical,t.M.woodFloor,t.M.liftFloor])this.patchFloor(e,e===t.M.woodFloor?.55:1)}updateLights(t,e){let n=t.bed,s=new L(n.x,0,n.z);this.sun.position.copy(s).addScaledVector(this.sunDir,40),this.sun.target.position.copy(s);let o=t.F.panels.map(a=>[a,(a[0]-e.x)**2+(a[1]-e.z)**2]).sort((a,l)=>a[1]-l[1]);this.points.forEach((a,l)=>{let c=o[l];if(!c){a.intensity=0;return}a.position.set(c[0][0],2.75,c[0][1]),a.intensity=7*Math.min(1,Math.max(0,1-(Math.sqrt(c[1])-10)/6))})}updateParticles(t){let e=0,n=0,s=0,r=this.tmp;for(let o of t.particles){r.position.set(o.x,o.y,o.z),r.rotation.set(o.rx,o.ry,o.rz);let a=Math.min(1,o.life*2);r.scale.setScalar(a),r.updateMatrix(),o.kind==="paper"&&e<260?this.paper.setMatrixAt(e++,r.matrix):o.kind==="confetti"&&n<300?this.conf.setMatrixAt(n++,r.matrix):o.kind==="hair"&&s<120&&this.hair.setMatrixAt(s++,r.matrix)}this.paper.count=e,this.conf.count=n,this.hair.count=s,this.paper.instanceMatrix.needsUpdate=this.conf.instanceMatrix.needsUpdate=this.hair.instanceMatrix.needsUpdate=!0}renderReflection(t){if(!this.refl.on)return;let e=this.camera,n=this.refl.cam;e.updateMatrixWorld();let s=new L(0,1,0),r=new L().setFromMatrixPosition(e.matrixWorld);if(r.y<=.01)return;let o=new Kt().extractRotation(e.matrixWorld),a=r.clone().negate().reflect(s).negate();a.set(r.x,-r.y,r.z);let l=new L(0,0,-1).applyMatrix4(o).add(r),c=new L(l.x,-l.y,l.z);n.position.copy(a),n.up.set(0,1,0).applyMatrix4(o).reflect(s),n.lookAt(c),n.far=e.far,n.updateMatrixWorld(),n.projectionMatrix.copy(e.projectionMatrix),this.refl.mat.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);let u=new kn().setFromNormalAndCoplanarPoint(s,new L(0,0,0));u.applyMatrix4(n.matrixWorldInverse);let h=new le(u.normal.x,u.normal.y,u.normal.z,u.constant),d=n.projectionMatrix.elements,f=new le((Math.sign(h.x)+d[8])/d[0],(Math.sign(h.y)+d[9])/d[5],-1,(1+d[10])/d[14]);h.multiplyScalar(2/h.dot(f)),d[2]=h.x,d[6]=h.y,d[10]=h.z+1-.003,d[14]=h.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let m=[];for(let v of t.floors)for(let S of v.floorMeshes)S.visible&&(S.visible=!1,m.push(S));let x=[this.paper,this.conf,this.hair,this.beaconG],g=x.map(v=>v.visible);x.forEach(v=>v.visible=!1);let p=this.r,y=p.getRenderTarget(),_=p.shadowMap.autoUpdate;p.shadowMap.autoUpdate=!1,this.refl.uniforms.uReflOn.value=0,p.setRenderTarget(this.refl.rt),p.clear(),p.render(this.scene,n),p.setRenderTarget(y),this.refl.uniforms.uReflOn.value=1,p.shadowMap.autoUpdate=_,m.forEach(v=>v.visible=!0),x.forEach((v,S)=>v.visible=g[S])}render(t,e){this.updateParticles(t);let n=t.pings.filter(c=>c.fi===t.fi).slice(-1)[0];if(this.beaconG.visible=!!n,n){this.beaconG.position.set(n.x,0,n.z);let c=n.t%1;this.beaconRing.scale.setScalar(1+c*1.5),this.beaconRing.material.opacity=.9*(1-c),this.beacon.material.opacity=.3*Math.min(1,6-n.t)}this.fx.uniforms.uTime.value=performance.now()*.001%100;let s=this.r,[r,o,a,l]=this.vp;this.renderReflection(t),s.setViewport(r,o,a,l),s.setScissor(r,o,a,l),s.setScissorTest(this.vp[2]!==this.w),this.comp.render(e),s.setScissorTest(!1),this.ft.push(e),this.ft.length>90&&this.ft.shift()}};var mc=class{constructor(){this.ctx=null,this.on=!0,this.voice=!0,this.musicOn=!0,this.lastVoice=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=.8,this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.mus=e.createGain(),this.mus.gain.value=.32,this.mus.connect(this.master);let n=e.sampleRate*1.6,s=e.createBuffer(2,n,e.sampleRate);for(let f=0;f<2;f++){let m=s.getChannelData(f);for(let x=0;x<n;x++)m[x]=(Math.random()*2-1)*Math.pow(1-x/n,3.2)}this.verb=e.createConvolver(),this.verb.buffer=s;let r=e.createGain();r.gain.value=.22,this.verb.connect(r),r.connect(this.master),this.noiseBuf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let f=0;f<o.length;f++)o[f]=Math.random()*2-1;let a=e.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=180,l.Q.value=.7;let c=e.createGain();c.gain.value=0,a.connect(l),l.connect(c),c.connect(this.sfx),a.start(),this.roll={g:c,f:l};let u=e.createOscillator();u.type="sawtooth",u.frequency.value=60;let h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=200;let d=e.createGain();d.gain.value=.006,u.connect(h),h.connect(d),d.connect(this.sfx),u.start(),this.beat=0,this.nextBeat=e.currentTime+.1,this.song="main"}get t(){return this.ctx?this.ctx.currentTime:0}env(t,e,n,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(s,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r)}noise(t,e,n,s,r,o="bandpass",a=.3){let l=this.ctx,c=l.createBufferSource();c.buffer=this.noiseBuf;let u=l.createBiquadFilter();u.type=o,u.frequency.value=n,u.Q.value=s;let h=l.createGain();if(c.connect(u),u.connect(h),h.connect(this.sfx),a){let d=l.createGain();d.gain.value=a,h.connect(d),d.connect(this.verb)}return this.env(h,t,.004,r,e),c.start(t,Math.random()),c.stop(t+e+.1),u}tone(t,e,n,s,r="sine",o=this.sfx,a=0,l=.2){let c=this.ctx,u=c.createOscillator();u.type=r,u.frequency.setValueAtTime(e,t),a&&u.frequency.exponentialRampToValueAtTime(Math.max(20,e*a),t+n);let h=c.createGain();if(u.connect(h),h.connect(o),l){let d=c.createGain();d.gain.value=l,h.connect(d),d.connect(this.verb)}return this.env(h,t,.006,s,n),u.start(t),u.stop(t+n+.05),u}thump(t,e){this.tone(t,110,.25,.5*e,"sine",this.sfx,.4,.1),this.noise(t,.18,900,.8,.35*e,"lowpass")}play(t,e={}){if(!this.ctx||!this.on)return;let n=this.t,s=Math.min(1,(e.power||2)/6);switch(t){case"bump":this.thump(n,.4+s),this.noise(n+.01,.12,3200,2,.12*s);break;case"crash":this.thump(n,.3+s*.6),this.noise(n,.35,e.light>1?2400:1200,1.2,.3+s*.3);for(let r=0;r<3;r++)this.noise(n+.08+r*.07+Math.random()*.05,.08,3e3+Math.random()*3e3,4,.12);break;case"burst":this.thump(n,1.3),this.noise(n,.6,700,.6,.6,"lowpass",.6),this.noise(n+.05,1.4,5200,1.5,.18,"bandpass",.5),this.tone(n,70,.6,.5,"sine",this.sfx,.5);break;case"doorpush":this.noise(n,.25,500,1,.18,"lowpass"),this.tone(n+.02,180,.12,.08,"triangle",this.sfx,.7);break;case"hitPerson":this.thump(n,.8),this.noise(n,.2,1500,1,.3);break;case"nudge":this.noise(n,.08,800,1,.12,"lowpass");break;case"ding":this.tone(n,1318.5,1.2,.18,"sine",this.sfx,0,.5),this.tone(n+.28,1046.5,1.6,.18,"sine",this.sfx,0,.5);break;case"bonk":this.tone(n,160,.3,.4,"sine",this.sfx,.5,.2),this.noise(n,.15,2e3,3,.2);break;case"liftmove":this.noise(n,2.4,90,.5,.12,"lowpass",0),this.muzak(n);break;case"scrape":this.noise(n,.5,3800,3,.2,"bandpass",.2);break;case"ping":this.tone(n,1760,.25,.15,"sine"),this.tone(n+.09,2349,.3,.12,"sine");break;case"eject":this.tone(n,300,.9,.18,"triangle",this.sfx,2.4,.4),this.noise(n,.8,1800,.7,.15,"bandpass",.3);break;case"land":this.thump(n,1),this.tone(n,523,.15,.12,"square",this.sfx,1,.1),this.tone(n+.12,784,.3,.12,"square",this.sfx,1,.1);break;case"shout":break;case"go":[523,659,784,1046].forEach((r,o)=>this.tone(n+o*.08,r,.25,.12,"square",this.sfx,1,.2));break;case"count":this.tone(n,660,.15,.15,"square",this.sfx,1,.1);break;case"finish":[523,659,784,1046,784,1046].forEach((r,o)=>this.tone(n+o*.11,r,.35,.13,"square",this.sfx,1,.3));break;case"star":this.tone(n,1568,.4,.14,"triangle",this.sfx,1,.4);break;case"wedding":this.noise(n,.4,1200,2,.4,"bandpass",.2),this.bridal(n+.6);break;case"cheer":for(let r=0;r<26;r++)this.noise(n+Math.random()*1.2,.5+Math.random()*.6,900+Math.random()*1600,6,.06,"bandpass",.5);for(let r=0;r<18;r++)this.noise(n+Math.random()*1.6,.03,2500,1,.12,"highpass",.2);break;case"gasp":for(let r=0;r<8;r++)this.noise(n+Math.random()*.15,.5,1400+Math.random()*900,8,.05,"bandpass",.5);break;case"click":this.tone(n,900,.04,.08,"square",this.sfx,1,0);break}}setRoll(t,e){if(!this.ctx)return;let n=Math.min(1,Math.abs(t)/7);this.roll.g.gain.setTargetAtTime(this.on?n*.32+e*.1:0,this.t,.06),this.roll.f.frequency.setTargetAtTime(140+n*520,this.t,.1)}organ(t,e,n,s=.06){for(let[r,o]of[[1,1],[2,.5],[3,.25],[4,.2],[.5,.35]])this.tone(t,e*r,n,s*o,"sine",this.mus,0,.7)}bridal(t){let e={G4:392,C5:523.25,D5:587.33,B4:493.88,F5:698.46,E5:659.25,A4:440},n=.62,s=[["G4",1],["C5",.75],["C5",.25],["C5",2],["G4",1],["D5",.75],["B4",.25],["C5",2],["G4",1],["C5",.75],["F5",.25],["F5",1],["E5",.75],["D5",.25],["C5",.75],["B4",.25],["C5",.75],["D5",.25],["C5",2]],r=t;for(let[o,a]of s)this.organ(r,e[o],a*n*.95,.05),r+=a*n;for(let[o,a,l]of[[130.8,0,4],[98,4,4],[130.8,8,4],[98,12,3]])this.organ(t+a*n,o,l*n,.035);this.songPause=r}muzak(t){let e=[[220,261.6,329.6,392],[196,246.9,293.7,349.2]];for(let n=0;n<4;n++){let s=e[n%2];for(let r of s)this.tone(t+n*.6,r,.5,.018,"triangle",this.mus,1,.4);this.tone(t+n*.6+.3,s[0]/2,.25,.05,"sine",this.mus,1,.1)}this.songPause=t+2.6}tick(t,e){if(!this.ctx||!this.musicOn||!e)return;let n=this.ctx,s=128,r=60/s/2;for(;this.nextBeat<n.currentTime+.25;){let o=this.nextBeat,a=this.beat;if(this.nextBeat+=r,this.beat++,this.songPause&&o<this.songPause)continue;let l=Math.floor(a/8)%4,c=a%8,h=[261.63,220,174.61,196][l];if(c%4===0&&this.tone(o,120,.18,.5,"sine",this.mus,.35,0),c===4&&this.noise(o,.16,1800,.7,.22,"bandpass",.3),(t>.2||c%2===0)&&this.noise(o,.04,8e3,1,.05+t*.04,"highpass",0),(c===0||c===3||c===6)&&this.tone(o,h/2,.22,.2,"triangle",this.mus,1,0),c===2||c===6)for(let d of[1,1.26,1.5])this.tone(o,h*d,.14,.03,"square",this.mus,1,.3);if(t>.45){let d=[0,2,4,7,9,7,4,2],f=h*2*Math.pow(2,d[(a+l)%8]/12);c%2===1&&this.tone(o,f,.12,.03,"sawtooth",this.mus,1,.3)}}}say(t,e="nurse",n=!1){if(!this.voice||!window.speechSynthesis)return;let s=performance.now();if(!(!n&&s-this.lastVoice<1200)){this.lastVoice=s;try{let r=new SpeechSynthesisUtterance(t.replace(/[A-Z]{2,}/g,c=>c[0]+c.slice(1).toLowerCase())),a=speechSynthesis.getVoices().filter(c=>/^en/i.test(c.lang)),l=e==="nurse"?a.find(c=>/GB|UK|female|Serena|Kate|Libby|Sonia|Martha/i.test(c.name+c.lang)):a.find(c=>/male|Daniel|Arthur|Ryan|George/i.test(c.name));(l||a[0])&&(r.voice=l||a[0]),r.rate=e==="nurse"?n?1.25:1.1:1.05,r.pitch=e==="nurse"?1.15:.9,r.volume=.9,n&&speechSynthesis.cancel(),speechSynthesis.speak(r)}catch{}}}};var gt=i=>document.getElementById(i),We=1.2,Zn={get(i,t){try{let e=localStorage.getItem("lnml_"+i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("lnml_"+i,JSON.stringify(t))}catch{}}},gc=Zn.get("best",{}),Lr=Zn.get("chaos",{}),$n=Zn.get("shift",{saved:0,score:0}),qt=new mc;qt.on=Zn.get("sound",!0);qt.voice=Zn.get("voice",!0);var j_=matchMedia("(pointer: coarse)").matches;j_&&document.body.classList.add("touch");var ce,ks,ct=null,dn="solo",zi="loading",Ho=0,ai=!1,me=!0;var Ou=!1;function Ke(i){for(let t of document.querySelectorAll(".screen"))t.classList.toggle("on",t.id===i);zi=i||"play",document.body.classList.toggle("playing",!i),gt("bPause").style.display=i?"none":""}var Gp=document.querySelector("#loading .bar i");Ke("loading");var ty=["floors","wood","walls","materials"],Wp=0;setTimeout(()=>{try{ce=new pc(gt("c")),$f(ce.r.capabilities.getMaxAnisotropy()),ks=dp(i=>{Wp++,Gp.style.width=Wp/ty.length*70+"%"}),window.addEventListener("resize",ko),ko(),ce.setQuality(Zn.get("quality",2)),ey(),Gp.style.width="90%",cs(),Ke("title"),requestAnimationFrame(r0)}catch(i){let t=gt("err");t.style.display="block",t.textContent+="Startup failed: "+(i.stack||i.message)+`
`}},60);function ko(){if(!ce)return;let i=gt("stage"),t=i.clientWidth,e=i.clientHeight;ce.resize(t,e),s0()}var zs,oi,Hs,xc;function ey(){let i=gt("portrait");zs=new Ns({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),zs.outputColorSpace=ge,zs.toneMapping=Ui,zs.setPixelRatio(1),Hs=new ui,Hs.add(new Qi(16777215,8952234,1.6));let t=new ji(16773344,2.4);t.position.set(1,2,2),Hs.add(t);let e=rs(4242,"scrubs");Object.assign(e,{sex:"f",height:1.62,hair:"bun",quirk:"glasses",glasses:!0,hat:!0,scrub:[40,120,160],hairCol:9063210,skin:[.86,.66,.52],age:.5}),oi=new yi(ks,e),Hs.add(oi.root),oi.pose(.016),oi.root.updateMatrixWorld(!0);let n=oi.J.head.getWorldPosition(new L);xc=new He(30,1,.05,10),xc.position.set(.12,n.y+.1,.62),xc.lookAt(0,n.y+.06,0);let s=document.createElement("canvas");s.width=220,s.height=220;let r=new Ns({canvas:s,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});r.outputColorSpace=ge,r.toneMapping=Ui,window.__cards=es.map(o=>{let a=new ui;a.add(new Qi(16777215,10070715,1.5));let l=new ji(16773344,2.6);l.position.set(1.5,2.5,2),a.add(l);let c=rs(o.id*13+5,"gown");Object.assign(c,{sex:o.feature==="hair"?"f":"m",skin:o.skin,quirk:"none",glasses:o.feature==="hair",beard:!1,hair:o.feature==="hair"?"beehive":"short",outfit:o.feature==="nose"?"groom":"gown",build:o.feature==="belly"?.9:.5,age:o.age>60?.9:.3}),o.feature==="hair"&&(c.hairCol=7232074);let u=new yi(ks,c);sc(ks,u,o.feature),a.add(u.root),u.state="idle",u.pose(.016);let h=u.J;o.feature==="cast"&&(h.hipR.rotation.x=-1.25,h.shL.rotation.z=.6,h.shR.rotation.z=-.6),o.feature==="thumb"&&(h.shL.rotation.set(-.3,0,2.5),h.elL.rotation.x=-.4),o.feature==="nose"&&(h.shR.rotation.set(-.6,0,-.2),h.elR.rotation.x=-1.4),o.feature==="belly"&&(h.shL.rotation.z=.5,h.shR.rotation.z=-.5),u.root.rotation.y=.45,u.root.updateMatrixWorld(!0);let d=new In().setFromObject(u.root),f=d.getCenter(new L),m=d.getSize(new L),x=new He(30,1,.1,30),g=Math.max(m.y,m.x*1.1)*.5/Math.tan(15*Math.PI/180)*1.12;return x.position.set(f.x+.25,f.y+.1,f.z+g),x.lookAt(f),r.setClearColor(0,0),r.render(a,x),s.toDataURL("image/png")}),r.dispose()}function ny(i,t){!oi||!zs||(oi.mouth=t?Math.max(oi.mouth,.35+Math.abs(Math.sin(performance.now()*.025))*.5):oi.mouth,oi.headYaw=Math.sin(performance.now()*7e-4)*.25,oi.pose(i),zs.setClearColor(12375786,1),zs.render(Hs,xc))}var Mc=new Set,Xp=[];addEventListener("keydown",i=>{Mc.add(i.code),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),(i.code==="Escape"||i.code==="KeyP")&&ct&&!me&&zi==="play"&&bc(),qt.start()});addEventListener("keyup",i=>Mc.delete(i.code));addEventListener("blur",()=>Mc.clear());var Pr={l:0,r:0,g:0,b:0};for(let[i,t]of[["tl","l"],["tr","r"],["tg","g"],["tb2","b"]]){let e=gt(i);e.addEventListener("pointerdown",n=>{Pr[t]=1,e.setPointerCapture(n.pointerId),qt.start()});for(let n of["pointerup","pointercancel"])e.addEventListener(n,()=>Pr[t]=0)}function iy(){let i=s=>Mc.has(s),t=0,e=0,n=i("ShiftLeft")||i("ShiftRight");(i("KeyW")||i("ArrowUp"))&&(t+=1),(i("KeyS")||i("ArrowDown")||i("Space"))&&(t-=1),(i("KeyA")||i("ArrowLeft"))&&(e-=1),(i("KeyD")||i("ArrowRight"))&&(e+=1),t+=Pr.g-Pr.b,e+=Pr.r-Pr.l,Xp=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[];for(let s of Xp){let r=s.axes[0]||0;Math.abs(r)>.15&&(e+=r);let o=s.buttons[7]?.value||0,a=s.buttons[6]?.value||0;t+=o-a,s.buttons[0]?.pressed&&(t+=1),s.buttons[1]?.pressed&&(t-=1),(s.buttons[5]?.pressed||s.buttons[10]?.pressed)&&(n=!0),s.buttons[9]?.pressed&&!s._st&&ct&&!me&&bc(),s._st=s.buttons[9]?.pressed}return{thr:ye(t,-1,1),steer:ye(e,-1,1),sprint:n}}gt("b1p").onclick=()=>{qt.start(),qt.play("click"),dn="solo",Ee=null,Nr()};gt("b2p").onclick=()=>{qt.start(),qt.play("click"),dn="duo",Ee=null,Nr()};gt("bhow").onclick=()=>{qt.start(),Ke("how")};gt("bhowok").onclick=()=>Ke("title");gt("bback").onclick=()=>Ke("title");gt("bshift").onclick=()=>{qt.start(),qt.play("click"),dn="solo",Ee=null,Fr()};var Ee=null,rn={level:0,patient:-1,mix:"normal",clock:"run"};function vc(i,t,e){for(let n of gt(i).querySelectorAll("button"))n.classList.toggle("on",n.dataset.v===String(t)),n.onclick=()=>{qt.play("click"),e(n.dataset.v),vc(i,n.dataset.v,e),Kp()}}function Kp(){let i=rn.level==="shift";gt("tPatient").disabled=i;for(let t of gt("tClock").querySelectorAll("button"))t.disabled=!i}function Go(){gt("tLevel").innerHTML=es.map((i,t)=>`<button data-v="${t}">${t+1}. ${i.dest}</button>`).join("")+'<button data-v="shift">Night shift</button>',gt("tPatient").innerHTML=`<option value="-1">The level's own patient</option>`+Er.map((i,t)=>`<option value="${t}">${i[0]}, ${i[3]} (${{cast:"leg cast",belly:"hot-dog belly",hair:"beehive",thumb:"giant thumb",nose:"broken nose, groom"}[i[2]]})</option>`).join(""),gt("tPatient").value=String(rn.patient),gt("tPatient").onchange=()=>{rn.patient=+gt("tPatient").value},vc("tLevel",rn.level,i=>{rn.level=i==="shift"?"shift":+i}),vc("tMix",rn.mix,i=>{rn.mix=i}),vc("tClock",rn.clock,i=>{rn.clock=i}),Kp(),Ke("testlab")}function Qp(){dn="solo",Ee={mix:rn.mix,freeze:rn.clock==="freeze",patient:rn.patient>=0&&rn.level!=="shift"?Er[rn.patient]:null,forceMix:!1},rn.level==="shift"?Fr():Ur(rn.level)}gt("btest").onclick=()=>{qt.start(),qt.play("click"),Go()};gt("tback").onclick=()=>{qt.play("click"),Ee=null,Ke("title")};gt("tgo").onclick=()=>{qt.start(),qt.play("click"),Qp()};addEventListener("keydown",i=>{!Ee||!ct||me||zi!=="play"||ct.state!=="play"||!ct.test||(i.code==="KeyM"&&(ct.test.forceMix=!0,zu("Mixup on the next turn")),i.code==="KeyF"&&!ct.eject&&ct.cam==="fp"&&(ct.ejectCool=0,ct.startEject(7)))});var Lu=0;function zu(i){let t=gt("testPill");t.textContent=i?"TEST \xB7 "+i:"TEST \xB7 M mixup \xB7 F flip",Lu=i?2.5:0}gt("bresume").onclick=()=>bc();gt("brestart").onclick=()=>{ai=!1,Ee&&(Ee.forceMix=!1),Ou?Fr():Ur(Ho)};gt("bmenu").onclick=()=>{ai=!1,cs(),Ee?Go():Nr()};gt("bPause").onclick=()=>bc();var Hu=()=>{gt("bSound").textContent=qt.on?"Sound on":"Sound off",gt("bVoice").textContent=qt.voice?"Voice on":"Voice off"};gt("bSound").onclick=()=>{qt.start(),qt.on=!qt.on,qt.musicOn=qt.on,qt.master&&(qt.master.gain.value=qt.on?.8:0),Zn.set("sound",qt.on),Hu()};gt("bVoice").onclick=()=>{qt.voice=!qt.voice,Zn.set("voice",qt.voice),!qt.voice&&window.speechSynthesis&&speechSynthesis.cancel(),Hu()};Hu();function bc(){ai=!ai,ai?(Ke("pause"),window.speechSynthesis&&speechSynthesis.cancel()):Ke(null)}function yc(i){return[0,1,2].map(t=>`<span class="${t<i?"":"off"}">\u2605</span>`).join("")}function Nr(){let i=gt("cards");i.innerHTML="",es.forEach((e,n)=>{let s=document.createElement("button");s.className="card",s.innerHTML=`<div class="pic"><img alt="" src="${window.__cards?.[n]||""}"></div><div class="tx"><div class="n">Patient ${n+1}</div><h4>${e.patient}, ${e.title.replace("The ","the ")}</h4><p>${e.story}</p><div class="to">To: ${e.dest}${e.lift?", floor 2":""}</div><div class="stars" title="Speed stars">${yc(gc[e.id]||0)}<span class="lbl">speed</span></div><div class="stars chaos" title="Chaos stars">${yc(Lr[e.id]?.stars||0)}<span class="lbl">chaos${Lr[e.id]?" "+Lr[e.id].pts:""}</span></div></div>`,s.onclick=()=>{qt.play("click"),Ur(n)},i.appendChild(s)});let t=document.createElement("button");t.className="card night",t.innerHTML=`<div class="pic"><div class="moon">\u263E</div></div><div class="tx"><div class="n">Endless</div><h4>Night shift</h4><p>One patient after another, all over the hospital. Every delivery adds time to the clock.</p><div class="to">Best: ${$n.saved} delivered</div><div class="stars" style="font-size:14px;color:#4b5d6c">${$n.score?"Top score "+$n.score:"Not played yet"}</div></div>`,t.onclick=()=>{qt.play("click"),Fr()},i.appendChild(t),Ke("levels")}function ku(i){ct&&ry(ct),ct=i,ce.attach(i),t0(),i.lodList=[],i.root.traverse(t=>{t.userData.lod&&i.lodList.push(t)}),jp=0,ce.r.compile(ce.scene,ce.camera),uy(),Ir=null,Le.init=!1}var jp=0,qp=new L;function sy(i){if(!ct||!ct.lodList||!i&&jp++%5)return;let t=ce.camera.position;for(let e of ct.lodList){e.getWorldPosition(qp);let n=qp.distanceTo(t),[s,r]=e.userData.lod;if(!r){let a=n<5.5?!0:n>6.5?!1:e.visible;e.visible!==a&&(e.visible=a);continue}let o=n<5.5?s:n>6.5?r:e.geometry;e.geometry!==o&&(e.geometry=o)}}var Au=new Set;function Yp(i,t){i.traverse(e=>{let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of n){t.add(s);for(let r in s){let o=s[r];o&&o.isTexture&&t.add(o)}}})}function t0(){if(!ce)return;let i=new Set;Yp(ce.scene,i),Hs&&Yp(Hs,i);for(let t of Au)i.has(t)||(t.dispose(),Au.delete(t));for(let t of i)!t.isRenderTargetTexture&&t!==ce.scene.environment&&t!==ce.scene.background&&Au.add(t)}function ry(i){ce.scene.remove(i.root),Bi(i.root)}function cs(){me=!0,document.body.classList.remove("duo"),ko(),ku(new Sr(es[1],ks,{mode:"solo"})),ct.state="play",ct.showFull(!1),ct.cam="fp";for(let i of["top","guide","nurse","mini"])gt(i).style.display="none"}function Ur(i){Ho=i,me=!1,Ou=!1,ai=!1,document.body.classList.toggle("duo",dn==="duo"),ko();let t=es[i];for(let e of["top","guide","nurse","mini"])gt(e).style.display="none";for(let e of["nurseSay","patientSay","call","flash"])gt(e).classList.remove("on");gt("count").textContent="",Vo=0,gt("loading").querySelector("div").textContent="Wheeling "+t.patient+" in\u2026",Ke("loading"),setTimeout(()=>{ku(new Sr(t,ks,{mode:dn,test:Ee?{...Ee}:null})),ct.introHold=!0;let e=ct.L;gt("dest").textContent="TO "+t.dest.toUpperCase()+(t.lift?" \xB7 FLOOR 2":""),gt("par").textContent="par "+ct.par+"s",gt("introPanel").innerHTML=`<div style="display:flex;gap:18px;align-items:center;text-align:left">${e.patient===t.patient?`<img src="${window.__cards?.[i]||""}" alt="" style="width:150px;height:150px;border-radius:20px;background:#e6f1fa">`:""}<div><div style="font-size:12px;font-weight:800;color:#0a5cad;letter-spacing:.1em;text-transform:uppercase">${Ee?"Test run, not saved \xB7 level "+(i+1):"Patient "+(i+1)+" of 5"}</div><h2 style="margin:2px 0 6px">${e.patient}, ${e.age}</h2><div style="color:#4b5d6c;font-size:15px">${e.patient===t.patient?t.story:"Standing in for "+t.patient+" on this route."}</div></div></div>
      <div style="margin:18px 0 6px;font-size:20px;font-weight:900">Get ${e.patient} to <span style="color:#0a5cad">${t.dest}</span>${t.lift?" on floor 2":""}.</div>
      <div style="color:#4b5d6c;font-size:14px;margin-bottom:18px">${dn==="duo"?"Driver: WASD or a gamepad. Navigator: the map on the right.":"WASD or arrow keys to push and steer. Shift to run. Nurse Dot calls the turns."} Par time ${ct.par} seconds.</div>
      <button class="btn" id="bgo">Let's go!</button>`,Ke("intro"),gt("bgo").onclick=()=>{qt.start(),Ke(null),ct.introHold=!1,ct.introT=0,n0()}},30)}function Fr(){me=!1,ai=!1,Ou=!0,document.body.classList.toggle("duo",dn==="duo"),ko();let i=es[Math.random()<.5?1:3];for(let t of["top","guide","nurse","mini"])gt(t).style.display="none";for(let t of["nurseSay","patientSay","call","flash"])gt(t).classList.remove("on");gt("count").textContent="",Vo=0,gt("loading").querySelector("div").textContent="Clocking on for the night shift\u2026",Ke("loading"),setTimeout(()=>{ku(new Sr(i,ks,{mode:dn,shift:!0,test:Ee?{...Ee}:null})),ct.introHold=!0,e0();{let t=ct.prewarmGroup();t.position.set(ct.bed.x,-50,ct.bed.z),ce.scene.add(t),ce.r.compile(ce.scene,ce.camera),ce.scene.remove(t),Bi(t)}gt("introPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:#0a5cad;letter-spacing:.1em;text-transform:uppercase">${Ee?"Test run, not saved"+(Ee.freeze?" \xB7 clock frozen":""):"Endless"}</div><h2>Night shift</h2>
      <div style="color:#4b5d6c;margin:6px 0 14px">Get each patient to their department before the clock runs out. Every delivery adds time. Chaos scores points, but it costs you seconds.</div>
      <div style="margin:0 0 6px;font-size:20px;font-weight:900">First up: ${ct.L.patient} to <span style="color:#0a5cad">${ct.L.dest}</span>.</div>
      <div style="color:#4b5d6c;font-size:14px;margin-bottom:18px">Follow the green light. ${$n.saved?"Your best is "+$n.saved+" delivered.":""}</div>
      <button class="btn" id="bgo">Clock on</button>`,Ke("intro"),gt("bgo").onclick=()=>{qt.start(),Ke(null),ct.introHold=!1,ct.introT=0,n0()}},30)}function e0(){gt("dest").textContent="TO "+ct.L.dest.toUpperCase()+" \xB7 "+ct.L.patient,gt("par").textContent=ct.shift.saved+" delivered"}function n0(){gt("testPill").style.display=Ee?"":"none",zu(),gt("chaos").firstChild.nodeValue="0",gt("combo").style.display="none",gt("pops").innerHTML="",Vu=0;for(let i of["top","nurse"])gt(i).style.display="";gt("guide").style.display=dn==="solo"?"":"none",gt("mini").style.display=dn==="solo"?"":"none"}var Du=0,Uu=0,Nu=0,Fu=0,Bu=0,$p={left:'<svg viewBox="0 0 10 10"><path d="M9 4H4V1L0 5l4 4V6h5z" fill="currentColor"/></svg>',right:'<svg viewBox="0 0 10 10"><path d="M1 4h5V1l4 4-4 4V6H1z" fill="currentColor"/></svg>'};function Zp(i,t){let e=gt("call");e.classList.toggle("gag",!!t),e.innerHTML=i==="left"?$p.left+"LEFT!":i==="right"?"RIGHT!"+$p.right:i==="stop"?"STOP!":"STRAIGHT!",e.style.color="#fff",e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),Du=1.3}var Vu=0,oy={door:"DOORS",person:"STRIKE",prop:"SMASH",flip:"SOMERSAULT",land:"LANDING",scrape:"HAIRDO"};function ay(i){let t=gt("chaos");t.firstChild.nodeValue=i.total,t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop");let e=document.createElement("div");e.className="cpop"+(i.mult>1?" hot":""),e.textContent=`+${i.gain} ${oy[i.kind]||""}`,e.style.left=44+Math.random()*12+"%",gt("pops").appendChild(e),setTimeout(()=>e.remove(),1900);let n=gt("combo");i.chain>1&&(n.textContent="\xD7"+i.mult.toFixed(1).replace(".0","")+" COMBO",n.style.display="",n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")),Vu=3.2}function Cr(i,t=1.4){let e=gt("flash");e.textContent=i,e.classList.add("on"),Uu=t}function ly(i,t){let e=gt("nurseSay");e.classList.toggle("tell",!!t),e.querySelector("span").textContent=i,e.classList.add("on"),Nu=2.4+i.length*.04,Bu=Math.min(2.5,.4+i.length*.06)}function cy(i){let t=gt("patientSay");t.textContent='"'+i+'" \u2014 '+ct.L.patient,t.classList.add("on"),Fu=2.6}var as=[];function hy(i,t){let e=document.createElement("div");e.className="bubble",e.textContent=t,gt("bubbles").appendChild(e),as.push({el:e,o:i,t:2.2})}function uy(){for(let i of as)i.el.remove();as.length=0}function dy(i){let t=new L,e=gt("stage").clientWidth,n=gt("stage").clientHeight,s=gt("call"),r=as.length&&s.classList.contains("on")?s.getBoundingClientRect():null;for(let o of as){o.t-=i;let a=o.o;t.set(a.p.rag?a.p.J.hips.position.x:a.x,2.15,a.p.rag?a.p.J.hips.position.z:a.z).project(ce.camera);let l=t.z<1&&Math.abs(t.x)<1.1&&Math.abs(t.y)<1.1&&o.o.fi===ct.fi;o.el.style.display=l?"":"none";let c=(t.x+1)/2*e,u=(1-t.y)/2*n;r&&c>r.left-60&&c<r.right+60&&u>r.top&&u<r.bottom+40&&(u=r.bottom+44),o.el.style.left=c+"px",o.el.style.top=u+"px",o.el.style.opacity=Math.min(1,o.t*2),o.t<=0&&o.el.remove()}for(let o=as.length-1;o>=0;o--)as[o].t<=0&&as.splice(o,1)}var vn=0,Dr=0,Vo=0;function fy(i){for(let t of i)switch(["bump","crash","burst","doorpush","hitPerson","nudge","ding","bonk","liftmove","scrape","ping","eject","land","go","wedding","cheer","finish"].includes(t.type)&&!(me&&["ding","liftmove","wedding","cheer","finish","go"].includes(t.type))&&qt.play(t.type,t),t.type){case"bump":vn=Math.min(1,vn+t.power*.09);break;case"crash":vn=Math.min(1,vn+.15);break;case"hitPerson":vn=Math.min(1,vn+.3),me||Cr(["STRIKE!","SORRY!","OOPS!","BOWLED OVER!"][Math.random()*4|0],1);break;case"burst":vn=.7,Dr=1,me||Cr(["COMING THROUGH!","MAKE WAY!","EMERGENCY!"][Math.random()*3|0],1.6);break;case"eject":vn=.5,me||Cr("SOMERSAULT!",2.4);break;case"land":vn=.6,me||Cr("STUCK THE LANDING!",1.6);break;case"liftride":Vo=.85;break;case"arrive":Vo=0,Ir=null;break;case"say":if(me)break;t.who==="nurse"?(ly(t.text,t.kind==="tell"),t.kind==="call"||t.kind==="gag"?qt.say(t.text,"nurse",!0):qt.say(t.text,"nurse"),t.kind==="gag"&&t.dir&&Zp(t.dir,!1)):t.who==="patient"&&cy(t.text);break;case"call":me||Zp(t.dir,t.gag);break;case"bubble":hy(t.who,t.text);break;case"wedding":me||Cr("WRONG ROOM!",2),qt.play("gasp");break;case"finish":me||setTimeout(()=>t.shift?my(t):py(t),2600);break;case"chaos":me||ay(t);break;case"comboEnd":gt("combo").style.display="none";break;case"deliver":me||(Cr("DELIVERED!",1.4),qt.play("star"));break;case"newjob":if(t0(),!me){e0(),ct.lodList=[],ct.root.traverse(s=>{s.userData.lod&&ct.lodList.push(s)});let n=gt("addT");n.textContent="+"+t.add+"s",n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}break}}function py(i){if(!ct||me)return;let t=ct.L,e=gc[t.id]||0;!Ee&&i.stars>e&&(gc[t.id]=i.stars,Zn.set("best",gc));let n=Lr[t.id]||{pts:0,stars:0},s=!Ee&&i.chaos>n.pts;Ee||(Lr[t.id]={pts:Math.max(n.pts,i.chaos),stars:Math.max(n.stars,i.chaosStars)},Zn.set("chaos",Lr));let r=i.stats,o=Ho<es.length-1,a=i.stars===3?"Textbook porter work.":i.stars===2?"Made it, with a few new dents.":"Better late than never.";gt("resultPanel").innerHTML=`<h2>${t.patient} made it to ${t.dest}!</h2><div style="color:#4b5d6c">${a}</div>${Ee?'<div class="testnote">Test run, not saved</div>':""}
   <div class="duel"><div><div class="stars" style="font-size:40px">${yc(i.stars)}</div><div class="big">${i.time.toFixed(1)}s</div><div class="sub">Speed. Par ${i.par}s for three stars</div></div>
   <div class="ch"><div class="stars" style="font-size:40px">${yc(i.chaosStars)}</div><div class="big">${i.chaos}</div><div class="sub">Chaos${s&&i.chaos?", new best!":""} ${i.chaosPar} for three stars${i.maxChain>1?", best combo \xD7"+Math.min(5,1+(i.maxChain-1)*.5):""}</div></div></div>
   <div class="stats"><div><b>${r.doors}</b>double doors burst</div><div><b>${r.people}</b>people bowled over</div><div><b>${r.props}</b>things knocked flying</div><div><b>${r.flips}</b>patient somersaults</div></div>
   <div class="btns"><button class="btn ghost" id="rretry">Try again</button>${Ee?'<button class="btn" id="rlab">Test mode</button>':o?'<button class="btn" id="rnext">Next patient</button>':'<button class="btn" id="rdone">All patients</button>'}</div>`,Ke("result");for(let l=0;l<i.stars+i.chaosStars;l++)setTimeout(()=>qt.play("star"),300+l*220);gt("rretry").onclick=()=>Ur(Ho),Ee?gt("rlab").onclick=()=>{cs(),Go()}:o?gt("rnext").onclick=()=>Ur(Ho+1):gt("rdone").onclick=()=>{cs(),Nr()}}function my(i){if(!ct||me)return;let t=!Ee&&(i.saved>$n.saved||i.saved===$n.saved&&i.score>$n.score);t&&($n={saved:i.saved,score:i.score},Zn.set("shift",$n));let e=i.stats,n=i.saved>=8?"Legendary. The hospital is naming a corridor after you.":i.saved>=5?"A proper night's work.":i.saved>=2?"Not bad for a night shift.":"Tomorrow is another night.";gt("resultPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:#0a5cad;letter-spacing:.1em;text-transform:uppercase">Shift over${t?", new best!":""}${Ee?", test run, not saved":""}</div><h2>${i.saved} patient${i.saved===1?"":"s"} delivered</h2><div style="color:#4b5d6c">${n}</div>
   <div class="big">${i.score}</div><div style="color:#4b5d6c;font-size:14px">${i.saved} \xD7 1000 for deliveries, plus ${i.chaos} chaos. Best: ${$n.saved} delivered, ${$n.score} points.</div>
   <div class="stats"><div><b>${e.doors}</b>double doors burst</div><div><b>${e.people}</b>people bowled over</div><div><b>${e.props}</b>things knocked flying</div><div><b>${e.flips}</b>patient somersaults</div></div>
   <div class="btns"><button class="btn ghost" id="rdone">${Ee?"Test mode":"All patients"}</button><button class="btn" id="rretry">Another shift</button></div>`,Ke("result"),qt.play("star"),gt("rretry").onclick=()=>Fr(),gt("rdone").onclick=()=>{cs(),Ee?Go():Nr()}}var Le={init:!1,shakeT:0,look:0,pitch:0,roll:0,fov:74,pos:new L,orbit:0},gy=new L,hS=new L;function xy(i,t){let e=ce.camera,n=ct,s=n.bed,r=n.bedObj;r.updateMatrixWorld(!0);let o=s.speed();Le.shakeT+=t,vn=Math.max(0,vn-t*1.4),Dr=Math.max(0,Dr-t*1.6);let a=vn*vn,l=p=>Math.sin(Le.shakeT*(37+p*11)+p*7)*.6+Math.sin(Le.shakeT*(23+p*5))*.4,c=Math.sin(Le.shakeT*9)*.006*Math.min(1,Math.abs(o)/3)+Math.sin(Le.shakeT*23)*.003*Math.min(1,Math.abs(o)/5),u=gy.set(te.eye[0],te.eye[1]+c,te.eye[2]).applyMatrix4(r.matrixWorld);Le.look=wn(Le.look,ye(s.w*.32+(n.nav.arrow&&dn==="solo",0),-.6,.6),4,t),Le.roll=wn(Le.roll,ye(-s.w*Math.abs(o)*.012,-.12,.12),5,t),Le.pitch=wn(Le.pitch,-.2-ye(n.accel*.006,-.05,.05),5,t);let h=Math.PI-s.h+Math.PI-Le.look,d=u.clone(),f=h,m=Le.pitch,x=Le.roll,g=72+Math.min(14,Math.abs(o)*1.7)+Dr*10;if(n.cam==="intro"||n.state==="intro"){let p=ye(n.introT/3.4,0,1),y=p*p*(3-2*p),[_,v]=s.fwd(),[S,E]=s.right(),T=1.2-y*1.2,P=new L(s.x+_*2.6*Math.cos(T)+S*2.6*Math.sin(T),1.9-y*.2,s.z+v*2.6*Math.cos(T)+E*2.6*Math.sin(T)),M=new L(s.x,1,s.z),b=new Kt().lookAt(P,M,new L(0,1,0)),C=new tn().setFromRotationMatrix(b,"YXZ"),U=ye((p-.72)/.28,0,1),B=U*U*(3-2*U);d=P.lerp(u,B),f=C.y+ns(h-C.y)*B,m=C.x+(Le.pitch-C.x)*B,x=0,g=55+B*17,n.introHold&&(d=P,f=C.y,m=C.x,g=55)}else if(n.cam==="eject"){let p=n.pivot.getWorldPosition(new L),[y,_]=s.fwd(),[v,S]=s.right(),E=new L(s.x+v*3.4-y*1,1.6,s.z+S*3.4-_*1),T=n.F;for(let b=0;b<12;b++){let C=Math.floor(E.x/We),U=Math.floor(E.z/We);if(!Sn(T.at(C,U)))break;E.lerp(new L(s.x,1.6,s.z),.2)}let P=new Kt().lookAt(E,p,new L(0,1,0)),M=new tn().setFromRotationMatrix(P,"YXZ");d=E,f=M.y,m=M.x,x=0,g=62}else if(n.state==="finish"){Le.orbit+=t*.35;let p=Math.min(1,n.finT/1.2),y=new L(s.x,1.1,s.z),_=new L(s.x+Math.sin(Le.orbit+s.h)*3.2,2.2,s.z-Math.cos(Le.orbit+s.h)*3.2),v=n.F;for(let P=0;P<12;P++){let M=Math.floor(_.x/We),b=Math.floor(_.z/We);if(!Sn(v.at(M,b)))break;_.lerp(y,.15),_.y=2.2}let S=new Kt().lookAt(_,y,new L(0,1,0)),E=new tn().setFromRotationMatrix(S,"YXZ"),T=p*p*(3-2*p);d=u.clone().lerp(_,T),f=h+ns(E.y-h)*T,m=Le.pitch+(E.x-Le.pitch)*T,x*=1-T,g=72-T*12,p>.3&&ct.showFull(!0)}return e.position.copy(d),e.rotation.order="YXZ",e.rotation.set(m+l(1)*a*.05,f+l(2)*a*.06,x+l(3)*a*.05),Le.fov=wn(Le.fov,g,6,t),e.fov=Le.fov,e.updateProjectionMatrix(),ce.sky.position.copy(e.position),d}var Ir=null,ls=gt("map"),Ru=gt("mini");function vy(i,t){let n=document.createElement("canvas");n.width=i.W*10,n.height=i.H*10;let s=n.getContext("2d");s.fillStyle="#1c2733",s.fillRect(0,0,n.width,n.height);for(let o=0;o<i.H;o++)for(let a=0;a<i.W;a++){let l=i.at(a,o);if(Sn(l))continue;let c=ct.L.floors[t].grid[o][a];s.fillStyle=l==="G"&&!ct.shift?"#22a36b":l==="L"?"#8d9aa6":l==="l"?"#c9d2da":l==="D"?"#4f9be8":l==="d"?"#e8eef3":c===","?"#e9d9bf":c===";"?"#d5e6ef":"#f2f5f7",s.fillRect(a*10,o*10,10,10),"PBVQIHTYCbkKXEAMc".includes(l)&&(s.fillStyle="#9aa7b3",s.fillRect(a*10+2,o*10+2,6,6))}s.font="bold 13px system-ui, sans-serif",s.textAlign="center";for(let[o,a,l]of ct.L.floors[t].labels||[])s.fillStyle="rgba(10,40,70,.85)",s.fillText(l,(o+.5)*10,(a+.5)*10-6);let r=ct.shift?[]:ct.findCells(t,"G");if(r.length&&t===ct.L.goalFloor){let[o,a]=r[Math.floor(r.length/2)];s.fillStyle="#fff",s.fillText(ct.L.dest.toUpperCase(),(o+.5)*10,(a+.5)*10+4)}return{c:n,px:10}}function i0(){return(!Ir||Ir.fi!==ct.fi)&&(Ir={fi:ct.fi,...vy(ct.F,ct.fi)}),Ir}function s0(){let i=ls.getBoundingClientRect();ls.width=Math.max(10,i.width*devicePixelRatio|0),ls.height=Math.max(10,i.height*devicePixelRatio|0)}var Hi=null;function _y(){if(dn!=="duo"||!ct)return;let i=ls.getContext("2d"),t=i0(),e=ls.width,n=ls.height;e<20&&s0();let s=Math.min(e/t.c.width,n/t.c.height)*.97,r=(e-t.c.width*s)/2,o=(n-t.c.height*s)/2;Hi={sc:s*t.px/We,ox:r,oy:o},i.fillStyle="#1c2733",i.fillRect(0,0,e,n),i.imageSmoothingEnabled=!1,i.drawImage(t.c,r,o,t.c.width*s,t.c.height*s);let a=h=>r+h*Hi.sc,l=h=>o+h*Hi.sc;for(let h of ct.F.doors){let d=Math.max(...h.leaves.map(f=>Math.abs(f.angle)));i.strokeStyle=h.hold>0?"#ffd23f":d>.3?"#9fd0ff":"#4f9be8",i.lineWidth=4,i.beginPath(),h.axisZ?(i.moveTo(a(h.a0),l(h.line)),i.lineTo(a(h.a1),l(h.line))):(i.moveTo(a(h.line),l(h.a0)),i.lineTo(a(h.line),l(h.a1))),i.stroke()}if(ct.lift){let h=ct.lift;i.fillStyle="#fff",i.font=`bold ${Math.max(11,12*devicePixelRatio)}px system-ui`,i.textAlign="center",i.fillText(h.car===ct.fi?h.state==="open"?"LIFT OPEN":"LIFT HERE":h.state==="moving"?"LIFT COMING":"LIFT: FLOOR "+(h.car+1),a((h.x0+h.x1+1)/2*We),l(h.z0*We)-6)}for(let h of ct.F.people){let d=h.p.rag?h.p.J.hips.position.x:h.x,f=h.p.rag?h.p.J.hips.position.z:h.z;i.fillStyle=h.p.rag?"#e8443a":"#ffb347",i.beginPath(),i.arc(a(d),l(f),3.5*devicePixelRatio,0,7),i.fill()}if(ct.shift){let[h,d]=ct.goalCell;i.fillStyle="#3dff9e",i.beginPath(),i.arc(a((h+.5)*We),l((d+.5)*We),9*devicePixelRatio,0,7),i.fill(),i.fillStyle="#fff",i.font=`bold ${Math.max(11,12*devicePixelRatio)}px system-ui`,i.textAlign="center",i.fillText(ct.L.dest.toUpperCase(),a((h+.5)*We),l((d+.5)*We)-14*devicePixelRatio)}for(let h of ct.pings)if(h.fi===ct.fi){let d=h.t%1;i.strokeStyle=`rgba(92,240,255,${1-d})`,i.lineWidth=3,i.beginPath(),i.arc(a(h.x),l(h.z),6+d*18,0,7),i.stroke(),i.fillStyle="#5cf0ff",i.beginPath(),i.arc(a(h.x),l(h.z),5,0,7),i.fill()}let c=ct.bed;i.save(),i.translate(a(c.x),l(c.z)),i.rotate(c.h);let u=Hi.sc;i.fillStyle="#ffd23f",i.strokeStyle="#14212e",i.lineWidth=2,i.fillRect(-.5*u,-1.1*u,u,2.2*u),i.strokeRect(-.5*u,-1.1*u,u,2.2*u),i.fillStyle="#14212e",i.beginPath(),i.moveTo(0,-1.6*u),i.lineTo(.45*u,-1.1*u),i.lineTo(-.45*u,-1.1*u),i.fill(),i.restore()}ls.addEventListener("pointerdown",i=>{if(!ct||me||!Hi||ai)return;qt.start();let t=ls.getBoundingClientRect(),e=(i.clientX-t.left)*devicePixelRatio,n=(i.clientY-t.top)*devicePixelRatio,s=(e-Hi.ox)/Hi.sc,r=(n-Hi.oy)/Hi.sc,o=Math.floor(s/We),a=Math.floor(r/We);for(let l of ct.F.doors){let c=l.axisZ?s:r,u=l.axisZ?r:s;if(c>l.a0-.3&&c<l.a1+.3&&Math.abs(u-l.line)<1){ct.openDoor(l),qt.play("doorpush");return}}if(ct.lift){let l=ct.lift;if(o>=l.x0-1&&o<=l.x1+1&&a>=l.z0-1&&a<=l.z1+1){ct.callLift(),qt.play("ding");return}}Sn(ct.F.at(o,a))||ct.ping((o+.5)*We,(a+.5)*We)});for(let i of document.querySelectorAll("#navbtns button"))i.addEventListener("click",()=>{if(!ct||me||ct.state!=="play")return;qt.start();let t=i.dataset.c;if(t==="lift"){ct.callLift(),qt.play("ding");return}ct.navCall(t)});addEventListener("keydown",i=>{if(dn!=="duo"||!ct||me||ct.state!=="play")return;let t={Digit1:"left",Digit2:"straight",Digit3:"right",Digit4:"stop",Numpad4:"left",Numpad8:"straight",Numpad6:"right",Numpad5:"stop"}[i.code];t&&ct.navCall(t),(i.code==="Digit5"||i.code==="Numpad0")&&ct.callLift()});function yy(){if(dn!=="solo"||me||!ct)return;let i=Ru.getContext("2d"),t=Ru.width,e=Ru.height,n=i0(),s=ct.bed,r=9*(t/190);i.save(),i.clearRect(0,0,t,e),i.beginPath(),i.arc(t/2,e/2,t/2,0,7),i.clip(),i.fillStyle="#1c2733",i.fillRect(0,0,t,e),i.translate(t/2,e/2+e*.12),i.rotate(-s.h),i.scale(r/(n.px/We),r/(n.px/We)),i.translate(-s.x/We*n.px,-s.z/We*n.px),i.imageSmoothingEnabled=!1,i.drawImage(n.c,0,0);let o=ct.nav.route;o&&o.length>1&&(i.strokeStyle="#ffd23f",i.lineWidth=3,i.setLineDash([6,5]),i.beginPath(),o.forEach(([a,l],c)=>{let u=(a+.5)*n.px,h=(l+.5)*n.px;c?i.lineTo(u,h):i.moveTo(u,h)}),i.stroke(),i.setLineDash([]));for(let a of ct.F.people)i.fillStyle=a.p.rag?"#e8443a":"#ffb347",i.beginPath(),i.arc(a.x/We*n.px,a.z/We*n.px,3.2,0,7),i.fill();if(ct.shift){let[a,l]=ct.goalCell;i.fillStyle="#3dff9e",i.beginPath(),i.arc((a+.5)*n.px,(l+.5)*n.px,9,0,7),i.fill()}i.restore(),i.fillStyle="#ffd23f",i.strokeStyle="#14212e",i.lineWidth=2,i.beginPath(),i.moveTo(t/2,e/2+e*.12-14),i.lineTo(t/2+9,e/2+e*.12+10),i.lineTo(t/2-9,e/2+e*.12+10),i.closePath(),i.fill(),i.stroke()}var Jp=performance.now(),Cu=0,Pu=0,Iu=0;function r0(i){requestAnimationFrame(r0);let t=Math.min(.05,(i-Jp)/1e3);Jp=i,!(!ct||window.__manual)&&_c(t)}function _c(i,t,e){try{let n={};t?n=t:me?n=wu(ct,i):zi==="play"&&!ai&&(n=iy());let s=!ai&&(me||zi==="play"||ct.state==="finish");if(ct.introHold&&(ct.introT=0),s){let a=ct.update(i,n);fy(a),me&&ct.state==="finish"&&cs(),me&&ct.time>70&&cs()}let r=xy(i*ct.timeScale,i);ce.updateLights(ct,r),ce.fx.uniforms.uAb.value=Math.min(1,vn*1.4+Dr*.6),ce.fx.uniforms.uSlow.value=1-ct.timeScale;let o=ce.fx.uniforms.uFade.value;if(ce.fx.uniforms.uFade.value=wn(o,Vo,3,i),ce.fx.uniforms.uFlash.value=Dr*.12,e||(sy(),ce.render(ct,i)),!me&&zi==="play"){if(ct.shift){let c=ct.shift.clock;gt("timer").firstChild.nodeValue=c.toFixed(1),gt("timer").style.color=c<10?"#e8443a":""}else gt("timer").firstChild.nodeValue=ct.time.toFixed(1),gt("timer").style.color=ct.time>ct.par?"#e8443a":"";(Vu-=i)<=0&&(gt("combo").style.display="none"),Lu>0&&(Lu-=i)<=0&&zu(),gt("guide").querySelector("svg").style.transform=`rotate(${ct.nav.arrow||0}rad)`,yy(),_y();let a=ct.state,l=gt("count");if(a==="intro"&&!ct.introHold){let c=3-Math.floor(ct.introT/3.4*3);l.textContent!==String(c)&&c>0&&(l.textContent=c,qt.play("count"))}else a==="play"&&ct.time<.8?l.textContent!=="GO!"&&(l.textContent="GO!",qt.play("go")):l.textContent=""}Du-=i,Du<=0&&gt("call").classList.remove("on"),Uu-=i,Uu<=0&&gt("flash").classList.remove("on"),Nu-=i,Nu<=0&&gt("nurseSay").classList.remove("on"),Fu-=i,Fu<=0&&gt("patientSay").classList.remove("on"),Bu-=i,!me&&zi==="play"&&!e&&ny(i,Bu>0),dy(i),qt.setRoll(me?ct.bed.speed()*.4:ct.bed.speed(),vn),qt.tick(ye(Math.abs(ct.bed.speed())/6,0,1),!me&&zi==="play"&&!ai&&ct.state!=="intro"),Cu++,i>.026&&Pu++,Iu+=i,Iu>3&&(Pu/Cu>.5&&ce.quality>0&&(ce.setQuality(ce.quality-1),Zn.set("quality",ce.quality)),Iu=0,Cu=0,Pu=0)}catch(n){let s=gt("err");s.style.display="block",s.textContent.includes(n.message)||(s.textContent+=(n.stack||n.message)+`
`)}}location.search.includes("test")&&(window.__t={showLab:Go,startTest:Qp,lab:rn,getTest:()=>Ee,get game(){return ct},R:()=>ce,audio:qt,startLevel:Ur,startShift:Fr,showLevels:Nr,showScreen:Ke,startDemo:cs,autopilot:wu,go(){gt("bgo")?.click()},frame:_c,setMode(i){dn=i},get screen(){return zi},run(i,t,e=1/30){let n=Math.round(i/e);for(let s=0;s<n;s++)_c(e,typeof t=="function"?t(ct,e):t,!0);_c(e,typeof t=="function"?t(ct,e):t)}});
/*! Bundled license information:

three180/build/three.core.js:
three180/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
