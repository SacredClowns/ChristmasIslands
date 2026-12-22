(()=>{var Jl="160";var Md=0,Cc=1,bd=2;var hu=1,Sd=2,On=3,ii=0,$e=1,Ke=2;var Rn=0,ps=1,be=2,Pc=3,Lc=4,Ed=5,yi=100,Td=101,wd=102,Ic=103,Dc=104,Ad=200,Rd=201,Cd=202,Pd=203,el=204,nl=205,Ld=206,Id=207,Dd=208,Ud=209,Nd=210,Fd=211,Od=212,Bd=213,zd=214,kd=0,Hd=1,Vd=2,aa=3,Gd=4,Wd=5,Xd=6,$d=7,uu=0,qd=1,Yd=2,ti=0,Kl=1,jl=2,Ql=3,mr=4,Zd=5,tc=6;var du=300,xs=301,vs=302,il=303,sl=304,za=306,rl=1e3,Sn=1001,al=1002,Je=1003,Uc=1004;var vo=1005;var fn=1006,Jd=1007;var Qs=1008;var ei=1009,Kd=1010,jd=1011,ec=1012,fu=1013,jn=1014,Qn=1015,Tn=1016,pu=1017,mu=1018,Si=1020,Qd=1021,En=1023,tf=1024,ef=1025,Ei=1026,_s=1027,nf=1028,gu=1029,sf=1030,xu=1031,vu=1033,_o=33776,yo=33777,Mo=33778,bo=33779,Nc=35840,Fc=35841,Oc=35842,Bc=35843,_u=36196,zc=37492,kc=37496,Hc=37808,Vc=37809,Gc=37810,Wc=37811,Xc=37812,$c=37813,qc=37814,Yc=37815,Zc=37816,Jc=37817,Kc=37818,jc=37819,Qc=37820,th=37821,So=36492,eh=36494,nh=36495,rf=36283,ih=36284,sh=36285,rh=36286;var oa=2300,la=2301,Eo=2302,ah=2400,oh=2401,lh=2402;var yu=3e3,Ti=3001,af=3200,of=3201,Mu=0,lf=1,pn="",pe="srgb",Hn="srgb-linear",nc="display-p3",ka="display-p3-linear",ca="linear",de="srgb",ha="rec709",ua="p3";var Wi=7680;var ch=519,cf=512,hf=513,uf=514,bu=515,df=516,ff=517,pf=518,mf=519,ol=35044;var hh="300 es",ll=1035,zn=2e3,da=2001,si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var To=Math.PI/180,cl=180/Math.PI;function kn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function gf(i,t){return(i%t+t)%t}function wo(i,t,e){return(1-e)*i+e*t}function uh(i){return(i&i-1)===0&&i!==0}function hl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],u=n[8],x=s[0],g=s[3],m=s[6],M=s[1],_=s[4],T=s[7],L=s[2],C=s[5],P=s[8];return r[0]=a*x+o*M+l*L,r[3]=a*g+o*_+l*C,r[6]=a*m+o*T+l*P,r[1]=c*x+h*M+d*L,r[4]=c*g+h*_+d*C,r[7]=c*m+h*T+d*P,r[2]=f*x+p*M+u*L,r[5]=f*g+p*_+u*C,r[8]=f*m+p*T+u*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,u=e*d+n*f+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/u;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ao.makeScale(t,e)),this}rotate(t){return this.premultiply(Ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ao=new jt;function Su(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=fa("canvas");return i.style.display="block",i}var dh={};function Zs(i){i in dh||(dh[i]=!0,console.warn(i))}var fh=new jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ph=new jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Rr={[Hn]:{transfer:ca,primaries:ha,toReference:i=>i,fromReference:i=>i},[pe]:{transfer:de,primaries:ha,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ka]:{transfer:ca,primaries:ua,toReference:i=>i.applyMatrix3(ph),fromReference:i=>i.applyMatrix3(fh)},[nc]:{transfer:de,primaries:ua,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ph),fromReference:i=>i.applyMatrix3(fh).convertLinearToSRGB()}},vf=new Set([Hn,ka]),re={enabled:!0,_workingColorSpace:Hn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!vf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Rr[t].toReference,s=Rr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Rr[i].primaries},getTransfer:function(i){return i===pn?ca:Rr[i].transfer}};function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ro(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xi,pa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xi===void 0&&(Xi=fa("canvas")),Xi.width=t.width,Xi.height=t.height;let n=Xi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_f=0,ma=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=kn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Co(s[a].image)):r.push(Co(s[a]))}else r=Co(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yf=0,mn=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=fn,a=Qs,o=En,l=ei,c=i.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=kn(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Zs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ti?pe:pn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rl:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rl:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Zs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===pe?Ti:yu}set encoding(t){Zs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ti?pe:pn}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=du;mn.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],u=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(u-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(u+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,T=(p+1)/2,L=(m+1)/2,C=(h+f)/4,P=(d+x)/4,H=(u+g)/4;return _>T&&_>L?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=C/n,r=P/n):T>L?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=C/s,r=H/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=P/r,s=H/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-u)*(g-u)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-u)/M,this.y=(d-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+p+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends si{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Zs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ti?pe:pn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ma(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ga=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dl=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],u=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=u,t[e+3]=x;return}if(d!==x||l!==f||c!==p||h!==u){let g=1-o,m=l*f+c*p+h*u+d*x,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let L=Math.sqrt(_),C=Math.atan2(L,m*M);g=Math.sin(g*C)/L,o=Math.sin(o*C)/L}let T=o*M;if(l=l*g+f*T,c=c*g+p*T,h=h*g+u*T,d=d*g+x*T,g===1-o){let L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],u=r[a+3];return t[e]=o*u+h*d+l*p-c*f,t[e+1]=l*u+h*f+c*d-o*p,t[e+2]=c*u+h*p+o*f-l*d,t[e+3]=h*u-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),u=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*u,this._y=c*p*d-f*h*u,this._z=c*h*u+f*p*d,this._w=c*h*d-f*p*u;break;case"YXZ":this._x=f*h*d+c*p*u,this._y=c*p*d-f*h*u,this._z=c*h*u-f*p*d,this._w=c*h*d+f*p*u;break;case"ZXY":this._x=f*h*d-c*p*u,this._y=c*p*d+f*h*u,this._z=c*h*u+f*p*d,this._w=c*h*d-f*p*u;break;case"ZYX":this._x=f*h*d-c*p*u,this._y=c*p*d+f*h*u,this._z=c*h*u-f*p*d,this._w=c*h*d+f*p*u;break;case"YZX":this._x=f*h*d+c*p*u,this._y=c*p*d+f*h*u,this._z=c*h*u-f*p*d,this._w=c*h*d-f*p*u;break;case"XZY":this._x=f*h*d-c*p*u,this._y=c*p*d-f*h*u,this._z=c*h*u+f*p*d,this._w=c*h*d+f*p*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Po=new I,mh=new Cn,Vn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(t.matrixWorld),this.union(Cr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Pr.subVectors(this.max,zs),$i.subVectors(t.a,zs),qi.subVectors(t.b,zs),Yi.subVectors(t.c,zs),qn.subVectors(qi,$i),Yn.subVectors(Yi,qi),mi.subVectors($i,Yi);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-mi.z,mi.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,mi.z,0,-mi.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-mi.y,mi.x,0];return!Lo(e,$i,qi,Yi,Pr)||(e=[1,0,0,0,1,0,0,0,1],!Lo(e,$i,qi,Yi,Pr))?!1:(Lr.crossVectors(qn,Yn),e=[Lr.x,Lr.y,Lr.z],Lo(e,$i,qi,Yi,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},In=[new I,new I,new I,new I,new I,new I,new I,new I],_n=new I,Cr=new Vn,$i=new I,qi=new I,Yi=new I,qn=new I,Yn=new I,mi=new I,zs=new I,Pr=new I,Lr=new I,gi=new I;function Lo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);let o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=t.dot(gi),c=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mf=new Vn,ks=new I,Io=new I,ri=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(Io)),this.expandByPoint(ks.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Dn=new I,Do=new I,Ir=new I,Zn=new I,Uo=new I,Dr=new I,No=new I,tr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Do.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(Do);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ir),o=Zn.dot(this.direction),l=-Zn.dot(Ir),c=Zn.lengthSq(),h=Math.abs(1-a*a),d,f,p,u;if(h>0)if(d=a*l-o,f=a*o-l,u=r*h,d>=0)if(f>=-u)if(f<=u){let x=1/h;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-u?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=u?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Do).addScaledVector(Ir,f),p}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,r){Uo.subVectors(e,t),Dr.subVectors(n,t),No.crossVectors(Uo,Dr);let a=this.direction.dot(No),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zn.subVectors(this.origin,t);let l=o*this.direction.dot(Dr.crossVectors(Zn,Dr));if(l<0)return null;let c=o*this.direction.dot(Uo.cross(Zn));if(c<0||l+c>a)return null;let h=-o*Zn.dot(No);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,a,o,l,c,h,d,f,p,u,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,f,p,u,x,g)}set(t,e,n,s,r,a,o,l,c,h,d,f,p,u,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=p,m[7]=u,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),a=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*d,u=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+u*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=u+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,u=c*h,x=c*d;e[0]=f+x*o,e[4]=u*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-u,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,u=c*h,x=c*d;e[0]=f-x*o,e[4]=-a*d,e[8]=u+p*o,e[1]=p+u*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*d,u=o*h,x=o*d;e[0]=l*h,e[4]=u*c-p,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=p*c-u,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,u=o*l,x=o*c;e[0]=l*h,e[4]=x-f*d,e[8]=u*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+u,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*l,p=a*c,u=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=a*h,e[9]=p*d-u,e[2]=u*d-p,e[6]=o*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bf,t,Sf)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Jn.crossVectors(n,rn),Jn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Jn.crossVectors(n,rn)),Jn.normalize(),Ur.crossVectors(rn,Jn),s[0]=Jn.x,s[4]=Ur.x,s[8]=rn.x,s[1]=Jn.y,s[5]=Ur.y,s[9]=rn.y,s[2]=Jn.z,s[6]=Ur.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],u=n[2],x=n[6],g=n[10],m=n[14],M=n[3],_=n[7],T=n[11],L=n[15],C=s[0],P=s[4],H=s[8],b=s[12],w=s[1],G=s[5],Z=s[9],lt=s[13],O=s[2],V=s[6],q=s[10],nt=s[14],et=s[3],tt=s[7],rt=s[11],at=s[15];return r[0]=a*C+o*w+l*O+c*et,r[4]=a*P+o*G+l*V+c*tt,r[8]=a*H+o*Z+l*q+c*rt,r[12]=a*b+o*lt+l*nt+c*at,r[1]=h*C+d*w+f*O+p*et,r[5]=h*P+d*G+f*V+p*tt,r[9]=h*H+d*Z+f*q+p*rt,r[13]=h*b+d*lt+f*nt+p*at,r[2]=u*C+x*w+g*O+m*et,r[6]=u*P+x*G+g*V+m*tt,r[10]=u*H+x*Z+g*q+m*rt,r[14]=u*b+x*lt+g*nt+m*at,r[3]=M*C+_*w+T*O+L*et,r[7]=M*P+_*G+T*V+L*tt,r[11]=M*H+_*Z+T*q+L*rt,r[15]=M*b+_*lt+T*nt+L*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],u=t[3],x=t[7],g=t[11],m=t[15];return u*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*p-n*l*p)+x*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+g*(+e*c*d-e*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+m*(-s*o*h-e*l*d+e*o*f+s*a*d-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],u=t[12],x=t[13],g=t[14],m=t[15],M=d*g*c-x*f*c+x*l*p-o*g*p-d*l*m+o*f*m,_=u*f*c-h*g*c-u*l*p+a*g*p+h*l*m-a*f*m,T=h*x*c-u*d*c+u*o*p-a*x*p-h*o*m+a*d*m,L=u*d*l-h*x*l-u*o*f+a*x*f+h*o*g-a*d*g,C=e*M+n*_+s*T+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=M*P,t[1]=(x*f*r-d*g*r-x*s*p+n*g*p+d*s*m-n*f*m)*P,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*m+n*l*m)*P,t[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*p-n*l*p)*P,t[4]=_*P,t[5]=(h*g*r-u*f*r+u*s*p-e*g*p-h*s*m+e*f*m)*P,t[6]=(u*l*r-a*g*r-u*s*c+e*g*c+a*s*m-e*l*m)*P,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*P,t[8]=T*P,t[9]=(u*d*r-h*x*r-u*n*p+e*x*p+h*n*m-e*d*m)*P,t[10]=(a*x*r-u*o*r+u*n*c-e*x*c-a*n*m+e*o*m)*P,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*p-e*o*p)*P,t[12]=L*P,t[13]=(h*x*s-u*d*s+u*n*f-e*x*f-h*n*g+e*d*g)*P,t[14]=(u*o*s-a*x*s-u*n*l+e*x*l+a*n*g-e*o*g)*P,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*f+e*o*f)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,u=r*d,x=a*h,g=a*d,m=o*d,M=l*c,_=l*h,T=l*d,L=n.x,C=n.y,P=n.z;return s[0]=(1-(x+m))*L,s[1]=(p+T)*L,s[2]=(u-_)*L,s[3]=0,s[4]=(p-T)*C,s[5]=(1-(f+m))*C,s[6]=(g+M)*C,s[7]=0,s[8]=(u+_)*P,s[9]=(g-M)*P,s[10]=(1-(f+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Zi.set(s[0],s[1],s[2]).length(),a=Zi.set(s[4],s[5],s[6]).length(),o=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);let c=1/r,h=1/a,d=1/o;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,e.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=zn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,u;if(o===zn)p=-(a+r)/(a-r),u=-2*a*r/(a-r);else if(o===da)p=-a/(a-r),u=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=u,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zn){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*c,p=(n+s)*h,u,x;if(o===zn)u=(a+r)*d,x=-2*d;else if(o===da)u=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-u,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zi=new I,yn=new le,bf=new I(0,0,0),Sf=new I(1,1,1),Jn=new I,Ur=new I,rn=new I,gh=new le,xh=new Cn,xa=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xh.setFromEuler(this),this.setFromQuaternion(xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xa.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ef=0,vh=new I,Ji=new Cn,Un=new le,Nr=new I,Hs=new I,Tf=new I,wf=new Cn,_h=new I(1,0,0),yh=new I(0,1,0),Mh=new I(0,0,1),Af={type:"added"},Rf={type:"removed"},Fe=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new xa,n=new Cn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new jt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return vh.copy(t).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Hs,Nr,this.up):Un.lookAt(Nr,Hs,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Un),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Af)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,Tf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,wf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),u=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),u.length>0&&(n.nodes=u)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new I(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new I,Nn=new I,Fo=new I,Fn=new I,Ki=new I,ji=new I,bh=new I,Oo=new I,Bo=new I,zo=new I,Fr=!1,bi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Nn.subVectors(n,e),Fo.subVectors(t,e);let a=Mn.dot(Mn),o=Mn.dot(Nn),l=Mn.dot(Fo),c=Nn.dot(Nn),h=Nn.dot(Fo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,u=(a*h-o*l)*f;return r.set(1-p-u,u,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getUV(t,e,n,s,r,a,o,l){return Fr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Fr=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Nn.subVectors(t,e),Mn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),Mn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Fr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Fr=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ki.subVectors(s,n),ji.subVectors(r,n),Oo.subVectors(t,n);let l=Ki.dot(Oo),c=ji.dot(Oo);if(l<=0&&c<=0)return e.copy(n);Bo.subVectors(t,s);let h=Ki.dot(Bo),d=ji.dot(Bo);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ki,a);zo.subVectors(t,r);let p=Ki.dot(zo),u=ji.dot(zo);if(u>=0&&p<=u)return e.copy(r);let x=p*c-l*u;if(x<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(ji,o);let g=h*u-p*d;if(g<=0&&d-h>=0&&p-u>=0)return bh.subVectors(r,s),o=(d-h)/(d-h+(p-u)),e.copy(s).addScaledVector(bh,o);let m=1/(g+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(Ki,a).addScaledVector(ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Or={h:0,s:0,l:0};function ko(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=gf(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ko(a,r,t+1/3),this.g=ko(a,r,t),this.b=ko(a,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let n=Eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=Ro(t.r),this.g=Ro(t.g),this.b=Ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return re.fromWorkingColorSpace(Ge.copy(this),t),Math.round(We(Ge.r*255,0,255))*65536+Math.round(We(Ge.g*255,0,255))*256+Math.round(We(Ge.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=pe){re.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(Or);let n=wo(Kn.h,Or.h,e),s=wo(Kn.s,Or.s,e),r=wo(Kn.l,Or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new kt;kt.NAMES=Eu;var Cf=0,Gn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=ps,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=nl,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==el&&(n.blendSrc=this.blendSrc),this.blendDst!==nl&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==aa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ch&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},on=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new I,Br=new dt,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ol,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ol&&(t.usage=this.usage),t}};var va=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _a=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Pf=0,dn=new le,Ho=new Fe,Qi=new I,an=new Vn,Vs=new Vn,De=new I,ve=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Su(t)?_a:va)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Ho.lookAt(t),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Kt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(an.min,Vs.min),an.expandByPoint(De),De.addVectors(an.max,Vs.max),an.expandByPoint(De)):(an.expandByPoint(Vs.min),an.expandByPoint(Vs.max))}an.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(t,c),De.add(Qi)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<o;w++)c[w]=new I,h[w]=new I;let d=new I,f=new I,p=new I,u=new dt,x=new dt,g=new dt,m=new I,M=new I;function _(w,G,Z){d.fromArray(s,w*3),f.fromArray(s,G*3),p.fromArray(s,Z*3),u.fromArray(a,w*2),x.fromArray(a,G*2),g.fromArray(a,Z*2),f.sub(d),p.sub(d),x.sub(u),g.sub(u);let lt=1/(x.x*g.y-g.x*x.y);isFinite(lt)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(p,-x.y).multiplyScalar(lt),M.copy(p).multiplyScalar(x.x).addScaledVector(f,-g.x).multiplyScalar(lt),c[w].add(m),c[G].add(m),c[Z].add(m),h[w].add(M),h[G].add(M),h[Z].add(M))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let w=0,G=T.length;w<G;++w){let Z=T[w],lt=Z.start,O=Z.count;for(let V=lt,q=lt+O;V<q;V+=3)_(n[V+0],n[V+1],n[V+2])}let L=new I,C=new I,P=new I,H=new I;function b(w){P.fromArray(r,w*3),H.copy(P);let G=c[w];L.copy(G),L.sub(P.multiplyScalar(P.dot(G))).normalize(),C.crossVectors(H,G);let lt=C.dot(h[w])<0?-1:1;l[w*4]=L.x,l[w*4+1]=L.y,l[w*4+2]=L.z,l[w*4+3]=lt}for(let w=0,G=T.length;w<G;++w){let Z=T[w],lt=Z.start,O=Z.count;for(let V=lt,q=lt+O;V<q;V+=3)b(n[V+0]),b(n[V+1]),b(n[V+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let f=0,p=t.count;f<p;f+=3){let u=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,u),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,u=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let m=0;m<h;m++)f[u++]=c[p++]}return new we(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sh=new le,xi=new tr,zr=new ri,Eh=new I,ts=new I,es=new I,ns=new I,Vo=new I,kr=new I,Hr=new dt,Vr=new dt,Gr=new dt,Th=new I,wh=new I,Ah=new I,Wr=new I,Xr=new I,Ft=class extends Fe{constructor(t=new ve,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Vo.fromBufferAttribute(d,t),a?kr.addScaledVector(Vo,h):kr.addScaledVector(Vo.sub(e),h))}e.add(kr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(zr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(zr,Eh)===null||xi.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),xi.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,x=f.length;u<x;u++){let g=f[u],m=a[g.materialIndex],M=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let T=M,L=_;T<L;T+=3){let C=o.getX(T),P=o.getX(T+1),H=o.getX(T+2);s=$r(this,m,t,n,c,h,d,C,P,H),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=u,m=x;g<m;g+=3){let M=o.getX(g),_=o.getX(g+1),T=o.getX(g+2);s=$r(this,a,t,n,c,h,d,M,_,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let u=0,x=f.length;u<x;u++){let g=f[u],m=a[g.materialIndex],M=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let T=M,L=_;T<L;T+=3){let C=T,P=T+1,H=T+2;s=$r(this,m,t,n,c,h,d,C,P,H),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=u,m=x;g<m;g+=3){let M=g,_=g+1,T=g+2;s=$r(this,a,t,n,c,h,d,M,_,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Lf(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ii,o),l===null)return null;Xr.copy(o),Xr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xr);return c<e.near||c>e.far?null:{distance:c,point:Xr.clone(),object:i}}function $r(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ts),i.getVertexPosition(l,es),i.getVertexPosition(c,ns);let h=Lf(i,t,e,n,ts,es,ns,Wr);if(h){s&&(Hr.fromBufferAttribute(s,o),Vr.fromBufferAttribute(s,l),Gr.fromBufferAttribute(s,c),h.uv=bi.getInterpolation(Wr,ts,es,ns,Hr,Vr,Gr,new dt)),r&&(Hr.fromBufferAttribute(r,o),Vr.fromBufferAttribute(r,l),Gr.fromBufferAttribute(r,c),h.uv1=bi.getInterpolation(Wr,ts,es,ns,Hr,Vr,Gr,new dt),h.uv2=h.uv1),a&&(Th.fromBufferAttribute(a,o),wh.fromBufferAttribute(a,l),Ah.fromBufferAttribute(a,c),h.normal=bi.getInterpolation(Wr,ts,es,ns,Th,wh,Ah,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};bi.getNormal(ts,es,ns,d.normal),h.face=d}return h}var Pe=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,p=0;u("z","y","x",-1,-1,n,e,t,a,r,0),u("z","y","x",1,-1,n,e,-t,a,r,1),u("x","z","y",1,1,t,n,e,s,a,2),u("x","z","y",1,-1,t,n,-e,s,a,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function u(x,g,m,M,_,T,L,C,P,H,b){let w=T/P,G=L/H,Z=T/2,lt=L/2,O=C/2,V=P+1,q=H+1,nt=0,et=0,tt=new I;for(let rt=0;rt<q;rt++){let at=rt*G-lt;for(let Mt=0;Mt<V;Mt++){let K=Mt*w-Z;tt[x]=K*M,tt[g]=at*_,tt[m]=O,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[m]=C>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(Mt/P),d.push(1-rt/H),nt+=1}}for(let rt=0;rt<H;rt++)for(let at=0;at<P;at++){let Mt=f+at+V*rt,K=f+at+V*(rt+1),ht=f+(at+1)+V*(rt+1),yt=f+(at+1)+V*rt;l.push(Mt,K,yt),l.push(K,ht,yt),et+=6}o.addGroup(p,et,b),p+=et,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){let t={};for(let e=0;e<i.length;e++){let n=ys(i[e]);for(let s in n)t[s]=n[s]}return t}function If(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tu(i){return i.getRenderTarget()===null?i.outputColorSpace:re.workingColorSpace}var oi={clone:ys,merge:Ze},Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Df,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=If(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ya=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xe=class extends ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cl*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(To*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},is=-90,ss=1,fl=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(is,ss,t,e);s.layers=this.layers,this.add(s);let r=new Xe(is,ss,t,e);r.layers=this.layers,this.add(r);let a=new Xe(is,ss,t,e);a.layers=this.layers,this.add(a);let o=new Xe(is,ss,t,e);o.layers=this.layers,this.add(o);let l=new Xe(is,ss,t,e);l.layers=this.layers,this.add(l);let c=new Xe(is,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Ma=class extends mn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:xs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pl=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Zs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ti?pe:pn),this.texture=new Ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Rn});r.uniforms.tEquirect.value=e;let a=new Ft(s,r),o=e.minFilter;return e.minFilter===Qs&&(e.minFilter=fn),new fl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Go=new I,Nf=new I,Ff=new jt,bn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Go.subVectors(n,e).cross(Nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Go),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ff.getNormalMatrix(t),s=this.coplanarPoint(Go).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vi=new ri,qr=new I,nr=class{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,a=new bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],u=s[9],x=s[10],g=s[11],m=s[12],M=s[13],_=s[14],T=s[15];if(n[0].setComponents(l-r,f-c,g-p,T-m).normalize(),n[1].setComponents(l+r,f+c,g+p,T+m).normalize(),n[2].setComponents(l+a,f+h,g+u,T+M).normalize(),n[3].setComponents(l-a,f-h,g-u,T-M).normalize(),n[4].setComponents(l-o,f-d,g-x,T-_).normalize(),e===zn)n[5].setComponents(l+o,f+d,g+x,T+_).normalize();else if(e===da)n[5].setComponents(o,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Of(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let d=c.array,f=c.usage,p=d.byteLength,u=i.createBuffer();i.bindBuffer(h,u),i.bufferData(h,d,f),c.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,d){let f=h.array,p=h._updateRange,u=h.updateRanges;if(i.bindBuffer(d,c),p.count===-1&&u.length===0&&i.bufferSubData(d,0,f),u.length!==0){for(let x=0,g=u.length;x<g;x++){let m=u[x];e?i.bufferSubData(d,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(d,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(d,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):i.bufferSubData(d,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:a,remove:o,update:l}}var Wn=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,p=[],u=[],x=[],g=[];for(let m=0;m<h;m++){let M=m*f-a;for(let _=0;_<c;_++){let T=_*d-r;u.push(T,-M,0),x.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let _=M+c*m,T=M+c*(m+1),L=M+1+c*(m+1),C=M+1+c*m;p.push(_,T,C),p.push(T,L,C)}this.setIndex(p),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zf=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$f=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,jf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,op=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,gp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tp=`#ifdef USE_GRADIENTMAP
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
}`,wp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Lp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fp=`PhysicalMaterial material;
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
#endif`,Op=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Bp=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Wp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yp=`#if defined( USE_POINTS_UV )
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
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Im=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Xm=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Km=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Qm=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,eg=`#define MATCAP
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
}`,ng=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ig=`#define NORMAL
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
}`,sg=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rg=`#define PHONG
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
}`,ag=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,og=`#define STANDARD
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
}`,lg=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,cg=`#define TOON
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
}`,hg=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ug=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,fg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,gg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Zt={alphahash_fragment:Bf,alphahash_pars_fragment:zf,alphamap_fragment:kf,alphamap_pars_fragment:Hf,alphatest_fragment:Vf,alphatest_pars_fragment:Gf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:$f,batching_vertex:qf,begin_vertex:Yf,beginnormal_vertex:Zf,bsdfs:Jf,iridescence_fragment:Kf,bumpmap_pars_fragment:jf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:tp,clipping_planes_pars_vertex:ep,clipping_planes_vertex:np,color_fragment:ip,color_pars_fragment:sp,color_pars_vertex:rp,color_vertex:ap,common:op,cube_uv_reflection_fragment:lp,defaultnormal_vertex:cp,displacementmap_pars_vertex:hp,displacementmap_vertex:up,emissivemap_fragment:dp,emissivemap_pars_fragment:fp,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:gp,envmap_common_pars_fragment:xp,envmap_pars_fragment:vp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Lp,envmap_vertex:yp,fog_vertex:Mp,fog_pars_vertex:bp,fog_fragment:Sp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Tp,lightmap_fragment:wp,lightmap_pars_fragment:Ap,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Cp,lights_pars_begin:Pp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Dp,lights_phong_fragment:Up,lights_phong_pars_fragment:Np,lights_physical_fragment:Fp,lights_physical_pars_fragment:Op,lights_fragment_begin:Bp,lights_fragment_maps:zp,lights_fragment_end:kp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Wp,map_fragment:Xp,map_pars_fragment:$p,map_particle_fragment:qp,map_particle_pars_fragment:Yp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:Jp,morphcolor_vertex:Kp,morphnormal_vertex:jp,morphtarget_pars_vertex:Qp,morphtarget_vertex:tm,normal_fragment_begin:em,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:hm,opaque_fragment:um,packing:dm,premultiplied_alpha_fragment:fm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:ym,shadowmap_vertex:Mm,shadowmask_pars_fragment:bm,skinbase_vertex:Sm,skinning_pars_vertex:Em,skinning_vertex:Tm,skinnormal_vertex:wm,specularmap_fragment:Am,specularmap_pars_fragment:Rm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Pm,transmission_fragment:Lm,transmission_pars_fragment:Im,uv_pars_fragment:Dm,uv_pars_vertex:Um,uv_vertex:Nm,worldpos_vertex:Fm,background_vert:Om,background_frag:Bm,backgroundCube_vert:zm,backgroundCube_frag:km,cube_vert:Hm,cube_frag:Vm,depth_vert:Gm,depth_frag:Wm,distanceRGBA_vert:Xm,distanceRGBA_frag:$m,equirect_vert:qm,equirect_frag:Ym,linedashed_vert:Zm,linedashed_frag:Jm,meshbasic_vert:Km,meshbasic_frag:jm,meshlambert_vert:Qm,meshlambert_frag:tg,meshmatcap_vert:eg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:ag,meshphysical_vert:og,meshphysical_frag:lg,meshtoon_vert:cg,meshtoon_frag:hg,points_vert:ug,points_frag:dg,shadow_vert:fg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},St={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},An={basic:{uniforms:Ze([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ze([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new kt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ze([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ze([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ze([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new kt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ze([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ze([St.points,St.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ze([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ze([St.common,St.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ze([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ze([St.sprite,St.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ze([St.common,St.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ze([St.lights,St.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};An.physical={uniforms:Ze([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Yr={r:0,b:0,g:0};function xg(i,t,e,n,s,r,a){let o=new kt(0),l=r===!0?0:1,c,h,d=null,f=0,p=null;function u(g,m){let M=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?x(o,l):_&&_.isColor&&(x(_,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===za)?(h===void 0&&(h=new Ft(new Pe(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:ys(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=re.getTransfer(_.colorSpace)!==de,(d!==_||f!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,f=_.version,p=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ft(new Wn(2,2),new me({name:"BackgroundMaterial",uniforms:ys(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=re.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,f=_.version,p=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function x(g,m){g.getRGB(Yr,Tu(i)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),l=m,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(o,l)},render:u}}function vg(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null),c=l,h=!1;function d(O,V,q,nt,et){let tt=!1;if(a){let rt=x(nt,q,V);c!==rt&&(c=rt,p(c.object)),tt=m(O,nt,q,et),tt&&M(O,nt,q,et)}else{let rt=V.wireframe===!0;(c.geometry!==nt.id||c.program!==q.id||c.wireframe!==rt)&&(c.geometry=nt.id,c.program=q.id,c.wireframe=rt,tt=!0)}et!==null&&e.update(et,i.ELEMENT_ARRAY_BUFFER),(tt||h)&&(h=!1,H(O,V,q,nt),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(et).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(O){return n.isWebGL2?i.bindVertexArray(O):r.bindVertexArrayOES(O)}function u(O){return n.isWebGL2?i.deleteVertexArray(O):r.deleteVertexArrayOES(O)}function x(O,V,q){let nt=q.wireframe===!0,et=o[O.id];et===void 0&&(et={},o[O.id]=et);let tt=et[V.id];tt===void 0&&(tt={},et[V.id]=tt);let rt=tt[nt];return rt===void 0&&(rt=g(f()),tt[nt]=rt),rt}function g(O){let V=[],q=[],nt=[];for(let et=0;et<s;et++)V[et]=0,q[et]=0,nt[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:q,attributeDivisors:nt,object:O,attributes:{},index:null}}function m(O,V,q,nt){let et=c.attributes,tt=V.attributes,rt=0,at=q.getAttributes();for(let Mt in at)if(at[Mt].location>=0){let ht=et[Mt],yt=tt[Mt];if(yt===void 0&&(Mt==="instanceMatrix"&&O.instanceMatrix&&(yt=O.instanceMatrix),Mt==="instanceColor"&&O.instanceColor&&(yt=O.instanceColor)),ht===void 0||ht.attribute!==yt||yt&&ht.data!==yt.data)return!0;rt++}return c.attributesNum!==rt||c.index!==nt}function M(O,V,q,nt){let et={},tt=V.attributes,rt=0,at=q.getAttributes();for(let Mt in at)if(at[Mt].location>=0){let ht=tt[Mt];ht===void 0&&(Mt==="instanceMatrix"&&O.instanceMatrix&&(ht=O.instanceMatrix),Mt==="instanceColor"&&O.instanceColor&&(ht=O.instanceColor));let yt={};yt.attribute=ht,ht&&ht.data&&(yt.data=ht.data),et[Mt]=yt,rt++}c.attributes=et,c.attributesNum=rt,c.index=nt}function _(){let O=c.newAttributes;for(let V=0,q=O.length;V<q;V++)O[V]=0}function T(O){L(O,0)}function L(O,V){let q=c.newAttributes,nt=c.enabledAttributes,et=c.attributeDivisors;q[O]=1,nt[O]===0&&(i.enableVertexAttribArray(O),nt[O]=1),et[O]!==V&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](O,V),et[O]=V)}function C(){let O=c.newAttributes,V=c.enabledAttributes;for(let q=0,nt=V.length;q<nt;q++)V[q]!==O[q]&&(i.disableVertexAttribArray(q),V[q]=0)}function P(O,V,q,nt,et,tt,rt){rt===!0?i.vertexAttribIPointer(O,V,q,et,tt):i.vertexAttribPointer(O,V,q,nt,et,tt)}function H(O,V,q,nt){if(n.isWebGL2===!1&&(O.isInstancedMesh||nt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let et=nt.attributes,tt=q.getAttributes(),rt=V.defaultAttributeValues;for(let at in tt){let Mt=tt[at];if(Mt.location>=0){let K=et[at];if(K===void 0&&(at==="instanceMatrix"&&O.instanceMatrix&&(K=O.instanceMatrix),at==="instanceColor"&&O.instanceColor&&(K=O.instanceColor)),K!==void 0){let ht=K.normalized,yt=K.itemSize,Et=e.get(K);if(Et===void 0)continue;let wt=Et.buffer,Bt=Et.type,Ht=Et.bytesPerElement,Lt=n.isWebGL2===!0&&(Bt===i.INT||Bt===i.UNSIGNED_INT||K.gpuType===fu);if(K.isInterleavedBufferAttribute){let Vt=K.data,N=Vt.stride,gt=K.offset;if(Vt.isInstancedInterleavedBuffer){for(let Q=0;Q<Mt.locationSize;Q++)L(Mt.location+Q,Vt.meshPerAttribute);O.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=Vt.meshPerAttribute*Vt.count)}else for(let Q=0;Q<Mt.locationSize;Q++)T(Mt.location+Q);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let Q=0;Q<Mt.locationSize;Q++)P(Mt.location+Q,yt/Mt.locationSize,Bt,ht,N*Ht,(gt+yt/Mt.locationSize*Q)*Ht,Lt)}else{if(K.isInstancedBufferAttribute){for(let Vt=0;Vt<Mt.locationSize;Vt++)L(Mt.location+Vt,K.meshPerAttribute);O.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Vt=0;Vt<Mt.locationSize;Vt++)T(Mt.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let Vt=0;Vt<Mt.locationSize;Vt++)P(Mt.location+Vt,yt/Mt.locationSize,Bt,ht,yt*Ht,yt/Mt.locationSize*Vt*Ht,Lt)}}else if(rt!==void 0){let ht=rt[at];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(Mt.location,ht);break;case 3:i.vertexAttrib3fv(Mt.location,ht);break;case 4:i.vertexAttrib4fv(Mt.location,ht);break;default:i.vertexAttrib1fv(Mt.location,ht)}}}}C()}function b(){Z();for(let O in o){let V=o[O];for(let q in V){let nt=V[q];for(let et in nt)u(nt[et].object),delete nt[et];delete V[q]}delete o[O]}}function w(O){if(o[O.id]===void 0)return;let V=o[O.id];for(let q in V){let nt=V[q];for(let et in nt)u(nt[et].object),delete nt[et];delete V[q]}delete o[O.id]}function G(O){for(let V in o){let q=o[V];if(q[O.id]===void 0)continue;let nt=q[O.id];for(let et in nt)u(nt[et].object),delete nt[et];delete q[O.id]}}function Z(){lt(),h=!0,c!==l&&(c=l,p(c.object))}function lt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:Z,resetDefaultState:lt,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:G,initAttributes:_,enableAttribute:T,disableUnusedAttributes:C}}function _g(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function l(h,d,f){if(f===0)return;let p,u;if(s)p=i,u="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),u="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,h,d,f),e.update(d,r,f)}function c(h,d,f){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<f;u++)this.render(h[u],d[u]);else{p.multiDrawArraysWEBGL(r,h,0,d,0,f);let u=0;for(let x=0;x<f;x++)u+=d[x];e.update(u,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function yg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,T=a||t.has("OES_texture_float"),L=_&&T,C=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:u,maxAttributes:x,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:M,vertexTextures:_,floatFragmentTextures:T,floatVertexTextures:L,maxSamples:C}}function Mg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new bn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let u=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||u===null||u.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,_=M*4,T=m.clippingState||null;l.value=T,T=h(u,f,_,p);for(let L=0;L!==_;++L)T[L]=e[L];m.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,u){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,u!==!0||g===null){let m=p+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,T=p;_!==x;++_,T+=4)a.copy(d[_]).applyMatrix4(M,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function bg(i){let t=new WeakMap;function e(a,o){return o===il?a.mapping=xs:o===sl&&(a.mapping=vs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===il||o===sl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new pl(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ms=class extends ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},us=4,Rh=[.125,.215,.35,.446,.526,.582],Mi=20,Wo=new Ms,Ch=new kt,Xo=null,$o=0,qo=0,_i=(1+Math.sqrt(5))/2,rs=1/_i,Ph=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,_i,rs),new I(0,_i,-rs),new I(rs,0,_i),new I(-rs,0,_i),new I(_i,rs,0),new I(-_i,rs,0)],ba=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Xo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xo,$o,qo),t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Tn,format:En,colorSpace:Hn,depthBuffer:!1},s=Lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sg(r)),this._blurMaterial=Eg(r,t,e)}return s}_compileMaterial(t){let e=new Ft(this._lodPlanes[0],t);this._renderer.compile(e,Wo)}_sceneToCubeUV(t,e,n,s){let o=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Ch),h.toneMapping=ti,h.autoClear=!1;let p=new on({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),u=new Ft(new Pe,p),x=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,x=!0):(p.color.copy(Ch),x=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):M===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let _=this._cubeSize;Zr(s,M*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(u,o),h.render(t,o)}u.geometry.dispose(),u.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===xs||t.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ft(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Zr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Wo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ph[(s-1)%Ph.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ft(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,u=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Mi-1),x=r/u,g=isFinite(r)?1+Math.floor(h*x):Mi;g>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Mi}`);let m=[],M=0;for(let P=0;P<Mi;++P){let H=P/x,b=Math.exp(-H*H/2);m.push(b),P===0?M+=b:P<g&&(M+=2*b)}for(let P=0;P<m.length;P++)m[P]=m[P]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=u,f.mipInt.value=_-n;let T=this._sizeLods[s],L=3*T*(s>_-us?s-_+us:0),C=4*(this._cubeSize-T);Zr(e,L,C,3*T,2*T),l.setRenderTarget(e),l.render(d,Wo)}};function Sg(i){let t=[],e=[],n=[],s=i,r=i-us+1+Rh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-us?l=Rh[a-i+us-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,u=6,x=3,g=2,m=1,M=new Float32Array(x*u*p),_=new Float32Array(g*u*p),T=new Float32Array(m*u*p);for(let C=0;C<p;C++){let P=C%3*2/3-1,H=C>2?0:-1,b=[P,H,0,P+2/3,H,0,P+2/3,H+1,0,P,H,0,P+2/3,H+1,0,P,H+1,0];M.set(b,x*u*C),_.set(f,g*u*C);let w=[C,C,C,C,C,C];T.set(w,m*u*C)}let L=new ve;L.setAttribute("position",new we(M,x)),L.setAttribute("uv",new we(_,g)),L.setAttribute("faceIndex",new we(T,m)),t.push(L),s>us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lh(i,t,e){let n=new je(i,t,e);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Eg(i,t,e){let n=new Float32Array(Mi),s=new I(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ic(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Ih(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ic(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Dh(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function ic(){return`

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
	`}function Tg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===il||l===sl,h=l===xs||l===vs;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new ba(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new ba(i));let f=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function wg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ag(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let u in f.attributes)t.remove(f.attributes[u]);for(let u in f.morphAttributes){let x=f.morphAttributes[u];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let u in f)t.update(f[u],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let u in p){let x=p[u];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(d){let f=[],p=d.index,u=d.attributes.position,x=0;if(p!==null){let M=p.array;x=p.version;for(let _=0,T=M.length;_<T;_+=3){let L=M[_+0],C=M[_+1],P=M[_+2];f.push(L,C,C,P,P,L)}}else if(u!==void 0){let M=u.array;x=u.version;for(let _=0,T=M.length/3-1;_<T;_+=3){let L=_+0,C=_+1,P=_+2;f.push(L,C,C,P,P,L)}}else return;let g=new(Su(f)?_a:va)(f,1);g.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Rg(i,t,e,n){let s=n.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function h(p,u){i.drawElements(r,u,o,p*l),e.update(u,r,1)}function d(p,u,x){if(x===0)return;let g,m;if(s)g=i,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,u,o,p*l,x),e.update(u,r,x)}function f(p,u,x){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<x;m++)this.render(p[m]/l,u[m]);else{g.multiDrawElementsWEBGL(r,u,0,o,p,0,x);let m=0;for(let M=0;M<x;M++)m+=u[M];e.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function Cg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pg(i,t){return i[0]-t[0]}function Lg(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Ig(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new xe,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,d){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,u=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==u){let O=function(){Z.dispose(),r.delete(h),h.removeEventListener("dispose",O)};x!==void 0&&x.texture.dispose();let M=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,L=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],H=0;M===!0&&(H=1),_===!0&&(H=2),T===!0&&(H=3);let b=h.attributes.position.count*H,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let G=new Float32Array(b*w*4*u),Z=new ga(G,b,w,u);Z.type=Qn,Z.needsUpdate=!0;let lt=H*4;for(let V=0;V<u;V++){let q=L[V],nt=C[V],et=P[V],tt=b*w*4*V;for(let rt=0;rt<q.count;rt++){let at=rt*lt;M===!0&&(a.fromBufferAttribute(q,rt),G[tt+at+0]=a.x,G[tt+at+1]=a.y,G[tt+at+2]=a.z,G[tt+at+3]=0),_===!0&&(a.fromBufferAttribute(nt,rt),G[tt+at+4]=a.x,G[tt+at+5]=a.y,G[tt+at+6]=a.z,G[tt+at+7]=0),T===!0&&(a.fromBufferAttribute(et,rt),G[tt+at+8]=a.x,G[tt+at+9]=a.y,G[tt+at+10]=a.z,G[tt+at+11]=et.itemSize===4?a.w:1)}}x={count:u,texture:Z,size:new dt(b,w)},r.set(h,x),h.addEventListener("dispose",O)}let g=0;for(let M=0;M<f.length;M++)g+=f[M];let m=h.morphTargetsRelative?1:1-g;d.getUniforms().setValue(i,"morphTargetBaseInfluence",m),d.getUniforms().setValue(i,"morphTargetInfluences",f),d.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let p=f===void 0?0:f.length,u=n[h.id];if(u===void 0||u.length!==p){u=[];for(let _=0;_<p;_++)u[_]=[_,0];n[h.id]=u}for(let _=0;_<p;_++){let T=u[_];T[0]=_,T[1]=f[_]}u.sort(Lg);for(let _=0;_<8;_++)_<p&&u[_][1]?(o[_][0]=u[_][0],o[_][1]=u[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(Pg);let x=h.morphAttributes.position,g=h.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let T=o[_],L=T[0],C=T[1];L!==Number.MAX_SAFE_INTEGER&&C?(x&&h.getAttribute("morphTarget"+_)!==x[L]&&h.setAttribute("morphTarget"+_,x[L]),g&&h.getAttribute("morphNormal"+_)!==g[L]&&h.setAttribute("morphNormal"+_,g[L]),s[_]=C,m+=C):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),g&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let M=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",M),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Dg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Sa=class extends mn{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:Ei,h!==Ei&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ei&&(n=jn),n===void 0&&h===_s&&(n=Si),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Au=new mn,Ru=new Sa(1,1);Ru.compareFunction=bu;var Cu=new ga,Pu=new dl,Lu=new Ma,Uh=[],Nh=[],Fh=new Float32Array(16),Oh=new Float32Array(9),Bh=new Float32Array(4);function Rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ha(i,t){let e=Nh[t];e===void 0&&(e=new Int32Array(t),Nh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),Ie(e,n)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),Ie(e,n)}}function kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),Ie(e,n)}}function Hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function Zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Ru:Au;e.setTexture2D(t||r,s)}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pu,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Lu,s)}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cu,s)}function Qg(i){switch(i){case 5126:return Ug;case 35664:return Ng;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return zg;case 35676:return kg;case 5124:case 35670:return Hg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return $g;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return jg}}function t0(i,t){i.uniform1fv(this.addr,t)}function e0(i,t){let e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function n0(i,t){let e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function i0(i,t){let e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function s0(i,t){let e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function r0(i,t){let e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function a0(i,t){let e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function o0(i,t){i.uniform1iv(this.addr,t)}function l0(i,t){i.uniform2iv(this.addr,t)}function c0(i,t){i.uniform3iv(this.addr,t)}function h0(i,t){i.uniform4iv(this.addr,t)}function u0(i,t){i.uniform1uiv(this.addr,t)}function d0(i,t){i.uniform2uiv(this.addr,t)}function f0(i,t){i.uniform3uiv(this.addr,t)}function p0(i,t){i.uniform4uiv(this.addr,t)}function m0(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Au,r[a])}function g0(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Pu,r[a])}function x0(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Lu,r[a])}function v0(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cu,r[a])}function _0(i){switch(i){case 5126:return t0;case 35664:return e0;case 35665:return n0;case 35666:return i0;case 35674:return s0;case 35675:return r0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return v0}}var ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qg(e.type)}},gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_0(e.type)}},xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yo=/(\w+)(\])?(\[|\.)?/g;function zh(i,t){i.seq.push(t),i.map[t.id]=t}function y0(i,t,e){let n=i.name,s=n.length;for(Yo.lastIndex=0;;){let r=Yo.exec(n),a=Yo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zh(e,c===void 0?new ml(o,i,t):new gl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new xl(o),zh(e,d)),e=d}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);y0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function kh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var M0=37297,b0=0;function S0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function E0(i){let t=re.getPrimaries(re.workingColorSpace),e=re.getPrimaries(i),n;switch(t===e?n="":t===ua&&e===ha?n="LinearDisplayP3ToLinearSRGB":t===ha&&e===ua&&(n="LinearSRGBToLinearDisplayP3"),i){case Hn:case ka:return[n,"LinearTransferOETF"];case pe:case nc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Hh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+S0(i.getShaderSource(t),a)}else return s}function T0(i,t){let e=E0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function w0(i,t){let e;switch(t){case Kl:e="Linear";break;case jl:e="Reinhard";break;case Ql:e="OptimizedCineon";break;case mr:e="ACESFilmic";break;case tc:e="AgX";break;case Zd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function A0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ds).join(`
`)}function R0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ds).join(`
`)}function C0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function P0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ds(i){return i!==""}function Vh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L0=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(i){return i.replace(L0,D0)}var I0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function D0(i,t){let e=Zt[t];if(e===void 0){let n=I0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vl(e)}var U0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(i){return i.replace(U0,N0)}function N0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xh(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function F0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function O0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xs:case vs:t="ENVMAP_TYPE_CUBE";break;case za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function B0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vs:t="ENVMAP_MODE_REFRACTION";break}return t}function z0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uu:t="ENVMAP_BLENDING_MULTIPLY";break;case qd:t="ENVMAP_BLENDING_MIX";break;case Yd:t="ENVMAP_BLENDING_ADD";break}return t}function k0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function H0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=F0(e),c=O0(e),h=B0(e),d=z0(e),f=k0(e),p=e.isWebGL2?"":A0(e),u=R0(e),x=C0(r),g=s.createProgram(),m,M,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ds).join(`
`),m.length>0&&(m+=`
`),M=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ds).join(`
`),M.length>0&&(M+=`
`)):(m=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),M=[p,Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ti?w0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,T0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ds).join(`
`)),a=vl(a),a=Vh(a,e),a=Gh(a,e),o=vl(o),o=Vh(o,e),o=Gh(o,e),a=Wh(a),o=Wh(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[u,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let T=_+m+a,L=_+M+o,C=kh(s,s.VERTEX_SHADER,T),P=kh(s,s.FRAGMENT_SHADER,L);s.attachShader(g,C),s.attachShader(g,P),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function H(Z){if(i.debug.checkShaderErrors){let lt=s.getProgramInfoLog(g).trim(),O=s.getShaderInfoLog(C).trim(),V=s.getShaderInfoLog(P).trim(),q=!0,nt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,C,P);else{let et=Hh(s,C,"vertex"),tt=Hh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+lt+`
`+et+`
`+tt)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(O===""||V==="")&&(nt=!1);nt&&(Z.diagnostics={runnable:q,programLog:lt,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:M}})}s.deleteShader(C),s.deleteShader(P),b=new gs(s,g),w=P0(s,g)}let b;this.getUniforms=function(){return b===void 0&&H(this),b};let w;this.getAttributes=function(){return w===void 0&&H(this),w};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(g,M0)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=P,this}var V0=0,_l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yl(t),e.set(t,n)),n}},yl=class{constructor(t){this.id=V0++,this.code=t,this.usedTimes=0}};function G0(i,t,e,n,s,r,a){let o=new er,l=new _l,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return b===0?"uv":`uv${b}`}function g(b,w,G,Z,lt){let O=Z.fog,V=lt.geometry,q=b.isMeshStandardMaterial?Z.environment:null,nt=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),et=nt&&nt.mapping===za?nt.image.height:null,tt=u[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,at=rt!==void 0?rt.length:0,Mt=0;V.morphAttributes.position!==void 0&&(Mt=1),V.morphAttributes.normal!==void 0&&(Mt=2),V.morphAttributes.color!==void 0&&(Mt=3);let K,ht,yt,Et;if(tt){let Re=An[tt];K=Re.vertexShader,ht=Re.fragmentShader}else K=b.vertexShader,ht=b.fragmentShader,l.update(b),yt=l.getVertexShaderID(b),Et=l.getFragmentShaderID(b);let wt=i.getRenderTarget(),Bt=lt.isInstancedMesh===!0,Ht=lt.isBatchedMesh===!0,Lt=!!b.map,Vt=!!b.matcap,N=!!nt,gt=!!b.aoMap,Q=!!b.lightMap,ft=!!b.bumpMap,$=!!b.normalMap,xt=!!b.displacementMap,ut=!!b.emissiveMap,S=!!b.metalnessMap,y=!!b.roughnessMap,z=b.anisotropy>0,ct=b.clearcoat>0,B=b.iridescence>0,W=b.sheen>0,j=b.transmission>0,Y=z&&!!b.anisotropyMap,it=ct&&!!b.clearcoatMap,pt=ct&&!!b.clearcoatNormalMap,bt=ct&&!!b.clearcoatRoughnessMap,J=B&&!!b.iridescenceMap,Dt=B&&!!b.iridescenceThicknessMap,Ot=W&&!!b.sheenColorMap,Rt=W&&!!b.sheenRoughnessMap,Tt=!!b.specularMap,vt=!!b.specularColorMap,Ct=!!b.specularIntensityMap,Xt=j&&!!b.transmissionMap,Jt=j&&!!b.thicknessMap,zt=!!b.gradientMap,st=!!b.alphaMap,U=b.alphaTest>0,mt=!!b.alphaHash,_t=!!b.extensions,Ut=!!V.attributes.uv1,It=!!V.attributes.uv2,ie=!!V.attributes.uv3,Qt=ti;return b.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(Qt=i.toneMapping),{isWebGL2:h,shaderID:tt,shaderType:b.type,shaderName:b.name,vertexShader:K,fragmentShader:ht,defines:b.defines,customVertexShaderID:yt,customFragmentShaderID:Et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ht,instancing:Bt,instancingColor:Bt&&lt.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Hn,map:Lt,matcap:Vt,envMap:N,envMapMode:N&&nt.mapping,envMapCubeUVHeight:et,aoMap:gt,lightMap:Q,bumpMap:ft,normalMap:$,displacementMap:f&&xt,emissiveMap:ut,normalMapObjectSpace:$&&b.normalMapType===lf,normalMapTangentSpace:$&&b.normalMapType===Mu,metalnessMap:S,roughnessMap:y,anisotropy:z,anisotropyMap:Y,clearcoat:ct,clearcoatMap:it,clearcoatNormalMap:pt,clearcoatRoughnessMap:bt,iridescence:B,iridescenceMap:J,iridescenceThicknessMap:Dt,sheen:W,sheenColorMap:Ot,sheenRoughnessMap:Rt,specularMap:Tt,specularColorMap:vt,specularIntensityMap:Ct,transmission:j,transmissionMap:Xt,thicknessMap:Jt,gradientMap:zt,opaque:b.transparent===!1&&b.blending===ps,alphaMap:st,alphaTest:U,alphaHash:mt,combine:b.combine,mapUv:Lt&&x(b.map.channel),aoMapUv:gt&&x(b.aoMap.channel),lightMapUv:Q&&x(b.lightMap.channel),bumpMapUv:ft&&x(b.bumpMap.channel),normalMapUv:$&&x(b.normalMap.channel),displacementMapUv:xt&&x(b.displacementMap.channel),emissiveMapUv:ut&&x(b.emissiveMap.channel),metalnessMapUv:S&&x(b.metalnessMap.channel),roughnessMapUv:y&&x(b.roughnessMap.channel),anisotropyMapUv:Y&&x(b.anisotropyMap.channel),clearcoatMapUv:it&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&x(b.sheenRoughnessMap.channel),specularMapUv:Tt&&x(b.specularMap.channel),specularColorMapUv:vt&&x(b.specularColorMap.channel),specularIntensityMapUv:Ct&&x(b.specularIntensityMap.channel),transmissionMapUv:Xt&&x(b.transmissionMap.channel),thicknessMapUv:Jt&&x(b.thicknessMap.channel),alphaMapUv:st&&x(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&($||z),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUv1s:Ut,vertexUv2s:It,vertexUv3s:ie,pointsUvs:lt.isPoints===!0&&!!V.attributes.uv&&(Lt||st),fog:!!O,useFog:b.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:lt.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Mt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Lt&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===de,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ke,flipSided:b.side===$e,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:_t&&b.extensions.derivatives===!0,extensionFragDepth:_t&&b.extensions.fragDepth===!0,extensionDrawBuffers:_t&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:_t&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:_t&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function m(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let G in b.defines)w.push(G),w.push(b.defines[G]);return b.isRawShaderMaterial===!1&&(M(w,b),_(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function M(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function _(b,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function T(b){let w=u[b.type],G;if(w){let Z=An[w];G=oi.clone(Z.uniforms)}else G=b.uniforms;return G}function L(b,w){let G;for(let Z=0,lt=c.length;Z<lt;Z++){let O=c[Z];if(O.cacheKey===w){G=O,++G.usedTimes;break}}return G===void 0&&(G=new H0(i,w,b,r),c.push(G)),G}function C(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),b.destroy()}}function P(b){l.remove(b)}function H(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:T,acquireProgram:L,releaseProgram:C,releaseShaderCache:P,programs:c,dispose:H}}function W0(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function X0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,p,u,x,g){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:f,material:p,groupOrder:u,renderOrder:d.renderOrder,z:x,group:g},i[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=p,m.groupOrder=u,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function o(d,f,p,u,x,g){let m=a(d,f,p,u,x,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(d,f,p,u,x,g){let m=a(d,f,p,u,x,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(d,f){e.length>1&&e.sort(d||X0),n.length>1&&n.sort(f||$h),s.length>1&&s.sort(f||$h)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function $0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new qh,i.set(n,[a])):s>=r.length?(a=new qh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function q0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new kt};break;case"SpotLight":e={position:new I,direction:new I,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Y0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Z0=0;function J0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function K0(i,t){let e=new q0,n=Y0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new le,o=new le;function l(h,d){let f=0,p=0,u=0;for(let Z=0;Z<9;Z++)s.probe[Z].set(0,0,0);let x=0,g=0,m=0,M=0,_=0,T=0,L=0,C=0,P=0,H=0,b=0;h.sort(J0);let w=d===!0?Math.PI:1;for(let Z=0,lt=h.length;Z<lt;Z++){let O=h[Z],V=O.color,q=O.intensity,nt=O.distance,et=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)f+=V.r*q*w,p+=V.g*q*w,u+=V.b*q*w;else if(O.isLightProbe){for(let tt=0;tt<9;tt++)s.probe[tt].addScaledVector(O.sh.coefficients[tt],q);b++}else if(O.isDirectionalLight){let tt=e.get(O);if(tt.color.copy(O.color).multiplyScalar(O.intensity*w),O.castShadow){let rt=O.shadow,at=n.get(O);at.shadowBias=rt.bias,at.shadowNormalBias=rt.normalBias,at.shadowRadius=rt.radius,at.shadowMapSize=rt.mapSize,s.directionalShadow[x]=at,s.directionalShadowMap[x]=et,s.directionalShadowMatrix[x]=O.shadow.matrix,T++}s.directional[x]=tt,x++}else if(O.isSpotLight){let tt=e.get(O);tt.position.setFromMatrixPosition(O.matrixWorld),tt.color.copy(V).multiplyScalar(q*w),tt.distance=nt,tt.coneCos=Math.cos(O.angle),tt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),tt.decay=O.decay,s.spot[m]=tt;let rt=O.shadow;if(O.map&&(s.spotLightMap[P]=O.map,P++,rt.updateMatrices(O),O.castShadow&&H++),s.spotLightMatrix[m]=rt.matrix,O.castShadow){let at=n.get(O);at.shadowBias=rt.bias,at.shadowNormalBias=rt.normalBias,at.shadowRadius=rt.radius,at.shadowMapSize=rt.mapSize,s.spotShadow[m]=at,s.spotShadowMap[m]=et,C++}m++}else if(O.isRectAreaLight){let tt=e.get(O);tt.color.copy(V).multiplyScalar(q),tt.halfWidth.set(O.width*.5,0,0),tt.halfHeight.set(0,O.height*.5,0),s.rectArea[M]=tt,M++}else if(O.isPointLight){let tt=e.get(O);if(tt.color.copy(O.color).multiplyScalar(O.intensity*w),tt.distance=O.distance,tt.decay=O.decay,O.castShadow){let rt=O.shadow,at=n.get(O);at.shadowBias=rt.bias,at.shadowNormalBias=rt.normalBias,at.shadowRadius=rt.radius,at.shadowMapSize=rt.mapSize,at.shadowCameraNear=rt.camera.near,at.shadowCameraFar=rt.camera.far,s.pointShadow[g]=at,s.pointShadowMap[g]=et,s.pointShadowMatrix[g]=O.shadow.matrix,L++}s.point[g]=tt,g++}else if(O.isHemisphereLight){let tt=e.get(O);tt.skyColor.copy(O.color).multiplyScalar(q*w),tt.groundColor.copy(O.groundColor).multiplyScalar(q*w),s.hemi[_]=tt,_++}}M>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=St.LTC_FLOAT_1,s.rectAreaLTC2=St.LTC_FLOAT_2):(s.rectAreaLTC1=St.LTC_HALF_1,s.rectAreaLTC2=St.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=St.LTC_FLOAT_1,s.rectAreaLTC2=St.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=St.LTC_HALF_1,s.rectAreaLTC2=St.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=u;let G=s.hash;(G.directionalLength!==x||G.pointLength!==g||G.spotLength!==m||G.rectAreaLength!==M||G.hemiLength!==_||G.numDirectionalShadows!==T||G.numPointShadows!==L||G.numSpotShadows!==C||G.numSpotMaps!==P||G.numLightProbes!==b)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=M,s.point.length=g,s.hemi.length=_,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=C+P-H,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=b,G.directionalLength=x,G.pointLength=g,G.spotLength=m,G.rectAreaLength=M,G.hemiLength=_,G.numDirectionalShadows=T,G.numPointShadows=L,G.numSpotShadows=C,G.numSpotMaps=P,G.numLightProbes=b,s.version=Z0++)}function c(h,d){let f=0,p=0,u=0,x=0,g=0,m=d.matrixWorldInverse;for(let M=0,_=h.length;M<_;M++){let T=h[M];if(T.isDirectionalLight){let L=s.directional[f];L.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(m),f++}else if(T.isSpotLight){let L=s.spot[u];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(m),L.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(m),u++}else if(T.isRectAreaLight){let L=s.rectArea[x];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(m),o.identity(),a.copy(T.matrixWorld),a.premultiply(m),o.extractRotation(a),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),x++}else if(T.isPointLight){let L=s.point[p];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){let L=s.hemi[g];L.direction.setFromMatrixPosition(T.matrixWorld),L.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:s}}function Yh(i,t){let e=new K0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(d){n.push(d)}function o(d){s.push(d)}function l(d){e.setup(n,d)}function c(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function j0(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Yh(i,t),e.set(r,[l])):a>=o.length?(l=new Yh(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ml=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tx=`uniform sampler2D shadow_pass;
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
}`;function ex(i,t,e){let n=new nr,s=new dt,r=new dt,a=new xe,o=new Ml({depthPacking:of}),l=new bl,c={},h=e.maxTextureSize,d={[ii]:$e,[$e]:ii,[Ke]:Ke},f=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Q0,fragmentShader:tx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let u=new ve;u.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ft(u,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hu;let m=this.type;this.render=function(C,P,H){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let b=i.getRenderTarget(),w=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Rn),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let lt=m!==On&&this.type===On,O=m===On&&this.type!==On;for(let V=0,q=C.length;V<q;V++){let nt=C[V],et=nt.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let tt=et.getFrameExtents();if(s.multiply(tt),r.copy(et.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,et.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,et.mapSize.y=r.y)),et.map===null||lt===!0||O===!0){let at=this.type!==On?{minFilter:Je,magFilter:Je}:{};et.map!==null&&et.map.dispose(),et.map=new je(s.x,s.y,at),et.map.texture.name=nt.name+".shadowMap",et.camera.updateProjectionMatrix()}i.setRenderTarget(et.map),i.clear();let rt=et.getViewportCount();for(let at=0;at<rt;at++){let Mt=et.getViewport(at);a.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),Z.viewport(a),et.updateMatrices(nt,at),n=et.getFrustum(),T(P,H,et.camera,nt,this.type)}et.isPointLightShadow!==!0&&this.type===On&&M(et,H),et.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(b,w,G)};function M(C,P){let H=t.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new je(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,H,f,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,H,p,x,null)}function _(C,P,H,b){let w=null,G=H.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(G!==void 0)w=G;else if(w=H.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let Z=w.uuid,lt=P.uuid,O=c[Z];O===void 0&&(O={},c[Z]=O);let V=O[lt];V===void 0&&(V=w.clone(),O[lt]=V,P.addEventListener("dispose",L)),w=V}if(w.visible=P.visible,w.wireframe=P.wireframe,b===On?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:d[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,H.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let Z=i.properties.get(w);Z.light=H}return w}function T(C,P,H,b,w){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===On)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,C.matrixWorld);let lt=t.update(C),O=C.material;if(Array.isArray(O)){let V=lt.groups;for(let q=0,nt=V.length;q<nt;q++){let et=V[q],tt=O[et.materialIndex];if(tt&&tt.visible){let rt=_(C,tt,b,w);C.onBeforeShadow(i,C,P,H,lt,rt,et),i.renderBufferDirect(H,null,lt,rt,C,et),C.onAfterShadow(i,C,P,H,lt,rt,et)}}}else if(O.visible){let V=_(C,O,b,w);C.onBeforeShadow(i,C,P,H,lt,V,null),i.renderBufferDirect(H,null,lt,V,C,null),C.onAfterShadow(i,C,P,H,lt,V,null)}}let Z=C.children;for(let lt=0,O=Z.length;lt<O;lt++)T(Z[lt],P,H,b,w)}function L(C){C.target.removeEventListener("dispose",L);for(let H in c){let b=c[H],w=C.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function nx(i,t,e){let n=e.isWebGL2;function s(){let U=!1,mt=new xe,_t=null,Ut=new xe(0,0,0,0);return{setMask:function(It){_t!==It&&!U&&(i.colorMask(It,It,It,It),_t=It)},setLocked:function(It){U=It},setClear:function(It,ie,Qt,he,Re){Re===!0&&(It*=he,ie*=he,Qt*=he),mt.set(It,ie,Qt,he),Ut.equals(mt)===!1&&(i.clearColor(It,ie,Qt,he),Ut.copy(mt))},reset:function(){U=!1,_t=null,Ut.set(-1,0,0,0)}}}function r(){let U=!1,mt=null,_t=null,Ut=null;return{setTest:function(It){It?Ht(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(It){mt!==It&&!U&&(i.depthMask(It),mt=It)},setFunc:function(It){if(_t!==It){switch(It){case kd:i.depthFunc(i.NEVER);break;case Hd:i.depthFunc(i.ALWAYS);break;case Vd:i.depthFunc(i.LESS);break;case aa:i.depthFunc(i.LEQUAL);break;case Gd:i.depthFunc(i.EQUAL);break;case Wd:i.depthFunc(i.GEQUAL);break;case Xd:i.depthFunc(i.GREATER);break;case $d:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=It}},setLocked:function(It){U=It},setClear:function(It){Ut!==It&&(i.clearDepth(It),Ut=It)},reset:function(){U=!1,mt=null,_t=null,Ut=null}}}function a(){let U=!1,mt=null,_t=null,Ut=null,It=null,ie=null,Qt=null,he=null,Re=null;return{setTest:function(ee){U||(ee?Ht(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(ee){mt!==ee&&!U&&(i.stencilMask(ee),mt=ee)},setFunc:function(ee,Me,en){(_t!==ee||Ut!==Me||It!==en)&&(i.stencilFunc(ee,Me,en),_t=ee,Ut=Me,It=en)},setOp:function(ee,Me,en){(ie!==ee||Qt!==Me||he!==en)&&(i.stencilOp(ee,Me,en),ie=ee,Qt=Me,he=en)},setLocked:function(ee){U=ee},setClear:function(ee){Re!==ee&&(i.clearStencil(ee),Re=ee)},reset:function(){U=!1,mt=null,_t=null,Ut=null,It=null,ie=null,Qt=null,he=null,Re=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,d=new WeakMap,f={},p={},u=new WeakMap,x=[],g=null,m=!1,M=null,_=null,T=null,L=null,C=null,P=null,H=null,b=new kt(0,0,0),w=0,G=!1,Z=null,lt=null,O=null,V=null,q=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,tt=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),et=tt>=1):rt.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),et=tt>=2);let at=null,Mt={},K=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),yt=new xe().fromArray(K),Et=new xe().fromArray(ht);function wt(U,mt,_t,Ut){let It=new Uint8Array(4),ie=i.createTexture();i.bindTexture(U,ie),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<_t;Qt++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(mt,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(mt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return ie}let Bt={};Bt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Bt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ht(i.DEPTH_TEST),l.setFunc(aa),ut(!1),S(Cc),Ht(i.CULL_FACE),$(Rn);function Ht(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function Lt(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function Vt(U,mt){return p[U]!==mt?(i.bindFramebuffer(U,mt),p[U]=mt,n&&(U===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=mt),U===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=mt)),!0):!1}function N(U,mt){let _t=x,Ut=!1;if(U)if(_t=u.get(mt),_t===void 0&&(_t=[],u.set(mt,_t)),U.isWebGLMultipleRenderTargets){let It=U.texture;if(_t.length!==It.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Qt=It.length;ie<Qt;ie++)_t[ie]=i.COLOR_ATTACHMENT0+ie;_t.length=It.length,Ut=!0}}else _t[0]!==i.COLOR_ATTACHMENT0&&(_t[0]=i.COLOR_ATTACHMENT0,Ut=!0);else _t[0]!==i.BACK&&(_t[0]=i.BACK,Ut=!0);Ut&&(e.isWebGL2?i.drawBuffers(_t):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(_t))}function gt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let Q={[yi]:i.FUNC_ADD,[Td]:i.FUNC_SUBTRACT,[wd]:i.FUNC_REVERSE_SUBTRACT};if(n)Q[Ic]=i.MIN,Q[Dc]=i.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(Q[Ic]=U.MIN_EXT,Q[Dc]=U.MAX_EXT)}let ft={[Ad]:i.ZERO,[Rd]:i.ONE,[Cd]:i.SRC_COLOR,[el]:i.SRC_ALPHA,[Nd]:i.SRC_ALPHA_SATURATE,[Dd]:i.DST_COLOR,[Ld]:i.DST_ALPHA,[Pd]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[Ud]:i.ONE_MINUS_DST_COLOR,[Id]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[Od]:i.ONE_MINUS_CONSTANT_COLOR,[Bd]:i.CONSTANT_ALPHA,[zd]:i.ONE_MINUS_CONSTANT_ALPHA};function $(U,mt,_t,Ut,It,ie,Qt,he,Re,ee){if(U===Rn){m===!0&&(Lt(i.BLEND),m=!1);return}if(m===!1&&(Ht(i.BLEND),m=!0),U!==Ed){if(U!==M||ee!==G){if((_!==yi||C!==yi)&&(i.blendEquation(i.FUNC_ADD),_=yi,C=yi),ee)switch(U){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case be:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case be:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,L=null,P=null,H=null,b.set(0,0,0),w=0,M=U,G=ee}return}It=It||mt,ie=ie||_t,Qt=Qt||Ut,(mt!==_||It!==C)&&(i.blendEquationSeparate(Q[mt],Q[It]),_=mt,C=It),(_t!==T||Ut!==L||ie!==P||Qt!==H)&&(i.blendFuncSeparate(ft[_t],ft[Ut],ft[ie],ft[Qt]),T=_t,L=Ut,P=ie,H=Qt),(he.equals(b)===!1||Re!==w)&&(i.blendColor(he.r,he.g,he.b,Re),b.copy(he),w=Re),M=U,G=!1}function xt(U,mt){U.side===Ke?Lt(i.CULL_FACE):Ht(i.CULL_FACE);let _t=U.side===$e;mt&&(_t=!_t),ut(_t),U.blending===ps&&U.transparent===!1?$(Rn):$(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let Ut=U.stencilWrite;c.setTest(Ut),Ut&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),z(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ht(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(U){Z!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),Z=U)}function S(U){U!==Md?(Ht(i.CULL_FACE),U!==lt&&(U===Cc?i.cullFace(i.BACK):U===bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),lt=U}function y(U){U!==O&&(et&&i.lineWidth(U),O=U)}function z(U,mt,_t){U?(Ht(i.POLYGON_OFFSET_FILL),(V!==mt||q!==_t)&&(i.polygonOffset(mt,_t),V=mt,q=_t)):Lt(i.POLYGON_OFFSET_FILL)}function ct(U){U?Ht(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function B(U){U===void 0&&(U=i.TEXTURE0+nt-1),at!==U&&(i.activeTexture(U),at=U)}function W(U,mt,_t){_t===void 0&&(at===null?_t=i.TEXTURE0+nt-1:_t=at);let Ut=Mt[_t];Ut===void 0&&(Ut={type:void 0,texture:void 0},Mt[_t]=Ut),(Ut.type!==U||Ut.texture!==mt)&&(at!==_t&&(i.activeTexture(_t),at=_t),i.bindTexture(U,mt||Bt[U]),Ut.type=U,Ut.texture=mt)}function j(){let U=Mt[at];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(U){yt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),yt.copy(U))}function Xt(U){Et.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Et.copy(U))}function Jt(U,mt){let _t=d.get(mt);_t===void 0&&(_t=new WeakMap,d.set(mt,_t));let Ut=_t.get(U);Ut===void 0&&(Ut=i.getUniformBlockIndex(mt,U.name),_t.set(U,Ut))}function zt(U,mt){let Ut=d.get(mt).get(U);h.get(mt)!==Ut&&(i.uniformBlockBinding(mt,Ut,U.__bindingPointIndex),h.set(mt,Ut))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},at=null,Mt={},p={},u=new WeakMap,x=[],g=null,m=!1,M=null,_=null,T=null,L=null,C=null,P=null,H=null,b=new kt(0,0,0),w=0,G=!1,Z=null,lt=null,O=null,V=null,q=null,yt.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Ht,disable:Lt,bindFramebuffer:Vt,drawBuffers:N,useProgram:gt,setBlending:$,setMaterial:xt,setFlipSided:ut,setCullFace:S,setLineWidth:y,setPolygonOffset:z,setScissorTest:ct,activeTexture:B,bindTexture:W,unbindTexture:j,compressedTexImage2D:Y,compressedTexImage3D:it,texImage2D:Tt,texImage3D:vt,updateUBOMapping:Jt,uniformBlockBinding:zt,texStorage2D:Ot,texStorage3D:Rt,texSubImage2D:pt,texSubImage3D:bt,compressedTexSubImage2D:J,compressedTexSubImage3D:Dt,scissor:Ct,viewport:Xt,reset:st}}function ix(i,t,e,n,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(S,y){return p?new OffscreenCanvas(S,y):fa("canvas")}function x(S,y,z,ct){let B=1;if((S.width>ct||S.height>ct)&&(B=ct/Math.max(S.width,S.height)),B<1||y===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let W=y?hl:Math.floor,j=W(B*S.width),Y=W(B*S.height);d===void 0&&(d=u(j,Y));let it=z?u(j,Y):d;return it.width=j,it.height=Y,it.getContext("2d").drawImage(S,0,0,j,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+j+"x"+Y+")."),it}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function g(S){return uh(S.width)&&uh(S.height)}function m(S){return o?!1:S.wrapS!==Sn||S.wrapT!==Sn||S.minFilter!==Je&&S.minFilter!==fn}function M(S,y){return S.generateMipmaps&&y&&S.minFilter!==Je&&S.minFilter!==fn}function _(S){i.generateMipmap(S)}function T(S,y,z,ct,B=!1){if(o===!1)return y;if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let W=y;if(y===i.RED&&(z===i.FLOAT&&(W=i.R32F),z===i.HALF_FLOAT&&(W=i.R16F),z===i.UNSIGNED_BYTE&&(W=i.R8)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.R8UI),z===i.UNSIGNED_SHORT&&(W=i.R16UI),z===i.UNSIGNED_INT&&(W=i.R32UI),z===i.BYTE&&(W=i.R8I),z===i.SHORT&&(W=i.R16I),z===i.INT&&(W=i.R32I)),y===i.RG&&(z===i.FLOAT&&(W=i.RG32F),z===i.HALF_FLOAT&&(W=i.RG16F),z===i.UNSIGNED_BYTE&&(W=i.RG8)),y===i.RGBA){let j=B?ca:re.getTransfer(ct);z===i.FLOAT&&(W=i.RGBA32F),z===i.HALF_FLOAT&&(W=i.RGBA16F),z===i.UNSIGNED_BYTE&&(W=j===de?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function L(S,y,z){return M(S,z)===!0||S.isFramebufferTexture&&S.minFilter!==Je&&S.minFilter!==fn?Math.log2(Math.max(y.width,y.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?y.mipmaps.length:1}function C(S){return S===Je||S===Uc||S===vo?i.NEAREST:i.LINEAR}function P(S){let y=S.target;y.removeEventListener("dispose",P),b(y),y.isVideoTexture&&h.delete(y)}function H(S){let y=S.target;y.removeEventListener("dispose",H),G(y)}function b(S){let y=n.get(S);if(y.__webglInit===void 0)return;let z=S.source,ct=f.get(z);if(ct){let B=ct[y.__cacheKey];B.usedTimes--,B.usedTimes===0&&w(S),Object.keys(ct).length===0&&f.delete(z)}n.remove(S)}function w(S){let y=n.get(S);i.deleteTexture(y.__webglTexture);let z=S.source,ct=f.get(z);delete ct[y.__cacheKey],a.memory.textures--}function G(S){let y=S.texture,z=n.get(S),ct=n.get(y);if(ct.__webglTexture!==void 0&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(z.__webglFramebuffer[B]))for(let W=0;W<z.__webglFramebuffer[B].length;W++)i.deleteFramebuffer(z.__webglFramebuffer[B][W]);else i.deleteFramebuffer(z.__webglFramebuffer[B]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[B])}else{if(Array.isArray(z.__webglFramebuffer))for(let B=0;B<z.__webglFramebuffer.length;B++)i.deleteFramebuffer(z.__webglFramebuffer[B]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let B=0;B<z.__webglColorRenderbuffer.length;B++)z.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[B]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let B=0,W=y.length;B<W;B++){let j=n.get(y[B]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(y[B])}n.remove(y),n.remove(S)}let Z=0;function lt(){Z=0}function O(){let S=Z;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),Z+=1,S}function V(S){let y=[];return y.push(S.wrapS),y.push(S.wrapT),y.push(S.wrapR||0),y.push(S.magFilter),y.push(S.minFilter),y.push(S.anisotropy),y.push(S.internalFormat),y.push(S.format),y.push(S.type),y.push(S.generateMipmaps),y.push(S.premultiplyAlpha),y.push(S.flipY),y.push(S.unpackAlignment),y.push(S.colorSpace),y.join()}function q(S,y){let z=n.get(S);if(S.isVideoTexture&&xt(S),S.isRenderTargetTexture===!1&&S.version>0&&z.__version!==S.version){let ct=S.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(z,S,y);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function nt(S,y){let z=n.get(S);if(S.version>0&&z.__version!==S.version){yt(z,S,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function et(S,y){let z=n.get(S);if(S.version>0&&z.__version!==S.version){yt(z,S,y);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function tt(S,y){let z=n.get(S);if(S.version>0&&z.__version!==S.version){Et(z,S,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}let rt={[rl]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},at={[Je]:i.NEAREST,[Uc]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Jd]:i.LINEAR_MIPMAP_NEAREST,[Qs]:i.LINEAR_MIPMAP_LINEAR},Mt={[cf]:i.NEVER,[mf]:i.ALWAYS,[hf]:i.LESS,[bu]:i.LEQUAL,[uf]:i.EQUAL,[pf]:i.GEQUAL,[df]:i.GREATER,[ff]:i.NOTEQUAL};function K(S,y,z){if(z?(i.texParameteri(S,i.TEXTURE_WRAP_S,rt[y.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,rt[y.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,rt[y.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,at[y.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,at[y.minFilter])):(i.texParameteri(S,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(S,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==Sn||y.wrapT!==Sn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(S,i.TEXTURE_MAG_FILTER,C(y.magFilter)),i.texParameteri(S,i.TEXTURE_MIN_FILTER,C(y.minFilter)),y.minFilter!==Je&&y.minFilter!==fn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Mt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ct=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===Je||y.minFilter!==vo&&y.minFilter!==Qs||y.type===Qn&&t.has("OES_texture_float_linear")===!1||o===!1&&y.type===Tn&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(S,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function ht(S,y){let z=!1;S.__webglInit===void 0&&(S.__webglInit=!0,y.addEventListener("dispose",P));let ct=y.source,B=f.get(ct);B===void 0&&(B={},f.set(ct,B));let W=V(y);if(W!==S.__cacheKey){B[W]===void 0&&(B[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),B[W].usedTimes++;let j=B[S.__cacheKey];j!==void 0&&(B[S.__cacheKey].usedTimes--,j.usedTimes===0&&w(y)),S.__cacheKey=W,S.__webglTexture=B[W].texture}return z}function yt(S,y,z){let ct=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ct=i.TEXTURE_3D);let B=ht(S,y),W=y.source;e.bindTexture(ct,S.__webglTexture,i.TEXTURE0+z);let j=n.get(W);if(W.version!==j.__version||B===!0){e.activeTexture(i.TEXTURE0+z);let Y=re.getPrimaries(re.workingColorSpace),it=y.colorSpace===pn?null:re.getPrimaries(y.colorSpace),pt=y.colorSpace===pn||Y===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let bt=m(y)&&g(y.image)===!1,J=x(y.image,bt,!1,s.maxTextureSize);J=ut(y,J);let Dt=g(J)||o,Ot=r.convert(y.format,y.colorSpace),Rt=r.convert(y.type),Tt=T(y.internalFormat,Ot,Rt,y.colorSpace,y.isVideoTexture);K(ct,y,Dt);let vt,Ct=y.mipmaps,Xt=o&&y.isVideoTexture!==!0&&Tt!==_u,Jt=j.__version===void 0||B===!0,zt=L(y,J,Dt);if(y.isDepthTexture)Tt=i.DEPTH_COMPONENT,o?y.type===Qn?Tt=i.DEPTH_COMPONENT32F:y.type===jn?Tt=i.DEPTH_COMPONENT24:y.type===Si?Tt=i.DEPTH24_STENCIL8:Tt=i.DEPTH_COMPONENT16:y.type===Qn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Ei&&Tt===i.DEPTH_COMPONENT&&y.type!==ec&&y.type!==jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=jn,Rt=r.convert(y.type)),y.format===_s&&Tt===i.DEPTH_COMPONENT&&(Tt=i.DEPTH_STENCIL,y.type!==Si&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Si,Rt=r.convert(y.type))),Jt&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Tt,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,Tt,J.width,J.height,0,Ot,Rt,null));else if(y.isDataTexture)if(Ct.length>0&&Dt){Xt&&Jt&&e.texStorage2D(i.TEXTURE_2D,zt,Tt,Ct[0].width,Ct[0].height);for(let st=0,U=Ct.length;st<U;st++)vt=Ct[st],Xt?e.texSubImage2D(i.TEXTURE_2D,st,0,0,vt.width,vt.height,Ot,Rt,vt.data):e.texImage2D(i.TEXTURE_2D,st,Tt,vt.width,vt.height,0,Ot,Rt,vt.data);y.generateMipmaps=!1}else Xt?(Jt&&e.texStorage2D(i.TEXTURE_2D,zt,Tt,J.width,J.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,J.width,J.height,Ot,Rt,J.data)):e.texImage2D(i.TEXTURE_2D,0,Tt,J.width,J.height,0,Ot,Rt,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Xt&&Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,Tt,Ct[0].width,Ct[0].height,J.depth);for(let st=0,U=Ct.length;st<U;st++)vt=Ct[st],y.format!==En?Ot!==null?Xt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,vt.width,vt.height,J.depth,Ot,vt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Tt,vt.width,vt.height,J.depth,0,vt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,vt.width,vt.height,J.depth,Ot,Rt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Tt,vt.width,vt.height,J.depth,0,Ot,Rt,vt.data)}else{Xt&&Jt&&e.texStorage2D(i.TEXTURE_2D,zt,Tt,Ct[0].width,Ct[0].height);for(let st=0,U=Ct.length;st<U;st++)vt=Ct[st],y.format!==En?Ot!==null?Xt?e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,vt.width,vt.height,Ot,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Tt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?e.texSubImage2D(i.TEXTURE_2D,st,0,0,vt.width,vt.height,Ot,Rt,vt.data):e.texImage2D(i.TEXTURE_2D,st,Tt,vt.width,vt.height,0,Ot,Rt,vt.data)}else if(y.isDataArrayTexture)Xt?(Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,Tt,J.width,J.height,J.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,Ot,Rt,J.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,J.width,J.height,J.depth,0,Ot,Rt,J.data);else if(y.isData3DTexture)Xt?(Jt&&e.texStorage3D(i.TEXTURE_3D,zt,Tt,J.width,J.height,J.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,Ot,Rt,J.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,J.width,J.height,J.depth,0,Ot,Rt,J.data);else if(y.isFramebufferTexture){if(Jt)if(Xt)e.texStorage2D(i.TEXTURE_2D,zt,Tt,J.width,J.height);else{let st=J.width,U=J.height;for(let mt=0;mt<zt;mt++)e.texImage2D(i.TEXTURE_2D,mt,Tt,st,U,0,Ot,Rt,null),st>>=1,U>>=1}}else if(Ct.length>0&&Dt){Xt&&Jt&&e.texStorage2D(i.TEXTURE_2D,zt,Tt,Ct[0].width,Ct[0].height);for(let st=0,U=Ct.length;st<U;st++)vt=Ct[st],Xt?e.texSubImage2D(i.TEXTURE_2D,st,0,0,Ot,Rt,vt):e.texImage2D(i.TEXTURE_2D,st,Tt,Ot,Rt,vt);y.generateMipmaps=!1}else Xt?(Jt&&e.texStorage2D(i.TEXTURE_2D,zt,Tt,J.width,J.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,Rt,J)):e.texImage2D(i.TEXTURE_2D,0,Tt,Ot,Rt,J);M(y,Dt)&&_(ct),j.__version=W.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function Et(S,y,z){if(y.image.length!==6)return;let ct=ht(S,y),B=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+z);let W=n.get(B);if(B.version!==W.__version||ct===!0){e.activeTexture(i.TEXTURE0+z);let j=re.getPrimaries(re.workingColorSpace),Y=y.colorSpace===pn?null:re.getPrimaries(y.colorSpace),it=y.colorSpace===pn||j===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let pt=y.isCompressedTexture||y.image[0].isCompressedTexture,bt=y.image[0]&&y.image[0].isDataTexture,J=[];for(let st=0;st<6;st++)!pt&&!bt?J[st]=x(y.image[st],!1,!0,s.maxCubemapSize):J[st]=bt?y.image[st].image:y.image[st],J[st]=ut(y,J[st]);let Dt=J[0],Ot=g(Dt)||o,Rt=r.convert(y.format,y.colorSpace),Tt=r.convert(y.type),vt=T(y.internalFormat,Rt,Tt,y.colorSpace),Ct=o&&y.isVideoTexture!==!0,Xt=W.__version===void 0||ct===!0,Jt=L(y,Dt,Ot);K(i.TEXTURE_CUBE_MAP,y,Ot);let zt;if(pt){Ct&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,vt,Dt.width,Dt.height);for(let st=0;st<6;st++){zt=J[st].mipmaps;for(let U=0;U<zt.length;U++){let mt=zt[U];y.format!==En?Rt!==null?Ct?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,U,0,0,mt.width,mt.height,Rt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,U,vt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,U,0,0,mt.width,mt.height,Rt,Tt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,U,vt,mt.width,mt.height,0,Rt,Tt,mt.data)}}}else{zt=y.mipmaps,Ct&&Xt&&(zt.length>0&&Jt++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,vt,J[0].width,J[0].height));for(let st=0;st<6;st++)if(bt){Ct?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,J[st].width,J[st].height,Rt,Tt,J[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,vt,J[st].width,J[st].height,0,Rt,Tt,J[st].data);for(let U=0;U<zt.length;U++){let _t=zt[U].image[st].image;Ct?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,U+1,0,0,_t.width,_t.height,Rt,Tt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,U+1,vt,_t.width,_t.height,0,Rt,Tt,_t.data)}}else{Ct?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Rt,Tt,J[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,vt,Rt,Tt,J[st]);for(let U=0;U<zt.length;U++){let mt=zt[U];Ct?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,U+1,0,0,Rt,Tt,mt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,U+1,vt,Rt,Tt,mt.image[st])}}}M(y,Ot)&&_(i.TEXTURE_CUBE_MAP),W.__version=B.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function wt(S,y,z,ct,B,W){let j=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),it=T(z.internalFormat,j,Y,z.colorSpace);if(!n.get(y).__hasExternalTextures){let bt=Math.max(1,y.width>>W),J=Math.max(1,y.height>>W);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?e.texImage3D(B,W,it,bt,J,y.depth,0,j,Y,null):e.texImage2D(B,W,it,bt,J,0,j,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),$(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,B,n.get(z).__webglTexture,0,ft(y)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,B,n.get(z).__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(S,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,S),y.depthBuffer&&!y.stencilBuffer){let ct=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(z||$(y)){let B=y.depthTexture;B&&B.isDepthTexture&&(B.type===Qn?ct=i.DEPTH_COMPONENT32F:B.type===jn&&(ct=i.DEPTH_COMPONENT24));let W=ft(y);$(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W,ct,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,W,ct,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,ct,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,S)}else if(y.depthBuffer&&y.stencilBuffer){let ct=ft(y);z&&$(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,y.width,y.height):$(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,S)}else{let ct=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let B=0;B<ct.length;B++){let W=ct[B],j=r.convert(W.format,W.colorSpace),Y=r.convert(W.type),it=T(W.internalFormat,j,Y,W.colorSpace),pt=ft(y);z&&$(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,it,y.width,y.height):$(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,it,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,it,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(S,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);let ct=n.get(y.depthTexture).__webglTexture,B=ft(y);if(y.depthTexture.format===Ei)$(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(y.depthTexture.format===_s)$(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Lt(S){let y=n.get(S),z=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ht(y.__webglFramebuffer,S)}else if(z){y.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ct]),y.__webglDepthbuffer[ct]=i.createRenderbuffer(),Bt(y.__webglDepthbuffer[ct],S,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),Bt(y.__webglDepthbuffer,S,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(S,y,z){let ct=n.get(S);y!==void 0&&wt(ct.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Lt(S)}function N(S){let y=S.texture,z=n.get(S),ct=n.get(y);S.addEventListener("dispose",H),S.isWebGLMultipleRenderTargets!==!0&&(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=y.version,a.memory.textures++);let B=S.isWebGLCubeRenderTarget===!0,W=S.isWebGLMultipleRenderTargets===!0,j=g(S)||o;if(B){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(o&&y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let it=0;it<y.mipmaps.length;it++)z.__webglFramebuffer[Y][it]=i.createFramebuffer()}else z.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(o&&y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<y.mipmaps.length;Y++)z.__webglFramebuffer[Y]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(W)if(s.drawBuffers){let Y=S.texture;for(let it=0,pt=Y.length;it<pt;it++){let bt=n.get(Y[it]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&S.samples>0&&$(S)===!1){let Y=W?y:[y];z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let it=0;it<Y.length;it++){let pt=Y[it];z.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[it]);let bt=r.convert(pt.format,pt.colorSpace),J=r.convert(pt.type),Dt=T(pt.internalFormat,bt,J,pt.colorSpace,S.isXRRenderTarget===!0),Ot=ft(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Dt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,z.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Bt(z.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),K(i.TEXTURE_CUBE_MAP,y,j);for(let Y=0;Y<6;Y++)if(o&&y.mipmaps&&y.mipmaps.length>0)for(let it=0;it<y.mipmaps.length;it++)wt(z.__webglFramebuffer[Y][it],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it);else wt(z.__webglFramebuffer[Y],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);M(y,j)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(W){let Y=S.texture;for(let it=0,pt=Y.length;it<pt;it++){let bt=Y[it],J=n.get(bt);e.bindTexture(i.TEXTURE_2D,J.__webglTexture),K(i.TEXTURE_2D,bt,j),wt(z.__webglFramebuffer,S,bt,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,0),M(bt,j)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(o?Y=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Y,ct.__webglTexture),K(Y,y,j),o&&y.mipmaps&&y.mipmaps.length>0)for(let it=0;it<y.mipmaps.length;it++)wt(z.__webglFramebuffer[it],S,y,i.COLOR_ATTACHMENT0,Y,it);else wt(z.__webglFramebuffer,S,y,i.COLOR_ATTACHMENT0,Y,0);M(y,j)&&_(Y),e.unbindTexture()}S.depthBuffer&&Lt(S)}function gt(S){let y=g(S)||o,z=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ct=0,B=z.length;ct<B;ct++){let W=z[ct];if(M(W,y)){let j=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Y=n.get(W).__webglTexture;e.bindTexture(j,Y),_(j),e.unbindTexture()}}}function Q(S){if(o&&S.samples>0&&$(S)===!1){let y=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],z=S.width,ct=S.height,B=i.COLOR_BUFFER_BIT,W=[],j=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(S),it=S.isWebGLMultipleRenderTargets===!0;if(it)for(let pt=0;pt<y.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let pt=0;pt<y.length;pt++){W.push(i.COLOR_ATTACHMENT0+pt),S.depthBuffer&&W.push(j);let bt=Y.__ignoreDepthValues!==void 0?Y.__ignoreDepthValues:!1;if(bt===!1&&(S.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),it&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[pt]),bt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[j]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[j])),it){let J=n.get(y[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,z,ct,0,0,z,ct,B,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let pt=0;pt<y.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[pt]);let bt=n.get(y[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}}function ft(S){return Math.min(s.maxSamples,S.samples)}function $(S){let y=n.get(S);return o&&S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function xt(S){let y=a.render.frame;h.get(S)!==y&&(h.set(S,y),S.update())}function ut(S,y){let z=S.colorSpace,ct=S.format,B=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===ll||z!==Hn&&z!==pn&&(re.getTransfer(z)===de?o===!1?t.has("EXT_sRGB")===!0&&ct===En?(S.format=ll,S.minFilter=fn,S.generateMipmaps=!1):y=pa.sRGBToLinear(y):(ct!==En||B!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}this.allocateTextureUnit=O,this.resetTextureUnits=lt,this.setTexture2D=q,this.setTexture2DArray=nt,this.setTexture3D=et,this.setTextureCube=tt,this.rebindTextures=Vt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=$}function sx(i,t,e){let n=e.isWebGL2;function s(r,a=pn){let o,l=re.getTransfer(a);if(r===ei)return i.UNSIGNED_BYTE;if(r===pu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===mu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Kd)return i.BYTE;if(r===jd)return i.SHORT;if(r===ec)return i.UNSIGNED_SHORT;if(r===fu)return i.INT;if(r===jn)return i.UNSIGNED_INT;if(r===Qn)return i.FLOAT;if(r===Tn)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Qd)return i.ALPHA;if(r===En)return i.RGBA;if(r===tf)return i.LUMINANCE;if(r===ef)return i.LUMINANCE_ALPHA;if(r===Ei)return i.DEPTH_COMPONENT;if(r===_s)return i.DEPTH_STENCIL;if(r===ll)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===nf)return i.RED;if(r===gu)return i.RED_INTEGER;if(r===sf)return i.RG;if(r===xu)return i.RG_INTEGER;if(r===vu)return i.RGBA_INTEGER;if(r===_o||r===yo||r===Mo||r===bo)if(l===de)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===_o)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===bo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===_o)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===yo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Mo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===bo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Nc||r===Fc||r===Oc||r===Bc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Nc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Fc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Oc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Bc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===_u)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===zc||r===kc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===zc)return l===de?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===kc)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Hc||r===Vc||r===Gc||r===Wc||r===Xc||r===$c||r===qc||r===Yc||r===Zc||r===Jc||r===Kc||r===jc||r===Qc||r===th)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Hc)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Vc)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Gc)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Wc)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Xc)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===$c)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===qc)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Yc)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Zc)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Jc)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Kc)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===jc)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Qc)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===th)return l===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===So||r===eh||r===nh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===So)return l===de?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===eh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===nh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===rf||r===ih||r===sh||r===rh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===So)return o.COMPRESSED_RED_RGTC1_EXT;if(r===ih)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===sh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===rh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Si?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Sl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ce=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},rx={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,u=.005;c.inputState.pinching&&f>p+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},El=class extends si{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,u=null,x=e.getContextAttributes(),g=null,m=null,M=[],_=[],T=new dt,L=null,C=new Xe;C.layers.enable(1),C.viewport=new xe;let P=new Xe;P.layers.enable(2),P.viewport=new xe;let H=[C,P],b=new Sl;b.layers.enable(1),b.layers.enable(2);let w=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ht=M[K];return ht===void 0&&(ht=new Js,M[K]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(K){let ht=M[K];return ht===void 0&&(ht=new Js,M[K]=ht),ht.getGripSpace()},this.getHand=function(K){let ht=M[K];return ht===void 0&&(ht=new Js,M[K]=ht),ht.getHandSpace()};function Z(K){let ht=_.indexOf(K.inputSource);if(ht===-1)return;let yt=M[ht];yt!==void 0&&(yt.update(K.inputSource,K.frame,c||a),yt.dispatchEvent({type:K.type,data:K.inputSource}))}function lt(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",lt),s.removeEventListener("inputsourceschange",O);for(let K=0;K<M.length;K++){let ht=_[K];ht!==null&&(_[K]=null,M[K].disconnect(ht))}w=null,G=null,t.setRenderTarget(g),p=null,f=null,d=null,s=null,m=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",lt),s.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ht={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new je(p.framebufferWidth,p.framebufferHeight,{format:En,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let ht=null,yt=null,Et=null;x.depth&&(Et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?_s:Ei,yt=x.stencil?Si:jn);let wt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),m=new je(f.textureWidth,f.textureHeight,{format:En,type:ei,depthTexture:new Sa(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let Bt=t.properties.get(m);Bt.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Mt.setContext(s),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function O(K){for(let ht=0;ht<K.removed.length;ht++){let yt=K.removed[ht],Et=_.indexOf(yt);Et>=0&&(_[Et]=null,M[Et].disconnect(yt))}for(let ht=0;ht<K.added.length;ht++){let yt=K.added[ht],Et=_.indexOf(yt);if(Et===-1){for(let Bt=0;Bt<M.length;Bt++)if(Bt>=_.length){_.push(yt),Et=Bt;break}else if(_[Bt]===null){_[Bt]=yt,Et=Bt;break}if(Et===-1)break}let wt=M[Et];wt&&wt.connect(yt)}}let V=new I,q=new I;function nt(K,ht,yt){V.setFromMatrixPosition(ht.matrixWorld),q.setFromMatrixPosition(yt.matrixWorld);let Et=V.distanceTo(q),wt=ht.projectionMatrix.elements,Bt=yt.projectionMatrix.elements,Ht=wt[14]/(wt[10]-1),Lt=wt[14]/(wt[10]+1),Vt=(wt[9]+1)/wt[5],N=(wt[9]-1)/wt[5],gt=(wt[8]-1)/wt[0],Q=(Bt[8]+1)/Bt[0],ft=Ht*gt,$=Ht*Q,xt=Et/(-gt+Q),ut=xt*-gt;ht.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ut),K.translateZ(xt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let S=Ht+xt,y=Lt+xt,z=ft-ut,ct=$+(Et-ut),B=Vt*Lt/y*S,W=N*Lt/y*S;K.projectionMatrix.makePerspective(z,ct,B,W,S,y),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function et(K,ht){ht===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ht.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;b.near=P.near=C.near=K.near,b.far=P.far=C.far=K.far,(w!==b.near||G!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),w=b.near,G=b.far);let ht=K.parent,yt=b.cameras;et(b,ht);for(let Et=0;Et<yt.length;Et++)et(yt[Et],ht);yt.length===2?nt(b,C,P):b.projectionMatrix.copy(C.projectionMatrix),tt(K,b,ht)};function tt(K,ht,yt){yt===null?K.matrix.copy(ht.matrixWorld):(K.matrix.copy(yt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ht.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ht.projectionMatrix),K.projectionMatrixInverse.copy(ht.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=cl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)};let rt=null;function at(K,ht){if(h=ht.getViewerPose(c||a),u=ht,h!==null){let yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(m,p.framebuffer),t.setRenderTarget(m));let Et=!1;yt.length!==b.cameras.length&&(b.cameras.length=0,Et=!0);for(let wt=0;wt<yt.length;wt++){let Bt=yt[wt],Ht=null;if(p!==null)Ht=p.getViewport(Bt);else{let Vt=d.getViewSubImage(f,Bt);Ht=Vt.viewport,wt===0&&(t.setRenderTargetTextures(m,Vt.colorTexture,f.ignoreDepthValues?void 0:Vt.depthStencilTexture),t.setRenderTarget(m))}let Lt=H[wt];Lt===void 0&&(Lt=new Xe,Lt.layers.enable(wt),Lt.viewport=new xe,H[wt]=Lt),Lt.matrix.fromArray(Bt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Bt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),wt===0&&(b.matrix.copy(Lt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Et===!0&&b.cameras.push(Lt)}}for(let yt=0;yt<M.length;yt++){let Et=_[yt],wt=M[yt];Et!==null&&wt!==void 0&&wt.update(Et,ht,c||a)}rt&&rt(K,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),u=null}let Mt=new wu;Mt.setAnimationLoop(at),this.setAnimationLoop=function(K){rt=K},this.dispose=function(){}}};function ax(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Tu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,_,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$e&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$e&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m).envMap;if(M&&(g.envMap.value=M,g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ox(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,_){let T=_.program;n.uniformBlockBinding(M,T)}function c(M,_){let T=s[M.id];T===void 0&&(u(M),T=h(M),s[M.id]=T,M.addEventListener("dispose",g));let L=_.program;n.updateUBOMapping(M,L);let C=t.render.frame;r[M.id]!==C&&(f(M),r[M.id]=C)}function h(M){let _=d();M.__bindingPointIndex=_;let T=i.createBuffer(),L=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,T),T}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let _=s[M.id],T=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let C=0,P=T.length;C<P;C++){let H=Array.isArray(T[C])?T[C]:[T[C]];for(let b=0,w=H.length;b<w;b++){let G=H[b];if(p(G,C,b,L)===!0){let Z=G.__offset,lt=Array.isArray(G.value)?G.value:[G.value],O=0;for(let V=0;V<lt.length;V++){let q=lt[V],nt=x(q);typeof q=="number"||typeof q=="boolean"?(G.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,Z+O,G.__data)):q.isMatrix3?(G.__data[0]=q.elements[0],G.__data[1]=q.elements[1],G.__data[2]=q.elements[2],G.__data[3]=0,G.__data[4]=q.elements[3],G.__data[5]=q.elements[4],G.__data[6]=q.elements[5],G.__data[7]=0,G.__data[8]=q.elements[6],G.__data[9]=q.elements[7],G.__data[10]=q.elements[8],G.__data[11]=0):(q.toArray(G.__data,O),O+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,G.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,_,T,L){let C=M.value,P=_+"_"+T;if(L[P]===void 0)return typeof C=="number"||typeof C=="boolean"?L[P]=C:L[P]=C.clone(),!0;{let H=L[P];if(typeof C=="number"||typeof C=="boolean"){if(H!==C)return L[P]=C,!0}else if(H.equals(C)===!1)return H.copy(C),!0}return!1}function u(M){let _=M.uniforms,T=0,L=16;for(let P=0,H=_.length;P<H;P++){let b=Array.isArray(_[P])?_[P]:[_[P]];for(let w=0,G=b.length;w<G;w++){let Z=b[w],lt=Array.isArray(Z.value)?Z.value:[Z.value];for(let O=0,V=lt.length;O<V;O++){let q=lt[O],nt=x(q),et=T%L;et!==0&&L-et<nt.boundary&&(T+=L-et),Z.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=T,T+=nt.storage}}}let C=T%L;return C>0&&(T+=L-C),M.__size=T,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){let _=M.target;_.removeEventListener("dispose",g);let T=a.indexOf(_.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ir=class{constructor(t={}){let{canvas:e=xf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let p=new Uint32Array(4),u=new Int32Array(4),x=null,g=null,m=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pe,this._useLegacyLights=!1,this.toneMapping=ti,this.toneMappingExposure=1;let _=this,T=!1,L=0,C=0,P=null,H=-1,b=null,w=new xe,G=new xe,Z=null,lt=new kt(0),O=0,V=e.width,q=e.height,nt=1,et=null,tt=null,rt=new xe(0,0,V,q),at=new xe(0,0,V,q),Mt=!1,K=new nr,ht=!1,yt=!1,Et=null,wt=new le,Bt=new dt,Ht=new I,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Vt(){return P===null?nt:1}let N=n;function gt(A,v){for(let E=0;E<A.length;E++){let R=A[E],D=e.getContext(R,v);if(D!==null)return D}return null}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jl}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",mt,!1),N===null){let v=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&v.shift(),N=gt(v,A),N===null)throw gt(v)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Q,ft,$,xt,ut,S,y,z,ct,B,W,j,Y,it,pt,bt,J,Dt,Ot,Rt,Tt,vt,Ct,Xt;function Jt(){Q=new wg(N),ft=new yg(N,Q,t),Q.init(ft),vt=new sx(N,Q,ft),$=new nx(N,Q,ft),xt=new Cg(N),ut=new W0,S=new ix(N,Q,$,ut,ft,vt,xt),y=new bg(_),z=new Tg(_),ct=new Of(N,ft),Ct=new vg(N,Q,ct,ft),B=new Ag(N,ct,xt,Ct),W=new Dg(N,B,ct,xt),Ot=new Ig(N,ft,S),bt=new Mg(ut),j=new G0(_,y,z,Q,ft,Ct,bt),Y=new ax(_,ut),it=new $0,pt=new j0(Q,ft),Dt=new xg(_,y,z,$,W,f,l),J=new ex(_,W,ft),Xt=new ox(N,xt,ft,$),Rt=new _g(N,Q,xt,ft),Tt=new Rg(N,Q,xt,ft),xt.programs=j.programs,_.capabilities=ft,_.extensions=Q,_.properties=ut,_.renderLists=it,_.shadowMap=J,_.state=$,_.info=xt}Jt();let zt=new El(_,N);this.xr=zt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=Q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(A){A!==void 0&&(nt=A,this.setSize(V,q,!1))},this.getSize=function(A){return A.set(V,q)},this.setSize=function(A,v,E=!0){if(zt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,q=v,e.width=Math.floor(A*nt),e.height=Math.floor(v*nt),E===!0&&(e.style.width=A+"px",e.style.height=v+"px"),this.setViewport(0,0,A,v)},this.getDrawingBufferSize=function(A){return A.set(V*nt,q*nt).floor()},this.setDrawingBufferSize=function(A,v,E){V=A,q=v,nt=E,e.width=Math.floor(A*E),e.height=Math.floor(v*E),this.setViewport(0,0,A,v)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(rt)},this.setViewport=function(A,v,E,R){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,v,E,R),$.viewport(w.copy(rt).multiplyScalar(nt).floor())},this.getScissor=function(A){return A.copy(at)},this.setScissor=function(A,v,E,R){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,v,E,R),$.scissor(G.copy(at).multiplyScalar(nt).floor())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(A){$.setScissorTest(Mt=A)},this.setOpaqueSort=function(A){et=A},this.setTransparentSort=function(A){tt=A},this.getClearColor=function(A){return A.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(A=!0,v=!0,E=!0){let R=0;if(A){let D=!1;if(P!==null){let F=P.texture.format;D=F===vu||F===xu||F===gu}if(D){let F=P.texture.type,k=F===ei||F===jn||F===ec||F===Si||F===pu||F===mu,ot=Dt.getClearColor(),X=Dt.getClearAlpha(),Nt=ot.r,Pt=ot.g,Gt=ot.b;k?(p[0]=Nt,p[1]=Pt,p[2]=Gt,p[3]=X,N.clearBufferuiv(N.COLOR,0,p)):(u[0]=Nt,u[1]=Pt,u[2]=Gt,u[3]=X,N.clearBufferiv(N.COLOR,0,u))}else R|=N.COLOR_BUFFER_BIT}v&&(R|=N.DEPTH_BUFFER_BIT),E&&(R|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),it.dispose(),pt.dispose(),ut.dispose(),y.dispose(),z.dispose(),W.dispose(),Ct.dispose(),Xt.dispose(),j.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",Re),zt.removeEventListener("sessionend",ee),Et&&(Et.dispose(),Et=null),Me.stop()};function st(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=xt.autoReset,v=J.enabled,E=J.autoUpdate,R=J.needsUpdate,D=J.type;Jt(),xt.autoReset=A,J.enabled=v,J.autoUpdate=E,J.needsUpdate=R,J.type=D}function mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _t(A){let v=A.target;v.removeEventListener("dispose",_t),Ut(v)}function Ut(A){It(A),ut.remove(A)}function It(A){let v=ut.get(A).programs;v!==void 0&&(v.forEach(function(E){j.releaseProgram(E)}),A.isShaderMaterial&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,v,E,R,D,F){v===null&&(v=Lt);let k=D.isMesh&&D.matrixWorld.determinant()<0,ot=Ar(A,v,E,R,D);$.setMaterial(R,k);let X=E.index,Nt=1;if(R.wireframe===!0){if(X=B.getWireframeAttribute(E),X===void 0)return;Nt=2}let Pt=E.drawRange,Gt=E.attributes.position,se=Pt.start*Nt,ke=(Pt.start+Pt.count)*Nt;F!==null&&(se=Math.max(se,F.start*Nt),ke=Math.min(ke,(F.start+F.count)*Nt)),X!==null?(se=Math.max(se,0),ke=Math.min(ke,X.count)):Gt!=null&&(se=Math.max(se,0),ke=Math.min(ke,Gt.count));let Ee=ke-se;if(Ee<0||Ee===1/0)return;Ct.setup(D,R,ot,E,X);let hn,oe=Rt;if(X!==null&&(hn=ct.get(X),oe=Tt,oe.setIndex(hn)),D.isMesh)R.wireframe===!0?($.setLineWidth(R.wireframeLinewidth*Vt()),oe.setMode(N.LINES)):oe.setMode(N.TRIANGLES);else if(D.isLine){let Wt=R.linewidth;Wt===void 0&&(Wt=1),$.setLineWidth(Wt*Vt()),D.isLineSegments?oe.setMode(N.LINES):D.isLineLoop?oe.setMode(N.LINE_LOOP):oe.setMode(N.LINE_STRIP)}else D.isPoints?oe.setMode(N.POINTS):D.isSprite&&oe.setMode(N.TRIANGLES);if(D.isBatchedMesh)oe.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else if(D.isInstancedMesh)oe.renderInstances(se,Ee,D.count);else if(E.isInstancedBufferGeometry){let Wt=E._maxInstanceCount!==void 0?E._maxInstanceCount:1/0,Os=Math.min(E.instanceCount,Wt);oe.renderInstances(se,Ee,Os)}else oe.render(se,Ee)};function ie(A,v,E){A.transparent===!0&&A.side===Ke&&A.forceSinglePass===!1?(A.side=$e,A.needsUpdate=!0,Hi(A,v,E),A.side=ii,A.needsUpdate=!0,Hi(A,v,E),A.side=Ke):Hi(A,v,E)}this.compile=function(A,v,E=null){E===null&&(E=A),g=pt.get(E),g.init(),M.push(g),E.traverseVisible(function(D){D.isLight&&D.layers.test(v.layers)&&(g.pushLight(D),D.castShadow&&g.pushShadow(D))}),A!==E&&A.traverseVisible(function(D){D.isLight&&D.layers.test(v.layers)&&(g.pushLight(D),D.castShadow&&g.pushShadow(D))}),g.setupLights(_._useLegacyLights);let R=new Set;return A.traverse(function(D){let F=D.material;if(F)if(Array.isArray(F))for(let k=0;k<F.length;k++){let ot=F[k];ie(ot,E,D),R.add(ot)}else ie(F,E,D),R.add(F)}),M.pop(),g=null,R},this.compileAsync=function(A,v,E=null){let R=this.compile(A,v,E);return new Promise(D=>{function F(){if(R.forEach(function(k){ut.get(k).currentProgram.isReady()&&R.delete(k)}),R.size===0){D(A);return}setTimeout(F,10)}Q.get("KHR_parallel_shader_compile")!==null?F():setTimeout(F,10)})};let Qt=null;function he(A){Qt&&Qt(A)}function Re(){Me.stop()}function ee(){Me.start()}let Me=new wu;Me.setAnimationLoop(he),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(A){Qt=A,zt.setAnimationLoop(A),A===null?Me.stop():Me.start()},zt.addEventListener("sessionstart",Re),zt.addEventListener("sessionend",ee),this.render=function(A,v){if(v!==void 0&&v.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(v),v=zt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,v,P),g=pt.get(A,M.length),g.init(),M.push(g),wt.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),K.setFromProjectionMatrix(wt),yt=this.localClippingEnabled,ht=bt.init(this.clippingPlanes,yt),x=it.get(A,m.length),x.init(),m.push(x),en(A,v,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(et,tt),this.info.render.frame++,ht===!0&&bt.beginShadows();let E=g.state.shadowsArray;if(J.render(E,A,v),ht===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Dt.render(x,A),g.setupLights(_._useLegacyLights),v.isArrayCamera){let R=v.cameras;for(let D=0,F=R.length;D<F;D++){let k=R[D];cn(x,A,k,k.viewport)}}else cn(x,A,v);P!==null&&(S.updateMultisampleRenderTarget(P),S.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(_,A,v),Ct.resetDefaultState(),H=-1,b=null,M.pop(),M.length>0?g=M[M.length-1]:g=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function en(A,v,E,R){if(A.visible===!1)return;if(A.layers.test(v.layers)){if(A.isGroup)E=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(v);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||K.intersectsSprite(A)){R&&Ht.setFromMatrixPosition(A.matrixWorld).applyMatrix4(wt);let k=W.update(A),ot=A.material;ot.visible&&x.push(A,k,ot,E,Ht.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||K.intersectsObject(A))){let k=W.update(A),ot=A.material;if(R&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ht.copy(A.boundingSphere.center)):(k.boundingSphere===null&&k.computeBoundingSphere(),Ht.copy(k.boundingSphere.center)),Ht.applyMatrix4(A.matrixWorld).applyMatrix4(wt)),Array.isArray(ot)){let X=k.groups;for(let Nt=0,Pt=X.length;Nt<Pt;Nt++){let Gt=X[Nt],se=ot[Gt.materialIndex];se&&se.visible&&x.push(A,k,se,E,Ht.z,Gt)}}else ot.visible&&x.push(A,k,ot,E,Ht.z,null)}}let F=A.children;for(let k=0,ot=F.length;k<ot;k++)en(F[k],v,E,R)}function cn(A,v,E,R){let D=A.opaque,F=A.transmissive,k=A.transparent;g.setupLightsView(E),ht===!0&&bt.setGlobalState(_.clippingPlanes,E),F.length>0&&Fs(D,F,v,E),R&&$.viewport(w.copy(R)),D.length>0&&ki(D,v,E),F.length>0&&ki(F,v,E),k.length>0&&ki(k,v,E),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Fs(A,v,E,R){if((E.isScene===!0?E.overrideMaterial:null)!==null)return;let F=ft.isWebGL2;Et===null&&(Et=new je(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?Tn:ei,minFilter:Qs,samples:F?4:0})),_.getDrawingBufferSize(Bt),F?Et.setSize(Bt.x,Bt.y):Et.setSize(hl(Bt.x),hl(Bt.y));let k=_.getRenderTarget();_.setRenderTarget(Et),_.getClearColor(lt),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear();let ot=_.toneMapping;_.toneMapping=ti,ki(A,E,R),S.updateMultisampleRenderTarget(Et),S.updateRenderTargetMipmap(Et);let X=!1;for(let Nt=0,Pt=v.length;Nt<Pt;Nt++){let Gt=v[Nt],se=Gt.object,ke=Gt.geometry,Ee=Gt.material,hn=Gt.group;if(Ee.side===Ke&&se.layers.test(R.layers)){let oe=Ee.side;Ee.side=$e,Ee.needsUpdate=!0,wr(se,E,R,ke,Ee,hn),Ee.side=oe,Ee.needsUpdate=!0,X=!0}}X===!0&&(S.updateMultisampleRenderTarget(Et),S.updateRenderTargetMipmap(Et)),_.setRenderTarget(k),_.setClearColor(lt,O),_.toneMapping=ot}function ki(A,v,E){let R=v.isScene===!0?v.overrideMaterial:null;for(let D=0,F=A.length;D<F;D++){let k=A[D],ot=k.object,X=k.geometry,Nt=R===null?k.material:R,Pt=k.group;ot.layers.test(E.layers)&&wr(ot,v,E,X,Nt,Pt)}}function wr(A,v,E,R,D,F){A.onBeforeRender(_,v,E,R,D,F),A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),D.onBeforeRender(_,v,E,R,A,F),D.transparent===!0&&D.side===Ke&&D.forceSinglePass===!1?(D.side=$e,D.needsUpdate=!0,_.renderBufferDirect(E,v,R,D,A,F),D.side=ii,D.needsUpdate=!0,_.renderBufferDirect(E,v,R,D,A,F),D.side=Ke):_.renderBufferDirect(E,v,R,D,A,F),A.onAfterRender(_,v,E,R,D,F)}function Hi(A,v,E){v.isScene!==!0&&(v=Lt);let R=ut.get(A),D=g.state.lights,F=g.state.shadowsArray,k=D.state.version,ot=j.getParameters(A,D.state,F,v,E),X=j.getProgramCacheKey(ot),Nt=R.programs;R.environment=A.isMeshStandardMaterial?v.environment:null,R.fog=v.fog,R.envMap=(A.isMeshStandardMaterial?z:y).get(A.envMap||R.environment),Nt===void 0&&(A.addEventListener("dispose",_t),Nt=new Map,R.programs=Nt);let Pt=Nt.get(X);if(Pt!==void 0){if(R.currentProgram===Pt&&R.lightsStateVersion===k)return Gi(A,ot),Pt}else ot.uniforms=j.getUniforms(A),A.onBuild(E,ot,_),A.onBeforeCompile(ot,_),Pt=j.acquireProgram(ot,X),Nt.set(X,Pt),R.uniforms=ot.uniforms;let Gt=R.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Gt.clippingPlanes=bt.uniform),Gi(A,ot),R.needsLights=po(A),R.lightsStateVersion=k,R.needsLights&&(Gt.ambientLightColor.value=D.state.ambient,Gt.lightProbe.value=D.state.probe,Gt.directionalLights.value=D.state.directional,Gt.directionalLightShadows.value=D.state.directionalShadow,Gt.spotLights.value=D.state.spot,Gt.spotLightShadows.value=D.state.spotShadow,Gt.rectAreaLights.value=D.state.rectArea,Gt.ltc_1.value=D.state.rectAreaLTC1,Gt.ltc_2.value=D.state.rectAreaLTC2,Gt.pointLights.value=D.state.point,Gt.pointLightShadows.value=D.state.pointShadow,Gt.hemisphereLights.value=D.state.hemi,Gt.directionalShadowMap.value=D.state.directionalShadowMap,Gt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Gt.spotShadowMap.value=D.state.spotShadowMap,Gt.spotLightMatrix.value=D.state.spotLightMatrix,Gt.spotLightMap.value=D.state.spotLightMap,Gt.pointShadowMap.value=D.state.pointShadowMap,Gt.pointShadowMatrix.value=D.state.pointShadowMatrix),R.currentProgram=Pt,R.uniformsList=null,Pt}function Vi(A){if(A.uniformsList===null){let v=A.currentProgram.getUniforms();A.uniformsList=gs.seqWithValue(v.seq,A.uniforms)}return A.uniformsList}function Gi(A,v){let E=ut.get(A);E.outputColorSpace=v.outputColorSpace,E.batching=v.batching,E.instancing=v.instancing,E.instancingColor=v.instancingColor,E.skinning=v.skinning,E.morphTargets=v.morphTargets,E.morphNormals=v.morphNormals,E.morphColors=v.morphColors,E.morphTargetsCount=v.morphTargetsCount,E.numClippingPlanes=v.numClippingPlanes,E.numIntersection=v.numClipIntersection,E.vertexAlphas=v.vertexAlphas,E.vertexTangents=v.vertexTangents,E.toneMapping=v.toneMapping}function Ar(A,v,E,R,D){v.isScene!==!0&&(v=Lt),S.resetTextureUnits();let F=v.fog,k=R.isMeshStandardMaterial?v.environment:null,ot=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Hn,X=(R.isMeshStandardMaterial?z:y).get(R.envMap||k),Nt=R.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,Pt=!!E.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),Gt=!!E.morphAttributes.position,se=!!E.morphAttributes.normal,ke=!!E.morphAttributes.color,Ee=ti;R.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ee=_.toneMapping);let hn=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,oe=hn!==void 0?hn.length:0,Wt=ut.get(R),Os=g.state.lights;if(ht===!0&&(yt===!0||A!==b)){let un=A===b&&R.id===H;bt.setState(R,A,un)}let ue=!1;R.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Os.state.version||Wt.outputColorSpace!==ot||D.isBatchedMesh&&Wt.batching===!1||!D.isBatchedMesh&&Wt.batching===!0||D.isInstancedMesh&&Wt.instancing===!1||!D.isInstancedMesh&&Wt.instancing===!0||D.isSkinnedMesh&&Wt.skinning===!1||!D.isSkinnedMesh&&Wt.skinning===!0||D.isInstancedMesh&&Wt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Wt.instancingColor===!1&&D.instanceColor!==null||Wt.envMap!==X||R.fog===!0&&Wt.fog!==F||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==bt.numPlanes||Wt.numIntersection!==bt.numIntersection)||Wt.vertexAlphas!==Nt||Wt.vertexTangents!==Pt||Wt.morphTargets!==Gt||Wt.morphNormals!==se||Wt.morphColors!==ke||Wt.toneMapping!==Ee||ft.isWebGL2===!0&&Wt.morphTargetsCount!==oe)&&(ue=!0):(ue=!0,Wt.__version=R.version);let fi=Wt.currentProgram;ue===!0&&(fi=Hi(R,v,D));let Ac=!1,Bs=!1,mo=!1,He=fi.getUniforms(),pi=Wt.uniforms;if($.useProgram(fi.program)&&(Ac=!0,Bs=!0,mo=!0),R.id!==H&&(H=R.id,Bs=!0),Ac||b!==A){He.setValue(N,"projectionMatrix",A.projectionMatrix),He.setValue(N,"viewMatrix",A.matrixWorldInverse);let un=He.map.cameraPosition;un!==void 0&&un.setValue(N,Ht.setFromMatrixPosition(A.matrixWorld)),ft.logarithmicDepthBuffer&&He.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&He.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Bs=!0,mo=!0)}if(D.isSkinnedMesh){He.setOptional(N,D,"bindMatrix"),He.setOptional(N,D,"bindMatrixInverse");let un=D.skeleton;un&&(ft.floatVertexTextures?(un.boneTexture===null&&un.computeBoneTexture(),He.setValue(N,"boneTexture",un.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}D.isBatchedMesh&&(He.setOptional(N,D,"batchingTexture"),He.setValue(N,"batchingTexture",D._matricesTexture,S));let go=E.morphAttributes;if((go.position!==void 0||go.normal!==void 0||go.color!==void 0&&ft.isWebGL2===!0)&&Ot.update(D,E,fi),(Bs||Wt.receiveShadow!==D.receiveShadow)&&(Wt.receiveShadow=D.receiveShadow,He.setValue(N,"receiveShadow",D.receiveShadow)),R.isMeshGouraudMaterial&&R.envMap!==null&&(pi.envMap.value=X,pi.flipEnvMap.value=X.isCubeTexture&&X.isRenderTargetTexture===!1?-1:1),Bs&&(He.setValue(N,"toneMappingExposure",_.toneMappingExposure),Wt.needsLights&&$n(pi,mo),F&&R.fog===!0&&Y.refreshFogUniforms(pi,F),Y.refreshMaterialUniforms(pi,R,nt,q,Et),gs.upload(N,Vi(Wt),pi,S)),R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(gs.upload(N,Vi(Wt),pi,S),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&He.setValue(N,"center",D.center),He.setValue(N,"modelViewMatrix",D.modelViewMatrix),He.setValue(N,"normalMatrix",D.normalMatrix),He.setValue(N,"modelMatrix",D.matrixWorld),R.isShaderMaterial||R.isRawShaderMaterial){let un=R.uniformsGroups;for(let xo=0,yd=un.length;xo<yd;xo++)if(ft.isWebGL2){let Rc=un[xo];Xt.update(Rc,fi),Xt.bind(Rc,fi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return fi}function $n(A,v){A.ambientLightColor.needsUpdate=v,A.lightProbe.needsUpdate=v,A.directionalLights.needsUpdate=v,A.directionalLightShadows.needsUpdate=v,A.pointLights.needsUpdate=v,A.pointLightShadows.needsUpdate=v,A.spotLights.needsUpdate=v,A.spotLightShadows.needsUpdate=v,A.rectAreaLights.needsUpdate=v,A.hemisphereLights.needsUpdate=v}function po(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,v,E){ut.get(A.texture).__webglTexture=v,ut.get(A.depthTexture).__webglTexture=E;let R=ut.get(A);R.__hasExternalTextures=!0,R.__hasExternalTextures&&(R.__autoAllocateDepthBuffer=E===void 0,R.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),R.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,v){let E=ut.get(A);E.__webglFramebuffer=v,E.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(A,v=0,E=0){P=A,L=v,C=E;let R=!0,D=null,F=!1,k=!1;if(A){let X=ut.get(A);X.__useDefaultFramebuffer!==void 0?($.bindFramebuffer(N.FRAMEBUFFER,null),R=!1):X.__webglFramebuffer===void 0?S.setupRenderTarget(A):X.__hasExternalTextures&&S.rebindTextures(A,ut.get(A.texture).__webglTexture,ut.get(A.depthTexture).__webglTexture);let Nt=A.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(k=!0);let Pt=ut.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Pt[v])?D=Pt[v][E]:D=Pt[v],F=!0):ft.isWebGL2&&A.samples>0&&S.useMultisampledRTT(A)===!1?D=ut.get(A).__webglMultisampledFramebuffer:Array.isArray(Pt)?D=Pt[E]:D=Pt,w.copy(A.viewport),G.copy(A.scissor),Z=A.scissorTest}else w.copy(rt).multiplyScalar(nt).floor(),G.copy(at).multiplyScalar(nt).floor(),Z=Mt;if($.bindFramebuffer(N.FRAMEBUFFER,D)&&ft.drawBuffers&&R&&$.drawBuffers(A,D),$.viewport(w),$.scissor(G),$.setScissorTest(Z),F){let X=ut.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+v,X.__webglTexture,E)}else if(k){let X=ut.get(A.texture),Nt=v||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,X.__webglTexture,E||0,Nt)}H=-1},this.readRenderTargetPixels=function(A,v,E,R,D,F,k){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&k!==void 0&&(ot=ot[k]),ot){$.bindFramebuffer(N.FRAMEBUFFER,ot);try{let X=A.texture,Nt=X.format,Pt=X.type;if(Nt!==En&&vt.convert(Nt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Gt=Pt===Tn&&(Q.has("EXT_color_buffer_half_float")||ft.isWebGL2&&Q.has("EXT_color_buffer_float"));if(Pt!==ei&&vt.convert(Pt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Pt===Qn&&(ft.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!Gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=A.width-R&&E>=0&&E<=A.height-D&&N.readPixels(v,E,R,D,vt.convert(Nt),vt.convert(Pt),F)}finally{let X=P!==null?ut.get(P).__webglFramebuffer:null;$.bindFramebuffer(N.FRAMEBUFFER,X)}}},this.copyFramebufferToTexture=function(A,v,E=0){let R=Math.pow(2,-E),D=Math.floor(v.image.width*R),F=Math.floor(v.image.height*R);S.setTexture2D(v,0),N.copyTexSubImage2D(N.TEXTURE_2D,E,0,0,A.x,A.y,D,F),$.unbindTexture()},this.copyTextureToTexture=function(A,v,E,R=0){let D=v.image.width,F=v.image.height,k=vt.convert(E.format),ot=vt.convert(E.type);S.setTexture2D(E,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,E.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,E.unpackAlignment),v.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,R,A.x,A.y,D,F,k,ot,v.image.data):v.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,R,A.x,A.y,v.mipmaps[0].width,v.mipmaps[0].height,k,v.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,R,A.x,A.y,k,ot,v.image),R===0&&E.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),$.unbindTexture()},this.copyTextureToTexture3D=function(A,v,E,R,D=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let F=A.max.x-A.min.x+1,k=A.max.y-A.min.y+1,ot=A.max.z-A.min.z+1,X=vt.convert(R.format),Nt=vt.convert(R.type),Pt;if(R.isData3DTexture)S.setTexture3D(R,0),Pt=N.TEXTURE_3D;else if(R.isDataArrayTexture||R.isCompressedArrayTexture)S.setTexture2DArray(R,0),Pt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,R.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,R.unpackAlignment);let Gt=N.getParameter(N.UNPACK_ROW_LENGTH),se=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ke=N.getParameter(N.UNPACK_SKIP_PIXELS),Ee=N.getParameter(N.UNPACK_SKIP_ROWS),hn=N.getParameter(N.UNPACK_SKIP_IMAGES),oe=E.isCompressedTexture?E.mipmaps[D]:E.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,oe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,oe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,A.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,A.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,A.min.z),E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Pt,D,v.x,v.y,v.z,F,k,ot,X,Nt,oe.data):E.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(Pt,D,v.x,v.y,v.z,F,k,ot,X,oe.data)):N.texSubImage3D(Pt,D,v.x,v.y,v.z,F,k,ot,X,Nt,oe),N.pixelStorei(N.UNPACK_ROW_LENGTH,Gt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,se),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ke),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ee),N.pixelStorei(N.UNPACK_SKIP_IMAGES,hn),D===0&&R.generateMipmaps&&N.generateMipmap(Pt),$.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?S.setTextureCube(A,0):A.isData3DTexture?S.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?S.setTexture2DArray(A,0):S.setTexture2D(A,0),$.unbindTexture()},this.resetState=function(){L=0,C=0,P=null,$.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===nc?"display-p3":"srgb",e.unpackColorSpace=re.workingColorSpace===ka?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===pe?Ti:yu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ti?pe:Hn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Tl=class extends ir{};Tl.prototype.isWebGL1Renderer=!0;var Ea=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ta=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},wl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ol,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ye=new I,wa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qe=class extends Gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},as,Gs=new I,os=new I,ls=new I,cs=new dt,Ws=new dt,Iu=new le,Jr=new I,Xs=new I,Kr=new I,Zh=new dt,Zo=new dt,Jh=new dt,qe=class extends Fe{constructor(t=new Qe){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wl(e,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new wa(n,3,0,!1)),as.setAttribute("uv",new wa(n,2,3,!1))}this.geometry=as,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),Iu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;jr(Jr.set(-.5,-.5,0),ls,a,os,s,r),jr(Xs.set(.5,-.5,0),ls,a,os,s,r),jr(Kr.set(.5,.5,0),ls,a,os,s,r),Zh.set(0,0),Zo.set(1,0),Jh.set(1,1);let o=t.ray.intersectTriangle(Jr,Xs,Kr,!1,Gs);if(o===null&&(jr(Xs.set(-.5,.5,0),ls,a,os,s,r),Zo.set(0,1),o=t.ray.intersectTriangle(Jr,Kr,Xs,!1,Gs),o===null))return;let l=t.ray.origin.distanceTo(Gs);l<t.near||l>t.far||e.push({distance:l,point:Gs.clone(),uv:bi.getInterpolation(Gs,Jr,Xs,Kr,Zh,Zo,Jh,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function jr(i,t,e,n,s,r){cs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ws.x=r*cs.x-s*cs.y,Ws.y=s*cs.x+r*cs.y):Ws.copy(cs),i.copy(t),i.x+=Ws.x,i.y+=Ws.y,i.applyMatrix4(Iu)}var Aa=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hs=new le,Kh=new le,Qr=[],jh=new Vn,lx=new le,$s=new Ft,qs=new ri,ai=class extends Ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),jh.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(jh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),qs.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(n),t.ray.intersectsSphere(qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),Kh.multiplyMatrices(n,hs),$s.matrixWorld=Kh,$s.raycast(t,Qr);for(let a=0,o=Qr.length;a<o;a++){let l=Qr[a];l.instanceId=r,l.object=this,e.push(l)}Qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Aa(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var sr=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qh=new le,Al=new tr,ta=new ri,ea=new I,bs=class extends Fe{constructor(t=new ve,e=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;Qh.copy(s).invert(),Al.copy(t.ray).applyMatrix4(Qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let u=f,x=p;u<x;u++){let g=c.getX(u);ea.fromBufferAttribute(d,g),tu(ea,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let u=f,x=p;u<x;u++)ea.fromBufferAttribute(d,u),tu(ea,u,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function tu(i,t,e,n,s,r,a){let o=Al.distanceSqToPoint(i);if(o<e){let l=new I;Al.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var gn=class extends mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,l=new le;for(let p=0;p<=t;p++){let u=p/t;s[p]=this.getTangentAt(u,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(We(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,u))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(We(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],p*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},rr=class extends xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){let n=e||new dt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rl=class extends rr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var na=new I,Jo=new sc,Ko=new sc,jo=new sc,ar=class extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(na.subVectors(s[0],s[1]).add(s[0]),c=na);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),u<1e-4&&(u=x),g<1e-4&&(g=x),Jo.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,u,x,g),Ko.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,u,x,g),jo.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,u,x,g)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ko.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),jo.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Jo.calc(l),Ko.calc(l),jo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function eu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function cx(i,t){let e=1-i;return e*e*t}function hx(i,t){return 2*(1-i)*i*t}function ux(i,t){return i*i*t}function Ks(i,t,e,n){return cx(i,t)+hx(i,e)+ux(i,n)}function dx(i,t){let e=1-i;return e*e*e*t}function fx(i,t){let e=1-i;return 3*e*e*i*t}function px(i,t){return 3*(1-i)*i*i*t}function mx(i,t){return i*i*i*t}function js(i,t,e,n,s){return dx(i,t)+fx(i,e)+px(i,n)+mx(i,s)}var Ra=class extends xn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(t,s.x,r.x,a.x,o.x),js(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cl=class extends xn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(t,s.x,r.x,a.x,o.x),js(t,s.y,r.y,a.y,o.y),js(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends xn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends xn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends xn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(t,s.x,r.x,a.x),Ks(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ll=class extends xn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(t,s.x,r.x,a.x),Ks(t,s.y,r.y,a.y),Ks(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(eu(o,l.x,c.x,h.x,d.x),eu(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:ar,CubicBezierCurve:Ra,CubicBezierCurve3:Cl,EllipseCurve:rr,LineCurve:Ca,LineCurve3:Pl,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:Ll,SplineCurve:La}),Dl=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Il[s.type]().fromJSON(s))}return this}},Ia=class extends Dl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ca(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Pa(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ra(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new La(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new rr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ss=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oe=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],u=0,x=[],g=n/2,m=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(p,2));function M(){let T=new I,L=new I,C=0,P=(e-t)/n;for(let H=0;H<=r;H++){let b=[],w=H/r,G=w*(e-t)+t;for(let Z=0;Z<=s;Z++){let lt=Z/s,O=lt*l+o,V=Math.sin(O),q=Math.cos(O);L.x=G*V,L.y=-w*n+g,L.z=G*q,d.push(L.x,L.y,L.z),T.set(V,P,q).normalize(),f.push(T.x,T.y,T.z),p.push(lt,1-w),b.push(u++)}x.push(b)}for(let H=0;H<s;H++)for(let b=0;b<r;b++){let w=x[b][H],G=x[b+1][H],Z=x[b+1][H+1],lt=x[b][H+1];h.push(w,G,lt),h.push(G,Z,lt),C+=6}c.addGroup(m,C,0),m+=C}function _(T){let L=u,C=new dt,P=new I,H=0,b=T===!0?t:e,w=T===!0?1:-1;for(let Z=1;Z<=s;Z++)d.push(0,g*w,0),f.push(0,w,0),p.push(.5,.5),u++;let G=u;for(let Z=0;Z<=s;Z++){let O=Z/s*l+o,V=Math.cos(O),q=Math.sin(O);P.x=b*q,P.y=g*w,P.z=b*V,d.push(P.x,P.y,P.z),f.push(0,w,0),C.x=V*.5+.5,C.y=q*.5*w+.5,p.push(C.x,C.y),u++}for(let Z=0;Z<s;Z++){let lt=L+Z,O=G+Z;T===!0?h.push(O,O+1,lt):h.push(O+1,O,lt),H+=3}c.addGroup(m,H,T===!0?1:2),m+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pn=class i extends Oe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ul=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let _=new I,T=new I,L=new I;for(let C=0;C<e.length;C+=3)p(e[C+0],_),p(e[C+1],T),p(e[C+2],L),l(_,T,L,M)}function l(M,_,T,L){let C=L+1,P=[];for(let H=0;H<=C;H++){P[H]=[];let b=M.clone().lerp(T,H/C),w=_.clone().lerp(T,H/C),G=C-H;for(let Z=0;Z<=G;Z++)Z===0&&H===C?P[H][Z]=b:P[H][Z]=b.clone().lerp(w,Z/G)}for(let H=0;H<C;H++)for(let b=0;b<2*(C-H)-1;b++){let w=Math.floor(b/2);b%2===0?(f(P[H][w+1]),f(P[H+1][w]),f(P[H][w])):(f(P[H][w+1]),f(P[H+1][w+1]),f(P[H+1][w]))}}function c(M){let _=new I;for(let T=0;T<r.length;T+=3)_.x=r[T+0],_.y=r[T+1],_.z=r[T+2],_.normalize().multiplyScalar(M),r[T+0]=_.x,r[T+1]=_.y,r[T+2]=_.z}function h(){let M=new I;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let T=g(M)/2/Math.PI+.5,L=m(M)/Math.PI+.5;a.push(T,1-L)}u(),d()}function d(){for(let M=0;M<a.length;M+=6){let _=a[M+0],T=a[M+2],L=a[M+4],C=Math.max(_,T,L),P=Math.min(_,T,L);C>.9&&P<.1&&(_<.2&&(a[M+0]+=1),T<.2&&(a[M+2]+=1),L<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,_){let T=M*3;_.x=t[T+0],_.y=t[T+1],_.z=t[T+2]}function u(){let M=new I,_=new I,T=new I,L=new I,C=new dt,P=new dt,H=new dt;for(let b=0,w=0;b<r.length;b+=9,w+=6){M.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),T.set(r[b+6],r[b+7],r[b+8]),C.set(a[w+0],a[w+1]),P.set(a[w+2],a[w+3]),H.set(a[w+4],a[w+5]),L.copy(M).add(_).add(T).divideScalar(3);let G=g(L);x(C,w+0,M,G),x(P,w+2,_,G),x(H,w+4,T,G)}}function x(M,_,T,L){L<0&&M.x===1&&(a[_]=M.x-1),T.x===0&&T.z===0&&(a[_]=L/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Es=class extends Ia{constructor(t){super(t),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ia().fromJSON(s))}return this}},gx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Du(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,f,p;if(n&&(r=Mx(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let u=e;u<s;u+=e)d=i[u],f=i[u+1],d<o&&(o=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return or(r,a,e,o,l,p,0),a}};function Du(i,t,e,n,s){let r,a;if(s===Ix(i,t,e,n)>0)for(r=t;r<e;r+=n)a=nu(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=nu(r,i[r],i[r+1],a);return a&&Va(a,a.next)&&(cr(a),a=a.next),a}function wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Va(e,e.next)||_e(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function or(i,t,e,n,s,r,a){if(!i)return;!a&&r&&wx(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?vx(i,n,s,r):xx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),cr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=_x(wi(i),t,e),or(i,t,e,n,s,r,2)):a===2&&yx(i,t,e,n,s,r):or(wi(i),t,e,n,s,r,1);break}}}function xx(i){let t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=f&&u.y>=d&&u.y<=p&&fs(s,o,r,l,a,c,u.x,u.y)&&_e(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function vx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(_e(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,u=h<d?h<f?h:f:d<f?d:f,x=o>l?o>c?o:c:l>c?l:c,g=h>d?h>f?h:f:d>f?d:f,m=Nl(p,u,t,e,n),M=Nl(x,g,t,e,n),_=i.prevZ,T=i.nextZ;for(;_&&_.z>=m&&T&&T.z<=M;){if(_.x>=p&&_.x<=x&&_.y>=u&&_.y<=g&&_!==s&&_!==a&&fs(o,h,l,d,c,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0||(_=_.prevZ,T.x>=p&&T.x<=x&&T.y>=u&&T.y<=g&&T!==s&&T!==a&&fs(o,h,l,d,c,f,T.x,T.y)&&_e(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=x&&_.y>=u&&_.y<=g&&_!==s&&_!==a&&fs(o,h,l,d,c,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;T&&T.z<=M;){if(T.x>=p&&T.x<=x&&T.y>=u&&T.y<=g&&T!==s&&T!==a&&fs(o,h,l,d,c,f,T.x,T.y)&&_e(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function _x(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Va(s,r)&&Uu(s,n,n.next,r)&&lr(s,r)&&lr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),cr(n),cr(n.next),n=i=r),n=n.next}while(n!==i);return wi(n)}function yx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cx(a,o)){let l=Nu(a,o);a=wi(a,a.next),l=wi(l,l.next),or(a,t,e,n,s,r,0),or(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Mx(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Du(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Rx(c));for(s.sort(bx),r=0;r<s.length;r++)e=Sx(s[r],e);return e}function bx(i,t){return i.x-t.x}function Sx(i,t){let e=Ex(i,t);if(!e)return t;let n=Nu(e,i);return wi(n,n.next),wi(e,e.next)}function Ex(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&fs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),lr(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Tx(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function Tx(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function wx(i,t,e,n){let s=i;do s.z===0&&(s.z=Nl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ax(s)}function Ax(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Nl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Cx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Px(i,t)&&(lr(i,t)&&lr(t,i)&&Lx(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||Va(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Va(i,t){return i.x===t.x&&i.y===t.y}function Uu(i,t,e,n){let s=sa(_e(i,t,e)),r=sa(_e(i,t,n)),a=sa(_e(e,n,i)),o=sa(_e(e,n,t));return!!(s!==r&&a!==o||s===0&&ia(i,e,t)||r===0&&ia(i,n,t)||a===0&&ia(e,i,n)||o===0&&ia(e,t,n))}function ia(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sa(i){return i>0?1:i<0?-1:0}function Px(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Uu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lr(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function Lx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nu(i,t){let e=new Fl(i.i,i.x,i.y),n=new Fl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function nu(i,t,e,n){let s=new Fl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ix(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ni=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];iu(t),su(n,t);let a=t.length;e.forEach(iu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,su(n,e[l]);let o=gx.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function iu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function su(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var hr=class i extends ve{constructor(t=new Es([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Dx,_,T=!1,L,C,P,H;m&&(_=m.getSpacedPoints(h),T=!0,f=!1,L=m.computeFrenetFrames(h,!1),C=new I,P=new I,H=new I),f||(g=0,p=0,u=0,x=0);let b=o.extractPoints(c),w=b.shape,G=b.holes;if(!ni.isClockWise(w)){w=w.reverse();for(let N=0,gt=G.length;N<gt;N++){let Q=G[N];ni.isClockWise(Q)&&(G[N]=Q.reverse())}}let lt=ni.triangulateShape(w,G),O=w;for(let N=0,gt=G.length;N<gt;N++){let Q=G[N];w=w.concat(Q)}function V(N,gt,Q){return gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(gt,Q)}let q=w.length,nt=lt.length;function et(N,gt,Q){let ft,$,xt,ut=N.x-gt.x,S=N.y-gt.y,y=Q.x-N.x,z=Q.y-N.y,ct=ut*ut+S*S,B=ut*z-S*y;if(Math.abs(B)>Number.EPSILON){let W=Math.sqrt(ct),j=Math.sqrt(y*y+z*z),Y=gt.x-S/W,it=gt.y+ut/W,pt=Q.x-z/j,bt=Q.y+y/j,J=((pt-Y)*z-(bt-it)*y)/(ut*z-S*y);ft=Y+ut*J-N.x,$=it+S*J-N.y;let Dt=ft*ft+$*$;if(Dt<=2)return new dt(ft,$);xt=Math.sqrt(Dt/2)}else{let W=!1;ut>Number.EPSILON?y>Number.EPSILON&&(W=!0):ut<-Number.EPSILON?y<-Number.EPSILON&&(W=!0):Math.sign(S)===Math.sign(z)&&(W=!0),W?(ft=-S,$=ut,xt=Math.sqrt(ct)):(ft=ut,$=S,xt=Math.sqrt(ct/2))}return new dt(ft/xt,$/xt)}let tt=[];for(let N=0,gt=O.length,Q=gt-1,ft=N+1;N<gt;N++,Q++,ft++)Q===gt&&(Q=0),ft===gt&&(ft=0),tt[N]=et(O[N],O[Q],O[ft]);let rt=[],at,Mt=tt.concat();for(let N=0,gt=G.length;N<gt;N++){let Q=G[N];at=[];for(let ft=0,$=Q.length,xt=$-1,ut=ft+1;ft<$;ft++,xt++,ut++)xt===$&&(xt=0),ut===$&&(ut=0),at[ft]=et(Q[ft],Q[xt],Q[ut]);rt.push(at),Mt=Mt.concat(at)}for(let N=0;N<g;N++){let gt=N/g,Q=p*Math.cos(gt*Math.PI/2),ft=u*Math.sin(gt*Math.PI/2)+x;for(let $=0,xt=O.length;$<xt;$++){let ut=V(O[$],tt[$],ft);wt(ut.x,ut.y,-Q)}for(let $=0,xt=G.length;$<xt;$++){let ut=G[$];at=rt[$];for(let S=0,y=ut.length;S<y;S++){let z=V(ut[S],at[S],ft);wt(z.x,z.y,-Q)}}}let K=u+x;for(let N=0;N<q;N++){let gt=f?V(w[N],Mt[N],K):w[N];T?(P.copy(L.normals[0]).multiplyScalar(gt.x),C.copy(L.binormals[0]).multiplyScalar(gt.y),H.copy(_[0]).add(P).add(C),wt(H.x,H.y,H.z)):wt(gt.x,gt.y,0)}for(let N=1;N<=h;N++)for(let gt=0;gt<q;gt++){let Q=f?V(w[gt],Mt[gt],K):w[gt];T?(P.copy(L.normals[N]).multiplyScalar(Q.x),C.copy(L.binormals[N]).multiplyScalar(Q.y),H.copy(_[N]).add(P).add(C),wt(H.x,H.y,H.z)):wt(Q.x,Q.y,d/h*N)}for(let N=g-1;N>=0;N--){let gt=N/g,Q=p*Math.cos(gt*Math.PI/2),ft=u*Math.sin(gt*Math.PI/2)+x;for(let $=0,xt=O.length;$<xt;$++){let ut=V(O[$],tt[$],ft);wt(ut.x,ut.y,d+Q)}for(let $=0,xt=G.length;$<xt;$++){let ut=G[$];at=rt[$];for(let S=0,y=ut.length;S<y;S++){let z=V(ut[S],at[S],ft);T?wt(z.x,z.y+_[h-1].y,_[h-1].x+Q):wt(z.x,z.y,d+Q)}}}ht(),yt();function ht(){let N=s.length/3;if(f){let gt=0,Q=q*gt;for(let ft=0;ft<nt;ft++){let $=lt[ft];Bt($[2]+Q,$[1]+Q,$[0]+Q)}gt=h+g*2,Q=q*gt;for(let ft=0;ft<nt;ft++){let $=lt[ft];Bt($[0]+Q,$[1]+Q,$[2]+Q)}}else{for(let gt=0;gt<nt;gt++){let Q=lt[gt];Bt(Q[2],Q[1],Q[0])}for(let gt=0;gt<nt;gt++){let Q=lt[gt];Bt(Q[0]+q*h,Q[1]+q*h,Q[2]+q*h)}}n.addGroup(N,s.length/3-N,0)}function yt(){let N=s.length/3,gt=0;Et(O,gt),gt+=O.length;for(let Q=0,ft=G.length;Q<ft;Q++){let $=G[Q];Et($,gt),gt+=$.length}n.addGroup(N,s.length/3-N,1)}function Et(N,gt){let Q=N.length;for(;--Q>=0;){let ft=Q,$=Q-1;$<0&&($=N.length-1);for(let xt=0,ut=h+g*2;xt<ut;xt++){let S=q*xt,y=q*(xt+1),z=gt+ft+S,ct=gt+$+S,B=gt+$+y,W=gt+ft+y;Ht(z,ct,B,W)}}}function wt(N,gt,Q){l.push(N),l.push(gt),l.push(Q)}function Bt(N,gt,Q){Lt(N),Lt(gt),Lt(Q);let ft=s.length/3,$=M.generateTopUV(n,s,ft-3,ft-2,ft-1);Vt($[0]),Vt($[1]),Vt($[2])}function Ht(N,gt,Q,ft){Lt(N),Lt(gt),Lt(ft),Lt(gt),Lt(Q),Lt(ft);let $=s.length/3,xt=M.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);Vt(xt[0]),Vt(xt[1]),Vt(xt[3]),Vt(xt[1]),Vt(xt[2]),Vt(xt[3])}function Lt(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function Vt(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ux(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Il[s.type]().fromJSON(s)),new i(n,t.options)}},Dx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],p=t[s*3+1],u=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-d),new dt(f,1-u),new dt(x,1-m)]:[new dt(o,1-l),new dt(h,1-d),new dt(p,1-u),new dt(g,1-m)]}};function Ux(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ur=class i extends Ul{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Da=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,f=(e-t)/s,p=new I,u=new dt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),u.x=(p.x/e+1)/2,u.y=(p.y/e+1)/2,h.push(u.x,u.y)}d+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let M=m+g,_=M,T=M+n+1,L=M+n+2,C=M+1;o.push(_,T,C),o.push(T,L,C)}}this.setIndex(o),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ua=class i extends ve{constructor(t=new Es([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(a,2));function c(h){let d=s.length/3,f=h.extractPoints(e),p=f.shape,u=f.holes;ni.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=u.length;g<m;g++){let M=u[g];ni.isClockWise(M)===!0&&(u[g]=M.reverse())}let x=ni.triangulateShape(p,u);for(let g=0,m=u.length;g<m;g++){let M=u[g];p=p.concat(M)}for(let g=0,m=p.length;g<m;g++){let M=p[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,m=x.length;g<m;g++){let M=x[g],_=M[0]+d,T=M[1]+d,L=M[2]+d;n.push(_,T,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Nx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Nx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ai=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,f=new I,p=[],u=[],x=[],g=[];for(let m=0;m<=n;m++){let M=[],_=m/n,T=0;m===0&&a===0?T=.5/e:m===n&&l===Math.PI&&(T=-.5/e);for(let L=0;L<=e;L++){let C=L/e;d.x=-t*Math.cos(s+C*r)*Math.sin(a+_*o),d.y=t*Math.cos(a+_*o),d.z=t*Math.sin(s+C*r)*Math.sin(a+_*o),u.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(C+T,1-_),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let _=h[m][M+1],T=h[m][M],L=h[m+1][M],C=h[m+1][M+1];(m!==0||a>0)&&p.push(_,T,C),(m!==n-1||l<Math.PI)&&p.push(T,L,C)}this.setIndex(p),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ri=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new I,d=new I,f=new I;for(let p=0;p<=n;p++)for(let u=0;u<=s;u++){let x=u/s*r,g=p/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(u/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let u=1;u<=s;u++){let x=(s+1)*p+u-1,g=(s+1)*(p-1)+u-1,m=(s+1)*(p-1)+u,M=(s+1)*p+u;a.push(x,g,M),a.push(g,m,M)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Na=class extends me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},te=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ra(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ol=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oh:r=t,o=2*e-n;break;case lh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oh:a=t,l=2*n-e;break;case lh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,u=(n-e)/(s-e),x=u*u,g=x*u,m=-f*g+2*f*x-f*u,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*u+1,_=(-1-p)*g+(1.5+p)*x+.5*u,T=p*g-p*x;for(let L=0;L!==o;++L)r[L]=m*a[h+L]+M*a[c+L]+_*a[l+L]+T*a[d+L];return r}},Bl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},zl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ol(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case la:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Fx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let u=0;u!==n;++u){let x=e[d+u];if(x!==e[f+u]||x!==e[p+u]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=la;var Ci=class extends wn{};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=oa;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends wn{};kl.prototype.ValueTypeName="color";var Hl=class extends wn{};Hl.prototype.ValueTypeName="number";var Vl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends wn{InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.DefaultInterpolation=la;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends wn{};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=oa;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends wn{};Gl.prototype.ValueTypeName="vector";var Wl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],u=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return u}return null}}},Ox=new Wl,Xl=class{constructor(t){this.manager=t!==void 0?t:Ox,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Fa=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Qo=new le,ru=new I,au=new I,Oa=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(ru),au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(au),e.updateMatrixWorld(),Qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ou=new le,Ys=new I,tl=new I,$l=class extends Oa{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ys.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ys),tl.copy(n.position),tl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(tl),n.updateMatrixWorld(),s.makeTranslation(-Ys.x,-Ys.y,-Ys.z),ou.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou)}},pr=class extends fr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $l}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ql=class extends Oa{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ba=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ws=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=lu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function lu(){return(typeof performance>"u"?Date:performance).now()}var rc="\\[\\]\\.:\\/",Bx=new RegExp("["+rc+"]","g"),ac="[^"+rc+"]",zx="[^"+rc.replace("\\.","")+"]",kx=/((?:WC+[\/:])*)/.source.replace("WC",ac),Hx=/(WCOD+)?/.source.replace("WCOD",zx),Vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),Gx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),Wx=new RegExp("^"+kx+Hx+Vx+Gx+"$"),Xx=["material","materials","bones","map"],Yl=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bx,"")}static parseTrackName(t){let e=Wx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Yl;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zv=new Float32Array(1);var As=class{constructor(t,e,n=0,s=1/0){this.ray=new tr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Zl(t,this,n,e),n.sort(cu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Zl(t[s],this,n,e);return n.sort(cu),n}};function cu(i,t){return i.distance-t.distance}function Zl(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)Zl(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jl);var Ga={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$x=new Ms(-1,1,1,-1,0,1),lc=class extends ve{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},qx=new lc,li=class{constructor(t){this._mesh=new Ft(qx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$x)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Wa=class extends ln{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=oi.clone(t.uniforms),this.material=new me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new li(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var gr=class extends ln{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Xa=class extends ln{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var $a=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new dt);this._width=n.width,this._height=n.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wa(Ga),this.copyPass.material.blending=Rn,this.clock=new ws}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}gr!==void 0&&(a instanceof gr?n=!0:a instanceof Xa&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var qa=class extends ln{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new kt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Fu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new kt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Cs=class i extends ln{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new kt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new je(r,a,{type:Tn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let f=new je(r,a,{type:Tn});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new je(r,a,{type:Tn});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Fu;this.highPassUniforms=oi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new me({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new dt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ga;this.copyUniforms=oi.clone(h.uniforms),this.blendMaterial=new me({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:be,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new kt,this.oldClearAlpha=1,this.basic=new on,this.fsQuad=new li(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new dt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Cs.BlurDirectionX=new dt(1,0);Cs.BlurDirectionY=new dt(0,1);var Ou={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ya=class extends ln{constructor(){super();let t=Ou;this.uniforms=oi.clone(t.uniforms),this.material=new Na({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new li(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},re.getTransfer(this._outputColorSpace)===de&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Kl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===jl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ql?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===tc&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Li=Math.PI*2,Ue=(i,t,e)=>i<t?t:i>e?e:i,Se=(i,t,e)=>i+(t-i)*e,tn=(i,t,e)=>{let n=Ue((e-i)/(t-i),0,1);return n*n*(3-2*n)};function xr(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Yx(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=(c,h)=>{let d=Math.sin(c*127.1+h*311.7)*43758.5453;return d-Math.floor(d)},o=s*s*(3-2*s),l=r*r*(3-2*r);return Se(Se(a(e,n),a(e+1,n),o),Se(a(e,n+1),a(e+1,n+1),o),l)}function cc(i,t){let e=0,n=.5,s=1;for(let r=0;r<5;r++)e+=n*Yx(i*s,t*s),s*=2.03,n*=.5;return e}function Ii(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);for(let[r,a]of i)n.addColorStop(r,a);e.fillStyle=n,e.fillRect(0,0,128,128);let s=new gn(t);return s.colorSpace=pe,s}var Zx=()=>Ii([[0,"rgba(255,255,255,1)"],[.18,"rgba(255,255,255,.55)"],[.5,"rgba(255,255,255,.12)"],[1,"rgba(255,255,255,0)"]]),ne=[{n:"The Isle of First Snow",c:"#bfe6ff",d:23,page:1,l:"Where the first snowflake of the season lands. Pour the snow, light every window, keep the globe."},{n:"Bell Tower Isle",c:"#ffd27a",d:23,page:2,l:"A harbor of a thousand bells. Ring them true and the whole sea answers."},{n:"Lantern Reach",c:"#ff9f5a",d:23,page:3,l:"Paper lanterns climb the cliffs, each one carrying a passenger's wish."},{n:"Ribbon Strand",c:"#ff5a7a",d:23,page:4,l:"A shore where ribbons wash in with the tide. Tie them and the island wraps itself."},{n:"Glassblower's Cove",c:"#9fffe8",d:23,page:5,l:"Ornaments are born in the furnace light. Blow one and hang it in the window."},{n:"The Evergreen",c:"#7dff9a",d:23,page:6,l:"The tallest tree in the world, waiting for its lights and its crown."},{n:"The Long Table",c:"#ffb36b",d:23,page:7,l:"A feast laid for everyone who ever sailed here. Pull up a chair."},{n:"Aurora Point",c:"#7affd2",d:23,page:8,l:"Where the northern lights come down to touch the water. Paint the sky."},{n:"The Frozen Lake",c:"#a9c8ff",d:23,page:9,l:"A lake of black ice that rings like glass under every step."},{n:"Ember Isle",c:"#ff6a3a",d:23,page:10,l:"A hearth the size of a bay. Keep the fire through the longest night."},{n:"Chimney Row",c:"#ff8fa8",d:23,page:11,l:"One street, one night, and a skiff full of parcels. Every chimney is asleep and waiting."},{n:"The Star Mooring",c:"#fff1a8",d:23,page:12,l:"Christmas Eve. The ferry's last stop, where the star is finally hung."},{n:"The Midnight Isle",c:"#ff7ae0",d:31,page:0,nye:!0,l:"New Year's Eve. Three experiences for passengers as the year turns, revealed on the night."}];function Bu(i,t){let e={islands:[],beacons:[],update:[],ferry:null},n=Zx(),s=new I(.18,.2,-1).normalize(),r=new me({side:$e,depthWrite:!1,uniforms:{uTime:{value:0},uMoon:{value:s},uAur:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; gl_Position.z = gl_Position.w; }",fragmentShader:`varying vec3 vDir; uniform vec3 uMoon; uniform float uTime, uAur;
      float h(vec3 p){ p = fract(p*.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      void main(){
        float y = vDir.y;
        vec3 zen = vec3(.002,.004,.016), mid = vec3(.008,.02,.06), hor = vec3(.03,.065,.13);
        vec3 col = mix(hor, mid, smoothstep(0.,.25,y)); col = mix(col, zen, smoothstep(.2,.9,y));
        col = mix(col, vec3(.012,.025,.05), smoothstep(0.,-.2,y));
        float md = max(dot(vDir,uMoon),0.);
        col += vec3(.55,.62,.8)*pow(md,60.)*.25 + vec3(.15,.2,.34)*pow(md,8.)*.12;
        col += vec3(.0,.18,.12)*uAur*smoothstep(.05,.5,y)*(.5+.5*sin(vDir.x*3.+uTime*.1));
        // stars
        vec3 q = vDir*380.; vec3 id = floor(q); float s = h(id);
        if(s>.9965 && y>0.){ float tw = .5+.5*sin(uTime*(1.+s*4.)+s*60.); vec3 f = fract(q)-.5; float d = length(f);
          col += vec3(1.,.96,.88)*smoothstep(.5,.0,d)*tw*1.6*smoothstep(0.,.15,y); }
        gl_FragColor = vec4(col,1.);
      }`}),a=new Ft(new Ai(4e3,48,24),r);i.add(a),e.update.push((B,W)=>{r.uniforms.uTime.value=B,a.position.copy(W.position)}),e.sky=r;let o=new qe(new Qe({map:Ii([[0,"#fffbe8"],[.09,"#fff6dd"],[.11,"rgba(255,240,210,.5)"],[.3,"rgba(160,190,255,.12)"],[1,"rgba(0,0,0,0)"]]),color:16777215,depthWrite:!1,fog:!1}));o.scale.set(900,900,1),o.position.copy(s).multiplyScalar(3e3),i.add(o),e.update.push((B,W)=>{o.position.copy(s).multiplyScalar(3e3).add(W.position)});let l=new me({transparent:!0,depthWrite:!1,blending:be,side:Ke,fog:!1,uniforms:{uTime:{value:0},uI:{value:.35}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vUv; uniform float uTime, uI;
      float n(float x){ return sin(x)*.5+sin(x*2.3+1.7)*.3+sin(x*5.1+.4)*.2; }
      void main(){
        float x = vUv.x*14.;
        float curtain = n(x + uTime*.12) * .5 + .5;
        float rays = pow(.5+.5*sin(x*9. + n(x*.7+uTime*.3)*4.), 3.);
        float base = smoothstep(.0,.12,vUv.y) * (1.-smoothstep(.25+curtain*.55,1.,vUv.y));
        vec3 g = vec3(.15,1.,.55), c = vec3(.1,.55,1.), m = vec3(.9,.25,.8);
        vec3 col = mix(g, c, smoothstep(.2,.8,vUv.y)); col = mix(col, m, smoothstep(.65,1.,vUv.y)*.7);
        float a = base * (.35+.65*rays) * (.6+.4*curtain) * smoothstep(0.,.08,vUv.x)*smoothstep(1.,.92,vUv.x);
        gl_FragColor = vec4(col*a*uI, 1.);
      }`}),c=new Ce;for(let B=0;B<3;B++){let W=new Wn(2600,520,120,1),j=W.attributes.position;for(let it=0;it<j.count;it++){let pt=j.getX(it);j.setZ(it,Math.sin(pt/600+B*1.3)*380+Math.cos(pt/260+B)*90)}W.computeVertexNormals();let Y=new Ft(W,l);Y.position.set(-200+B*260,420+B*60,-1500-B*260),Y.rotation.x=-.18,i.add(Y),c.add(Y)}e.aurora=l,e.update.push(B=>{l.uniforms.uTime.value=B});let h=[],d=[],f=[];for(let B=0;B<16;B++)h.push(new I(0,-999,0)),d.push(new kt(0)),f.push(0);let p=new me({uniforms:{uTime:{value:0},uMoon:{value:s},uCam:{value:new I},uBP:{value:h},uBC:{value:d},uBI:{value:f},uFog:{value:new kt(462879)}},vertexShader:`uniform float uTime; varying vec3 vW; varying vec3 vN;
      vec3 wave(vec2 p){ float h=0.; vec2 d=vec2(0.);
        vec4 W[5]; W[0]=vec4(1.,.3,.045,.55); W[1]=vec4(-.4,1.,.07,.32); W[2]=vec4(.7,-.6,.13,.16); W[3]=vec4(-.9,-.2,.21,.09); W[4]=vec4(.2,.9,.37,.05);
        for(int i=0;i<5;i++){ vec2 dir=normalize(W[i].xy); float f=W[i].z, a=W[i].w; float ph=dot(dir,p)*f + uTime*sqrt(9.8*f)*.9; h+=sin(ph)*a; d+=dir*cos(ph)*a*f; }
        return vec3(h, d); }
      void main(){ vec4 w = modelMatrix*vec4(position,1.); vec3 wv = wave(w.xz); w.y += wv.x; vW = w.xyz; vN = normalize(vec3(-wv.y,1.,-wv.z)); gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uTime; uniform vec3 uMoon, uCam, uFog; uniform vec3 uBP[16]; uniform vec3 uBC[16]; uniform float uBI[16];
      varying vec3 vW; varying vec3 vN;
      float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
      void main(){
        vec3 V = normalize(uCam - vW);
        vec2 np = vW.xz*.35 + uTime*vec2(.25,.4); vec2 np2 = vW.xz*1.3 - uTime*vec2(.5,.2);
        vec3 N = normalize(vN + vec3(noise(np)-.5, 0., noise(np+7.)-.5)*.35 + vec3(noise(np2)-.5,0.,noise(np2+3.)-.5)*.18);
        float fres = .02 + .98*pow(1.-max(dot(N,V),0.), 5.);
        vec3 R = reflect(-V, N);
        vec3 skyc = mix(vec3(.03,.06,.12), vec3(.006,.012,.035), smoothstep(0.,.5,R.y));
        vec3 col = mix(vec3(.004,.012,.03), skyc, fres);
        float md = max(dot(R, uMoon), 0.);
        col += vec3(1.,.93,.8) * (pow(md, 600.)*2.4 + pow(md, 80.)*.09);
        // lantern light streaks on the water
        vec2 cv = vW.xz - uCam.xz; float dist = length(cv); vec2 cd = cv/dist;
        for(int i=0;i<16;i++){ if(uBI[i] <= 0.001) continue;
          vec2 bv = uBP[i].xz - uCam.xz; float bd = length(bv);
          float ang = 1. - dot(cd, bv/bd);
          float along = smoothstep(bd+4., bd-6., dist) * smoothstep(0., bd*.35, dist);
          float w = exp(-ang*bd*bd*.9/(1.+uBP[i].y*.15));
          float flick = .55 + .45*noise(vec2(dist*.8 - uTime*2., float(i)*3.));
          float near = exp(-length(vW.xz-uBP[i].xz)*.06);
          col += uBC[i] * uBI[i] * (w*along*flick*.9 + near*.6) * (.4+.6*fres);
        }
        float fog = 1. - exp(-dist*.0011);
        col = mix(col, uFog, clamp(fog,0.,1.));
        gl_FragColor = vec4(col,1.);
      }`}),u=new Wn(3600,3600,t.low?160:260,t.low?160:260);u.rotateX(-Math.PI/2);let x=new Ft(u,p);x.position.set(0,0,-400),i.add(x),e.update.push((B,W)=>{p.uniforms.uTime.value=B,p.uniforms.uCam.value.copy(W.position)}),e.setBeacon=(B,W,j,Y)=>{h[B].copy(W),d[B].set(j),f[B]=Y};let g=new te({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0}),m=new Pn(1,3,7);m.translate(0,1.5,0);let M=new Pn(.62,1.3,7);M.translate(0,2.55,0);let _=new te({color:993826,roughness:.9,flatShading:!0}),T=new te({color:15266559,roughness:.7,emissive:1713216,flatShading:!0}),L=new Pe(1,1,1);L.translate(0,.5,0);let C=new Pn(.85,.7,4);C.rotateY(Math.PI/4),C.translate(0,1.33,0);let P=(()=>{let B=document.createElement("canvas");B.width=64,B.height=64;let W=B.getContext("2d");W.fillStyle="#20140c",W.fillRect(0,0,64,64);for(let[Y,it]of[[10,26],[38,26]]){let pt=W.createRadialGradient(Y+8,it+9,0,Y+8,it+9,14);pt.addColorStop(0,"#fff2b8"),pt.addColorStop(1,"#ff9a30"),W.fillStyle=pt,W.fillRect(Y,it,16,18)}let j=new gn(B);return j.colorSpace=pe,j})(),H=new te({color:3811876,map:P,emissive:16777215,emissiveMap:P,emissiveIntensity:1.6,roughness:.8}),b=new te({color:14674424,roughness:.6,emissive:1317939,flatShading:!0});function w(B,W,j,Y={}){let it=xr(B),pt=new Ss(W,64,0,Li),bt=new ve,J=22,Dt=72,Ot=[],Rt=[],Tt=[],vt=it()*100,Ct=it()*100;for(let st=0;st<=J;st++)for(let U=0;U<Dt;U++){let mt=st/J,_t=U/Dt*Li,Ut=W*(.82+.3*cc(Math.cos(_t)*1.4+vt,Math.sin(_t)*1.4+Ct)),It=Math.cos(_t)*mt*Ut,ie=Math.sin(_t)*mt*Ut,Qt=cc(It/W*2.2+vt,ie/W*2.2+Ct),he=j*Math.pow(1-mt,1.35)*(.55+.9*Qt)-1.2+(1-mt)*1.5;Y.peak&&(he+=Y.peak*Math.exp(-mt*mt*9)),st===J&&(he=-2.5),Ot.push(It,he,ie);let Re=tn(.6,1.6,he+Qt*1.2),ee=new kt().setRGB(.05,.07,.1).lerp(new kt(.82,.88,.98),Re);he<.35&&ee.setRGB(.03,.04,.06),Rt.push(ee.r,ee.g,ee.b)}Ot.push(0,j*(.55+.9*cc(vt,Ct))+(Y.peak||0)+.3,0),Rt.push(.85,.9,1);let Xt=(J+1)*Dt;for(let st=0;st<J;st++)for(let U=0;U<Dt;U++){let mt=st*Dt+U,_t=st*Dt+(U+1)%Dt,Ut=mt+Dt,It=_t+Dt;Tt.push(mt,_t,Ut,_t,It,Ut)}for(let st=0;st<Dt;st++)Tt.push(Xt,(st+1)%Dt,st);bt.setAttribute("position",new Kt(Ot,3)),bt.setAttribute("color",new Kt(Rt,3)),bt.setIndex(Tt),bt.computeVertexNormals(),pt.dispose();let Jt=new Ft(bt,g),zt=new As;return Jt.updateMatrixWorld(),Jt.heightAt=(st,U)=>{zt.set(new I(st,200,U),new I(0,-1,0));let mt=zt.intersectObject(Jt,!1)[0];return mt?mt.point.y:-99},Jt}function G(B,W,j,Y,it,pt){let bt=xr(j);B.add(W),W.updateMatrixWorld();let J=new ai(m,_,it),Dt=new ai(M,T,it),Ot=new le,Rt=new Cn,Tt=new I,vt=new I,Ct=0;for(let zt=0;zt<it*6&&Ct<it;zt++){let st=bt()*Li,U=Math.sqrt(bt())*Y*.8,mt=Math.cos(st)*U,_t=Math.sin(st)*U,Ut=W.heightAt(mt,_t);if(Ut<.5)continue;let It=.5+bt()*.9;Rt.setFromAxisAngle(new I(0,1,0),bt()*Li),Tt.set(It,It*(.9+bt()*.5),It),vt.set(mt,Ut-.1,_t),Ot.compose(vt,Rt,Tt),J.setMatrixAt(Ct,Ot),Dt.setMatrixAt(Ct,Ot),Ct++}J.count=Dt.count=Ct,B.add(J,Dt);let Xt=new ai(L,H,pt),Jt=new ai(C,b,pt);Ct=0;for(let zt=0;zt<pt*8&&Ct<pt;zt++){let st=bt()*Li,U=(.25+bt()*.55)*Y,mt=Math.cos(st)*U,_t=Math.sin(st)*U,Ut=W.heightAt(mt,_t);if(Ut<.4||Ut>6)continue;let It=.9+bt()*.7;Rt.setFromAxisAngle(new I(0,1,0),bt()*Li),Tt.set(It*1.3,It,It),vt.set(mt,Ut-.05,_t),Ot.compose(vt,Rt,Tt),Xt.setMatrixAt(Ct,Ot),Jt.setMatrixAt(Ct,Ot),Ct++}Xt.count=Jt.count=Ct,B.add(Xt,Jt)}function Z(B,W){let j=new Ce,Y=new kt(W),it=new te({color:1118481,emissive:Y,emissiveIntensity:0,roughness:.4}),pt=new te({color:13621480,roughness:.8,emissive:659488,flatShading:!0}),bt=B%4,J=10;if(bt===0){let Rt=new Ft(new Oe(.9,1.4,9,12),pt);Rt.position.y=4.5,j.add(Rt);for(let Ct=0;Ct<3;Ct++){let Xt=new Ft(new Oe(1.05-Ct*.1,1.15-Ct*.1,.6,12),new te({color:9314091,roughness:.6}));Xt.position.y=2+Ct*2.6,j.add(Xt)}let Tt=new Ft(new Oe(.8,.8,1.2,12),it);Tt.position.y=9.6,j.add(Tt);let vt=new Ft(new Pn(1.1,1.2,12),new te({color:2759184}));vt.position.y=10.8,j.add(vt),J=9.6}else if(bt===1){for(let zt=0;zt<5;zt++){let st=new Ft(new Pn(4.2-zt*.75,3.4,10),_);st.position.y=1.6+zt*2.2,j.add(st)}let Rt=90,Tt=new ve,vt=[],Ct=xr(B*77);for(let zt=0;zt<Rt;zt++){let st=Ct()*11,U=(4.1-st*.34)*.98,mt=st*2.2+Ct()*.3;vt.push(Math.cos(mt)*U,st+.4,Math.sin(mt)*U)}Tt.setAttribute("position",new Kt(vt,3));let Xt=new bs(Tt,new sr({map:n,color:Y,size:1.1,transparent:!0,depthWrite:!1,blending:be,opacity:0}));j.add(Xt),j.userData.pts=Xt;let Jt=new Ft(new ur(.9),it);Jt.position.y=12.6,j.add(Jt),J=12.6}else if(bt===2){let Rt=new Ft(new Pe(2.6,7,2.6),pt);Rt.position.y=3.5,j.add(Rt);let Tt=new Ft(new Pe(2.2,2,2.2),it);Tt.position.y=8,j.add(Tt);let vt=new Ft(new Pn(1.8,4.5,4),b);vt.rotation.y=Math.PI/4,vt.position.y=11.2,j.add(vt),J=8}else{for(let Rt=0;Rt<7;Rt++){let Tt=3+(Rt===0?8:Math.random()*5),vt=new Ft(new ur(1,0),it);vt.scale.set(.8,Tt,.8),vt.position.set(Rt?Math.cos(Rt)*2:0,Tt*.7,Rt?Math.sin(Rt)*2:0),vt.rotation.z=Rt?(Math.random()-.5)*.5:0,j.add(vt)}J=9}let Dt=new qe(new Qe({map:n,color:Y,transparent:!0,depthWrite:!1,blending:be,opacity:0,fog:!1}));Dt.scale.set(16,16,1),Dt.position.y=J,j.add(Dt);let Ot=new Ft(new Oe(.4,3.5,160,16,1,!0),new on({color:Y,transparent:!0,opacity:0,depthWrite:!1,blending:be,side:Ke,fog:!1}));return Ot.position.y=J+80,j.add(Ot),j.userData={...j.userData,em:it,halo:Dt,beam:Ot,top:J,kind:bt},j}for(let B=0;B<13;B++){let W=Se(-1.1,1.1,B/12),j=175+Math.sin(B*1.7)*35+Math.abs(W)*25,Y=Math.sin(W)*j*1.25,it=-Math.cos(W)*j-60,pt=new Ce;pt.position.set(Y,0,it);let bt=26+xr(B+9)()*14,J=w(100+B,bt,8+xr(B+3)()*7,{peak:B%4===3?8:0});G(pt,J,300+B,bt,t.low?40:90,10);let Dt=Z(B,ne[B].c);Dt.position.y=Math.max(0,J.heightAt(0,0))-.3,Dt.scale.setScalar(1.25),pt.add(Dt),i.add(pt);let Ot={group:pt,lm:Dt,lit:0,target:0,color:new kt(ne[B].c),worldTop:new I(Y,Dt.position.y+Dt.userData.top*1.25,it)};e.islands.push(Ot)}e.ignite=B=>{e.islands[B].target=1,e.islands[B].flash=1},e.update.push((B,W,j)=>{e.islands.forEach((Y,it)=>{Y.lit+=(Y.target-Y.lit)*Math.min(1,j*2.2),Y.flash=Math.max(0,(Y.flash||0)-j*.8);let pt=Y.lm.userData,bt=Y.lit,J=Y.flash,Dt=.85+.15*Math.sin(B*2+it);pt.em.emissiveIntensity=bt*4*Dt+J*6,pt.halo.material.opacity=bt*.9*Dt+J*.6,pt.halo.scale.setScalar(16+J*40),pt.beam.material.opacity=J*.1,pt.pts&&(pt.pts.material.opacity=bt,pt.pts.material.size=1.1+.3*Math.sin(B*4+it)),e.setBeacon(it,Y.worldTop,Y.color,bt*1.1+J)})});let lt=new Ce;lt.position.set(-34,0,70),i.add(lt);let O=w(999,44,9,{});G(lt,O,1999,44,t.low?70:160,16);let V=new te({color:3877407,roughness:.9}),q=new Ce;i.add(q);let nt=new Ft(new Pe(5,.5,46),V);nt.position.set(-12,1.6,40),q.add(nt);let et=new Ft(new Pe(5.1,.12,46),T);et.position.set(-12,1.9,40),q.add(et);let tt=new te({color:1709072,roughness:.5}),rt=new te({color:0,emissive:16761466,emissiveIntensity:3});e.lamps=[];for(let B=0;B<9;B++){for(let W of[-2.6,2.6]){let j=new Ft(new Oe(.25,.3,6,6),V);j.position.set(-12+W,-1,18+B*5.4),q.add(j)}if(B%2===0){let W=B%4===0?-2.4:2.4,j=new Ft(new Oe(.08,.1,4,6),tt);j.position.set(-12+W,3.8,18+B*5.4),q.add(j);let Y=new Ft(new Ai(.32,10,8),rt.clone());Y.position.set(-12+W,5.9,18+B*5.4),q.add(Y);let it=new qe(new Qe({map:n,color:16756832,transparent:!0,depthWrite:!1,blending:be,opacity:.8}));it.scale.set(5,5,1),it.position.copy(Y.position),q.add(it),e.lamps.push({bulb:Y,halo:it}),B<8&&e.setBeacon(14+Math.min(1,B/4|0),new I(-12+W,5.9,18+B*5.4),"#ffb060",.7)}}let at=new Ce;at.position.set(-12,1.9,58),q.add(at);let Mt=new Ft(new Pe(3.4,3,2.6),new te({color:7216166,roughness:.7}));Mt.position.y=1.5,at.add(Mt);let K=new Ft(new Wn(2.2,1.2),new te({color:0,emissive:16765066,emissiveIntensity:3}));K.position.set(0,1.8,-1.31),K.rotation.y=Math.PI,at.add(K);let ht=new Ft(new Pn(2.8,1.4,4),b);ht.rotation.y=Math.PI/4,ht.position.y=3.7,at.add(ht);let yt=new pr(16756848,12,34,1.8);yt.position.set(-12,6,34),i.add(yt),e.ferry=Jx(n,t),e.ferry.group.position.set(0,0,32),i.add(e.ferry.group),e.update.push((B,W,j)=>e.ferry.update(B,j)),i.add(new Fa(5929656,329487,.55));let Et=new Ba(12571391,1.1);Et.position.copy(s).multiplyScalar(-1).setY(1).multiplyScalar(100),Et.position.set(80,140,-200),i.add(Et),i.fog=new Ea(462879,.0012);let wt=t.low?3e3:9e3,Bt=new Float32Array(wt*3),Ht=new Float32Array(wt);for(let B=0;B<wt;B++)Bt[B*3]=Math.random(),Bt[B*3+1]=Math.random(),Bt[B*3+2]=Math.random(),Ht[B]=Math.random();let Lt=new ve;Lt.setAttribute("position",new we(Bt,3)),Lt.setAttribute("seed",new we(Ht,1));let Vt=new bs(Lt,new me({transparent:!0,depthWrite:!1,blending:be,uniforms:{uTime:{value:0},uCam:{value:new I},uMap:{value:n},uScale:{value:innerHeight},uWind:{value:1}},vertexShader:`attribute float seed; uniform float uTime, uScale, uWind; uniform vec3 uCam; varying float vA;
      void main(){ vec3 B = vec3(120.,80.,120.);
        vec3 p = position*B; p.y -= uTime*(2.2+seed*2.5); p.x += uTime*uWind*(1.5+seed) + sin(uTime*.7+seed*30.)*1.5; p.z += cos(uTime*.5+seed*20.)*1.2;
        p = mod(p - uCam + B*.5, B) - B*.5 + uCam;
        vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv;
        gl_PointSize = (1.+seed*2.6) * uScale / -mv.z * .13; vA = smoothstep(80.,4.,-mv.z)*(.55+.45*smoothstep(2.,14.,-mv.z)); }`,fragmentShader:"uniform sampler2D uMap; varying float vA; void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vec3(.92,.96,1.)*t.a*vA, 1.); }"}));Vt.frustumCulled=!1,i.add(Vt),e.update.push((B,W)=>{Vt.material.uniforms.uTime.value=B,Vt.material.uniforms.uCam.value.copy(W.position),Vt.material.uniforms.uScale.value=innerHeight});let N=(()=>{let B=document.createElement("canvas");B.width=B.height=256;let W=B.getContext("2d");for(let Y=0;Y<40;Y++){let it=60+Math.random()*136,pt=80+Math.random()*96,bt=30+Math.random()*60,J=W.createRadialGradient(it,pt,0,it,pt,bt);J.addColorStop(0,"rgba(255,255,255,.22)"),J.addColorStop(1,"rgba(255,255,255,0)"),W.fillStyle=J,W.fillRect(0,0,256,256)}let j=new gn(B);return j.colorSpace=pe,j})(),gt=new Ce;i.add(gt);for(let B=0;B<(t.low?40:80);B++){let W=new qe(new Qe({map:N,color:3425386,transparent:!0,depthWrite:!1,opacity:0,fog:!1})),j=70+Math.random()*90;W.position.set((Math.random()-.5)*340,j,260-Math.random()*300);let Y=80+Math.random()*120;W.scale.set(Y*1.6,Y,1),W.userData.base=.25+Math.random()*.3,gt.add(W)}e.clouds=gt,e.cloudAlpha=1,e.update.push((B,W)=>{for(let j of gt.children){let Y=j.position.distanceTo(W.position);j.material.opacity=j.userData.base*e.cloudAlpha*tn(10,70,Y),j.position.x+=Math.sin(B*.05+j.position.y)*.03}gt.visible=e.cloudAlpha>.01});let Q=t.low?2500:6e3,ft=new Float32Array(Q*3),$=new Float32Array(Q*3),xt=new Float32Array(Q*3),ut=new Float32Array(Q),S=new Float32Array(Q),y=new ve;y.setAttribute("position",new we(ft,3)),y.setAttribute("color",new we($,3)),y.setAttribute("alpha",new we(S,1));let z=new bs(y,new me({transparent:!0,depthWrite:!1,blending:be,vertexColors:!0,uniforms:{uMap:{value:n},uScale:{value:innerHeight}},vertexShader:`attribute float alpha; varying vec3 vC; varying float vA; uniform float uScale;
      void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = (1.5+alpha*2.5)*uScale/-mv.z*.55; }`,fragmentShader:"uniform sampler2D uMap; varying vec3 vC; varying float vA; void main(){ float a = texture2D(uMap, gl_PointCoord).a; gl_FragColor = vec4(vC*a*vA*1.7,1.); }"}));z.frustumCulled=!1,i.add(z);let ct=0;return e.burst=(B,W,j=500,Y=22)=>{let it=new kt(W),pt=new kt(16773824);for(let bt=0;bt<j;bt++){let J=ct;ct=(ct+1)%Q;let Dt=Math.random()*2-1,Ot=Math.random()*Li,Rt=Math.sqrt(1-Dt*Dt),Tt=Y*(.75+Math.random()*.3);ft[J*3]=B.x,ft[J*3+1]=B.y,ft[J*3+2]=B.z,xt[J*3]=Rt*Math.cos(Ot)*Tt,xt[J*3+1]=Dt*Tt,xt[J*3+2]=Rt*Math.sin(Ot)*Tt;let vt=Math.random()<.2?pt:it;$[J*3]=vt.r,$[J*3+1]=vt.g,$[J*3+2]=vt.b,ut[J]=1+Math.random()*.8,S[J]=1}},e.update.push((B,W,j)=>{for(let Y=0;Y<Q;Y++){if(ut[Y]<=0){S[Y]=0;continue}ut[Y]-=j*.55,xt[Y*3+1]-=9*j;let it=Math.pow(.25,j);xt[Y*3]*=it,xt[Y*3+1]*=it,xt[Y*3+2]*=it,ft[Y*3]+=xt[Y*3]*j,ft[Y*3+1]+=xt[Y*3+1]*j,ft[Y*3+2]+=xt[Y*3+2]*j,S[Y]=Math.max(0,ut[Y])*(.7+.3*Math.sin(B*40+Y))}y.attributes.position.needsUpdate=!0,y.attributes.alpha.needsUpdate=!0,y.attributes.color.needsUpdate=!0,z.material.uniforms.uScale.value=innerHeight}),e.tick=(B,W,j)=>{for(let Y of e.update)Y(B,W,j)},e}function Jx(i,t){let e=new Ce,n=new Ce;e.add(n);let s=new Es,r=22,a=3.8;s.moveTo(-a,r*.5),s.lineTo(-a,-r*.3),s.quadraticCurveTo(-a*.9,-r*.5,0,-r*.62),s.quadraticCurveTo(a*.9,-r*.5,a,-r*.3),s.lineTo(a,r*.5),s.lineTo(-a,r*.5);let o=new hr(s,{depth:3.2,bevelEnabled:!0,bevelSize:.25,bevelThickness:.25,bevelSegments:2,curveSegments:16});o.rotateX(-Math.PI/2),o.translate(0,-1.4,0);let l=new Ft(o,new te({color:6950684,roughness:.45,metalness:.15}));n.add(l);let c=new hr(s,{depth:.28,bevelEnabled:!1,curveSegments:16});c.rotateX(-Math.PI/2),c.scale(1.035,1,1.02),c.translate(0,1.15,0),n.add(new Ft(c,new te({color:13938522,metalness:.9,roughness:.25,emissive:3811848})));let h=new Ua(s,16);h.rotateX(-Math.PI/2),h.translate(0,1.9,0),n.add(new Ft(h,new te({color:9071178,roughness:.8})));let d=document.createElement("canvas");d.width=256,d.height=64;let f=d.getContext("2d");f.fillStyle="#efe6cf",f.fillRect(0,0,256,64);for(let $=0;$<8;$++){let xt=f.createLinearGradient(0,18,0,46);xt.addColorStop(0,"#fff3c4"),xt.addColorStop(1,"#ffae4a"),f.fillStyle=xt,f.beginPath(),f.roundRect(8+$*31,16,22,30,8),f.fill()}let p=new gn(d);p.colorSpace=pe;let u=document.createElement("canvas");u.width=256,u.height=64;let x=u.getContext("2d");x.fillStyle="#000",x.fillRect(0,0,256,64),x.drawImage(d,0,0),x.globalCompositeOperation="multiply",x.fillStyle="#000",x.globalCompositeOperation="source-over";let g=x.getImageData(0,0,256,64);for(let $=0;$<g.data.length;$+=4)g.data[$+2]<200||(g.data[$]=g.data[$+1]=g.data[$+2]=0);x.putImageData(g,0,0);let m=new gn(u);m.colorSpace=pe;let M=new te({map:p,emissive:16777215,emissiveMap:m,emissiveIntensity:.85,roughness:.6}),_=new te({color:15722191,roughness:.6}),T=($,xt,ut,S,y)=>{let z=new Ft(new Pe($,xt,ut),[M,M,_,_,M,M]);return z.position.set(0,S,y),n.add(z),z};T(6.2,2.4,11,3.1,1.5),T(4.8,2,6.5,5.3,2.2);let L=new Ft(new Pe(6.6,.25,11.6),new te({color:14674424,emissive:1317939}));L.position.set(0,4.4,1.5),n.add(L);let C=new Ft(new Pe(5.2,.25,7),L.material);C.position.set(0,6.4,2.2),n.add(C);let P=new Ft(new Oe(.9,1.1,3.6,16),new te({color:9314091,roughness:.5}));P.position.set(0,8.2,4.2),n.add(P);let H=new Ft(new Oe(.95,.95,.45,16),new te({color:13938522,metalness:.9,roughness:.25,emissive:3811848}));H.position.set(0,9.2,4.2),n.add(H);let b=new Ft(new Oe(1,.9,.4,16),new te({color:1118481}));b.position.set(0,10.1,4.2),n.add(b);let w=new Ft(new Ri(.9,.32,8,24),new te({color:1329194,roughness:.9}));w.position.set(0,5.3,-1.15),n.add(w);let G=new Ft(new Ai(.28,8,6),new te({color:12923967,emissive:4194304}));G.position.set(0,4.5,-1.3),n.add(G);let Z=new Ft(new Oe(.12,.15,9,6),new te({color:2760466}));Z.position.set(0,10.6,.2),n.add(Z);let lt=new I(0,15,.2),O=new I(0,2.3,-13.4),V=new I(0,2.3,11),q=[],nt=70,et=[16726862,3932026,16765802,16774880,6998271],tt=($,xt,ut,S)=>{for(let y=1;y<ut;y++){let z=y/ut,ct=$.clone().lerp(xt,z);ct.y-=Math.sin(z*Math.PI)*S,q.push(ct)}};tt(O,lt,nt/2,.9),tt(lt,V,nt/2,.9);for(let $=0;$<24;$++){let xt=Se(-9,10,$/23);q.push(new I(-3.95,2.5,xt),new I(3.95,2.5,xt))}let rt=new Ai(.13,6,4),at=new on({color:16777215,toneMapped:!1}),Mt=new ai(rt,at,q.length),K=new le,ht=[];q.forEach(($,xt)=>{K.makeTranslation($.x,$.y,$.z),Mt.setMatrixAt(xt,K);let ut=new kt(et[xt%et.length]).multiplyScalar(3);ht.push(ut),Mt.setColorAt(xt,ut)}),n.add(Mt);let yt=document.createElement("canvas");yt.width=512,yt.height=64;let Et=yt.getContext("2d");Et.fillStyle="#6a0f1c",Et.fillRect(0,0,512,64),Et.font='700 38px "Cinzel Decorative", Georgia, serif',Et.fillStyle="#f3dc9a",Et.textAlign="center",Et.textBaseline="middle",Et.fillText("THE MIDNIGHT FERRY",256,34);let wt=new gn(yt);wt.colorSpace=pe;for(let $ of[-1,1]){let xt=new Ft(new Wn(9,1.1),new te({map:wt,emissive:16777215,emissiveMap:wt,emissiveIntensity:.35,roughness:.5}));xt.position.set($*4.1,.1,-2),xt.rotation.y=$*Math.PI/2,n.add(xt)}let Bt=new qe(new Qe({map:i,color:16773320,transparent:!0,depthWrite:!1,blending:be,opacity:1}));Bt.scale.set(7,7,1),Bt.position.set(0,3.2,-13),n.add(Bt);let Ht=new pr(16756832,10,26,1.6);Ht.position.set(0,4,-4),n.add(Ht);let Lt=Ii([[0,"rgba(200,210,230,.5)"],[1,"rgba(200,210,230,0)"]]),Vt=[];for(let $=0;$<(t.low?18:36);$++){let xt=new qe(new Qe({map:Lt,color:9082544,transparent:!0,depthWrite:!1,opacity:0}));xt.userData.t=$/36*6,e.add(xt),Vt.push(xt)}let N=Ii([[0,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]]),gt=new Ft(new Wn(9,50),new on({map:N,color:10469631,transparent:!0,depthWrite:!1,opacity:0,blending:be}));gt.rotation.x=-Math.PI/2,gt.position.set(0,.15,30),e.add(gt);let Q={group:e,body:n,speed:0,wake:gt,bulbsMesh:Mt,bulbs:q,lit:new Float32Array(q.length).fill(1)},ft=new kt;return Q.update=($,xt)=>{n.position.y=Math.sin($*.9)*.25+.2,n.rotation.z=Math.sin($*.7)*.025,n.rotation.x=Math.sin($*.55+1)*.015,e.position.z-=Q.speed*xt,gt.material.opacity=Ue(Q.speed/10,0,1)*.6;for(let ut=0;ut<ht.length;ut++){let S=.35+.65*(.5+.5*Math.sin($*3+ut*1.7))*(Math.sin($*.8+ut*.4)>-.6?1:.2);ft.copy(ht[ut]).multiplyScalar(S*(.02+.98*Q.lit[ut])),Mt.setColorAt(ut,ft)}Mt.instanceColor.needsUpdate=!0;for(let ut of Vt){ut.userData.t+=xt;let S=ut.userData.t%6,y=S/6;ut.position.set(Math.sin(ut.userData.t*2)*.3+y*6,10.6+y*14+n.position.y,4.2+y*(8+Q.speed*2)),ut.material.opacity=Math.sin(y*Math.PI)*.45;let z=2+y*9;ut.scale.set(z,z,1)}},Q}var qt=.7894736842105263,$t=qt*4,Be=i=>440*Math.pow(2,(i-69)/12),vr={Bm:[47,54,59,62,66],G:[43,50,55,59,62],D:[38,50,54,57,62],A:[45,52,57,61,64],Em:[40,52,55,59,64],Fs:[42,54,58,61,66]},Kx=["Bm","G","D","A","Bm","G","D","Fs"],jx=["G","D","A","Bm","G","D","Em","A"],zu=["D","A","Bm","G","D","G","A","D"],Qx=[[[71,0,1],[74,1,1],[78,2,1.5],[76,3.5,.5]],[[74,0,2],[73,2,1],[71,3,1]],[[69,0,1],[73,1,1],[76,2,2]],[[74,0,1.5],[73,1.5,.5],[71,2,2]],[[67,0,1],[71,1,1],[74,2,1],[79,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[76,0,1],[74,1,1],[71,2,1],[73,3,1]],[[73,0,2],[69,2,2]]],ku=[[[62,0,.5],[62,.5,.5],[66,1,1],[69,2,2]],[[69,0,1],[73,1,1],[76,2,2]],[[74,0,1.5],[73,1.5,.5],[71,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[78,0,2],[76,2,1],[74,3,1]],[[79,0,2],[78,2,1],[76,3,1]],[[76,0,1],[78,1,1],[79,2,1],[81,3,1]],[[74,0,4],[78,0,4],[81,0,4]]],Hu=[78,83,86,79,83,86,78,81,86,76,81,85],Za=class{constructor(){this.ctx=null,this.started=!1,this.muted=!1,this.bar=0,this.nextBarTime=0,this.t0=0,this.mode="intro",this.modeBar=0,this.boardAt=null,this.listeners=[]}now(){return this.ctx?this.ctx.currentTime-this.t0:0}barTime(t){return this.t0+t*$t}on(t){this.listeners.push(t)}emit(t,e,n){for(let s of this.listeners)s(t,e-this.t0,n)}start(){if(this.started)return;let t=window.AudioContext||window.webkitAudioContext,e=this.ctx=new t({latencyHint:"playback"});this.master=e.createGain(),this.master.gain.value=0;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=3.5,n.attack.value=.01,n.release.value=.25,this.master.connect(n),n.connect(e.destination),this.master.gain.setTargetAtTime(this.muted?0:.9,e.currentTime,.6),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(4.8,2.6),this.verbIn=e.createGain(),this.verbIn.gain.value=1,this.verbIn.connect(this.verb);let s=e.createGain();s.gain.value=.55,this.verb.connect(s),s.connect(this.master),this.dry=e.createGain(),this.dry.gain.value=.8,this.dry.connect(this.master),this.noiseBuf=this.makeNoise(3),this.ambience(),this.t0=e.currentTime+.15,this.nextBarTime=this.t0,this.bar=0,this.started=!0,this.timer=setInterval(()=>this.tick(),40)}setMuted(t){this.muted=t,this.ctx&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.25)}board(){this.mode!=="board"&&(this.boardRequested=!0)}skipToHarbor(){(this.mode==="intro"||this.mode==="reveal")&&(this.skipRequested=!0)}tick(){let t=this.ctx;for(;this.nextBarTime<t.currentTime+.35;)this.scheduleBar(this.bar,this.nextBarTime),this.bar++,this.nextBarTime+=$t}scheduleBar(t,e){this.skipRequested?(this.skipRequested=!1,this.mode="harbor",this.modeBar=t):this.boardRequested&&this.mode!=="board"&&this.mode!=="roll"?(this.mode="roll",this.modeBar=t,this.boardRequested=!1):this.mode==="intro"&&t>=4?(this.mode="reveal",this.modeBar=4):this.mode==="reveal"&&t>=12?(this.mode="harbor",this.modeBar=12):this.mode==="roll"&&t>this.modeBar?(this.mode="board",this.modeBar=t):this.mode==="board"&&t>=this.modeBar+8&&(this.mode="harbor",this.modeBar=t,this.afterBoard=!0);let n=t-this.modeBar;switch(this.emit("bar",e,{bar:t,mode:this.mode,rel:n}),this.mode){case"intro":this.barIntro(n,e);break;case"reveal":this.barReveal(n,e);break;case"harbor":this.barHarbor(n,e);break;case"roll":this.barRoll(e);break;case"board":this.barBoard(n,e);break}}barIntro(t,e){let n=vr.Bm;t===0&&(this.pad(n,e,$t*4+1,.022),this.drone(35,e,$t*4.2));let s=[[78,0],[83,1],[86,2],[85,3],[83,3.5]],r=[[81,0],[79,1],[78,2],[74,3]];if(t<4)for(let[a,o]of t%2?r:s)this.celesta(a+12,e+o*qt,.05),this.bell(a,e+o*qt,.025);t===1&&this.choir([59,62,66],e,$t*3,.5),t===3&&this.swell(e+$t*.4,$t*.6,.12)}barReveal(t,e){let n=Kx[t%8],s=vr[n];if(this.pad(s,e,$t+.6,.03),this.bass(s[0]-12<28?s[0]:s[0]-12,e,$t),t<4)for(let r=0;r<3;r++){let a=t*3+r,o=e+r*$t/3;this.bell(Hu[a],o,.16),this.bell(Hu[a]-12,o,.05),this.emit("ignite",o,{island:a})}if(t===0&&this.boom(e,.45),t>=2&&this.choir(s.slice(2),e,$t,t>=4?.9:.5),t>=4){for(let r=0;r<8;r++)this.string(s[0]+12+(r%2?7:0),e+r*qt/2,qt*.45,r%4===0?.05:.035);this.timp(Be(s[0]-12<28?s[0]+12:s[0]),e,t===4?1:.55),t===4&&(this.cymbal(e,.5),this.emit("title",e,{})),this.arp(s,e,.03)}t===7&&(this.swell(e,$t,.16),this.roll(e+$t/2,$t/2,.4))}barHarbor(t,e){if(this.game&&this.duck>0){this.duck--;return}let n=t%8,s=jx[n],r=vr[s];this.pad(r,e,$t+.6,.022),this.bass(r[0],e,$t*.95),t===0&&!this.afterBoard&&!this.game&&(this.horn(e),this.boom(e,.9),this.cymbal(e,.35),this.emit("harbor",e,{}));for(let[a,o,l]of Qx[n])this.celesta(a+12,e+o*qt,.07),(t>=8||this.afterBoard||this.game)&&this.flute(a,e+o*qt,l*qt*.95,.05),this.game&&this.gameLevel>=3&&this.brass(a-12,e+o*qt,l*qt*.9,.045);if(this.game){let a=this.gameLevel;if(a>=1){for(let o=0;o<8;o++)this.bass(r[0]+(o%2?12:0),e+o*qt/2,qt*.42);this.timp(Be(r[0]<40?r[0]+12:r[0]),e,.5),this.timp(Be(r[0]<40?r[0]+12:r[0]),e+qt*2,.35)}if(a>=2)for(let o=0;o<8;o++)this.string(r[1]+12+(o%2?7:0),e+o*qt/2,qt*.4,o%4===0?.045:.03);a>=3&&(this.cymbal(e,.22),this.choir(r.slice(1,4),e,$t,.8))}for(let a=0;a<8;a++)this.sleigh(e+a*qt/2,a%2?.05:.025);n%2===0&&this.choir(r.slice(2),e,$t*2,.35),this.arp(r,e,.02)}barRoll(t){this.roll(t,$t,.9),this.swell(t,$t,.22),this.choir([62,66,69],t,$t,.7),this.emit("roll",t,{})}barBoard(t,e){let n=zu[t%8],s=vr[n];t===0&&(this.boom(e,1.2),this.cymbal(e,.7),this.emit("fanfare",e,{})),this.pad(s,e,$t+.6,.035),this.bass(s[0],e,$t),this.choir(s.slice(1),e,$t,1);for(let[r,a,o]of ku[t%8])this.brass(r,e+a*qt,o*qt*.92,.07),this.brass(r-12,e+a*qt,o*qt*.92,.04);this.timp(Be(s[0]+12>52?s[0]:s[0]+12),e,.9),this.timp(Be(s[0]+12>52?s[0]:s[0]+12),e+qt*2,.6);for(let r=0;r<8;r++)this.string(s[1]+(r%2?12:0),e+r*qt/2,qt*.4,.04);for(let r=0;r<8;r++)this.sleigh(e+r*qt/2,.045);this.arp(s,e,.03),t%2===0&&this.emit("burst",e,{n:t}),t===7&&this.cymbal(e+qt*3,.4)}out(t,e=.4,n=1){let s=this.ctx.createGain();s.gain.value=n,t.connect(s),s.connect(this.dry);let r=this.ctx.createGain();r.gain.value=e,t.connect(r),r.connect(this.verbIn)}env(t,e,n,s,r,a){t.gain.setValueAtTime(0,e),t.gain.linearRampToValueAtTime(s,e+n),t.gain.setValueAtTime(s,e+n+r),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r+a)}osc(t,e,n,s){let r=this.ctx.createOscillator();return r.type=t,r.frequency.value=e,r.start(n),r.stop(s),r}pad(t,e,n,s){let r=this.ctx,a=r.createBiquadFilter();a.type="lowpass",a.frequency.value=700,a.Q.value=.6,a.frequency.setValueAtTime(500,e),a.frequency.linearRampToValueAtTime(1300,e+n*.5),a.frequency.linearRampToValueAtTime(700,e+n);let o=r.createGain();this.env(o,e,1.1,s,Math.max(.1,n-2.2),1.6),a.connect(o),this.out(o,.8,.7);for(let l of t)for(let c of[-7,0,7]){let h=this.osc("sawtooth",Be(l),e,e+n+1.8);h.detune.value=c,h.connect(a)}}drone(t,e,n){let s=this.ctx.createGain();this.env(s,e,2.5,.06,n-4,2.5);let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=220,r.connect(s),this.out(s,.3,1);for(let a of[0,12])this.osc("sawtooth",Be(t+a),e,e+n+1).connect(r)}choir(t,e,n,s){let r=this.ctx,a=r.createGain();this.env(a,e,Math.min(1.4,n*.4),.022*s,Math.max(.05,n-1.6),1.4),this.out(a,1.2,.4);let o=[[650,1],[1080,.5],[2650,.25]],l=r.createGain();l.gain.value=1;for(let[d,f]of o){let p=r.createBiquadFilter();p.type="bandpass",p.frequency.value=d,p.Q.value=9;let u=r.createGain();u.gain.value=f*6,l.connect(p),p.connect(u),u.connect(a)}let c=this.osc("sine",5.2,e,e+n+2),h=r.createGain();h.gain.value=9,c.connect(h);for(let d of t)for(let f of[-9,4,11]){let p=this.osc("sawtooth",Be(d),e,e+n+1.6);p.detune.value=f,h.connect(p.detune),p.connect(l)}}bell(t,e,n){let s=this.ctx,r=Be(t),a=s.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(n,e+.004),a.gain.exponentialRampToValueAtTime(1e-4,e+4.2),this.out(a,1.1,.8);let o=this.osc("sine",r,e,e+4.3),l=this.osc("sine",r*3.5,e,e+4.3),c=s.createGain();c.gain.setValueAtTime(r*2.2,e),c.gain.exponentialRampToValueAtTime(r*.05,e+2.5),l.connect(c),c.connect(o.frequency),o.connect(a);let h=this.osc("sine",r*2.756,e,e+2),d=s.createGain();d.gain.setValueAtTime(n*.35,e),d.gain.exponentialRampToValueAtTime(1e-4,e+1.8),h.connect(d),this.out(d,1,.6)}celesta(t,e,n){let s=this.ctx,r=Be(t),a=s.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(n,e+.003),a.gain.exponentialRampToValueAtTime(1e-4,e+1.6),this.out(a,.9,.8),this.osc("sine",r,e,e+1.7).connect(a);let o=this.osc("sine",r*4,e,e+.5),l=s.createGain();l.gain.setValueAtTime(n*.5,e),l.gain.exponentialRampToValueAtTime(1e-4,e+.35),o.connect(l),this.out(l,.6,.6)}flute(t,e,n,s){let r=this.ctx,a=Be(t),o=r.createGain();this.env(o,e,.09,s,Math.max(.02,n-.2),.35),this.out(o,.9,.7);let l=this.osc("triangle",a,e,e+n+.5),c=this.osc("sine",a*2,e,e+n+.5),h=r.createGain();h.gain.value=.25;let d=this.osc("sine",5.5,e,e+n+.5),f=r.createGain();f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(a*.008,e+.4),d.connect(f),f.connect(l.frequency),l.connect(o),c.connect(h),h.connect(o);let p=this.noise(e,n+.3),u=r.createBiquadFilter();u.type="bandpass",u.frequency.value=a*2,u.Q.value=3;let x=r.createGain();x.gain.value=.15,p.connect(u),u.connect(x),x.connect(o)}brass(t,e,n,s){let r=this.ctx,a=Be(t),o=r.createBiquadFilter();o.type="lowpass",o.Q.value=2,o.frequency.setValueAtTime(a*1.2,e),o.frequency.exponentialRampToValueAtTime(a*7,e+.12),o.frequency.exponentialRampToValueAtTime(a*3.5,e+n);let l=r.createGain();this.env(l,e,.05,s,Math.max(.02,n-.1),.3),o.connect(l),this.out(l,.7,.9);for(let c of[-6,5]){let h=this.osc("sawtooth",a,e,e+n+.4);h.detune.value=c,h.connect(o)}}string(t,e,n,s){let r=this.ctx,a=r.createBiquadFilter();a.type="lowpass",a.frequency.value=1800;let o=r.createGain();this.env(o,e,.02,s,n*.5,.18),a.connect(o),this.out(o,.5,.8);for(let l of[-8,8]){let c=this.osc("sawtooth",Be(t),e,e+n+.3);c.detune.value=l,c.connect(a)}}bass(t,e,n){let s=this.ctx,r=s.createBiquadFilter();r.type="lowpass",r.frequency.value=300;let a=s.createGain();this.env(a,e,.08,.09,n-.4,.5),r.connect(a),this.out(a,.15,1),this.osc("sawtooth",Be(t),e,e+n+.6).connect(r),this.osc("sine",Be(t-12),e,e+n+.6).connect(a)}arp(t,e,n){let s=[2,3,4,3,2,3,4,3];for(let r=0;r<8;r++)this.celesta(t[s[r]]+24,e+r*qt/2,n*(r%2?.6:1))}timp(t,e,n){let s=this.ctx,r=this.osc("sine",t*1.6,e,e+2),a=s.createGain();r.frequency.setValueAtTime(t*1.6,e),r.frequency.exponentialRampToValueAtTime(t,e+.08),a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.32*n,e+.005),a.gain.exponentialRampToValueAtTime(1e-4,e+1.8),r.connect(a),this.out(a,.5,1);let o=this.noise(e,.2),l=s.createBiquadFilter();l.type="lowpass",l.frequency.value=600;let c=s.createGain();c.gain.setValueAtTime(.25*n,e),c.gain.exponentialRampToValueAtTime(1e-4,e+.18),o.connect(l),l.connect(c),this.out(c,.4,1)}boom(t,e){let n=this.ctx,s=this.osc("sine",70,t,t+3),r=n.createGain();s.frequency.setValueAtTime(90,t),s.frequency.exponentialRampToValueAtTime(32,t+1.2),r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.5*e,t+.01),r.gain.exponentialRampToValueAtTime(1e-4,t+2.8),s.connect(r),this.out(r,.6,1)}cymbal(t,e){let n=this.ctx,s=this.noise(t,4),r=n.createBiquadFilter();r.type="highpass",r.frequency.value=5e3;let a=n.createGain();a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(.16*e,t+.01),a.gain.exponentialRampToValueAtTime(1e-4,t+3.6),s.connect(r),r.connect(a),this.out(a,.9,.8)}swell(t,e,n){let s=this.ctx,r=this.noise(t,e+.1),a=s.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(2e3,t),a.frequency.exponentialRampToValueAtTime(8e3,t+e);let o=s.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(n,t+e),o.gain.linearRampToValueAtTime(0,t+e+.05),r.connect(a),a.connect(o),this.out(o,.6,.8)}roll(t,e,n){let s=this.ctx,r=Math.floor(e/(qt/8));for(let a=0;a<r;a++){let o=t+a*qt/8,l=this.noise(o,.06),c=s.createBiquadFilter();c.type="bandpass",c.frequency.value=1800,c.Q.value=.8;let h=s.createGain(),d=n*.09*(.3+.7*a/r);h.gain.setValueAtTime(d,o),h.gain.exponentialRampToValueAtTime(1e-4,o+.05),l.connect(c),c.connect(h),this.out(h,.4,1)}}sleigh(t,e){let n=this.ctx;for(let s=0;s<3;s++){let r=t+s*.018,a=this.noise(r,.12),o=n.createBiquadFilter();o.type="bandpass",o.frequency.value=7e3+s*900,o.Q.value=6;let l=n.createGain();l.gain.setValueAtTime(e*(1-s*.25),r),l.gain.exponentialRampToValueAtTime(1e-4,r+.1),a.connect(o),o.connect(l),this.out(l,.3,1)}}horn(t){let e=this.ctx;for(let[n,s]of[[0,1.9],[2.3,1.2]]){let r=t+n,a=e.createBiquadFilter();a.type="lowpass",a.Q.value=3,a.frequency.setValueAtTime(150,r),a.frequency.linearRampToValueAtTime(520,r+.25),a.frequency.linearRampToValueAtTime(380,r+s);let o=e.createGain();this.env(o,r,.15,.16,s-.3,.5),a.connect(o),this.out(o,1.1,.9);for(let l of[87.31,130.81,174.6]){let c=this.osc("sawtooth",l,r,r+s+.6);c.detune.value=Math.random()*10-5,c.connect(a)}}}ambience(){let t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0,n.start(e);let s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=500,s.Q.value=.7;let r=this.osc("sine",.07,e,e+36e3),a=t.createGain();a.gain.value=300,r.connect(a),a.connect(s.frequency);let o=t.createGain();o.gain.value=.022,n.connect(s),s.connect(o),this.out(o,.5,1);let l=t.createBufferSource();l.buffer=this.noiseBuf,l.loop=!0,l.playbackRate.value=.7,l.start(e);let c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=380;let h=t.createGain();h.gain.value=.02;let d=this.osc("sine",.11,e,e+36e3),f=t.createGain();f.gain.value=.018,d.connect(f),f.connect(h.gain),l.connect(c),c.connect(h),this.out(h,.3,1)}sparkle(){if(!this.ctx)return;let t=this.ctx.currentTime;[88,93,95,100].forEach((e,n)=>this.celesta(e,t+n*.05,.05))}chime(){if(!this.ctx)return;let t=this.ctx.currentTime;this.bell(86,t,.12),this.bell(90,t+.12,.1),this.bell(93,t+.24,.1)}pop(t=84){if(!this.ctx)return;let e=this.ctx.currentTime+Math.random()*.03;this.celesta(t,e,.045)}crackle(t=.5){if(!this.ctx)return;let e=this.ctx,n=e.currentTime,s=this.osc("sine",60,n,n+1),r=e.createGain();s.frequency.exponentialRampToValueAtTime(28,n+.6),r.gain.setValueAtTime(.25*t,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.9),s.connect(r),this.out(r,.9,.7);for(let a=0;a<14;a++){let o=n+.25+Math.random()*.9,l=this.noise(o,.03),c=e.createBiquadFilter();c.type="highpass",c.frequency.value=3e3;let h=e.createGain();h.gain.setValueAtTime(.06*t,o),h.gain.exponentialRampToValueAtTime(1e-4,o+.03),l.connect(c),c.connect(h),this.out(h,.7,.6)}}setGame(t,e=1){this.game=t,this.gameLevel=e,t||(this.duck=0)}stinger(){if(!this.ctx)return;let t=this.ctx.currentTime;this.roll(t,qt*1.5,.7),this.swell(t,qt*1.5,.16),this.boom(t+qt*1.5,.8),this.cymbal(t+qt*1.5,.45),[62,69,74,78].forEach((e,n)=>this.bell(e+12,t+qt*1.5+n*.07,.07))}whoosh(){if(!this.ctx)return;let t=this.ctx.currentTime;this.swell(t,.45,.2),this.celesta(93,t+.45,.06),this.celesta(98,t+.5,.05)}impact(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;this.boom(e,.5*t),this.cymbal(e,.25*t)}tier(t){if(!this.ctx)return;let e=this.ctx.currentTime,n=[74,78,81,86][Math.min(3,t)];[0,4,7,12].forEach((s,r)=>{this.bell(n+s,e+r*.06,.09),this.brass(n+s-12,e+r*.06,.5,.05)}),this.cymbal(e+.2,.35)}fanfareNow(){if(!this.ctx)return;let t=this.ctx.currentTime+.05;this.duck=4;for(let e=0;e<4;e++){let n=t+e*$t,s=vr[zu[e]];e===0&&(this.boom(n,1.1),this.cymbal(n,.7)),this.pad(s,n,$t+.6,.035),this.bass(s[0],n,$t),this.choir(s.slice(1),n,$t,1);for(let[r,a,o]of ku[e])this.brass(r,n+a*qt,o*qt*.92,.08),this.brass(r-12,n+a*qt,o*qt*.92,.045),this.bell(r+12,n+a*qt,.03);this.timp(Be(s[0]+12>52?s[0]:s[0]+12),n,.9),this.timp(Be(s[0]+12>52?s[0]:s[0]+12),n+qt*2,.6);for(let r=0;r<8;r++)this.string(s[1]+(r%2?12:0),n+r*qt/2,qt*.4,.045),this.sleigh(n+r*qt/2,.045)}return $t}note(t,e=.07,n=!1){if(!this.ctx)return;let s=this.ctx.currentTime;n?this.bell(t,s,e):this.celesta(t,s,e)}thud(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;this.timp(58,e,.7*t),this.sleigh(e+.02,.05*t)}splash(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime,n=this.noise(e,1.2),s=t.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(2400,e),s.frequency.exponentialRampToValueAtTime(300,e+1);let r=t.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.22,e+.03),r.gain.exponentialRampToValueAtTime(1e-4,e+1.1),n.connect(s),s.connect(r),this.out(r,.6,1)}fizz(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime,n=this.osc("triangle",620,e,e+.4),s=t.createGain();n.frequency.exponentialRampToValueAtTime(180,e+.35),s.gain.setValueAtTime(.05,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.35),n.connect(s),this.out(s,.5,.8)}triumph(){if(!this.ctx)return;let t=this.ctx.currentTime;[74,78,81,86].forEach((e,n)=>this.bell(e,t+n*.09,.11)),this.cymbal(t+.3,.5),this.choir([62,66,69,74],t,3,1.2)}horn1(){this.ctx&&this.horn(this.ctx.currentTime)}noise(t,e){let n=this.ctx.createBufferSource();return n.buffer=this.noiseBuf,n.start(t,Math.random()*2),n.stop(t+e),n}makeNoise(t){let e=this.ctx,n=e.createBuffer(1,e.sampleRate*t,e.sampleRate),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;return n}impulse(t,e){let n=this.ctx,s=n.sampleRate*t,r=n.createBuffer(2,s,n.sampleRate);for(let a=0;a<2;a++){let o=r.getChannelData(a);for(let l=0;l<s;l++){let c=l/s;o[l]=(Math.random()*2-1)*Math.pow(1-c,e)*(l<400?l/400:1)}}return r}};function tv(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Wu=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],Vu=["Still Tide","Silver Tide","Rising Tide","Spring Tide","Neap Tide","Black Tide"],Gu=[["Crimson","#8e1f2b","#d0404c"],["Crimson","#8e1f2b","#d0404c"],["Crimson","#8e1f2b","#d0404c"],["Midnight","#1d3a6b","#4a74c0"],["Holly","#2f5b3a","#5a9a66"],["Gold","#a8842e","#f3dc9a"]],ev=["#bfe6ff","#ffd27a","#ff9f5a","#ff5a7a","#9fffe8","#7dff9a","#ffb36b","#7affd2","#a9c8ff","#ff7ae0","#ff6a3a","#fff1a8"],Di=333;function Ja(i){let t=tv(i*7919+13),e=Vu[Math.floor(t()*Vu.length)],n=Gu[Math.floor(t()*Gu.length)],s=i===1||i%33===0,r=t(),a=Math.floor(t()*12);return{tide:e,wax:n,foil:s,moon:r,harbor:a,R:t}}function uc(i,t={}){let{tide:e,wax:n,foil:s,moon:r,harbor:a,R:o}=Ja(i||1),l=t.stamped||[],c=420,h=760,d=20,f="t"+(i||0)+Math.floor(Math.random()*1e6),p=i?String(i).padStart(3,"0"):"???",u=s?"#07060a":"#0d1331",x=s?"#1a1420":"#18215a",g=s?"#f6e3a6":"#d4af5a",m=s?"#b8933f":"#8a6a2a",M=s?"#15121c":"#ece0c4",_=s?"#221d2c":"#d8c7a0",T=s?"#f3dc9a":"#2a1f12",L="'Cinzel Decorative','Cinzel',Georgia,serif",C="'IM Fell English','Cormorant Garamond',Georgia,serif",P=d+16,H=d+76,b=c-2*P,w=300;return`<svg class="ticket-svg" viewBox="0 0 ${c} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Christmas Islands Ferry Ticket number ${p}">
<defs>
  <linearGradient id="${f}gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${x}"/><stop offset="1" stop-color="${u}"/></linearGradient>
  <linearGradient id="${f}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m}"/><stop offset=".45" stop-color="${g}"/><stop offset=".52" stop-color="#fff6d8"/><stop offset=".6" stop-color="${g}"/><stop offset="1" stop-color="${m}"/>
    <animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1 0;-1 0" dur="7s" repeatCount="indefinite"/></linearGradient>
  <linearGradient id="${f}parch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${M}"/><stop offset="1" stop-color="${_}"/></linearGradient>
  <radialGradient id="${f}wax" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="${n[2]}"/><stop offset=".65" stop-color="${n[1]}"/><stop offset="1" stop-color="#1a0508"/></radialGradient>
  <radialGradient id="${f}glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d6" stop-opacity=".95"/><stop offset="1" stop-color="#fff6d6" stop-opacity="0"/></radialGradient>
  <filter id="${f}grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${(i||1)%97}"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .08"/></feComponentTransfer></filter>
  <filter id="${f}emb"><feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="b"/><feSpecularLighting in="b" surfaceScale="4" specularConstant=".9" specularExponent="18" lighting-color="#fff"><fePointLight x="-60" y="-80" z="120"/></feSpecularLighting><feComposite in2="SourceAlpha" operator="in" result="sp"/><feComposite in="SourceGraphic" in2="sp" operator="arithmetic" k1="0" k2="1" k3=".6" k4="0"/></filter>
  <clipPath id="${f}in"><rect x="${P}" y="${H}" width="${b}" height="${w}" rx="6"/></clipPath>
  <mask id="${f}punch"><rect width="${c}" height="${h}" fill="#fff"/><circle cx="0" cy="${h-d-70}" r="10" fill="#000"/><circle cx="${c}" cy="${h-d-70}" r="10" fill="#000"/></mask>
</defs>
<g mask="url(#${f}punch)">
<rect width="${c}" height="${h}" rx="16" fill="url(#${f}gb)"/>
<rect width="${c}" height="${h}" rx="16" filter="url(#${f}grain)"/>
<rect x="${d}" y="${d}" width="${c-2*d}" height="${h-2*d}" rx="9" fill="none" stroke="url(#${f}gold)" stroke-width="2.2"/>
<rect x="${d+6}" y="${d+6}" width="${c-2*d-12}" height="${h-2*d-12}" rx="6" fill="none" stroke="${g}" stroke-width=".5" opacity=".7"/>
${nv(o,c,h,d,g)}
<text x="${c/2}" y="${d+38}" text-anchor="middle" font-family="${L}" font-weight="900" font-size="20" letter-spacing="4" fill="url(#${f}gold)">CHRISTMAS ISLANDS</text>
<text x="${c/2}" y="${d+59}" text-anchor="middle" font-family="${C}" font-style="italic" font-size="11.5" letter-spacing="3" fill="${g}" opacity=".9">THE MIDNIGHT FERRY \xB7 LIFETIME PASSAGE</text>
<rect x="${P}" y="${H}" width="${b}" height="${w}" rx="6" fill="url(#${f}parch)" stroke="${g}" stroke-width="1"/>
<g clip-path="url(#${f}in)">
  <rect x="${P}" y="${H}" width="${b}" height="${w}" filter="url(#${f}grain)"/>
  ${iv(o,c,H,a,T,g,f)}
  ${sv(r,c-P-30,H+28,T,M)}
  ${rv(o,P,b,H+232,T,f)}
  ${av(P,b,H+236,T)}
  ${ov(o,P,b,H+236,T)}
</g>
<text x="${c/2}" y="${H+w+24}" text-anchor="middle" font-family="${C}" font-size="10.5" letter-spacing="2.4" fill="${g}">ADMIT THE BEARER TO EVERY ISLAND</text>
<text x="${c/2}" y="${H+w+39}" text-anchor="middle" font-family="${C}" font-style="italic" font-size="10.5" letter-spacing="2" fill="${g}" opacity=".75">now and hereafter \xB7 ${e}</text>
${lv(c,H+w+52,l,g,T,C,s)}
<g transform="translate(${c-d-52} ${h-d-128})"><g class="ti-seal">
  <circle r="30" fill="url(#${f}wax)" filter="url(#${f}emb)"/>
  <circle r="23" fill="none" stroke="${n[2]}" stroke-width=".8" opacity=".7"/>
  ${cv(n[2])}
  <text y="5" text-anchor="middle" font-family="${L}" font-weight="900" font-size="14" fill="${n[2]}">CI</text></g></g>
<line x1="${d+10}" y1="${h-d-70}" x2="${c-d-10}" y2="${h-d-70}" stroke="${g}" stroke-width="1" stroke-dasharray="2 6" opacity=".8"/>
<text x="${d+22}" y="${h-d-30}" font-family="${L}" font-weight="700" font-size="26" letter-spacing="3" fill="url(#${f}gold)">\u2116 ${p}</text>
<text x="${d+24}" y="${h-d-14}" font-family="${C}" font-size="9.5" letter-spacing="3" fill="${g}" opacity=".75">OF ${Di} \xB7 ROBINHOOD CHAIN</text>
<text x="${c-d-22}" y="${h-d-38}" text-anchor="end" font-family="${C}" font-size="10" letter-spacing="3" fill="${g}">${s?"GILDED FOIL":n[0].toUpperCase()+" SEAL"}</text>
<text x="${c-d-22}" y="${h-d-22}" text-anchor="end" font-family="${C}" font-style="italic" font-size="10" letter-spacing="1" fill="${g}" opacity=".7">keep this stub \xB7 it never expires</text>
</g></svg>`}function nv(i,t,e,n,s){let r=`<g fill="none" stroke="${s}" stroke-width=".45" opacity=".55">`,a=5+Math.floor(i()*4),o=3+i()*3;for(let l=0;l<3;l++){let c="",h=7+l*2.4,d=i()*6.28;for(let f=0;f<=360;f+=4){let p=f*Math.PI/180,u=h+o*Math.sin(a*p+d);c+=(f?"L":"M")+(n+13+u*Math.cos(p)).toFixed(1)+" "+(n+13+u*Math.sin(p)).toFixed(1)}c+="Z";for(let[f,p]of[[0,0],[t-2*(n+13),0],[0,e-2*(n+13)],[t-2*(n+13),e-2*(n+13)]])r+=`<path d="${c}" transform="translate(${f} ${p})"/>`}for(let l=0;l<2;l++){let c=l?t-n-10:n+10;for(let h=0;h<3;h++){let d="",f=.08+h*.015,p=i()*6;for(let u=n+74;u<=e-n-80;u+=5)d+=(u>n+74?"L":"M")+(c+Math.sin(u*f+p)*3.2*(h%2?1:-1)).toFixed(1)+" "+u;r+=`<path d="${d}"/>`}}return r+"</g>"}function hc(i,t,e,n){let s="";for(let r=0;r<8;r++){let a=r*Math.PI/4-Math.PI/2,o=r%2?n:e;s+=(r?"L":"M")+(i+Math.cos(a)*o).toFixed(1)+" "+(t+Math.sin(a)*o).toFixed(1)}return s+"Z"}function iv(i,t,e,n,s,r,a){let o=t/2,l=e+110,c=[];for(let d=0;d<12;d++){let f=d/12*Math.PI*2-Math.PI/2+(i()-.5)*.3,p=56+i()*40;c.push([o+Math.cos(f)*p*1.3,l+Math.sin(f)*p*.72])}let h=`<g stroke="${s}" stroke-width=".5" opacity=".35" fill="none">`;for(let d=0;d<12;d++){let f=c[d],p=c[(d+1)%12];h+=`<line x1="${f[0].toFixed(1)}" y1="${f[1].toFixed(1)}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}"/>`}h+=`</g><circle cx="${o}" cy="${l}" r="92" fill="none" stroke="${s}" stroke-width=".5" opacity=".3"/><circle cx="${o}" cy="${l}" r="87" fill="none" stroke="${s}" stroke-width=".35" opacity=".3" stroke-dasharray="1 4">
    <animateTransform attributeName="transform" type="rotate" from="0 ${o} ${l}" to="360 ${o} ${l}" dur="120s" repeatCount="indefinite"/></circle>`,h+=`<g opacity=".4" stroke="${s}" stroke-width=".5" fill="none">`;for(let d=0;d<16;d++){let f=d*Math.PI/8,p=d%4===0?14:d%2?6:9;h+=`<line x1="${o}" y1="${l}" x2="${(o+Math.cos(f)*p).toFixed(1)}" y2="${(l+Math.sin(f)*p).toFixed(1)}"/>`}h+="</g>";for(let d=0;d<12;d++){let[f,p]=c[d],u=d===n,x=u?5.5:2.2+i()*1.4,g=(2+i()*4).toFixed(1),m=(i()*3).toFixed(1);u&&(h+=`<circle cx="${f.toFixed(1)}" cy="${p.toFixed(1)}" r="24" fill="url(#${a}glow)"><animate attributeName="r" values="18;28;18" dur="3.2s" repeatCount="indefinite"/></circle>`),h+=`<path d="${hc(f,p,x,x*.4)}" fill="${u?r:s}" ${u?`stroke="${s}" stroke-width=".4"`:""}><animate attributeName="opacity" values="1;.35;1" dur="${g}s" begin="${m}s" repeatCount="indefinite"/></path>`,h+=`<text x="${(f+7).toFixed(1)}" y="${(p+3).toFixed(1)}" font-family="Georgia,serif" font-size="7.5" fill="${s}" opacity=".6">${Wu[d]}</text>`}return h}function sv(i,t,e,n,s){let a=Math.cos(i*Math.PI*2),o=a>0?1:0,l=Math.abs(a)*11;return`<g opacity=".8"><circle cx="${t}" cy="${e}" r="11" fill="${n}"/><path d="M${t} ${e-11} A11 11 0 0 ${o} ${t} ${e+11} A${l.toFixed(2)} 11 0 0 ${o?0:1} ${t} ${e-11}Z" fill="${s}"/><circle cx="${t}" cy="${e}" r="11" fill="none" stroke="${n}" stroke-width=".6"/></g>`}function rv(i,t,e,n,s,r){let a="";for(let o=0;o<4;o++){let l=t+30+i()*(e-60),c=28+i()*46,h=6+Math.floor(i()*4),d=`M${(l-c/2).toFixed(1)} ${n}`;for(let p=1;p<h;p++)d+=` L${(l-c/2+c/h*p).toFixed(1)} ${(n-(3+i()*14*Math.sin(p/h*Math.PI))).toFixed(1)}`;d+=` L${(l+c/2).toFixed(1)} ${n}Z`;let f=l+(i()-.5)*c*.4;a+=`<path d="${d}" fill="${s}" opacity="${(.55+o*.1).toFixed(2)}"/><circle cx="${f.toFixed(1)}" cy="${n-10}" r="7" fill="url(#${r}glow)"><animate attributeName="opacity" values=".9;.4;.9" dur="${(2+i()*2).toFixed(1)}s" repeatCount="indefinite"/></circle><circle cx="${f.toFixed(1)}" cy="${n-10}" r="1.2" fill="#fff6d6"/>`}return a}function av(i,t,e,n){let s=`<g fill="${n}"><path d="M-14 0 L14 0 L10 5 L-11 5Z"/><rect x="-8" y="-5" width="13" height="5"/><rect x="-5" y="-8" width="7" height="3"/><rect x="1" y="-13" width="2.6" height="6"/>
    <circle cx="-5" cy="-2.5" r=".8" fill="#ffcf6a"/><circle cx="-2" cy="-2.5" r=".8" fill="#ffcf6a"/><circle cx="1" cy="-2.5" r=".8" fill="#ffcf6a"/>
    <circle r="2" cx="4" cy="-16" opacity=".25"><animate attributeName="cy" values="-15;-24" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".35;0" dur="2s" repeatCount="indefinite"/></circle></g>`;return`<g><animateTransform attributeName="transform" type="translate" values="${i-30} ${e-1};${i+t+30} ${e-1}" dur="26s" repeatCount="indefinite"/>
    <g><animateTransform attributeName="transform" type="rotate" values="-3;3;-3" dur="3s" repeatCount="indefinite"/>${s}</g></g>`}function ov(i,t,e,n,s){let r=`<g fill="none" stroke="${s}" stroke-width=".6">`,a=.05+i()*.02;for(let o=0;o<8;o++){let l="",c=1.6+o*.35,h=i()*6,d=n+4+o*7;for(let u=t-60;u<=t+e+60;u+=3)l+=(u>t-60?"L":"M")+u+" "+(d+Math.sin(u*a+h+o*.6)*c).toFixed(1);let f=(5+o*1.3).toFixed(1),p=(2*Math.PI/a).toFixed(1);r+=`<path d="${l}" opacity="${(1-o/8*.6).toFixed(2)}"><animateTransform attributeName="transform" type="translate" values="0 0;${o%2?"":"-"}${p} 0" dur="${f}s" repeatCount="indefinite"/></path>`}return r+"</g>"}function lv(i,t,e,n,s,r,a){let o=`<g font-family="${r}">`,l=11.5,c=27.5,h=i/2-c*5.5;for(let f=0;f<12;f++){let p=h+f*c,u=f===0||e.includes(f-1),x=f===0?n:ev[f-1];o+=`<g transform="translate(${p.toFixed(1)} ${t+14})">`,o+=u?`<circle r="${l}" fill="${x}" opacity=".18"/><circle r="${l}" fill="none" stroke="${x}" stroke-width="1.4"/><circle r="${l-3}" fill="none" stroke="${x}" stroke-width=".5" stroke-dasharray="1 2"/>`:`<circle r="${l}" fill="none" stroke="${n}" stroke-width=".6" stroke-dasharray="2 2.5" opacity=".7"/>`,o+=f===0?`<path d="${hc(0,0,5.5,2.2)}" fill="${n}"/>`:`<text y="3" text-anchor="middle" font-size="8" fill="${u?x:n}" opacity="${u?1:.8}">${Wu[f-1]}</text>`,o+=`<text y="${l+9}" text-anchor="middle" font-size="5.6" letter-spacing=".5" fill="${n}" opacity=".6">${13+f}\xB7XII</text></g>`}let d=t+50;o+=`<text x="${i/2-100}" y="${d+4}" text-anchor="end" font-size="8.5" letter-spacing="2" fill="${n}" opacity=".8">NYE</text>`;for(let f=0;f<3;f++)o+=`<g transform="translate(${i/2-84+f*24} ${d})"><circle r="8" fill="none" stroke="${n}" stroke-width=".6" stroke-dasharray="2 2" opacity=".7"/><path d="${hc(0,0,3.6,1.5)}" fill="${n}" opacity=".7"><animate attributeName="opacity" values=".8;.25;.8" dur="${2+f*.7}s" repeatCount="indefinite"/></path></g>`;return o+=`<text x="${i/2-12}" y="${d+4}" font-size="7.6" letter-spacing="1.6" fill="${n}" opacity=".8">\xB7 EVERY ISLAND TO COME</text>`,o+=`<g transform="translate(${i/2+150} ${d})"><circle r="8" fill="none" stroke="${n}" stroke-width=".8"/><path d="M-3.5 0H3.5M0 -3.5V3.5" stroke="${n}" stroke-width="1"/></g>`,o+"</g>"}function cv(i){let t=`<g stroke="${i}" stroke-width=".7" opacity=".8">`;for(let e=0;e<12;e++){let n=e*Math.PI/6;t+=`<line x1="${(Math.cos(n)*17).toFixed(1)}" y1="${(Math.sin(n)*17).toFixed(1)}" x2="${(Math.cos(n)*21).toFixed(1)}" y2="${(Math.sin(n)*21).toFixed(1)}"/>`}return t+"</g>"}var Xu=`
.tk{position:relative;width:100%;aspect-ratio:420/760;perspective:1400px}
.tk-tilt{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .15s ease-out;will-change:transform}
.tk-tilt .ticket-svg{width:100%;height:100%;display:block;border-radius:16px;filter:drop-shadow(0 30px 50px rgba(0,0,0,.7)) drop-shadow(0 0 30px rgba(212,175,90,.18))}
.tk-holo{position:absolute;inset:0;border-radius:16px;pointer-events:none;mix-blend-mode:overlay;opacity:.5;
  background:linear-gradient(115deg,transparent 20%,rgba(255,120,200,.35) 36%,rgba(120,220,255,.4) 46%,rgba(140,255,170,.35) 54%,rgba(255,230,140,.4) 62%,transparent 78%),
    repeating-linear-gradient(55deg,rgba(255,255,255,.05) 0 2px,transparent 2px 6px);
  background-size:260% 260%,100% 100%;background-position:var(--hx,50%) var(--hy,50%),0 0;transform:translateZ(1px)}
.tk.foil .tk-holo{opacity:.75;mix-blend-mode:color-dodge;filter:saturate(.8) brightness(.6)}
.tk-glare{position:absolute;inset:0;border-radius:16px;pointer-events:none;mix-blend-mode:screen;transform:translateZ(2px);
  background:radial-gradient(circle at var(--gx,50%) var(--gy,30%),rgba(255,248,225,.35),rgba(255,248,225,0) 45%)}
.tk-sweep{position:absolute;inset:0;border-radius:16px;overflow:hidden;pointer-events:none;transform:translateZ(3px)}
.tk-sweep::after{content:"";position:absolute;top:-20%;bottom:-20%;width:30%;left:-40%;background:linear-gradient(100deg,transparent,rgba(255,250,230,.45),transparent);mix-blend-mode:overlay;animation:tkSweep 6.5s ease-in-out infinite}
@keyframes tkSweep{0%,62%{left:-40%}100%{left:130%}}
.tk canvas.tk-glint{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform:translateZ(4px)}
.ti-seal{transform-box:fill-box;transform-origin:center;animation:tiSeal 1s cubic-bezier(.2,.9,.3,1.25) both .4s}
@keyframes tiSeal{0%{transform:scale(2.6) rotate(-16deg);opacity:0}60%{transform:scale(.93) rotate(3deg);opacity:1}100%{transform:scale(1) rotate(0)}}
`;function Ui(i,t,e={}){i.innerHTML="";let n=Ja(t||1),s=document.createElement("div");s.className="tk"+(n.foil?" foil":""),s.innerHTML=`<div class="tk-tilt">${uc(t,e)}<div class="tk-holo"></div><div class="tk-glare"></div><div class="tk-sweep"></div><canvas class="tk-glint"></canvas></div>`,i.appendChild(s);let r=s.querySelector(".tk-tilt"),a=s.querySelector("canvas"),o=a.getContext("2d"),l=0,c=0,h=0,d=0,f=!0,p=[],u=(m,M)=>{r.style.transform=`rotateY(${m*16}deg) rotateX(${-M*13}deg)`,s.style.setProperty("--hx",50+m*70+"%"),s.style.setProperty("--hy",50+M*70+"%"),s.style.setProperty("--gx",50+m*50+"%"),s.style.setProperty("--gy",30+M*50+"%")},x=m=>{let M=s.getBoundingClientRect(),_=m.touches?m.touches[0]:m;l=((_.clientX-M.left)/M.width-.5)*2,c=((_.clientY-M.top)/M.height-.5)*2,l=Math.max(-1.2,Math.min(1.2,l)),c=Math.max(-1.2,Math.min(1.2,c)),h=performance.now(),u(l,c)};(e.tiltTarget||window).addEventListener("pointermove",x);let g=m=>{if(!f)return;if(d=requestAnimationFrame(g),performance.now()-h>1600){let L=m/1e3;u(Math.sin(L*.5)*.45,Math.cos(L*.37)*.3)}let M=a.clientWidth,_=a.clientHeight,T=Math.min(2,devicePixelRatio||1);a.width!==Math.round(M*T)&&(a.width=Math.round(M*T),a.height=Math.round(_*T)),o.setTransform(T,0,0,T,0,0),o.clearRect(0,0,M,_),Math.random()<(n.foil?.35:.18)&&p.push({x:Math.random()*M,y:Math.random()*_,life:0,s:3+Math.random()*7}),p=p.filter(L=>L.life<1);for(let L of p){L.life+=.025;let C=Math.sin(L.life*Math.PI),P=L.s*C;o.globalAlpha=C*.9,o.strokeStyle="#fff6dc",o.lineWidth=1,o.beginPath(),o.moveTo(L.x-P,L.y),o.lineTo(L.x+P,L.y),o.moveTo(L.x,L.y-P),o.lineTo(L.x,L.y+P),o.stroke(),o.fillStyle="#fff",o.beginPath(),o.arc(L.x,L.y,Math.max(0,1.1*C),0,6.28),o.fill()}o.globalAlpha=1};return d=requestAnimationFrame(g),{el:s,destroy(){f=!1,cancelAnimationFrame(d),(e.tiltTarget||window).removeEventListener("pointermove",x)}}}var $u={chainId:4663,chainName:"Robinhood Chain",rpc:"https://rpc.mainnet.chain.robinhood.com",explorer:"https://robinhoodchain.blockscout.com",ticket:null,fromBlock:0,priceUsd:15,max:333},Ne={...$u};async function qu(){try{let i=await fetch("config.json",{cache:"no-store"});i.ok&&(Ne={...$u,...await i.json()})}catch{}return Ne}var ja={price:"0xa035b1fe",totalSupply:"0x18160ddd",board:"0x28ed6e3f",balanceOf:"0x70a08231",paused:"0x5c975abb"},hv="0x9dcc55c1af5d7ad8552ce05a7bc39c3cd3a3d1bcc1d0f12b1e213d677c0cf5ca",Qa=i=>"0x"+BigInt(i).toString(16),uv=i=>i.replace(/^0x/,"").padStart(64,"0");async function Yu(i,t){let n=await(await fetch(Ne.rpc,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:i,params:t})})).json();if(n.error)throw new Error(n.error.message);return n.result}var dc=i=>Yu("eth_call",[{to:Ne.ticket,data:i},"latest"]);function Zu(){return!!Ne.ticket}async function Ju(){if(!Ne.ticket)return null;let[i,t,e]=await Promise.all([dc(ja.price),dc(ja.totalSupply),dc(ja.paused).catch(()=>"0x0")]);return{priceWei:BigInt(i),supply:Number(BigInt(t)),paused:BigInt(e||"0x0")===1n}}async function Ku(){try{let t=await(await fetch("https://api.coinbase.com/v2/prices/ETH-USD/spot")).json();return parseFloat(t.data.amount)}catch{return null}}var ju=i=>{let t=Number(i)/1e18;return t>=.1?t.toFixed(3):t.toFixed(5)},Ka=null,Qu=[];typeof window<"u"&&(window.addEventListener("eip6963:announceProvider",i=>Qu.push(i.detail)),window.dispatchEvent(new Event("eip6963:requestProvider")));function fc(){if(Ka)return Ka;let i=Qu[0];return Ka=i?i.provider:window.ethereum||null,Ka}async function td(){let i=fc();if(!i)throw new Error("No wallet found. Open christmasislands.co in the MetaMask, Coinbase Wallet or Robinhood Wallet browser, or install a wallet extension.");let t=await i.request({method:"eth_requestAccounts"});if(!t||!t[0])throw new Error("The wallet did not share an account.");return await dv(),t[0]}async function dv(){let i=fc(),t=Qa(Ne.chainId);if(await i.request({method:"eth_chainId"})!==t)try{await i.request({method:"wallet_switchEthereumChain",params:[{chainId:t}]})}catch(n){if(n&&(n.code===4902||/unrecognized|not added|unknown chain/i.test(n.message||"")))await i.request({method:"wallet_addEthereumChain",params:[{chainId:t,chainName:Ne.chainName,nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:[Ne.rpc],blockExplorerUrls:[Ne.explorer]}]});else throw new Error("Switch your wallet to "+Ne.chainName+" to board.")}}async function ed(i,t,e){let n=fc(),s={from:i,to:Ne.ticket,data:ja.board+uv(Qa(t)),value:Qa(e*BigInt(t))},r;try{r=await n.request({method:"eth_estimateGas",params:[s]})}catch{throw new Error("The ferry would refuse this ticket: it may be sold out, paused, or the wallet is short of ETH on "+Ne.chainName+".")}return s.gas=Qa(Math.ceil(Number(BigInt(r))*1.25)),n.request({method:"eth_sendTransaction",params:[s]})}async function nd(i){for(let t=0;t<120;t++){let e=await Yu("eth_getTransactionReceipt",[i]).catch(()=>null);if(e){if(e.status!=="0x1")throw new Error("The transaction failed on chain.");return e.logs.filter(n=>n.topics[0]===hv&&n.address.toLowerCase()===Ne.ticket.toLowerCase()).map(n=>Number(BigInt(n.topics[1])))}await new Promise(n=>setTimeout(n,1500))}throw new Error("Still waiting for the chain. Your ticket will appear in your wallet once the transaction confirms.")}var ci=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],Ni=864e5,Ln=i=>Date.UTC(2026,11,ne[i].d,5),mc={get(i,t){try{let e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}},set(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}},to=()=>{let i=mc.get("ci-log",{});return i.isl=i.isl||{},i};function sd(){let i=to();i.harbor=!0,mc.set("ci-log",i)}var rd=i=>new Date(i-5*36e5).toISOString().slice(0,10);function gc(){let i=to(),t=rd(Date.now());i.days=Array.isArray(i.days)?i.days:[],i.days.includes(t)||(i.days.push(t),i.days=i.days.slice(-60),mc.set("ci-log",i))}function pv(){let i=to().days||[],t=0,e=Date.now();for(;i.includes(rd(e));)t++,e-=Ni;return t}var pc=i=>{let t=Math.floor(i/Ni),e=Math.floor(i%Ni/36e5),n=Math.floor(i%36e5/6e4),s=Math.floor(i%6e4/1e3);return t?`${t}d ${e}h ${n}m`:`${e}h ${String(n).padStart(2,"0")}m ${String(s).padStart(2,"0")}s`},Ps=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function mv(){let i=n=>String(n).padStart(2,"0"),t=n=>`${n.getUTCFullYear()}${i(n.getUTCMonth()+1)}${i(n.getUTCDate())}T${i(n.getUTCHours())}${i(n.getUTCMinutes())}00Z`;return["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Christmas Islands//Voyage//EN","CALSCALE:GREGORIAN",...ci.map((n,s)=>{let r=new Date(Ln(s)),a=new Date(Ln(s)+30*6e4);return["BEGIN:VEVENT",`UID:ci-island-${s+1}@christmasislands.co`,`DTSTAMP:${t(new Date)}`,`DTSTART:${t(r)}`,`DTEND:${t(a)}`,`SUMMARY:Christmas Islands \xB7 Island ${n} surfaces: ${ne[s].n}`,"DESCRIPTION:Play it and mint its piece within 24 hours. https://christmasislands.co","URL:https://christmasislands.co","BEGIN:VALARM","TRIGGER:-PT10M","ACTION:DISPLAY",`DESCRIPTION:Island ${n} surfaces in 10 minutes`,"END:VALARM","END:VEVENT"].join(`\r
`)}),"END:VCALENDAR"].join(`\r
`)}function gv(){let i=URL.createObjectURL(new Blob([mv()],{type:"text/calendar"})),t=document.createElement("a");t.href=i,t.download="christmas-islands-voyage.ics",document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(i),4e3)}function id(i=Date.now()){let t=ci.findIndex((n,s)=>i>=Ln(s)&&i<Ln(s)+Ni),e=ci.findIndex((n,s)=>i<Ln(s));return{open:t,next:e}}function eo(i,{compact:t=!1}={}){gc(),i.classList.add("vlog"),i.classList.toggle("compact",t);let e=()=>{let r=to(),a=Date.now(),{open:o,next:l}=id(a),c=pv(),h=(r.harbor?1:0)+ci.filter((x,g)=>r.isl[g+1]).length,d=(x,g,m,M)=>`<li class="${g}" style="--c:${x===0?"#ffd27a":ne[x-1].c}" title="${Ps(m)}"><b>${x===0?"\u2726":ci[x-1]}</b>${t?"":`<small>${Ps(M)}</small>`}</li>`,f=[d(0,r.harbor?"got":"open","Harbor Day \xB7 the Ferry Ticket",r.harbor?"Earned":"Play now")].concat(ci.map((x,g)=>{let m=r.isl[g+1],M=a>=Ln(g),_=!1;return d(g+1,m?"got":M?"open":_?"past":"lock",`${x} \xB7 ${ne[g].n}`,m?"Made":M?"Open now":_?"Sail any time":`Dec ${ne[g].d}`)})).join(""),p;o>=0?p=`<p class="vl-k">Open tonight \xB7 mint window closes in <span class="vl-t">${pc(Ln(o)+Ni-a)}</span></p><h4>${ci[o]} \xB7 ${Ps(ne[o].n)}</h4><p class="vl-l">${Ps(ne[o].l)}</p>`:l>=0?p=`<p class="vl-k">${l===0?"The first island surfaces":"Next to surface"} in <span class="vl-t">${pc(Ln(l)-a)}</span> \xB7 midnight ET</p><h4>${ci[l]} \xB7 ${Ps(ne[l].n)}</h4><p class="vl-l">${Ps(ne[l].l)}</p>`:p=`<p class="vl-k">Every island has surfaced</p><h4>New Year's Eve is next</h4><p class="vl-l">Three experiences for passengers as the year turns.</p>`,i.innerHTML=`<div class="vl-head"><div class="vl-next">${p}</div>
      <div class="vl-stats"><div><small>Collected</small><b>${h}<i>/13</i></b></div><div><small>Nights aboard</small><b>${c}<i>${c===1?" night":" in a row"}</i></b></div></div></div>
      <ol class="vl-slots">${f}</ol>
      ${t?"":'<div class="vl-row"><button class="btn-ghost vl-remind">Remind me each midnight</button><span class="vl-note">Adds all twelve island openings to your calendar. Progress is saved on this device.</span></div>'}`;let u=i.querySelector(".vl-remind");u&&(u.onclick=gv)};e();let s=setInterval(()=>{let r=i.querySelector(".vl-t"),{open:a,next:o}=id();if(!r)return;let l=Date.now(),c=a>=0?Ln(a)+Ni:o>=0?Ln(o):0;c&&(c<=l?e():r.textContent=pc(c-l))},1e3);return addEventListener("storage",r=>{r.key==="ci-log"&&e()}),{redraw:e,destroy(){clearInterval(s)}}}var ad=`
.vlog{--c:#ffd27a;color:var(--ivory,#efe6cf)}
.vlog .vl-head{display:flex;justify-content:space-between;gap:24px;align-items:flex-end;flex-wrap:wrap}
.vlog .vl-k{font-family:'Cinzel',serif;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:rgba(243,220,154,.8);margin:0 0 6px}
.vlog .vl-t{color:#fff4d6;font-variant-numeric:tabular-nums;letter-spacing:.12em}
.vlog h4{font-family:'Cinzel Decorative',serif;color:var(--gold2,#f3dc9a);font-size:clamp(20px,2.4vw,28px);margin:0 0 6px;line-height:1.1}
.vlog .vl-l{margin:0;color:rgba(239,230,207,.8);font-size:14px;line-height:1.5;max-width:46ch}
.vlog .vl-stats{display:flex;gap:22px;font-family:'Cinzel',serif}
.vlog .vl-stats div{display:flex;flex-direction:column}
.vlog .vl-stats small{font-size:10px;letter-spacing:.28em;text-transform:uppercase;color:rgba(243,220,154,.7)}
.vlog .vl-stats b{font-size:28px;color:#fff4d6}.vlog .vl-stats i{font-style:normal;font-size:12px;color:rgba(239,230,207,.6);margin-left:3px}
.vlog .vl-slots{list-style:none;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:8px;margin:18px 0 0;padding:0}
.vlog .vl-slots li{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0}
.vlog .vl-slots b{width:100%;max-width:52px;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;font-family:'Cinzel',serif;font-size:12px;border:1px dashed rgba(212,175,90,.35);color:rgba(243,220,154,.4);background:rgba(6,9,24,.45)}
.vlog .vl-slots small{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:rgba(239,230,207,.55);text-align:center;white-space:nowrap}
.vlog .vl-slots li.got b{border:1px solid #fff2c4;color:#3a1c06;background:radial-gradient(circle,#fff6da,var(--c) 60%,rgba(0,0,0,.2));box-shadow:0 0 18px color-mix(in srgb,var(--c) 70%,transparent)}
.vlog .vl-slots li.open b{border:1px solid var(--c);color:var(--c);animation:vlpulse 1.8s ease-in-out infinite}
.vlog .vl-slots li.open small{color:var(--c)}
.vlog .vl-slots li.past b{border-style:solid;color:rgba(243,220,154,.7)}
@keyframes vlpulse{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--c) 60%,transparent)}50%{box-shadow:0 0 0 7px transparent}}
.vlog .vl-row{display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-top:20px}
.vlog .vl-note{font-size:12px;color:rgba(239,230,207,.6)}
.vlog.compact{margin:4px 0 18px;padding:14px 16px;border-radius:14px;background:rgba(6,9,24,.4);border:1px solid rgba(212,175,90,.2)}
.vlog.compact h4{font-size:18px}.vlog.compact .vl-l{font-size:13px}.vlog.compact .vl-stats b{font-size:20px}
.vlog.compact .vl-slots{gap:4px;margin-top:12px}.vlog.compact .vl-slots b{font-size:9px}
@media (max-width:600px){.vlog .vl-slots{grid-template-columns:repeat(6,minmax(0,1fr))}.vlog.compact .vl-slots{grid-template-columns:repeat(12,minmax(0,1fr))}.vlog .vl-head{gap:12px}}
`;var hi=[74,76,78,81,83,86,88,90,93,95,98,100],xc=["\u2726","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"],od=[[0,"Deckhand"],[2400,"Bosun"],[4200,"First Mate"],[6e3,"Captain"]],xv=i=>{let t=od[0][1];for(let[e,n]of od)i>=e&&(t=n);return t},ce=(i,t,e)=>new I(i,t,e),ld=i=>1-Math.exp(-i);function cd({W:i,scene:t,camera:e,score:n,Q:s,bloom:r,nextNumber:a,onClaim:o,onExit:l}){let c=v=>document.querySelector(v),h=c("#game"),d=matchMedia("(pointer: coarse)").matches,f=Ii([[0,"rgba(255,255,255,1)"],[.15,"rgba(255,255,255,.7)"],[.45,"rgba(255,255,255,.15)"],[1,"rgba(255,255,255,0)"]]),p={pos:ce(16,6.5,62),look:ce(-6,5,14)},u=null,x=i.ferry,g=ce(0,0,32),m=(v,E,R)=>x.body.localToWorld(ce(v,E,R)),M={el:c("#g-score"),combo:c("#g-combo"),bar:c("#g-bar")};function _(){M.el.textContent=u.score.toLocaleString()}function T(v){M.combo.textContent=v||"",M.combo.classList.toggle("on",!!v)}function L(v){M.bar.style.width=(Ue(v,0,1)*100).toFixed(1)+"%"}let C=v=>{let E=v.clone().project(e);return{x:(E.x*.5+.5)*innerWidth,y:(-E.y*.5+.5)*innerHeight,z:E.z}};function P(v,E,R,D=""){let F=document.createElement("div");F.className="g-pop "+D,F.textContent=R,F.style.left=v+"px",F.style.top=E+"px",c("#g-pops").appendChild(F),setTimeout(()=>F.remove(),1100)}function H(v){let E=c("#g-hint");E.textContent=v||"",E.classList.toggle("on",!!v)}function b(v,E,R){u.score+=v,_(),M.el.classList.remove("bump"),M.el.offsetWidth,M.el.classList.add("bump"),E&&P(E.x,E.y,R||`+${v}`)}let w=r?r.strength:0,G=e.fov,Z={shake:0,slow:0,bloom:0,fov:0};function lt(v){Z.shake=Math.max(Z.shake,v)}function O(v){Z.slow=Math.max(Z.slow,v)}function V(v=.6,E=2){Z.bloom=Math.max(Z.bloom,v*.55),Z.fov=Math.max(Z.fov,E)}function q(v="255,226,160",E=.35){let R=c("#g-flash");R.style.setProperty("--fc",v),R.style.setProperty("--fa",E),R.classList.remove("go"),R.offsetWidth,R.classList.add("go")}function nt(v,E,R="#ffd27a",D=1){let F=document.createElement("i");F.className="g-wave",F.style.left=v+"px",F.style.top=E+"px",F.style.setProperty("--wc",R),F.style.setProperty("--ws",D),c("#g-pops").appendChild(F),setTimeout(()=>F.remove(),800)}function et(v,E,R=""){let D=c("#g-tier");D.className="",D.innerHTML=`<b>${v}</b>${E?`<span>${E}</span>`:""}`,D.offsetWidth,D.className=R+" go"}let tt=c("#g-confetti"),rt=tt.getContext("2d"),at=[],Mt=["#f3dc9a","#d4af5a","#fff4d6","#b3122e","#1f7a4a","#7fd0ff","#ff7ae0"];function K(v,E,R=60,D=1){for(let F=0;F<R;F++){let k=-Math.PI/2+(Math.random()-.5)*2.2,ot=(220+Math.random()*520)*D;at.push({x:v,y:E,vx:Math.cos(k)*ot,vy:Math.sin(k)*ot,r:Math.random()*6,vr:(Math.random()-.5)*14,w:5+Math.random()*6,h:3+Math.random()*5,c:Mt[F%Mt.length],life:2.4+Math.random()*1.6})}}function ht(v){let E=Math.min(2,devicePixelRatio||1),R=innerWidth,D=innerHeight;tt.width!==R*E&&(tt.width=R*E,tt.height=D*E),rt.setTransform(E,0,0,E,0,0),rt.clearRect(0,0,R,D);for(let F=at.length-1;F>=0;F--){let k=at[F];if(k.life-=v,k.life<=0||k.y>D+40){at.splice(F,1);continue}k.vy+=900*v,k.vx*=1-v*1.6,k.vy*=1-v*1.1,k.x+=k.vx*v+Math.sin(k.life*6+F)*30*v,k.y+=k.vy*v,k.r+=k.vr*v,rt.save(),rt.translate(k.x,k.y),rt.rotate(k.r),rt.scale(1,Math.cos(k.life*9+F)),rt.globalAlpha=Math.min(1,k.life),rt.fillStyle=k.c,rt.fillRect(-k.w/2,-k.h/2,k.w,k.h),rt.restore()}}function yt(v){document.body.classList.toggle("g-cine",v)}function Et(v){n.setGame(!0,Ue(v,1,3))}let wt=[[5,"Kindled",2],[10,"Blazing",3],[15,"Radiant",4],[20,"Starfire",5]],Bt=x.bulbs.length,Ht=Bt-48,Lt=Ht/2|0,Vt=[[Ht,Ht+16],[Ht+16,Ht+32],[Ht+32,Bt],[0,Lt>>1],[Lt>>1,Lt],[Lt,Lt+(Lt>>1)],[Lt+(Lt>>1),Ht]];function N(v){if(v<5)return i.lamps[4-v].bulb.position.clone();let[E,R]=Vt[v-5],D=x.bulbs[E+R>>1];return m(D.x,D.y,D.z)}function gt(v,E){if(v<5){let R=i.lamps[4-v];R.bulb.material.emissiveIntensity=3*E,R.halo.material.opacity=.8*E}else{let[R,D]=Vt[v-5];for(let F=R;F<D;F++)x.lit[F]=Ue(E*1.6-(F-R)/(D-R)*.6,0,1)}}function Q(v){i.setBeacon(14,i.lamps[1].bulb.position,"#ffb060",.7*v),i.setBeacon(15,i.lamps[3].bulb.position,"#ffb060",.7*v)}function ft(v){for(let E=0;E<12;E++)gt(E,v);Q(v)}let $=v=>new Qe({map:f,color:v,fog:!1,transparent:!0,depthWrite:!1,blending:be,opacity:0}),xt=(()=>{let v=document.createElement("canvas");v.width=v.height=128;let E=v.getContext("2d");E.translate(64,64);for(let[D,F,k]of[[0,3,1],[Math.PI/4,1.6,.5]])for(let ot=0;ot<2;ot++){E.save(),E.rotate(D+ot*Math.PI/2);let X=E.createLinearGradient(-64,0,64,0);X.addColorStop(0,"rgba(255,255,255,0)"),X.addColorStop(.5,`rgba(255,255,255,${k})`),X.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=X,E.fillRect(-64,-F/2,128,F),E.restore()}let R=new gn(v);return R.colorSpace=pe,R})(),ut=[];for(let v=0;v<16;v++){let E=new qe($(16761962));E.visible=!1,t.add(E);let R=new qe($(16777215));R.scale.set(.42,.42,1),E.add(R);let D=new qe(new Qe({map:xt,color:16773312,transparent:!0,depthWrite:!1,blending:be,opacity:0}));D.scale.set(1.5,1.5,1),E.add(D),ut.push({s:E,core:R,fl:D,alive:!1})}let S=[],y=[];for(let v=0;v<(s.low?40:90);v++){let E=new qe($(16761962));E.visible=!1,t.add(E),y.push({s:E,life:0})}let z=0;function ct(v,E,R=1.1){let D=y[z++%y.length];D.s.position.copy(v).add(ce((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3)),D.s.material.color.set(E),D.life=1,D.size=R,D.s.visible=!0}function B(v){for(let E of y){if(!E.s.visible)continue;if(E.life-=v*2.2,E.life<=0){E.s.visible=!1;continue}E.s.material.opacity=E.life*.8;let R=E.size*(.4+E.life*.8);E.s.scale.set(R,R,1),E.s.position.y-=v*.6}}let W={eyebrow:"Act I \xB7 Light the Harbor",title:"The harbor has gone dark",text:"Sparks are falling from the lighthouse. Tap them before they fade, and each one flies home to relight a lamp or a strand of the ferry\u2019s lights. Two gold sparks light a lamp. A blue comet lights one on its own. Keep the chain alive for a bigger combo.",go:"Catch the first spark",shot:()=>({pos:ce(17,6.8,63),look:ce(-5,6.5,22)}),enter(){u.lv=new Array(12).fill(0),u.spawnT=.3,u.combo=0,u.caught=0,u.t1=0,u.lit=0;for(let v of ut)v.alive=!1,v.s.visible=!1},spawn(){let v=ut.find(R=>!R.alive&&!R.flying);if(!v)return;let E=Math.random()<.14&&u.t1>6;v.alive=!0,v.comet=E,v.age=0,v.life=E?4.2:6.8-Math.min(2.2,u.t1*.03),v.pos=ce(Se(-15,9,Math.random()),Se(12,17,Math.random()),Se(24,52,Math.random())),v.vel=E?ce((Math.random()<.5?-1:1)*5.5,-1.1,(Math.random()-.5)*2):ce((Math.random()-.5)*.8,-Se(.7,1.3,Math.random()),(Math.random()-.5)*.8),v.seed=Math.random()*10,v.s.material.color.set(E?6273279:16754736),v.fl.material.color.set(E?14217471:16773312),v.s.visible=!0},update(v,E){u.t1+=E;let R=Se(1.3,2.4,Ue(u.t1/45,0,1)),D=ut.filter(F=>F.alive).length;u.spawnT-=E,u.spawnT<=0&&D<9&&(this.spawn(),u.spawnT=1/R*Se(.6,1.4,Math.random()));for(let F of ut){if(!F.alive)continue;F.age+=E,F.pos.addScaledVector(F.vel,E),F.pos.x+=Math.sin(v*1.7+F.seed)*E*.9;let k=tn(0,.5,F.age)*(1-tn(F.life-1.2,F.life,F.age)),ot=.8+.2*Math.sin(v*13+F.seed*7);F.s.position.copy(F.pos);let X=(F.comet?4.6:3.6)*(1+.15*Math.sin(v*6+F.seed));if(F.s.scale.set(X,X,1),F.s.material.opacity=k*ot,F.core.material.opacity=k,F.fl.material.opacity=k*ot,F.fl.material.rotation=v*(F.comet?2.5:.8)+F.seed,F.age>=F.life){if(F.alive=!1,F.s.visible=!1,u.combo>=3){let Nt=C(F.pos);P(Nt.x,Nt.y,"chain lost","miss"),n.fizz(),q("120,150,255",.18),Et(1)}u.combo=0,T()}}for(let F=S.length-1;F>=0;F--){let k=S[F];k.u+=E/.7;let ot=tn(0,1,k.u),X=N(k.light),Nt=k.from.clone().lerp(X,.5);Nt.y+=5;let Pt=k.from.clone().lerp(Nt,ot),Gt=Nt.lerp(X,ot);k.p.s.position.copy(Pt.lerp(Gt,ot));let se=1.4+Math.sin(ot*Math.PI)*1.5;k.p.s.scale.set(se,se,1),ct(k.p.s.position,k.p.comet?8374527:16757834),ct(k.p.s.position,16773320,.7),k.u>=1&&(S.splice(F,1),k.p.flying=!1,k.p.s.visible=!1,this.arrive(k.light,k.amount))}for(let F=0;F<12;F++)gt(F,u.lv[F]/2*(u.lv[F]>=2?.92+.08*Math.sin(v*2+F):1));if(Q(u.lit/12),L(u.lv.reduce((F,k)=>F+k,0)/24),u.t1>75&&!u.autoLit){u.autoLit=!0,H("The lighthouse keeper lends a hand\u2026");for(let F=0;F<12;F++)u.lv[F]<2&&setTimeout(()=>this.arrive(F,2,!0),F*160)}},target(){return u.lv.findIndex((E,R)=>E+u.pending[R]<2)},arrive(v,E,R){if(v<0)return;u.pending[v]=Math.max(0,u.pending[v]-E);let D=u.lv[v];if(u.lv[v]=Math.min(2,u.lv[v]+E),D<2&&u.lv[v]>=2){u.lit++;let F=N(v);i.burst(F,v<5?"#ffc46a":ne[v*5%11].c,s.low?40:90,6),n.note(hi[Math.min(hi.length-1,u.lit-1)],.1,!0);{let k=C(F);nt(k.x,k.y,v<5?"#ffc46a":ne[v*5%11].c,1.3)}if(V(.5,1.2),lt(.12),!R){let k=C(F);P(k.x,k.y-30,u.lit===12?"The harbor is lit":v<5?"Lamp lit":"Lights on","big"),b(100,null)}u.lit===12&&(q("255,220,150",.5),V(1.2,4),lt(.5),K(innerWidth/2,innerHeight*.55,s.low?70:140,1.1))}},tap(v,E){let R=null,D=d?70:52;for(let Pt of ut){if(!Pt.alive)continue;let Gt=C(Pt.pos),se=Math.hypot(Gt.x-v,Gt.y-E);se<D&&(D=se,R=Pt)}if(!R)return;R.alive=!1,R.flying=!0,u.combo++,u.caught++;let F=Math.min(5,1+Math.floor(u.combo/5)),k=R.comet?2:1,ot=this.target(),X=C(R.pos);b((R.comet?30:10)*F,X,`+${(R.comet?30:10)*F}`),T(F>1?`chain ${u.combo} \xB7 \xD7${F}`:u.combo>1?`chain ${u.combo}`:""),n.note(hi[Math.min(hi.length-1,(u.combo-1)%12)],R.comet?.09:.06),R.comet?(n.sparkle(),q("140,200,255",.22),O(.07),V(.7,2),lt(.18)):V(.25,.6),nt(X.x,X.y,R.comet?"#7fc8ff":"#ffc46a",R.comet?1.4:.8);for(let Pt=0;Pt<4;Pt++)ct(R.pos,R.comet?8374527:16757834,1.6);let Nt=wt.find(Pt=>Pt[0]===u.combo);if(Nt&&(et(Nt[1],`chain ${u.combo} \xB7 \xD7${Nt[2]}`,"tier"),n.tier(wt.indexOf(Nt)),q("255,214,140",.3),V(1,3),lt(.25),Et(1+Math.min(2,wt.indexOf(Nt)+1)),K(X.x,X.y,s.low?30:60,.7)),ot<0){R.flying=!1,R.s.visible=!1;return}u.pending[ot]+=k,S.push({p:R,from:R.pos.clone(),light:ot,amount:k,u:0})},done(){return u.lit>=12},exit(){for(let v of ut)v.alive=!1,v.flying=!1,v.s.visible=!1;S.length=0,ft(1),T()},summary:()=>`${u.caught} sparks caught`},j=2.1,Y={z:-8.5,y:1.9},it=1.9,pt=1.45,bt=3.6,J=[[11735598,15979130],[1006132,16181192],[15260864,11735598],[1851279,15979130],[13936192,7999266],[5905262,15255402]],Dt=new Pe(it,pt,it),Ot=new Pe(it*1.02,pt*1.02,.26),Rt=new Pe(.26,pt*1.02,it*1.02),Tt=new Ri(.32,.11,6,14);function vt(v){let[E,R]=J[v%J.length],D=new Ce,F=new te({color:E,roughness:.55,emissive:E,emissiveIntensity:.06}),k=new te({color:R,roughness:.3,metalness:.6,emissive:R,emissiveIntensity:.12});D.add(new Ft(Dt,F),new Ft(Ot,k),new Ft(Rt,k));for(let ot of[-1,1]){let X=new Ft(Tt,k);X.position.set(ot*.26,pt/2+.22,0),X.rotation.set(0,Math.PI/2,ot*.6),D.add(X)}return D}let Ct=new Ce;x.body.add(Ct),Ct.visible=!1;let Xt=new te({color:13480570,roughness:.8}),Jt=new Ft(new Oe(.045,.045,1,5),Xt);Ct.add(Jt);let zt=new Ft(new Ri(.22,.06,6,12,Math.PI*1.4),new te({color:13938522,metalness:.9,roughness:.3}));Ct.add(zt);let st=new Ft(new Da(.7,.95,32),new on({color:16769946,transparent:!0,opacity:0,depthWrite:!1,blending:be,side:Ke}));st.rotation.x=-Math.PI/2,Ct.add(st);let U={eyebrow:"Act II \xB7 Load the Ferry",title:"The cargo is swinging aboard",text:"Gifts for all twelve islands hang from the harbor crane. Tap to drop each crate onto the foredeck. Land it dead centre for a Perfect and the streak multiplies. Lose four crates to the sea and the deckhands take over.",go:"Start loading",shot:()=>{let v=u&&u.stack?u.stack.length*pt:0;return{pos:m(21,8.5+v*.7,Y.z-1.5),look:m(j,5.6+v*.78,Y.z-.5)}},enter(){u.stack=[],u.lives=4,u.held=null,u.falling=null,u.giftN=0,u.perfect=0,u.t2=0,u.best=0,Ct.visible=!0,c("#g-lives").classList.add("on"),this.lives(),this.next()},lives(){c("#g-lives").textContent="\u2764".repeat(u.lives)+"\u2661".repeat(4-u.lives)},topY(){return Y.y+u.stack.length*pt},topZ(){return u.stack.length?u.stack[u.stack.length-1].position.z:Y.z},next(){let v=vt(u.giftN++);x.body.add(v),u.held=v,u.phase0=Math.random()*6,u.swingT=0,u.amp=Se(1.7,2.9,Ue(u.stack.length/8,0,1)),u.w=Se(1.45,2.5,Ue(u.stack.length/9,0,1))},update(v,E){u.t2+=E;let R=this.topY()+pt*.5+bt+2.2,D=Y.z;if(u.held){u.swingT+=E;let k=Math.sin(u.swingT*u.w+u.phase0)*u.amp;u.held.position.set(j,R-bt,D+k),u.held.rotation.x=-k*.06;let ot=R-bt+pt*.5+.5,X=bt+10,Nt=Math.hypot(X,k);Jt.position.set(j,ot+X/2,D+k/2),Jt.scale.y=Nt,Jt.rotation.x=Math.atan2(-k,X),zt.position.set(j,R-bt+pt*.5+.35,D+k)}st.position.set(j,this.topY()+.04,this.topZ()),st.material.opacity=.22+.12*Math.sin(v*4);let F=u.falling;F&&(F.v-=30*E,F.g.position.y+=F.v*E,F.g.position.z+=F.vz*E,F.g.rotation.x+=F.spin*E,!F.miss&&F.g.position.y-pt/2<=this.topY()?this.land(F):F.miss&&F.g.position.y<-3?(x.body.remove(F.g),u.falling=null,this.after()):F.miss&&!F.splashed&&F.g.position.y<.4&&(F.splashed=!0,n.splash(),i.burst(F.g.getWorldPosition(ce(0,0,0)),"#cfe6ff",s.low?40:80,5)));for(let k of u.stack)if(k.userData.sq>0){k.userData.sq=Math.max(0,k.userData.sq-E*3);let ot=k.userData.sq;k.scale.set(1+ot*.18,1-ot*.25,1+ot*.18)}L(u.stack.length/10)},tap(){if(!u.held||u.falling)return;let v=u.held;u.held=null;let E=Math.cos(u.swingT*u.w+u.phase0)*u.amp*u.w*.25;u.falling={g:v,v:0,vz:E,spin:0,miss:!1};let R=Math.sqrt(2*Math.max(.1,v.position.y-pt/2-this.topY())/30),F=v.position.z+E*R-this.topZ(),k=u.stack.length?it*.95:3.2;Math.abs(F)>k&&(u.falling.miss=!0,u.falling.spin=Math.sign(F)*4,u.falling.vz+=Math.sign(F)*2.5),n.note(81,.03)},land(v){let E=v.g;u.falling=null;let R=E.position.z-this.topZ(),D=Math.abs(R)<.32;D&&(R=0),E.position.set(j,this.topY()+pt/2,this.topZ()+R),E.rotation.set(0,(Math.random()-.5)*.25,0),E.userData.sq=1,u.stack.push(E),n.thud(.8+u.stack.length*.03),lt(.22+u.stack.length*.015);let F=E.getWorldPosition(ce(0,0,0));F.y-=pt/2,i.burst(F,"#eef6ff",s.low?24:50,3.2);let k=C(E.getWorldPosition(ce(0,0,0)));if(D){O(.09),q("255,226,160",.3),V(.9,2.5),nt(k.x,k.y,"#ffe39a",1.6),K(k.x,k.y,s.low?40:80,.8),u.perfect>=1&&et("Perfect",`streak ${u.perfect+1}`,"tier"),Et(Math.min(3,2+(u.perfect>=2?1:0))),u.perfect++;let ot=150*Math.min(4,u.perfect);b(ot,k,`Perfect \xD7${Math.min(4,u.perfect)}  +${ot}`),n.note(hi[Math.min(11,4+u.perfect)],.1,!0),n.sparkle(),T(u.perfect>1?`perfect streak ${u.perfect}`:"")}else{u.perfect=0;let ot=1-Math.abs(R)/(it*.95),X=40+Math.round(60*ot);b(X,k),T()}this.after()},after(){if(u.stack.length>=10&&(K(innerWidth/2,innerHeight*.5,s.low?80:160,1.1),V(1.2,4)),u.stack.length>=10||u.lives<=0){u.act2done=!0,u.lives<=0&&H("The deckhands finish the loading. On to the open sea.");return}this.next()},miss(){u.lives--,u.perfect=0,this.lives(),T()},done(){return!!u.act2done},exit(){Ct.visible=!1,c("#g-lives").classList.remove("on"),u.held&&(x.body.remove(u.held),u.held=null),T(),u.falling&&(x.body.remove(u.falling.g),u.falling=null),(u.stack||[]).forEach((v,E)=>{let R=v.getWorldPosition(ce(0,0,0));E%3===0&&i.burst(R,"#ffe39a",s.low?20:40,4),x.body.remove(v)}),u.stack=[]},summary:()=>`${u.stack.length} crate${u.stack.length===1?"":"s"} loaded`},mt=U.tap.bind(U);U.tap=function(){if(mt(),u.falling&&u.falling.miss){this.miss();let v=C(u.falling.g.getWorldPosition(ce(0,0,0)));P(v.x,v.y,"Overboard!","miss"),lt(.4),q("110,140,255",.22),Et(1)}};let _t=new me({transparent:!0,depthWrite:!1,blending:be,side:Ke,uniforms:{uT:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec2 vUv; uniform float uT; void main(){ float edge = pow(sin(vUv.x*3.14159), 2.); float a = edge * (0.04 + 0.09 * vUv.y) * (0.85 + 0.15*sin(vUv.y*40. - uT*3.)); gl_FragColor = vec4(vec3(1.,.93,.78)*a*1.6, a); }"}),Ut=new Ft(new Oe(.12,1,1,32,1,!0),_t);Ut.visible=!1,t.add(Ut);let It=new Ft(new Ss(1,40),new on({map:Ii([[0,"rgba(255,240,205,.85)"],[.6,"rgba(255,230,190,.35)"],[1,"rgba(255,220,170,0)"]]),transparent:!0,depthWrite:!1,blending:be}));It.rotation.x=-Math.PI/2,It.visible=!1,t.add(It);function ie(v){let E=document.createElement("canvas");E.width=E.height=128;let R=E.getContext("2d"),D=v===0?"#ffd27a":ne[v-1].c,F=R.createRadialGradient(64,64,10,64,64,64);F.addColorStop(0,"rgba(255,250,230,1)"),F.addColorStop(.5,D),F.addColorStop(.62,"rgba(255,255,255,.9)"),F.addColorStop(.7,D),F.addColorStop(1,"rgba(0,0,0,0)"),R.fillStyle=F,R.beginPath(),R.arc(64,64,64,0,7),R.fill(),R.strokeStyle="rgba(80,40,10,.55)",R.lineWidth=3,R.beginPath(),R.arc(64,64,36,0,7),R.stroke(),R.fillStyle="#4a2208",R.font=`700 ${v===0?40:30}px Cinzel, Georgia, serif`,R.textAlign="center",R.textBaseline="middle",R.fillText(xc[v],64,67);let k=new gn(E);return k.colorSpace=pe,k}let Qt=[];for(let v=0;v<12;v++){let E=new qe(new Qe({map:ie(v),transparent:!0,depthWrite:!1,opacity:0})),R=new qe(new Qe({map:f,color:v===0?16765562:new kt(ne[v-1].c),transparent:!0,depthWrite:!1,blending:be,opacity:0}));E.visible=R.visible=!1,t.add(R),t.add(E),Qt.push({s:E,h:R,k:v})}let he=new As,Re=new bn(ce(0,1,0),-.3),ee=new dt,Me=c("#g-ring"),en={eyebrow:"Act III \xB7 Find Your Ticket",title:"Twelve stamps, lost at sea",text:"A winter gust has scattered the twelve stamps of your Ferry Ticket across the harbor: the Harbor star and one for every island. Sweep the ferry\u2019s searchlight over the waves and hold the beam on a glint until it comes home. Watch for the faint sparkle on the water.",go:"Light the searchlight",shot:()=>({pos:m(0,16.5,-6),look:m(0,-2.5,-54)}),enter(){u.t3=0,u.found=0,u.lastFind=0,u.aim=m(0,0,-40),u.aim.y=.3,u.want=u.aim.clone();let v=c("#g-stamps");v.innerHTML=xc.map((D,F)=>`<i data-k="${F}">${D}</i>`).join(""),v.classList.add("on");let E=x.group.position,R=[];Qt.forEach((D,F)=>{let k,ot=0,X=this.hw();do{let Nt=Se(28,90,Math.random());k=ce(E.x+(Math.random()*2-1)*X*(Nt-4),.4,E.z-Nt),ot++}while(ot<60&&R.some(Nt=>Nt.distanceTo(k)<11));R.push(k),D.home=k.clone(),D.pos=k,D.hold=0,D.got=!1,D.fly=0,D.seed=Math.random()*9,D.skitter=F>=6,D.s.visible=D.h.visible=!0,D.s.material.opacity=0,D.h.material.opacity=0}),Ut.visible=It.visible=!0},hw(){return Math.tan(e.fov*Math.PI/360)*e.aspect*.8},move(v,E){ee.set(v/innerWidth*2-1,-(E/innerHeight)*2+1),he.setFromCamera(ee,e);let R=ce(0,0,0);if(he.ray.intersectPlane(Re,R)){let D=x.group.position;R.z=Math.min(R.z,D.z-18),R.z=Math.max(R.z,D.z-110),R.x=Ue(R.x,D.x-60,D.x+60),u.want.copy(R)}},tap(v,E){this.move(v,E)},update(v,E){u.t3+=E,_t.uniforms.uT.value=v,u.aim.lerp(u.want,ld(E*4.5));let R=m(0,7.6,-1.6),D=u.aim.clone().sub(R),F=D.length(),k=6.5;Ut.position.copy(R).addScaledVector(D,.5),Ut.scale.set(k*.95,F,k*.95),Ut.quaternion.setFromUnitVectors(ce(0,-1,0),D.clone().normalize()),It.position.set(u.aim.x,.32,u.aim.z),It.scale.setScalar(k*1.15);let ot=null;for(let X of Qt){if(X.got&&X.fly>=1)continue;if(X.got){X.fly=Math.min(1,X.fly+E/.9);let Wt=tn(0,1,X.fly),Os=e.position.clone().add(e.getWorldDirection(ce(0,0,0)).multiplyScalar(6)).add(ce(0,2.4,0));X.s.position.lerpVectors(X.from,Os,Wt),X.s.position.y+=Math.sin(Wt*Math.PI)*6;let ue=3+Wt*1.5;X.s.scale.set(ue,ue,1),X.h.position.copy(X.s.position),X.h.scale.set(ue*3,ue*3,1),X.s.material.opacity=X.h.material.opacity=1-tn(.35,.6,Wt),Wt<.5&&ct(X.s.position,X.k===0?16765562:new kt(ne[X.k-1].c).getHex(),1.4),X.fly>=1&&(X.s.visible=X.h.visible=!1);continue}X.pos.y=.4+Math.sin(v*1.3+X.seed)*.25;let Nt=Math.hypot(X.pos.x-u.aim.x,X.pos.z-u.aim.z);if(X.skitter&&Nt<k*1.6&&X.hold<.55){let Wt=ce(X.pos.x-u.aim.x,0,X.pos.z-u.aim.z).normalize();X.pos.addScaledVector(Wt,E*(2.2+X.k*.25))}X.pos.x+=Math.sin(v*.3+X.seed)*E*.6;let Pt=x.group.position;X.pos.z=Ue(X.pos.z,Pt.z-96,Pt.z-24);let Gt=this.hw()*(Pt.z-X.pos.z-4);X.pos.x=Ue(X.pos.x,Pt.x-Gt,Pt.x+Gt);let se=Nt<k*.8;se?(X.hold+=E/.85,(!ot||X.hold>ot.hold)&&(ot=X)):X.hold=Math.max(0,X.hold-E*.8);let ke=u.t3-u.lastFind>14,Ee=Math.pow(Math.max(0,Math.sin(v*(ke?2.2:1.1)+X.seed*3)),ke?6:30),hn=se?.55+.45*X.hold:Ue(1-(Nt-k)/6,0,.45)+Ee*.8;X.s.position.copy(X.pos),X.h.position.copy(X.pos);let oe=2.6+X.hold*1.4;X.s.scale.set(oe,oe,1),X.h.scale.set(oe*3.4,oe*3.4,1),X.s.material.opacity=Ue(hn,0,1),X.h.material.opacity=Ue(hn*.7,0,1),X.hold>=1&&this.collect(X)}if(ot&&!ot.got){let X=C(ot.pos);Me.style.transform=`translate(${X.x}px,${X.y}px)`,Me.style.setProperty("--p",(ot.hold*100).toFixed(0)),Me.classList.add("on")}else Me.classList.remove("on");L(u.found/12),u.t3>140&&!u.auto3&&(u.auto3=!0,H("The stars point the way home\u2026"),Qt.filter(X=>!X.got).forEach((X,Nt)=>setTimeout(()=>this.collect(X,!0),400+Nt*350)))},collect(v,E){if(v.got)return;v.got=!0,v.fly=0,v.from=v.pos.clone(),u.found++;let R=u.t3-u.lastFind;if(u.lastFind=u.t3,n.note(hi[Math.min(11,u.found-1)],.11,!0),setTimeout(()=>n.note(hi[Math.min(11,u.found+1)],.05),120),i.burst(v.pos.clone().add(ce(0,1,0)),v.k===0?"#ffd27a":ne[v.k-1].c,s.low?50:110,7),!E){let ot=Math.max(0,Math.round(120-R*6)),X=C(v.pos);b(100+ot,X,`${v.k===0?"The Harbor star":ne[v.k-1].n}  +${100+ot}`)}Me.classList.remove("on");let D=C(v.pos),F=v.k===0?"#ffd27a":ne[v.k-1].c;nt(D.x,D.y,F,1.6),V(.9,2.5),lt(.2),O(.06),q("255,230,170",.2),u.found===6&&Et(2),u.found===10&&Et(3);let k=c(`#g-stamps i[data-k="${v.k}"]`);if(k){let ot=k.getBoundingClientRect(),X=document.createElement("i");X.className="g-chip",X.textContent=xc[v.k],X.style.setProperty("--c",F),X.style.left=D.x+"px",X.style.top=D.y+"px",c("#g-pops").appendChild(X),requestAnimationFrame(()=>requestAnimationFrame(()=>{X.style.transform=`translate(${ot.left+ot.width/2-D.x}px,${ot.top+ot.height/2-D.y}px) scale(.7)`,X.style.opacity=.2})),setTimeout(()=>{X.remove(),k.classList.add("got"),nt(ot.left+ot.width/2,ot.top+ot.height/2,F,.6),n.note(hi[Math.min(11,u.found)]+12,.04)},820)}},done(){return u.found>=12&&Qt.every(v=>v.fly>=1)&&u.t3-u.lastFind>1},exit(){Ut.visible=It.visible=!1;for(let v of Qt)v.s.visible=v.h.visible=!1;Me.classList.remove("on"),c("#g-stamps").classList.remove("on")},summary:()=>`${u.found} of 12 stamps found`},cn=[W,U,en];function Fs(v){let E=cn[v];c("#g-c-eyebrow").textContent=E.eyebrow,c("#g-c-title").textContent=E.title,c("#g-c-text").textContent=E.text,c("#g-c-go").textContent=E.go,c("#g-actno").textContent=E.eyebrow.split(" \xB7 ")[0],c("#g-actname").textContent=E.eyebrow.split(" \xB7 ")[1],c("#g-banner").classList.remove("on"),c("#g-card").classList.remove("on"),c("#g-card").offsetWidth,c("#g-card").classList.add("on"),u.state="card",u.act=v,L(0),H(),yt(!0),n.stinger(),Et(1)}function ki(){c("#g-card").classList.remove("on"),u.state="play",u.pending=new Array(12).fill(0),yt(!1),cn[u.act].enter(),n.whoosh(),et(["Light it up","Load her up","Search the sea"][u.act],"","go"),q("255,236,190",.15),Et(1)}function wr(){let v=cn[u.act];u.state="outro",u.outro=0;let E=c("#g-banner");E.innerHTML=`<b>${v.eyebrow.split(" \xB7 ")[1]}</b><span>${v.eyebrow.split(" \xB7 ")[0]} complete \xB7 ${v.summary()}</span>`,E.classList.add("on"),n.triumph(),yt(!0),q("255,226,160",.4),V(1.1,3.5),lt(.3),K(innerWidth/2,innerHeight*.42,s.low?80:170,1.2),Et(2)}function Hi(){c("#g-banner").classList.remove("on"),H(),cn[u.act].exit(),u.act<2?Fs(u.act+1):Ar()}let Vi=null,Gi=null;function Ar(){u.state="end",L(1),h.classList.add("end"),c("#g-banner").classList.remove("on");let v=a(),E=xv(u.score),R=0;try{R=+localStorage.getItem("ci-harbor-best")||0,u.score>R&&(localStorage.setItem("ci-harbor-best",u.score),localStorage.setItem("ci-harbor-rank",E))}catch{}c("#g-e-rank").textContent=E;let D=u.score,F=performance.now(),k=c("#g-e-score");k.textContent="0";let ot=()=>{let Pt=Math.min(1,(performance.now()-F-900)/1800);Pt>0&&(k.textContent=Math.round(D*(1-Math.pow(1-Pt,3))).toLocaleString(),Math.random()<.5&&n.pop(88+Math.floor(Pt*10))),Pt<1?requestAnimationFrame(ot):(k.textContent=D.toLocaleString(),n.impact(.9),lt(.45),q("255,220,150",.35),K(innerWidth*.62,innerHeight*.4,s.low?60:120,1))};requestAnimationFrame(ot),c("#g-e-best").textContent=R>u.score?`Your best: ${R.toLocaleString()}`:R?"A new personal best":"",c("#g-e-no").textContent=`\u2116 ${String(v).padStart(3,"0")}`,Vi&&Vi.destroy(),Vi=Ui(c("#g-e-card"),v,{tiltTarget:c("#g-end")}),sd(),Gi&&Gi.destroy(),Gi=eo(c("#g-e-log"),{compact:!0}),yt(!0),u.endT=0,n.horn1();let Nt=(n.fanfareNow()||12.6)/16*1e3;for(let Pt=0;Pt<16;Pt++)setTimeout(()=>{if(!u||u.state!=="end")return;let Gt=ce(Se(-70,70,Math.random()),55+Math.random()*40,Se(-160,-50,Math.random()));i.burst(Gt,ne[Pt*3%11].c,s.low?200:Pt%4===0?900:480,Pt%4===0?34:24),Pt%4===0&&(n.crackle(.4),lt(.15),V(.6,1))},200+Pt*Nt);q("255,240,210",.4),V(1,5),setTimeout(()=>{!u||u.state!=="end"||(c("#g-end").classList.add("on"),yt(!1),n.chime(),K(innerWidth/2,innerHeight*.3,s.low?90:200,1.3))},1600)}function $n(){if(u){yt(!1),n.setGame(!1),at.length=0,Z.shake=Z.slow=0,cn.forEach(v=>{try{v.exit()}catch{}});for(let v of u.stack||[])x.body.remove(v);u.falling&&x.body.remove(u.falling.g),ft(1),h.classList.remove("on","end"),c("#g-end").classList.remove("on"),c("#g-card").classList.remove("on"),c("#g-banner").classList.remove("on"),document.body.classList.remove("game"),H(),u=null}}let po=v=>v.target.closest&&v.target.closest("button, a, .g-card, .g-end");addEventListener("pointerdown",v=>{!u||u.state!=="play"||po(v)||cn[u.act].tap(v.clientX,v.clientY)}),addEventListener("pointermove",v=>{u&&u.state==="play"&&u.act===2&&en.move(v.clientX,v.clientY)},{passive:!0}),addEventListener("keydown",v=>{u&&u.state==="play"&&u.act===1&&(v.code==="Space"||v.key==="Enter")&&(v.preventDefault(),U.tap())}),c("#g-c-go").addEventListener("click",ki),c("#g-skip").addEventListener("click",()=>{$n(),l("booth")}),c("#g-quit").addEventListener("click",()=>{$n(),l("site")}),c("#g-e-claim").addEventListener("click",()=>{$n(),o()}),c("#g-e-again").addEventListener("click",()=>{$n(),A.start()}),c("#g-e-site").addEventListener("click",()=>{$n(),l("site")});let A={get active(){return!!u},start(v){v&&(p.pos.copy(v.pos),p.look.copy(v.look)),u={score:0,state:"card",act:0,pending:new Array(12).fill(0)},_(),T(),h.classList.add("on"),document.body.classList.add("game"),ft(0),x.group.position.copy(g),x.group.rotation.y=0,x.speed=0,Fs(0),n.horn1(),document.body.classList.add("g-cine")},frame(v,E,R,D){if(ht(E),r&&(Z.bloom*=Math.exp(-E*3),r.strength=w+Z.bloom),(Z.fov>.01||e.fov!==G)&&(Z.fov*=Math.exp(-E*5),e.fov=G-Z.fov,e.updateProjectionMatrix()),!u)return;let F=Z.slow>0?E*.18:E;if(Z.slow-=E,B(F),u.state==="play"){let X=cn[u.act];X.update(v,F),X.done()&&wr()}else u.state==="outro"?(u.outro+=F,u.act===0&&W.update(v,F),u.act===1&&U.update(v,F),u.act===2&&en.update(v,F),u.outro>2.6&&Hi()):u.state==="card"&&u.act===0&&ft(0);u.state==="end"&&(u.endT+=F);let k=u.state==="end"?{pos:ce(24+Math.sin(u.endT*.12)*14,7+Math.min(10,u.endT*1.2),70+Math.cos(u.endT*.12)*6),look:ce(-4,18,-60)}:cn[u.act].shot(),ot=ld(F*(u.state==="card"?1.6:3));if(p.pos.lerp(k.pos,ot),p.look.lerp(k.look,ot),R.copy(p.pos),D.copy(p.look),R.x+=Math.sin(v*.7)*.12,R.y+=Math.sin(v*.9+1)*.08,Z.shake>.002){let X=Z.shake;R.add(ce((Math.random()-.5)*X,(Math.random()-.5)*X,(Math.random()-.5)*X)),D.add(ce((Math.random()-.5)*X*.6,(Math.random()-.5)*X*.6,0)),Z.shake*=Math.exp(-E*9)}},stop:$n,_jump:v=>{u||A.start(),cn[u.act].exit(),v>2?Ar():Fs(v)},_dbg:()=>u&&{state:u.state,act:u.act,score:u.score,sparks:ut.filter(v=>v.alive).map(v=>C(v.pos)),stamps:Qt.filter(v=>v.pos&&!v.got).map(v=>C(v.pos)),lit:u.lit,stack:u.stack&&u.stack.length,found:u.found,swing:u.held?u.held.position.z-(u.stack.length?u.stack[u.stack.length-1].position.z:Y.z):null}};return A}var At=i=>document.querySelector(i),lo=matchMedia("(max-width: 760px)").matches||(navigator.hardwareConcurrency||8)<=4,co={low:lo},ud=document.createElement("style");ud.textContent=Xu+ad;document.head.appendChild(ud);var vv=At("#scene"),Us=new ir({canvas:vv,antialias:!lo,powerPreference:"high-performance"});Us.setPixelRatio(Math.min(devicePixelRatio||1,lo?1.25:1.75));Us.setSize(innerWidth,innerHeight);Us.toneMapping=mr;Us.toneMappingExposure=1;var Mc=new Ta,Bi=new Xe(lo?62:50,innerWidth/innerHeight,.5,9e3),Ns=new $a(Us);Ns.addPass(new qa(Mc,Bi));var dd=new Cs(new dt(innerWidth,innerHeight),.85,.6,.8);Ns.addPass(dd);Ns.addPass(new Ya);addEventListener("resize",()=>{Bi.aspect=innerWidth/innerHeight,Bi.updateProjectionMatrix(),Us.setSize(innerWidth,innerHeight),Ns.setSize(innerWidth,innerHeight)});var ae=Bu(Mc,co),ye=new Za,Yt=(i,t,e)=>new I(i,t,e),fd=$t*12,Is=[[0,Yt(60,175,330),Yt(0,60,-120)],[$t*2,Yt(40,120,250),Yt(0,40,-140)],[$t*4,Yt(18,52,180),Yt(0,14,-170)],[$t*8,Yt(-30,26,130),Yt(10,12,-200)],[$t*10,Yt(10,16,104),Yt(-4,8,-60)],[fd,Yt(16,6.5,62),Yt(-6,5,14)]],_v=new ar(Is.map(i=>i[1]),!1,"centripetal");function yv(i){i=Ue(i,0,fd);let t=0;for(;t<Is.length-2&&i>Is[t+1][0];)t++;let e=Is[t],n=Is[t+1],s=tn(0,1,(i-e[0])/(n[0]-e[0])),r=(t+s)/(Is.length-1);return{pos:_v.getPoint(r),look:e[2].clone().lerp(n[2],s)}}var nn=Yt(0,0,0),sn=Yt(0,0,0),Ae="gate",_c=null,Mv=null,ho=!1,ao=0,Mr=[];ye.on((i,t,e)=>Mr.push({type:i,time:t,data:e}));function bv(i,t){switch(i.type){case"ignite":ae.ignite(i.data.island);break;case"title":Av(),ae.aurora.uniforms.uI.value=.35,bc=1;break;case"harbor":md();break;case"roll":break;case"fanfare":Mv=t,ho=!0,ae.ferry.speed=0;for(let e=0;e<4;e++)setTimeout(()=>Ds(),e*260);setTimeout(Tr,$t*1e3*1.6);break;case"burst":Ds(),setTimeout(Ds,400);break}}var bc=.45;function Ds(i){let e=ae.islands[Math.floor(Math.random()*12)].worldTop.clone();e.y+=50+Math.random()*40,e.x+=(Math.random()-.5)*40,ae.burst(e,ne[Math.floor(Math.random()*12)].c,co.low?260:520,26+Math.random()*10),i||setTimeout(()=>ye.crackle(.35),300)}var Sv=0,Oi=new ws;function pd(){requestAnimationFrame(pd);let i=Math.min(Oi.getDelta(),.05),t=ye.started?ye.now()+ao:Oi.elapsedTime*.3;for(;Mr.length&&Mr[0].time+ao<=t;)bv(Mr.shift(),t);if(Ae==="gate"){let n=Oi.elapsedTime*.05;nn.set(60+Math.sin(n)*20,175,330),sn.set(0,60,-120),ae.cloudAlpha=1}else if(Ae==="intro"){let n=yv(t);nn.copy(n.pos),sn.copy(n.look),ae.cloudAlpha=1-tn($t*3,$t*5,t)}else if(Ae==="harbor"){let n=tn(0,1,(t-Ec)/3.5),s=Ev(t);if(n<1)nn.lerpVectors(oo.pos,s.pos,n),sn.lerpVectors(oo.look,s.look,n);else{let r=Math.min(1,i*2.2);nn.lerp(s.pos,r),sn.lerp(s.look,r)}ae.cloudAlpha=0,so===4&&Math.random()<i*.9&&Ds(!0)}else if(Ae==="board"){let n=ae.ferry.group.position,s=_c==null?0:t-_c,r=Yt(n.x+9,n.y+7.5,n.z+24),a=Yt(n.x-6,6,n.z-140),o=tn(0,$t*1.1,s);nn.lerpVectors(yc.pos,r,o),sn.lerpVectors(yc.look,a,o),ho&&(ae.ferry.speed=Math.min(9,ae.ferry.speed+i*2.5))}else Ae==="voyage"?Dv(t,i):Ae==="game"&&uo.frame(Oi.elapsedTime,i,nn,sn);Bi.position.copy(nn),Bi.lookAt(sn);let e=ae.aurora.uniforms.uI;e.value+=(bc-e.value)*i*.5,ae.sky.uniforms.uAur.value=e.value,ae.tick(t,Bi,i),Ns.render(),Sv=t}var ui=[[Yt(16,6.5,62),Yt(-6,5,14)],[Yt(13,4.2,40),Yt(-2,4.5,30)],[Yt(0,70,110),Yt(0,0,-150)],[Yt(-60,5,-10),Yt(-20,40,-400)],[Yt(30,16,30),Yt(0,40,-190)],[Yt(-90,110,220),Yt(0,10,-120)],[Yt(40,30,160),Yt(0,10,-80)]],so=0;function Ev(i){let t=document.querySelectorAll("#site > section"),e=scrollY+innerHeight*.45,n=0;t.forEach((c,h)=>{e>=c.offsetTop&&(n=Math.min(ui.length-1,h+Math.min(1,(e-c.offsetTop)/Math.max(1,c.offsetHeight))))});let s=Math.min(ui.length-1,Math.floor(n)),r=Math.min(ui.length-1,s+1),a=tn(.55,1,n-s);so=Math.round(n-.25),so=Math.max(0,Math.min(ui.length-1,so));let o=ui[s][0].clone().lerp(ui[r][0],a).add(Yt(Math.sin(i*.07)*2.5,Math.sin(i*.11)*.6,Math.cos(i*.07)*2)),l=ui[s][1].clone().lerp(ui[r][1],a);return{pos:o,look:l}}function Tv(){ae.ferry.speed=0,ho=!1,ae.ferry.group.position.copy(Yt(0,0,32)),ae.ferry.group.rotation.y=0,di=0}function Sc(){Ae="harbor",Ec=ye.now(),oo={pos:nn.clone(),look:sn.clone()},Tv(),ze=null,Fi=-1,document.body.classList.remove("voyaging"),document.body.classList.add("site"),At("#arrive").classList.remove("show")}var Ec=0,oo=null,yc=null;function wv(){Ae="intro",document.body.classList.add("playing"),ye.start(),hd("Somewhere past the edge of every map\u2026",$t*.5,$t*1.8),hd("\u2026a winter sea, a midnight ferry, and islands that keep Christmas all year.",$t*2.3,$t*1.9),At("#skip").classList.add("show")}function hd(i,t,e){setTimeout(()=>{let n=At("#line");n.textContent=i,n.classList.add("show"),setTimeout(()=>n.classList.remove("show"),e*1e3)},t*1e3)}function Av(){At("#title").classList.add("show"),ye.sparkle()}function md(){if(Ae!=="intro")return;Ec=ye.now()+ao,oo={pos:nn.clone(),look:sn.clone()},Ae="harbor",document.body.classList.remove("intro-bars"),At("#skip").classList.remove("show"),At("#line").classList.remove("show"),ae.islands.forEach((t,e)=>ae.ignite(e)),bc=1,At("#title").classList.add("away"),setTimeout(()=>document.body.classList.add("site"),600)}function Rv(){Ae==="intro"&&(ye.skipToHarbor(),Mr.length=0,md(),At("#title").classList.add("show","docked"))}function gd(){if(Ae==="board"){Tr();return}Ae="board",yc={pos:nn.clone(),look:sn.clone()},_c=ye.now()+ao,document.body.classList.remove("site"),scrollTo({top:0}),At("#title").classList.add("away"),ye.board(),ye.chime()}var uo=cd({W:ae,scene:Mc,camera:Bi,score:ye,Q:co,bloom:dd,nextNumber:()=>Math.min(Di,(vn?vn.supply:0)+1),onClaim:()=>{yr&&yr.redraw(),Ae="harbor",gd()},onExit:i=>{yr&&yr.redraw(),Sc(),i==="booth"&&(scrollTo({top:0}),Tr())}});function xd(){(Ae==="gate"||Ae==="intro")&&ye.start(),Tc(),At("#lb").classList.remove("show"),Ae="game",ze=null,document.body.classList.remove("site","voyaging"),At("#arrive").classList.remove("show"),scrollTo({top:0}),At("#title").classList.add("away"),At("#skip").classList.remove("show"),uo.start({pos:nn.clone(),look:sn.clone()})}window.playHarbor=xd;window.__harbor=uo;var br=null,vn=null,no=null,Xn=1,ro=null;async function zi(){vn=await Ju().catch(()=>null),no==null&&(no=await Ku());let i=vn?vn.supply:0;At("#boarded").textContent=i,At("#left").textContent=Di-i,At("#bar i").style.width=(i/Di*100).toFixed(1)+"%";let t=vn?ju(vn.priceWei):null;At("#ethline").textContent=t?`${t} ETH on ${Ne.chainName}${no?` (about $${(Number(vn.priceWei)/1e18*no).toFixed(2)} right now)`:""}`:`Paid in ETH on ${Ne.chainName}`;let e=At("#buy");return Zu()?vn&&vn.paused?(e.disabled=!0,e.textContent=Date.now()<1798002000e3?"Boarding opens Dec 23 \xB7 midnight ET":"Boarding paused"):i>=Di?(e.disabled=!0,e.textContent="All 333 tickets have sailed"):(e.disabled=!1,e.textContent=ro?`Buy ${Xn} Ferry Ticket${Xn>1?"s":""}`:"Connect wallet & buy",At("#booth-note").textContent=""):(e.disabled=!0,e.textContent="Ticket booth opens shortly",At("#booth-note").textContent="The ferry contract is launching on Robinhood Chain. Nothing is charged on this page until it is live."),i}async function Tr(){At("#booth").classList.add("show"),document.body.classList.add("booth-open");let i=await zi(),t=Math.min(Di,i+1);br||(br=Ui(At("#card"),t,{tiltTarget:At("#booth")}),At("#card-no").textContent=`Your number would be \u2116 ${String(t).padStart(3,"0")}`)}function Tc(){At("#booth").classList.remove("show"),document.body.classList.remove("booth-open"),Ae==="board"&&(Sc(),setTimeout(()=>document.getElementById("ticket").scrollIntoView({behavior:"smooth"}),400))}async function Cv(){let i=At("#booth-err");i.textContent="";try{if(!ro&&(ro=await td(),await zi(),!vn))return;let t=At("#buy");t.disabled=!0,t.textContent="Confirm in your wallet\u2026";let e=await ed(ro,Xn,vn.priceWei);t.textContent="The ferry is taking your ticket\u2026";let n=await nd(e);Pv(n,e)}catch(t){i.textContent=t&&(t.message||t.msg)||"Something went wrong.",t&&t.code===4001&&(i.textContent="You cancelled in your wallet. Nothing was charged."),zi()}}function Pv(i,t){let e=i[0]||1;br&&br.destroy(),br=Ui(At("#card"),e,{tiltTarget:At("#booth")}),At("#card-no").textContent=i.length>1?`Welcome aboard, passenger \u2116 ${i.map(n=>String(n).padStart(3,"0")).join(", ")}`:`Welcome aboard, passenger \u2116 ${String(e).padStart(3,"0")}`,At("#booth-side").classList.add("done"),At("#done-link").href=`${Ne.explorer}/tx/${t}`,At("#view-link").href=`/ticket/?id=${e}`,ye.chime();for(let n=0;n<8;n++)setTimeout(Ds,n*220);zi()}var vd=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],Lv=Yt(0,0,32),ze=null,di=0,Fi=-1;function Iv(i){if(i<0)return Lv.clone();let t=ae.islands[i].group.position,e=Yt(-t.x,0,60-t.z).normalize();return Yt(t.x+e.x*46,0,t.z+e.z*46)}function fo(i){At("#booth").classList.remove("show"),document.body.classList.remove("booth-open","site"),At("#title").classList.add("away"),At("#arrive").classList.remove("show"),ho=!1,ae.ferry.speed=0;let t=ae.ferry.group.position.clone(),e=Iv(i),n=t.clone().lerp(e,.5),s=Yt(-(e.z-t.z),0,e.x-t.x).normalize().multiplyScalar(t.distanceTo(e)*.18);n.add(s);let r=t.distanceTo(e),a=Math.max(5,r/26);ze={from:t,mid:n,to:e,t0:Oi.elapsedTime,dur:a,i,camFrom:Ae==="voyage"?null:{pos:nn.clone(),look:sn.clone()}},Ae="voyage",Fi=-1,document.body.classList.add("voyaging"),[...document.querySelectorAll("#isles button")].forEach((o,l)=>o.classList.toggle("on",l===i)),ye.sparkle(),ye.ctx&&ye.horn(ye.ctx.currentTime+.05)}function Dv(i,t){let e=ae.ferry.group;if(ze){let l=Ue((Oi.elapsedTime-ze.t0)/ze.dur,0,1),c=l*l*(3-2*l),h=ze.from.clone().lerp(ze.mid,c),d=ze.mid.clone().lerp(ze.to,c),f=h.lerp(d,c),p=f.clone().sub(e.position);if(p.lengthSq()>1e-6){let x=Math.atan2(-p.x,-p.z)-di;x=Math.atan2(Math.sin(x),Math.cos(x)),di+=x*Math.min(1,t*3)}e.position.copy(f),e.rotation.y=di,ae.ferry.wake.material.opacity=Math.sin(l*Math.PI)*.6,l>=1&&(Fi=ze.i,ze=null,Uv(Fi))}let n=Yt(Math.sin(di),0,Math.cos(di)),s=Yt(Math.cos(di),0,-Math.sin(di)),r=Fi>=0?1:0;_r+=(r-_r)*Math.min(1,t*.8);let a=e.position.clone().addScaledVector(n,Se(30,22,_r)).addScaledVector(s,Se(8,26,_r)).add(Yt(0,Se(11,8,_r),0)),o=Fi>=0?ae.islands[Fi].group.position.clone().add(Yt(0,8,0)):e.position.clone().addScaledVector(n,-60).add(Yt(0,4,0));if(ze&&ze.camFrom){let l=tn(0,2.5,Oi.elapsedTime-ze.t0);nn.lerpVectors(ze.camFrom.pos,a,l),sn.lerpVectors(ze.camFrom.look,o,l)}else nn.lerp(a,Math.min(1,t*2)),sn.lerp(o,Math.min(1,t*2))}var _r=0;function Uv(i){let t=ne[i],e=Date.now(),n=Sr(i),s=e>=n;ae.islands[i].flash=1.5,ye.chime(),setTimeout(Ds,300);let r=ae.islands[i].worldTop.clone();r.y+=30,ae.burst(r,t.c,co.low?200:400,18),At("#arrive-no").textContent=t.nye?"New Year's Eve":"Island "+vd[i],At("#arrive-name").textContent=t.n,At("#arrive-name").style.setProperty("--c",t.c),At("#arrive-when").textContent=s?e<n+864e5?"Open tonight \xB7 mint window is live":"Sailed \xB7 open to visit":`Opens ${t.nye?"December 31":"December "+t.d} at midnight ET`;let a=At("#ashore");a.hidden=!t.page,a.href=`islands/${t.page}/`,a.textContent=s?"Go ashore":"Preview the island",At("#arrive").classList.add("show")}function Nv(){let i=At("#isles");ne.forEach((e,n)=>{let s=document.createElement("button");s.textContent=Er(n),s.title=e.n,s.style.setProperty("--c",e.c),s.onclick=()=>fo(n),i.appendChild(s)});let t=document.createElement("button");t.className="home",t.textContent="Back to the site",t.onclick=Sc,i.appendChild(t)}var Sr=i=>Date.UTC(2026,11,ne[i].d,5,0,0),Er=i=>ne[i].nye?"NYE":vd[i],_d=i=>{let t=Date.now(),e=Sr(i);return t<e?"soon":ne[i].nye&&t>=e+864e5?"past":"open"},Fv=i=>{let t=_d(i);return t==="open"?"Open now":t==="past"?"Sailed \xB7 visit any time":ne[i].nye?"December 31":"December "+ne[i].d},Ls=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function wc(){let i=Date.now(),t=Sr(0),e=At("#count"),n=c=>{let h=Math.floor(c/864e5),d=Math.floor(c%864e5/36e5),f=Math.floor(c%36e5/6e4);return`${h}d ${d}h ${f}m`},s=ne.findIndex((c,h)=>!c.nye||i<Sr(h)+864e5),r=s<0?"Every island is open to passengers":_d(s)==="open"?"All twelve islands are open":`${Er(s)==="NYE"?"New Year's Eve":"The whole island"} opens in ${n(Sr(s)-i)}`;e.textContent=r;let a=At("#now-next");a&&(a.textContent=r);let o=Date.UTC(2026,11,13,5),l=At("#now-harbor");l&&(l.textContent=i<o?`Harbor Day in ${n(o-i)}`:"Harbor Day has passed: board any time")}function Ov(){At("#isl-grid").innerHTML=ne.map((n,s)=>`<article class="icard${n.nye?" nye":""}" style="--c:${n.c}">
      <div class="ic-art">${n.page?`<img src="gallery/island-${n.page}.jpg" alt="${Ls(n.n)}" loading="lazy" onerror="this.remove()">`:'<i class="ic-secret">\u2726 \u2726 \u2726</i>'}<span class="ic-no">${Er(s)}</span></div>
      <div class="ic-body"><div class="ic-when">${Ls(Fv(s))}</div><h3>${Ls(n.n)}</h3><p>${Ls(n.l)}</p>
      <div class="ic-act"><button class="lnk" data-sail="${s}">Sail here</button>${n.page?`<a class="lnk" href="islands/${n.page}/">Preview</a>`:""}</div></div></article>`).join("");let i=[1,7,33,58,99,132,165,222,270,333],t=At("#gal-grid");t.innerHTML="",i.forEach(n=>{let s=document.createElement("figure");s.className="gal tk-g",s.dataset.kind="ticket",s.innerHTML=uc(n)+`<figcaption>Ferry Ticket \u2116 ${String(n).padStart(3,"0")}${Ja(n).foil?" \xB7 Gilded Foil":""}</figcaption>`,s.onclick=()=>vc({ticket:n}),t.appendChild(s)}),ne.forEach((n,s)=>{if(!n.page)return;let r=document.createElement("figure");r.className="gal",r.dataset.kind="island",r.innerHTML=`<img src="gallery/island-${n.page}.jpg" alt="${Ls(n.n)}" loading="lazy"><figcaption>${Er(s)} \xB7 ${Ls(n.n)}<em>Preview</em></figcaption>`,r.onclick=()=>vc({img:`/gallery/island-${n.page}.jpg`,cap:n.n}),t.appendChild(r)}),["harbor","reveal","voyage","kingdom"].forEach(n=>{let s=document.createElement("figure");s.className="gal",s.dataset.kind="world",s.innerHTML=`<img src="gallery/world-${n}.jpg" alt="" loading="lazy" onerror="this.parentNode.remove()"><figcaption>The world \xB7 ${n[0].toUpperCase()+n.slice(1)}</figcaption>`,s.onclick=()=>vc({img:`/gallery/world-${n}.jpg`,cap:"Christmas Islands"}),t.appendChild(s)}),document.querySelectorAll(".gal-tabs button").forEach(n=>n.onclick=()=>{document.querySelectorAll(".gal-tabs button").forEach(s=>s.classList.toggle("on",s===n)),t.querySelectorAll(".gal").forEach(s=>s.hidden=n.dataset.k!=="all"&&s.dataset.kind!==n.dataset.k)}),At("#lb").onclick=n=>{(n.target.id==="lb"||n.target.classList.contains("lb-x"))&&At("#lb").classList.remove("show")};let e=[...document.querySelectorAll("#nav .links a")];addEventListener("scroll",()=>{let n=scrollY+innerHeight*.4,s="home";document.querySelectorAll("#site > section").forEach(r=>{n>=r.offsetTop&&(s=r.id)}),e.forEach(r=>r.classList.toggle("on",r.getAttribute("href")==="#"+s)),At("#nav").classList.toggle("solid",scrollY>40)},{passive:!0}),At("#burger").onclick=()=>At("#nav").classList.toggle("open"),e.forEach(n=>n.addEventListener("click",()=>At("#nav").classList.remove("open"))),At("#explore").onclick=n=>{n.preventDefault(),fo(0)},Bv=Ui(At("#tk-hero"),1,{tiltTarget:At("#ticket")}),yr=eo(At("#vlog")),gc(),wc()}var Bv=null,yr=null,io=null;function vc(i){let t=At("#lb-in");if(io&&io.destroy(),io=null,t.innerHTML="",i.ticket){let e=document.createElement("div");e.className="lb-tk",t.appendChild(e),io=Ui(e,i.ticket);let n=document.createElement("p");n.textContent=`Ferry Ticket \u2116 ${String(i.ticket).padStart(3,"0")}`,t.appendChild(n)}else{let e=document.createElement("img");e.src=i.img,e.alt=i.cap,t.appendChild(e);let n=document.createElement("p");n.textContent=i.cap,t.appendChild(n)}At("#lb").classList.add("show")}At("#enter").addEventListener("click",()=>{At("#gate").classList.add("gone"),wv()});At("#skip").addEventListener("click",Rv);At("#booth-close").addEventListener("click",Tc);At("#set-sail").addEventListener("click",()=>fo(0));Nv();document.querySelectorAll("[data-board]").forEach(i=>i.addEventListener("click",t=>{t.preventDefault(),gd()}));document.querySelectorAll("[data-play]").forEach(i=>i.addEventListener("click",t=>{t.preventDefault(),xd()}));document.querySelectorAll("[data-booth]").forEach(i=>i.addEventListener("click",t=>{t.preventDefault(),Tr()}));document.querySelectorAll("[data-sail]").forEach(i=>i.addEventListener("click",t=>{t.preventDefault(),fo(+i.dataset.sail)}));Ov();window.openTicket=Tr;At("#buy").addEventListener("click",Cv);At("#minus").addEventListener("click",()=>{Xn=Math.max(1,Xn-1),At("#qty").textContent=Xn,zi()});At("#plus").addEventListener("click",()=>{Xn=Math.min(10,Xn+1),At("#qty").textContent=Xn,zi()});At("#sound").addEventListener("click",()=>{ye.setMuted(!ye.muted),At("#sound").classList.toggle("off",ye.muted)});addEventListener("keydown",i=>{i.key==="Escape"&&!uo.active&&(Tc(),At("#lb").classList.remove("show"))});location.hash;qu().then(zi);wc();setInterval(wc,3e4);Ns.render();pd();setTimeout(()=>At("#gate").classList.add("ready"),300);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
