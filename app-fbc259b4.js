var fd=Object.defineProperty;var Ne=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(n){throw e=[n],n}};var Ei=(s,t)=>{for(var e in t)fd(s,e,{get:t[e],enumerable:!0})};function nr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[s&255]+en[s>>8&255]+en[s>>16&255]+en[s>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function se(s,t,e){return Math.max(t,Math.min(e,s))}function dd(s,t){return(s%t+t)%t}function Ll(s,t,e){return(1-e)*s+e*t}function dr(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function Ic(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Uu(){let s=Cr("canvas");return s.style.display="block",s}function Vs(s){s in Mh||(Mh[s]=!0,console.warn(s))}function Fu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function pd(){let s={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?Tr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[gi]:{primaries:t,whitePoint:n,transfer:Tr,toXYZ:bh,fromXYZ:wh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:bh,fromXYZ:wh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),s}function pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Ul(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ja.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ol(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ji.fromArray(s,r);let o=i.x*Math.abs(Ji.x)+i.y*Math.abs(Ji.y)+i.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Kl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function Td(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ed(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=se(s,-65504,65504),di.floatView[0]=s;let t=di.uint32View[0],e=t>>23&511;return di.baseTable[e]+((t&8388607)>>di.shiftTable[e])}function Ad(s){let t=s>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[t]+(s&1023)]+di.exponentTable[t],di.floatView[0]}function Pd(s,t,e,n,i,r,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===mi,o),l===null)return null;Fa.copy(o),Fa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Fa);return c<e.near||c>e.far?null:{distance:c,point:Fa.clone(),object:s}}function Oa(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,La),s.getVertexPosition(l,Da),s.getVertexPosition(c,Na);let h=Pd(s,t,e,n,La,Da,Na,Nh);if(h){let u=new I;Di.getBarycoord(Nh,La,Da,Na,u),i&&(h.uv=Di.getInterpolatedAttribute(i,o,l,c,u,new ot)),r&&(h.uv1=Di.getInterpolatedAttribute(r,o,l,c,u,new ot)),a&&(h.normal=Di.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};Di.getNormal(La,Da,Na,f.normal),h.face=f,h.barycoord=u}return h}function ps(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function on(s){let t={};for(let e=0;e<s.length;e++){let n=ps(s[e]);for(let i in n)t[i]=n[i]}return t}function Id(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Lc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}function Va(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(to.fromBufferAttribute(o,i),eo.fromBufferAttribute(o,r),e.distanceSqToSegment(to,eo,tc,kh)>n)return;tc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(tc);if(!(c<t.near||c>t.far))return{distance:c,point:kh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}function Dc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}function Hh(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Bd(s,t){let e=1-s;return e*e*t}function kd(s,t){return 2*(1-s)*s*t}function Vd(s,t){return s*s*t}function br(s,t,e,n){return Bd(s,t)+kd(s,e)+Vd(s,n)}function Gd(s,t){let e=1-s;return e*e*e*t}function Hd(s,t){let e=1-s;return 3*e*e*s*t}function Wd(s,t){return 3*(1-s)*s*s*t}function Xd(s,t){return s*s*s*t}function wr(s,t,e,n,i){return Gd(s,t)+Hd(s,e)+Wd(s,n)+Xd(s,i)}function qd(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Bu(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Jd(s,t,r,e)),s.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let d=s[f],g=s[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Xr(r,a,e,o,l,c,0),a}function Bu(s,t,e,n,i){let r;if(i===lp(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Wh(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Wh(a/n|0,s[a],s[a+1],r);return r&&Ks(r,r.next)&&(Yr(r),r=r.next),r}function cs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ks(e,e.next)||Le(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&np(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?$d(s,n,i,r):Yd(s)){t.push(l.i,s.i,c.i),Yr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Zd(cs(s),t),Xr(s,t,e,n,i,r,2)):a===2&&Kd(s,t,e,n,i,r):Xr(cs(s),t,e,n,i,r,1);break}}}function Yd(s){let t=s.prev,e=s,n=s.next;if(Le(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Mr(i,o,r,l,a,c,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $d(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Le(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),p=hc(d,g,t,e,n),_=hc(x,m,t,e,n),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&Mr(o,h,l,u,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Mr(o,h,l,u,c,f,v.x,v.y)&&Le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&Mr(o,h,l,u,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Mr(o,h,l,u,c,f,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Zd(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ks(n,i)&&Vu(n,e,e.next,i)&&qr(n,i)&&qr(i,n)&&(t.push(n.i,e.i,i.i),Yr(e),Yr(e.next),e=s=i),e=e.next}while(e!==s);return cs(e)}function Kd(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rp(a,o)){let l=Gu(a,o);a=cs(a,a.next),l=cs(l,l.next),Xr(a,t,e,n,i,r,0),Xr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Jd(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Bu(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(sp(c))}i.sort(jd);for(let r=0;r<i.length;r++)e=Qd(i[r],e);return e}function jd(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Qd(s,t){let e=tp(s,t);if(!e)return t;let n=Gu(e,s);return cs(n,n.next),cs(e,e.next)}function tp(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Ks(s,e))return e;do{if(Ks(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ku(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);qr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&ep(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function ep(s,t){return Le(s.prev,s,t.prev)<0&&Le(t.next,s,s.next)<0}function np(s,t,e,n){let i=s;do i.z===0&&(i.z=hc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ip(i)}function ip(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function hc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function sp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ku(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Mr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&ku(s,t,e,n,i,r,a,o)}function rp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ap(s,t)&&(qr(s,t)&&qr(t,s)&&op(s,t)&&(Le(s.prev,s,t.prev)||Le(s,t.prev,t))||Ks(s,t)&&Le(s.prev,s,s.next)>0&&Le(t.prev,t,t.next)>0)}function Le(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ks(s,t){return s.x===t.x&&s.y===t.y}function Vu(s,t,e,n){let i=Wa(Le(s,t,e)),r=Wa(Le(s,t,n)),a=Wa(Le(e,n,s)),o=Wa(Le(e,n,t));return!!(i!==r&&a!==o||i===0&&Ha(s,e,t)||r===0&&Ha(s,n,t)||a===0&&Ha(e,s,n)||o===0&&Ha(e,t,n))}function Ha(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Wa(s){return s>0?1:s<0?-1:0}function ap(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Vu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function qr(s,t){return Le(s.prev,s,s.next)<0?Le(s,t,s.next)>=0&&Le(s,s.prev,t)>=0:Le(s,t,s.prev)<0||Le(s,s.next,t)<0}function op(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Gu(s,t){let e=uc(s.i,s.x,s.y),n=uc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wh(s,t,e,n){let i=uc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Yr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function uc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lp(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}function Xh(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function qh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function hp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Xa(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function up(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fc(s,t,e,n){let i=_p(n);switch(e){case Ec:return s*t;case Fo:return s*t/i.components*i.byteLength;case Oo:return s*t/i.components*i.byteLength;case aa:return s*t*2/i.components*i.byteLength;case zo:return s*t*2/i.components*i.byteLength;case Ac:return s*t*3/i.components*i.byteLength;case Un:return s*t*4/i.components*i.byteLength;case Bo:return s*t*4/i.components*i.byteLength;case oa:case la:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Ho:return Math.max(s,16)*Math.max(t,8)/4;case ko:case Go:return Math.max(s,8)*Math.max(t,8)/2;case Wo:case Xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(s/4)*Math.ceil(t/4)*8;case fl:case dl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _p(s){switch(s){case Cn:case bc:return{byteLength:1,components:1};case js:case wc:case Nn:return{byteLength:2,components:1};case No:case Uo:return{byteLength:2,components:4};case ii:case Do:case qn:return{byteLength:4,components:1};case Sc:case Tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Zh,gc,Kh,xc,bo,ni,mi,je,Oe,bi,ns,Wn,vc,yc,Jh,Ui,jh,Qh,tu,eu,nu,iu,su,ru,Ya,$a,au,ou,lu,cu,hu,uu,fu,du,pu,wo,So,To,is,Eo,Ao,Co,Ro,_c,mu,gu,Xn,xu,vu,yu,_u,Mu,bu,wu,Mc,fs,ds,Po,Io,sa,Bs,Ni,Za,Ze,Su,ra,Ke,Lo,vn,Cn,bc,wc,js,Do,ii,qn,Nn,No,Uo,Qs,Sc,Tc,Ec,Ac,Un,ks,tr,Fo,Oo,aa,zo,Bo,oa,la,ca,ha,ko,Vo,Go,Ho,Wo,Xo,qo,Yo,$o,Zo,Ko,Jo,jo,Qo,tl,el,nl,il,sl,rl,al,ol,ll,cl,hl,ul,fl,dl,Sr,Ka,qa,rc,ac,oc,Tu,Eu,Cc,Au,wi,Ve,gi,Tr,ye,ts,lc,Cu,Ru,Pu,Rc,Iu,Lu,Du,Nu,cc,er,Pc,wn,Er,xi,en,Il,Ar,ot,sn,I,Dl,_h,Qt,Nl,Mh,bh,wh,pe,Ts,Ja,md,Gs,gd,Fl,fn,xe,ja,Sn,Rr,Qa,ei,li,kn,ba,Es,As,Cs,Ai,Ci,Ki,pr,wa,Sa,Ji,xd,mr,zl,vi,ci,Bl,Ta,Ri,kl,Ea,Vl,Pr,fe,Rs,Vn,vd,yd,Pi,Aa,Mn,Sh,Th,rn,Ir,_d,Eh,Ps,hi,Ca,gr,Md,bd,Ah,Ch,Rh,Ph,wd,Is,Gl,Ue,Gn,ui,Hl,fi,Ls,Ds,Ih,Wl,Xl,ql,Yl,$l,Zl,Di,Ou,Ii,Ra,Yt,nn,Sd,yi,Fi,di,Lr,Be,Pa,Cd,we,Dr,Nr,kt,Rd,Ln,Jl,Ns,bn,xr,qe,he,Lh,ji,Ia,Dh,La,Da,Na,jl,Ua,Nh,Fa,re,Je,zu,Ld,Dd,Ce,ss,Li,Uh,Fh,Ye,Us,Fs,Hs,Ur,rs,$e,Nd,Ws,Fr,Xs,_i,Tn,Os,Oh,za,zh,Ud,vr,yr,Oi,Ql,Fd,Od,ti,Qi,zd,Ba,qs,zi,to,eo,Bh,_r,ka,tc,kh,no,Vh,Gh,as,Mi,os,Or,ls,Fe,Bi,zr,En,Ys,io,Ga,ec,nc,ic,$s,Br,so,kr,ro,Vr,Gr,Hr,ao,oo,Wr,Zs,fc,es,$r,cp,Zr,Kr,Jr,dn,Hn,Dn,jr,an,lo,co,hs,ho,uo,fo,An,ki,po,mo,go,Qr,Vi,xo,vo,Hu,yo,Js,ta,sc,Yh,$h,_o,dc,ea,na,pc,ia,us,Mo,Nc,fp,Uc,dp,pp,mp,gp,xp,vp,yp,mc,Ae,Ix,Oc=Ne(()=>{Zh=0,gc=1,Kh=2,xc=1,bo=2,ni=3,mi=0,je=1,Oe=2,bi=0,ns=1,Wn=2,vc=3,yc=4,Jh=5,Ui=100,jh=101,Qh=102,tu=103,eu=104,nu=200,iu=201,su=202,ru=203,Ya=204,$a=205,au=206,ou=207,lu=208,cu=209,hu=210,uu=211,fu=212,du=213,pu=214,wo=0,So=1,To=2,is=3,Eo=4,Ao=5,Co=6,Ro=7,_c=0,mu=1,gu=2,Xn=0,xu=1,vu=2,yu=3,_u=4,Mu=5,bu=6,wu=7,Mc=300,fs=301,ds=302,Po=303,Io=304,sa=306,Bs=1e3,Ni=1001,Za=1002,Ze=1003,Su=1004,ra=1005,Ke=1006,Lo=1007,vn=1008,Cn=1009,bc=1010,wc=1011,js=1012,Do=1013,ii=1014,qn=1015,Nn=1016,No=1017,Uo=1018,Qs=1020,Sc=35902,Tc=35899,Ec=1021,Ac=1022,Un=1023,ks=1026,tr=1027,Fo=1028,Oo=1029,aa=1030,zo=1031,Bo=1033,oa=33776,la=33777,ca=33778,ha=33779,ko=35840,Vo=35841,Go=35842,Ho=35843,Wo=36196,Xo=37492,qo=37496,Yo=37808,$o=37809,Zo=37810,Ko=37811,Jo=37812,jo=37813,Qo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,fl=36285,dl=36286,Sr=2300,Ka=2301,qa=2302,rc=2400,ac=2401,oc=2402,Tu=3200,Eu=3201,Cc=0,Au=1,wi="",Ve="srgb",gi="srgb-linear",Tr="linear",ye="srgb",ts=7680,lc=519,Cu=512,Ru=513,Pu=514,Rc=515,Iu=516,Lu=517,Du=518,Nu=519,cc=35044,er=35048,Pc="300 es",wn=2e3,Er=2001,xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Il=Math.PI/180,Ar=180/Math.PI;ot=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let M=Math.sqrt(y),b=Math.atan2(M,p*_);m=Math.sin(m*b)/M,o=Math.sin(o*b)/M}let v=o*_;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_h.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dl.copy(this).projectOnVector(t),this.sub(Dl)}reflect(t){return this.sub(Dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new I,_h=new sn,Qt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],_=i[1],y=i[4],v=i[7],M=i[2],b=i[5],T=i[8];return r[0]=a*x+o*_+l*M,r[3]=a*m+o*y+l*b,r[6]=a*p+o*v+l*T,r[1]=c*x+h*_+u*M,r[4]=c*m+h*y+u*b,r[7]=c*p+h*v+u*T,r[2]=f*x+d*_+g*M,r[5]=f*m+d*y+g*b,r[8]=f*p+d*v+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Nl.makeScale(t,e)),this}rotate(t){return this.premultiply(Nl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new Qt;Mh={};bh=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe=pd();Ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=Cr("canvas")),Ts.width=t.width,Ts.height=t.height;let i=Ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},md=0,Gs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ul(i[a].image)):r.push(Ul(i[a]))}else r=Ul(i);n.url=r}return e||(t.images[this.uuid]=n),n}};gd=0,Fl=new I,fn=class s extends xi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ni,i=Ni,r=Ke,a=vn,o=Un,l=Cn,c=s.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=nr(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bs:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bs:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Mc;fn.DEFAULT_ANISOTROPY=1;xe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,M=(p+1)/2,b=(h+f)/4,T=(u+x)/4,A=(g+m)/4;return y>v&&y>M?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=T/n):v>M?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=A/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=T/r,i=A/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new fn(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rr=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Qa=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ei=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),wa.subVectors(this.max,pr),Es.subVectors(t.a,pr),As.subVectors(t.b,pr),Cs.subVectors(t.c,pr),Ai.subVectors(As,Es),Ci.subVectors(Cs,As),Ki.subVectors(Es,Cs);let e=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Ki.z,Ki.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Ki.z,0,-Ki.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Ki.y,Ki.x,0];return!Ol(e,Es,As,Cs,wa)||(e=[1,0,0,0,1,0,0,0,1],!Ol(e,Es,As,Cs,wa))?!1:(Sa.crossVectors(Ai,Ci),e=[Sa.x,Sa.y,Sa.z],Ol(e,Es,As,Cs,wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new I,new I,new I,new I,new I,new I,new I,new I],kn=new I,ba=new ei,Es=new I,As=new I,Cs=new I,Ai=new I,Ci=new I,Ki=new I,pr=new I,wa=new I,Sa=new I,Ji=new I;xd=new ei,mr=new I,zl=new I,vi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(mr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(zl)),this.expandByPoint(mr.copy(t.center).sub(zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ci=new I,Bl=new I,Ta=new I,Ri=new I,kl=new I,Ea=new I,Vl=new I,Pr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Bl.copy(t).add(e).multiplyScalar(.5),Ta.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(Bl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ta),o=Ri.dot(this.direction),l=-Ri.dot(Ta),c=Ri.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Bl).addScaledVector(Ta,f),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),i=ci.dot(ci)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,i,r){kl.subVectors(e,t),Ea.subVectors(n,t),Vl.crossVectors(kl,Ea);let a=this.direction.dot(Vl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,t);let l=o*this.direction.dot(Ea.crossVectors(Ri,Ea));if(l<0)return null;let c=o*this.direction.dot(kl.cross(Ri));if(c<0||l+c>a)return null;let h=-o*Ri.dot(Vl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,yd)}lookAt(t,e,n){let i=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Pi.crossVectors(n,Mn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Pi.crossVectors(n,Mn)),Pi.normalize(),Aa.crossVectors(Mn,Pi),i[0]=Pi.x,i[4]=Aa.x,i[8]=Mn.x,i[1]=Pi.y,i[5]=Aa.y,i[9]=Mn.y,i[2]=Pi.z,i[6]=Aa.z,i[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],y=n[7],v=n[11],M=n[15],b=i[0],T=i[4],A=i[8],S=i[12],w=i[1],R=i[5],N=i[9],U=i[13],F=i[2],G=i[6],H=i[10],j=i[14],$=i[3],st=i[7],ct=i[11],ht=i[15];return r[0]=a*b+o*w+l*F+c*$,r[4]=a*T+o*R+l*G+c*st,r[8]=a*A+o*N+l*H+c*ct,r[12]=a*S+o*U+l*j+c*ht,r[1]=h*b+u*w+f*F+d*$,r[5]=h*T+u*R+f*G+d*st,r[9]=h*A+u*N+f*H+d*ct,r[13]=h*S+u*U+f*j+d*ht,r[2]=g*b+x*w+m*F+p*$,r[6]=g*T+x*R+m*G+p*st,r[10]=g*A+x*N+m*H+p*ct,r[14]=g*S+x*U+m*j+p*ht,r[3]=_*b+y*w+v*F+M*$,r[7]=_*T+y*R+v*G+M*st,r[11]=_*A+y*N+v*H+M*ct,r[15]=_*S+y*U+v*j+M*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+x*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=u*m*c-x*f*c+x*l*d-o*m*d-u*l*p+o*f*p,y=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,v=h*x*c-g*u*c+g*o*d-a*x*d-h*o*p+a*u*p,M=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,b=e*_+n*y+i*v+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=_*T,t[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*p-n*f*p)*T,t[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*p+n*l*p)*T,t[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*T,t[4]=y*T,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*T,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*p-e*l*p)*T,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*d+e*l*d)*T,t[8]=v*T,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*T,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*T,t[12]=M*T,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*m+e*u*m)*T,t[14]=(g*o*i-a*x*i-g*n*l+e*x*l+a*n*m-e*o*m)*T,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,_=l*c,y=l*h,v=l*u,M=n.x,b=n.y,T=n.z;return i[0]=(1-(x+p))*M,i[1]=(d+v)*M,i[2]=(g-y)*M,i[3]=0,i[4]=(d-v)*b,i[5]=(1-(f+p))*b,i[6]=(m+_)*b,i[7]=0,i[8]=(g+y)*T,i[9]=(m-_)*T,i[10]=(1-(f+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Rs.set(i[0],i[1],i[2]).length(),a=Rs.set(i[4],i[5],i[6]).length(),o=Rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Vn.copy(this);let c=1/r,h=1/a,u=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===wn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Er)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=wn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===wn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Er)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rs=new I,Vn=new fe,vd=new I(0,0,0),yd=new I(1,1,1),Pi=new I,Aa=new I,Mn=new I,Sh=new fe,Th=new sn,rn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";Ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_d=0,Eh=new I,Ps=new sn,hi=new fe,Ca=new I,gr=new I,Md=new I,bd=new sn,Ah=new I(1,0,0),Ch=new I(0,1,0),Rh=new I(0,0,1),Ph={type:"added"},wd={type:"removed"},Is={type:"childadded",child:null},Gl={type:"childremoved",child:null},Ue=class s extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new rn,n=new sn,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new Qt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Rh,t)}translateOnAxis(t,e){return Eh.copy(t).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(gr,Ca,this.up):hi.lookAt(Ca,gr,this.up),this.quaternion.setFromRotationMatrix(hi),i&&(hi.extractRotation(i.matrixWorld),Ps.setFromRotationMatrix(hi),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wd),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,Md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ue.DEFAULT_UP=new I(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Gn=new I,ui=new I,Hl=new I,fi=new I,Ls=new I,Ds=new I,Ih=new I,Wl=new I,Xl=new I,ql=new I,Yl=new xe,$l=new xe,Zl=new xe,Di=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Gn.subVectors(t,e),i.cross(Gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Gn.subVectors(i,e),ui.subVectors(n,e),Hl.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(ui),l=Gn.dot(Hl),c=ui.dot(ui),h=ui.dot(Hl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Yl.setScalar(0),$l.setScalar(0),Zl.setScalar(0),Yl.fromBufferAttribute(t,e),$l.fromBufferAttribute(t,n),Zl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Yl,r.x),a.addScaledVector($l,r.y),a.addScaledVector(Zl,r.z),a}static isFrontFacing(t,e,n,i){return Gn.subVectors(n,e),ui.subVectors(t,e),Gn.cross(ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Gn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ls.subVectors(i,n),Ds.subVectors(r,n),Wl.subVectors(t,n);let l=Ls.dot(Wl),c=Ds.dot(Wl);if(l<=0&&c<=0)return e.copy(n);Xl.subVectors(t,i);let h=Ls.dot(Xl),u=Ds.dot(Xl);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ls,a);ql.subVectors(t,r);let d=Ls.dot(ql),g=Ds.dot(ql);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ds,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ih.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Ih,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(Ls,a).addScaledVector(Ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ra={h:0,s:0,l:0};Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=dd(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Kl(a,r,t+1/3),this.g=Kl(a,r,t),this.b=Kl(a,r,t-1/3)}return pe.colorSpaceToWorking(this,i),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=Ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return pe.workingToColorSpace(nn.copy(this),t),Math.round(se(nn.r*255,0,255))*65536+Math.round(se(nn.g*255,0,255))*256+Math.round(se(nn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(nn.copy(this),e);let n=nn.r,i=nn.g,r=nn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Ve){pe.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,i=nn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(Ra);let n=Ll(Ii.h,Ra.h,e),i=Ll(Ii.s,Ra.s,e),r=Ll(Ii.l,Ra.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Yt;Yt.NAMES=Ou;Sd=0,yi=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=ns,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=$a,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fi=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},di=Td();Lr=class{static toHalfFloat(t){return Ed(t)}static fromHalfFloat(t){return Ad(t)}},Be=new I,Pa=new ot,Cd=0,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pa.fromBufferAttribute(this,e),Pa.applyMatrix3(t),this.setXY(e,Pa.x,Pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=dr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),i=xn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),i=xn(i,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cc&&(t.usage=this.usage),t}},Dr=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Nr=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}},kt=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rd=0,Ln=new fe,Jl=new Ue,Ns=new I,bn=new ei,xr=new ei,qe=new I,he=class s extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ic(t)?Nr:Dr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(bn.min,xr.min),bn.expandByPoint(qe),qe.addVectors(bn.max,xr.max),bn.expandByPoint(qe)):(bn.expandByPoint(xr.min),bn.expandByPoint(xr.max))}bn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(t,c),qe.add(Ns)),i=Math.max(i,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new I,l[A]=new I;let c=new I,h=new I,u=new I,f=new ot,d=new ot,g=new ot,x=new I,m=new I;function p(A,S,w){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[A].add(x),o[S].add(x),o[w].add(x),l[A].add(m),l[S].add(m),l[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,S=_.length;A<S;++A){let w=_[A],R=w.start,N=w.count;for(let U=R,F=R+N;U<F;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new I,v=new I,M=new I,b=new I;function T(A){M.fromBufferAttribute(i,A),b.copy(M);let S=o[A];y.copy(S),y.sub(M.multiplyScalar(M.dot(S))).normalize(),v.crossVectors(b,S);let R=v.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,R)}for(let A=0,S=_.length;A<S;++A){let w=_[A],R=w.start,N=w.count;for(let U=R,F=R+N;U<F;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new we(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lh=new fe,ji=new Pr,Ia=new vi,Dh=new I,La=new I,Da=new I,Na=new I,jl=new I,Ua=new I,Nh=new I,Fa=new I,re=class extends Ue{constructor(t=new he,e=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(jl.fromBufferAttribute(u,t),a?Ua.addScaledVector(jl,h):Ua.addScaledVector(jl.sub(e),h))}e.add(Ua)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(Ia.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Ia,Dh)===null||ji.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Lh.copy(r).invert(),ji.copy(t.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,M=y;v<M;v+=3){let b=o.getX(v),T=o.getX(v+1),A=o.getX(v+2);i=Oa(this,p,t,n,c,h,u,b,T,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);i=Oa(this,a,t,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,M=y;v<M;v+=3){let b=v,T=v+1,A=v+2;i=Oa(this,p,t,n,c,h,u,b,T,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,v=m+2;i=Oa(this,a,t,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};Je=class s extends he{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function g(x,m,p,_,y,v,M,b,T,A,S){let w=v/T,R=M/A,N=v/2,U=M/2,F=b/2,G=T+1,H=A+1,j=0,$=0,st=new I;for(let ct=0;ct<H;ct++){let ht=ct*R-U;for(let zt=0;zt<G;zt++){let Kt=zt*w-N;st[x]=Kt*_,st[m]=ht*y,st[p]=F,c.push(st.x,st.y,st.z),st[x]=0,st[m]=0,st[p]=b>0?1:-1,h.push(st.x,st.y,st.z),u.push(zt/T),u.push(1-ct/A),j+=1}}for(let ct=0;ct<A;ct++)for(let ht=0;ht<T;ht++){let zt=f+ht+G*ct,Kt=f+ht+G*(ct+1),te=f+(ht+1)+G*(ct+1),ee=f+(ht+1)+G*ct;l.push(zt,Kt,ee),l.push(Kt,te,ee),$+=6}o.addGroup(d,$,S),d+=$,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};zu={clone:ps,merge:on},Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=Id(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ss=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new I,Uh=new ot,Fh=new ot,Ye=class extends ss{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Uh,Fh),e.subVectors(Fh,Uh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Il*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Us=-90,Fs=1,Hs=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ye(Us,Fs,t,e);i.layers=this.layers,this.add(i);let r=new Ye(Us,Fs,t,e);r.layers=this.layers,this.add(r);let a=new Ye(Us,Fs,t,e);a.layers=this.layers,this.add(a);let o=new Ye(Us,Fs,t,e);o.layers=this.layers,this.add(o);let l=new Ye(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new Ye(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ur=class extends fn{constructor(t=[],e=fs,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rs=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ur(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Je(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:bi});r.uniforms.tEquirect.value=e;let a=new re(i,r),o=e.minFilter;return e.minFilter===vn&&(e.minFilter=Ke),new Hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},$e=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nd={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Xs=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=class extends fn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ze,h=Ze,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tn=class extends we{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Os=new fe,Oh=new fe,za=[],zh=new ei,Ud=new fe,vr=new re,yr=new vi,Oi=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ud)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),zh.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),yr.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Os),Oh.multiplyMatrices(n,Os),vr.matrixWorld=Oh,vr.raycast(t,za);for(let a=0,o=za.length;a<o;a++){let l=za[a];l.instanceId=r,l.object=this,e.push(l)}za.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new _i(new Float32Array(i*this.count),i,this.count,Fo,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ql=new I,Fd=new I,Od=new Qt,ti=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ql.subVectors(n,e).cross(Fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ql),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Od.getNormalMatrix(t),i=this.coplanarPoint(Ql).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new vi,zd=new ot(.5,.5),Ba=new I,qs=class{constructor(t=new ti,e=new ti,n=new ti,i=new ti,r=new ti,a=new ti){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],y=r[13],v=r[14],M=r[15];if(i[0].setComponents(c-a,d-h,p-g,M-_).normalize(),i[1].setComponents(c+a,d+h,p+g,M+_).normalize(),i[2].setComponents(c+o,d+u,p+x,M+y).normalize(),i[3].setComponents(c-o,d-u,p-x,M-y).normalize(),n)i[4].setComponents(l,f,m,v).normalize(),i[5].setComponents(c-l,d-f,p-m,M-v).normalize();else if(i[4].setComponents(c-l,d-f,p-m,M-v).normalize(),e===wn)i[5].setComponents(c+l,d+f,p+m,M+v).normalize();else if(e===Er)i[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=zd.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ba.x=i.normal.x>0?t.max.x:t.min.x,Ba.y=i.normal.y>0?t.max.y:t.min.y,Ba.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zi=class extends yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},to=new I,eo=new I,Bh=new fe,_r=new Pr,ka=new vi,tc=new I,kh=new I,no=class extends Ue{constructor(t=new he,e=new zi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)to.fromBufferAttribute(e,i-1),eo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=to.distanceTo(eo);t.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(i),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;Bh.copy(i).invert(),_r.copy(t.ray).applyMatrix4(Bh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),_=h.getX(x+1),y=Va(this,t,_r,l,p,_,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Va(this,t,_r,l,x,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=Va(this,t,_r,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Va(this,t,_r,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Vh=new I,Gh=new I,as=class extends no{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Vh.fromBufferAttribute(e,i),Gh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Vh.distanceTo(Gh);t.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mi=class extends fn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},os=class extends fn{constructor(t,e,n=ii,i,r,a,o=Ze,l=Ze,c,h=ks,u=1){if(h!==ks&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Or=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ls=class s extends he{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(o,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fe=class s extends he{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function _(){let v=new I,M=new I,b=0,T=(e-t)/n;for(let A=0;A<=r;A++){let S=[],w=A/r,R=w*(e-t)+t;for(let N=0;N<=i;N++){let U=N/i,F=U*l+o,G=Math.sin(F),H=Math.cos(F);M.x=R*G,M.y=-w*n+m,M.z=R*H,u.push(M.x,M.y,M.z),v.set(G,T,H).normalize(),f.push(v.x,v.y,v.z),d.push(U,1-w),S.push(g++)}x.push(S)}for(let A=0;A<i;A++)for(let S=0;S<r;S++){let w=x[S][A],R=x[S+1][A],N=x[S+1][A+1],U=x[S][A+1];(t>0||S!==0)&&(h.push(w,R,U),b+=3),(e>0||S!==r-1)&&(h.push(R,N,U),b+=3)}c.addGroup(p,b,0),p+=b}function y(v){let M=g,b=new ot,T=new I,A=0,S=v===!0?t:e,w=v===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let R=g;for(let N=0;N<=i;N++){let F=N/i*l+o,G=Math.cos(F),H=Math.sin(F);T.x=S*H,T.y=m*w,T.z=S*G,u.push(T.x,T.y,T.z),f.push(0,w,0),b.x=G*.5+.5,b.y=H*.5*w+.5,d.push(b.x,b.y),g++}for(let N=0;N<i;N++){let U=M+N,F=R+N;v===!0?h.push(F,F+1,U):h.push(F+1,F,U),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bi=class s extends Fe{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zr=class s extends he{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new I,v=new I,M=new I;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],v),d(e[b+2],M),l(y,v,M,_)}function l(_,y,v,M){let b=M+1,T=[];for(let A=0;A<=b;A++){T[A]=[];let S=_.clone().lerp(v,A/b),w=y.clone().lerp(v,A/b),R=b-A;for(let N=0;N<=R;N++)N===0&&A===b?T[A][N]=S:T[A][N]=S.clone().lerp(w,N/R)}for(let A=0;A<b;A++)for(let S=0;S<2*(b-A)-1;S++){let w=Math.floor(S/2);S%2===0?(f(T[A][w+1]),f(T[A+1][w]),f(T[A][w])):(f(T[A][w+1]),f(T[A+1][w+1]),f(T[A+1][w]))}}function c(_){let y=new I;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new I;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=m(_)/2/Math.PI+.5,M=p(_)/Math.PI+.5;a.push(v,1-M)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],v=a[_+2],M=a[_+4],b=Math.max(y,v,M),T=Math.min(y,v,M);b>.9&&T<.1&&(y<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),M<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let _=new I,y=new I,v=new I,M=new I,b=new ot,T=new ot,A=new ot;for(let S=0,w=0;S<r.length;S+=9,w+=6){_.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),b.set(a[w+0],a[w+1]),T.set(a[w+2],a[w+3]),A.set(a[w+4],a[w+5]),M.copy(_).add(y).add(v).divideScalar(3);let R=m(M);x(b,w+0,_,R),x(T,w+2,y,R),x(A,w+4,v,R)}}function x(_,y,v,M){M<0&&_.x===1&&(a[y]=_.x-1),v.x===0&&v.z===0&&(a[y]=M/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ot:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,i=[],r=[],a=[],o=new I,l=new fe;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(se(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ys=class extends En{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},io=class extends Ys{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ga=new I,ec=new Dc,nc=new Dc,ic=new Dc,$s=class extends En{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Ga.subVectors(i[0],i[1]).add(i[0]),c=Ga);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ga.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ec.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),nc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),ic.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),nc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ic.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ec.calc(l),nc.calc(l),ic.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Br=class extends En{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wr(t,i.x,r.x,a.x,o.x),wr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends En{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wr(t,i.x,r.x,a.x,o.x),wr(t,i.y,r.y,a.y,o.y),wr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kr=class extends En{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends En{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends En{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(br(t,i.x,r.x,a.x),br(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends En{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(br(t,i.x,r.x,a.x),br(t,i.y,r.y,a.y),br(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Hh(o,l.x,c.x,h.x,u.x),Hh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},ao=Object.freeze({__proto__:null,ArcCurve:io,CatmullRomCurve3:$s,CubicBezierCurve:Br,CubicBezierCurve3:so,EllipseCurve:Ys,LineCurve:kr,LineCurve3:ro,QuadraticBezierCurve:Vr,QuadraticBezierCurve3:Gr,SplineCurve:Hr}),oo=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ao[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ao[i.type]().fromJSON(i))}return this}},Wr=class extends oo{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new kr(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Vr(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Br(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Hr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Ys(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zs=class extends Wr{constructor(t){super(t),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Wr().fromJSON(i))}return this}};fc=class{static triangulate(t,e,n=2){return qd(t,e,n)}},es=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Xh(t),qh(n,t);let a=t.length;e.forEach(Xh);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,qh(n,e[l]);let o=fc.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};$r=class s extends he{constructor(t=new Zs([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new kt(i,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:cp,y,v=!1,M,b,T,A;p&&(y=p.getSpacedPoints(h),v=!0,f=!1,M=p.computeFrenetFrames(h,!1),b=new I,T=new I,A=new I),f||(m=0,d=0,g=0,x=0);let S=o.extractPoints(c),w=S.shape,R=S.holes;if(!es.isClockWise(w)){w=w.reverse();for(let et=0,Q=R.length;et<Q;et++){let J=R[et];es.isClockWise(J)&&(R[et]=J.reverse())}}function U(et){let J=10000000000000001e-36,Z=et[0];for(let mt=1;mt<=et.length;mt++){let rt=mt%et.length,gt=et[rt],Xt=gt.x-Z.x,$t=gt.y-Z.y,P=Xt*Xt+$t*$t,E=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(Z.x),Math.abs(Z.y)),V=J*E*E;if(P<=V){et.splice(rt,1),mt--;continue}Z=gt}}U(w),R.forEach(U);let F=R.length,G=w;for(let et=0;et<F;et++){let Q=R[et];w=w.concat(Q)}function H(et,Q,J){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(Q,J)}let j=w.length;function $(et,Q,J){let Z,mt,rt,gt=et.x-Q.x,Xt=et.y-Q.y,$t=J.x-et.x,P=J.y-et.y,E=gt*gt+Xt*Xt,V=gt*P-Xt*$t;if(Math.abs(V)>Number.EPSILON){let Y=Math.sqrt(E),it=Math.sqrt($t*$t+P*P),W=Q.x-Xt/Y,bt=Q.y+gt/Y,ft=J.x-P/it,Et=J.y+$t/it,Pt=((ft-W)*P-(Et-bt)*$t)/(gt*P-Xt*$t);Z=W+gt*Pt-et.x,mt=bt+Xt*Pt-et.y;let at=Z*Z+mt*mt;if(at<=2)return new ot(Z,mt);rt=Math.sqrt(at/2)}else{let Y=!1;gt>Number.EPSILON?$t>Number.EPSILON&&(Y=!0):gt<-Number.EPSILON?$t<-Number.EPSILON&&(Y=!0):Math.sign(Xt)===Math.sign(P)&&(Y=!0),Y?(Z=-Xt,mt=gt,rt=Math.sqrt(E)):(Z=gt,mt=Xt,rt=Math.sqrt(E/2))}return new ot(Z/rt,mt/rt)}let st=[];for(let et=0,Q=G.length,J=Q-1,Z=et+1;et<Q;et++,J++,Z++)J===Q&&(J=0),Z===Q&&(Z=0),st[et]=$(G[et],G[J],G[Z]);let ct=[],ht,zt=st.concat();for(let et=0,Q=F;et<Q;et++){let J=R[et];ht=[];for(let Z=0,mt=J.length,rt=mt-1,gt=Z+1;Z<mt;Z++,rt++,gt++)rt===mt&&(rt=0),gt===mt&&(gt=0),ht[Z]=$(J[Z],J[rt],J[gt]);ct.push(ht),zt=zt.concat(ht)}let Kt;if(m===0)Kt=es.triangulateShape(G,R);else{let et=[],Q=[];for(let J=0;J<m;J++){let Z=J/m,mt=d*Math.cos(Z*Math.PI/2),rt=g*Math.sin(Z*Math.PI/2)+x;for(let gt=0,Xt=G.length;gt<Xt;gt++){let $t=H(G[gt],st[gt],rt);Lt($t.x,$t.y,-mt),Z===0&&et.push($t)}for(let gt=0,Xt=F;gt<Xt;gt++){let $t=R[gt];ht=ct[gt];let P=[];for(let E=0,V=$t.length;E<V;E++){let Y=H($t[E],ht[E],rt);Lt(Y.x,Y.y,-mt),Z===0&&P.push(Y)}Z===0&&Q.push(P)}}Kt=es.triangulateShape(et,Q)}let te=Kt.length,ee=g+x;for(let et=0;et<j;et++){let Q=f?H(w[et],zt[et],ee):w[et];v?(T.copy(M.normals[0]).multiplyScalar(Q.x),b.copy(M.binormals[0]).multiplyScalar(Q.y),A.copy(y[0]).add(T).add(b),Lt(A.x,A.y,A.z)):Lt(Q.x,Q.y,0)}for(let et=1;et<=h;et++)for(let Q=0;Q<j;Q++){let J=f?H(w[Q],zt[Q],ee):w[Q];v?(T.copy(M.normals[et]).multiplyScalar(J.x),b.copy(M.binormals[et]).multiplyScalar(J.y),A.copy(y[et]).add(T).add(b),Lt(A.x,A.y,A.z)):Lt(J.x,J.y,u/h*et)}for(let et=m-1;et>=0;et--){let Q=et/m,J=d*Math.cos(Q*Math.PI/2),Z=g*Math.sin(Q*Math.PI/2)+x;for(let mt=0,rt=G.length;mt<rt;mt++){let gt=H(G[mt],st[mt],Z);Lt(gt.x,gt.y,u+J)}for(let mt=0,rt=R.length;mt<rt;mt++){let gt=R[mt];ht=ct[mt];for(let Xt=0,$t=gt.length;Xt<$t;Xt++){let P=H(gt[Xt],ht[Xt],Z);v?Lt(P.x,P.y+y[h-1].y,y[h-1].x+J):Lt(P.x,P.y,u+J)}}}K(),nt();function K(){let et=i.length/3;if(f){let Q=0,J=j*Q;for(let Z=0;Z<te;Z++){let mt=Kt[Z];At(mt[2]+J,mt[1]+J,mt[0]+J)}Q=h+m*2,J=j*Q;for(let Z=0;Z<te;Z++){let mt=Kt[Z];At(mt[0]+J,mt[1]+J,mt[2]+J)}}else{for(let Q=0;Q<te;Q++){let J=Kt[Q];At(J[2],J[1],J[0])}for(let Q=0;Q<te;Q++){let J=Kt[Q];At(J[0]+j*h,J[1]+j*h,J[2]+j*h)}}n.addGroup(et,i.length/3-et,0)}function nt(){let et=i.length/3,Q=0;Mt(G,Q),Q+=G.length;for(let J=0,Z=R.length;J<Z;J++){let mt=R[J];Mt(mt,Q),Q+=mt.length}n.addGroup(et,i.length/3-et,1)}function Mt(et,Q){let J=et.length;for(;--J>=0;){let Z=J,mt=J-1;mt<0&&(mt=et.length-1);for(let rt=0,gt=h+m*2;rt<gt;rt++){let Xt=j*rt,$t=j*(rt+1),P=Q+Z+Xt,E=Q+mt+Xt,V=Q+mt+$t,Y=Q+Z+$t;Jt(P,E,V,Y)}}}function Lt(et,Q,J){l.push(et),l.push(Q),l.push(J)}function At(et,Q,J){de(et),de(Q),de(J);let Z=i.length/3,mt=_.generateTopUV(n,i,Z-3,Z-2,Z-1);L(mt[0]),L(mt[1]),L(mt[2])}function Jt(et,Q,J,Z){de(et),de(Q),de(Z),de(Q),de(J),de(Z);let mt=i.length/3,rt=_.generateSideWallUV(n,i,mt-6,mt-3,mt-2,mt-1);L(rt[0]),L(rt[1]),L(rt[3]),L(rt[1]),L(rt[2]),L(rt[3])}function de(et){i.push(l[et*3+0]),i.push(l[et*3+1]),i.push(l[et*3+2])}function L(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ao[i.type]().fromJSON(i)),new s(n,t.options)}},cp={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-u),new ot(f,1-g),new ot(x,1-p)]:[new ot(o,1-l),new ot(h,1-u),new ot(d,1-g),new ot(m,1-p)]}};Zr=class s extends zr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Kr=class s extends he{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=se(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,f=new ot,d=new I,g=new I,x=new I,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=e;_++){let y=n+_*h*i,v=Math.sin(y),M=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*M,a.push(u.x,u.y,u.z),f.x=_/e,f.y=b/(t.length-1),o.push(f.x,f.y);let T=l[3*b+0]*v,A=l[3*b+1],S=l[3*b+0]*M;c.push(T,A,S)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,M=v,b=v+t.length,T=v+t.length+1,A=v+1;r.push(M,b,A),r.push(T,A,b)}this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("uv",new kt(o,2)),this.setAttribute("normal",new kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Jr=class s extends zr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},dn=class s extends he{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*f-a;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-_,0),x.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let y=_+c*p,v=_+c*(p+1),M=_+1+c*(p+1),b=_+1+c*p;d.push(y,v,b),d.push(v,M,b)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Hn=class s extends he{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let b=M/e;u.x=-t*Math.cos(i+b*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+b*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(b+v,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let y=h[p][_+1],v=h[p][_],M=h[p+1][_],b=h[p+1][_+1];(p!==0||a>0)&&d.push(y,v,b),(p!==n-1||l<Math.PI)&&d.push(v,M,b)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Dn=class s extends he{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let x=g/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let x=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,_=(i+1)*d+g;a.push(x,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},jr=class s extends he{constructor(t=new Gr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ot,h=new I,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),_(),p()}function m(y){h=t.getPointAt(y/e,h);let v=a.normals[y],M=a.binormals[y];for(let b=0;b<=i;b++){let T=b/i*Math.PI*2,A=Math.sin(T),S=-Math.cos(T);l.x=S*v.x+A*M.x,l.y=S*v.y+A*M.y,l.z=S*v.z+A*M.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=i;v++){let M=(i+1)*(y-1)+(v-1),b=(i+1)*y+(v-1),T=(i+1)*y+v,A=(i+1)*(y-1)+v;g.push(M,b,A),g.push(b,T,A)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=i;v++)c.x=y/e,c.y=v/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ao[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},an=class extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lo=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},co=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};hs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ho=class extends hs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ac:r=t,o=2*e-n;break;case oc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ac:a=t,l=2*n-e;break;case oc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+_*a[c+M]+y*a[l+M]+v*a[u+M];return r}},uo=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},fo=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xa(e,this.TimeBufferType),this.values=Xa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xa(t.times,Array),values:Xa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ho(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case Ka:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&up(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Ka;ki=class extends An{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Sr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;po=class extends An{constructor(t,e,n,i){super(t,e,n,i)}};po.prototype.ValueTypeName="color";mo=class extends An{constructor(t,e,n,i){super(t,e,n,i)}};mo.prototype.ValueTypeName="number";go=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qr=class extends An{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;Vi=class extends An{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Sr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;xo=class extends An{constructor(t,e,n,i){super(t,e,n,i)}};xo.prototype.ValueTypeName="vector";vo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hu=new vo,yo=class{constructor(t){this.manager=t!==void 0?t:Hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";Js=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ta=class extends Js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sc=new fe,Yh=new I,$h=new I,_o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),$h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($h),e.updateMatrixWorld(),sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dc=class extends _o{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ar*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ea=class extends Js{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new dc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},na=class extends ss{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pc=class extends _o{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new pc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},us=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Mo=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Nc="\\[\\]\\.:\\/",fp=new RegExp("["+Nc+"]","g"),Uc="[^"+Nc+"]",dp="[^"+Nc.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",Uc),mp=/(WCOD+)?/.source.replace("WCOD",dp),gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),vp=new RegExp("^"+pp+mp+gp+xp+"$"),yp=["material","materials","bones","map"],mc=class{constructor(t,e,n){let i=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(t){let e=vp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=mc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Ix=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function pf(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function bp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}function ig(s,t,e,n,i,r,a){let o=new Yt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,M=g(y);M===null?p(o,l):M&&M.isColor&&(p(M,1),v=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===sa)?(h===void 0&&(h=new re(new Je(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:ps(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ms.copy(v.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(ms)),h.material.toneMapped=pe.getTransfer(M.colorSpace)!==ye,(u!==M||f!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new re(new dn(2,2),new Ce({name:"BackgroundMaterial",uniforms:ps(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=pe.getTransfer(M.colorSpace)!==ye,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(pl,Lc(s)),n.buffers.color.setClear(pl.r,pl.g,pl.b,v,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:m,dispose:_}}function sg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(w,R,N,U,F){let G=!1,H=u(U,N,R);r!==H&&(r=H,c(r.object)),G=d(w,U,N,F),G&&g(w,U,N,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(w,R,N,U),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,R,N){let U=N.wireframe===!0,F=n[w.id];F===void 0&&(F={},n[w.id]=F);let G=F[R.id];G===void 0&&(G={},F[R.id]=G);let H=G[U];return H===void 0&&(H=f(l()),G[U]=H),H}function f(w){let R=[],N=[],U=[];for(let F=0;F<e;F++)R[F]=0,N[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:U,object:w,attributes:{},index:null}}function d(w,R,N,U){let F=r.attributes,G=R.attributes,H=0,j=N.getAttributes();for(let $ in j)if(j[$].location>=0){let ct=F[$],ht=G[$];if(ht===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(ht=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(ht=w.instanceColor)),ct===void 0||ct.attribute!==ht||ht&&ct.data!==ht.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(w,R,N,U){let F={},G=R.attributes,H=0,j=N.getAttributes();for(let $ in j)if(j[$].location>=0){let ct=G[$];ct===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(ct=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(ct=w.instanceColor));let ht={};ht.attribute=ct,ct&&ct.data&&(ht.data=ct.data),F[$]=ht,H++}r.attributes=F,r.attributesNum=H,r.index=U}function x(){let w=r.newAttributes;for(let R=0,N=w.length;R<N;R++)w[R]=0}function m(w){p(w,0)}function p(w,R){let N=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;N[w]=1,U[w]===0&&(s.enableVertexAttribArray(w),U[w]=1),F[w]!==R&&(s.vertexAttribDivisor(w,R),F[w]=R)}function _(){let w=r.newAttributes,R=r.enabledAttributes;for(let N=0,U=R.length;N<U;N++)R[N]!==w[N]&&(s.disableVertexAttribArray(N),R[N]=0)}function y(w,R,N,U,F,G,H){H===!0?s.vertexAttribIPointer(w,R,N,F,G):s.vertexAttribPointer(w,R,N,U,F,G)}function v(w,R,N,U){x();let F=U.attributes,G=N.getAttributes(),H=R.defaultAttributeValues;for(let j in G){let $=G[j];if($.location>=0){let st=F[j];if(st===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(st=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(st=w.instanceColor)),st!==void 0){let ct=st.normalized,ht=st.itemSize,zt=t.get(st);if(zt===void 0)continue;let Kt=zt.buffer,te=zt.type,ee=zt.bytesPerElement,K=te===s.INT||te===s.UNSIGNED_INT||st.gpuType===Do;if(st.isInterleavedBufferAttribute){let nt=st.data,Mt=nt.stride,Lt=st.offset;if(nt.isInstancedInterleavedBuffer){for(let At=0;At<$.locationSize;At++)p($.location+At,nt.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let At=0;At<$.locationSize;At++)m($.location+At);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let At=0;At<$.locationSize;At++)y($.location+At,ht/$.locationSize,te,ct,Mt*ee,(Lt+ht/$.locationSize*At)*ee,K)}else{if(st.isInstancedBufferAttribute){for(let nt=0;nt<$.locationSize;nt++)p($.location+nt,st.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let nt=0;nt<$.locationSize;nt++)m($.location+nt);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let nt=0;nt<$.locationSize;nt++)y($.location+nt,ht/$.locationSize,te,ct,ht*ee,ht/$.locationSize*nt*ee,K)}}else if(H!==void 0){let ct=H[j];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv($.location,ct);break;case 3:s.vertexAttrib3fv($.location,ct);break;case 4:s.vertexAttrib4fv($.location,ct);break;default:s.vertexAttrib1fv($.location,ct)}}}}_()}function M(){A();for(let w in n){let R=n[w];for(let N in R){let U=R[N];for(let F in U)h(U[F].object),delete U[F];delete R[N]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let N in R){let U=R[N];for(let F in U)h(U[F].object),delete U[F];delete R[N]}delete n[w.id]}function T(w){for(let R in n){let N=n[R];if(N[w.id]===void 0)continue;let U=N[w.id];for(let F in U)h(U[F].object),delete U[F];delete N[w.id]}}function A(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function rg(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ag(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==Un&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let A=T===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Cn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==qn&&!A)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:M,maxSamples:b}}function og(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ti,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,y=_*4,v=p.clippingState||null;l.value=v,v=h(g,f,y,d);for(let M=0;M!==y;++M)v[M]=e[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function lg(s){let t=new WeakMap;function e(a,o){return o===Po?a.mapping=fs:o===Io&&(a.mapping=ds),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Po||o===Io)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new rs(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function hg(s){let t=[],e=[],n=[],i=s,r=s-sr+1+Wu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-sr?l=Wu[a-s+sr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),y=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let b=0;b<d;b++){let T=b%3*2/3-1,A=b>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(S,x*g*b),y.set(f,m*g*b);let w=[b,b,b,b,b,b];v.set(w,p*g*b)}let M=new he;M.setAttribute("position",new we(_,x)),M.setAttribute("uv",new we(y,m)),M.setAttribute("faceIndex",new we(v,p)),t.push(M),i>sr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Yu(s,t,e){let n=new Sn(s,t,e);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ml(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ug(s,t,e){let n=new Float32Array(vs),i=new I(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:jc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function $u(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Zu(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function fg(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Po||l===Io,h=l===fs||l===ds;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new xl(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new xl(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function dg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function pg(s,t,e,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let M=_[y+0],b=_[y+1],T=_[y+2];f.push(M,b,b,T,T,M)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let M=y+0,b=y+1,T=y+2;f.push(M,b,b,T,T,M)}}else return;let m=new(Ic(f)?Nr:Dr)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function mg(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function xg(s,t,e){let n=new WeakMap,i=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*M*4*u),T=new Rr(b,v,M,u);T.type=qn,T.needsUpdate=!0;let A=y*4;for(let w=0;w<u;w++){let R=m[w],N=p[w],U=_[w],F=v*M*4*w;for(let G=0;G<R.count;G++){let H=G*A;d===!0&&(i.fromBufferAttribute(R,G),b[F+H+0]=i.x,b[F+H+1]=i.y,b[F+H+2]=i.z,b[F+H+3]=0),g===!0&&(i.fromBufferAttribute(N,G),b[F+H+4]=i.x,b[F+H+5]=i.y,b[F+H+6]=i.z,b[F+H+7]=0),x===!0&&(i.fromBufferAttribute(U,G),b[F+H+8]=i.x,b[F+H+9]=i.y,b[F+H+10]=i.z,b[F+H+11]=U.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new ot(v,M)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function vg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}function ar(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Ju[i];if(r===void 0&&(r=new Float32Array(i),Ju[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ge(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function yl(s,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function yg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function _g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function wg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;ef.set(n),s.uniformMatrix2fv(this.addr,!1,ef),He(e,n)}}function Sg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;tf.set(n),s.uniformMatrix3fv(this.addr,!1,tf),He(e,n)}}function Tg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;Qu.set(n),s.uniformMatrix4fv(this.addr,!1,Qu),He(e,n)}}function Eg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function Rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function Pg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function Ng(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ku.compareFunction=Rc,r=Ku):r=mf,e.setTexture2D(t||r,i)}function Ug(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||xf,i)}function Fg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||vf,i)}function Og(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||gf,i)}function zg(s){switch(s){case 5126:return yg;case 35664:return _g;case 35665:return Mg;case 35666:return bg;case 35674:return wg;case 35675:return Sg;case 35676:return Tg;case 5124:case 35670:return Eg;case 35667:case 35671:return Ag;case 35668:case 35672:return Cg;case 35669:case 35673:return Rg;case 5125:return Pg;case 36294:return Ig;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}function Bg(s,t){s.uniform1fv(this.addr,t)}function kg(s,t){let e=ar(t,this.size,2);s.uniform2fv(this.addr,e)}function Vg(s,t){let e=ar(t,this.size,3);s.uniform3fv(this.addr,e)}function Gg(s,t){let e=ar(t,this.size,4);s.uniform4fv(this.addr,e)}function Hg(s,t){let e=ar(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Wg(s,t){let e=ar(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Xg(s,t){let e=ar(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function qg(s,t){s.uniform1iv(this.addr,t)}function Yg(s,t){s.uniform2iv(this.addr,t)}function $g(s,t){s.uniform3iv(this.addr,t)}function Zg(s,t){s.uniform4iv(this.addr,t)}function Kg(s,t){s.uniform1uiv(this.addr,t)}function Jg(s,t){s.uniform2uiv(this.addr,t)}function jg(s,t){s.uniform3uiv(this.addr,t)}function Qg(s,t){s.uniform4uiv(this.addr,t)}function t1(s,t,e){let n=this.cache,i=t.length,r=yl(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||mf,r[a])}function e1(s,t,e){let n=this.cache,i=t.length,r=yl(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||xf,r[a])}function n1(s,t,e){let n=this.cache,i=t.length,r=yl(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||vf,r[a])}function i1(s,t,e){let n=this.cache,i=t.length,r=yl(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||gf,r[a])}function s1(s){switch(s){case 5126:return Bg;case 35664:return kg;case 35665:return Vg;case 35666:return Gg;case 35674:return Hg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return $g;case 35669:case 35673:return Zg;case 5125:return Kg;case 36294:return Jg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}function nf(s,t){s.seq.push(t),s.map[t.id]=t}function r1(s,t,e){let n=s.name,i=n.length;for(Hc.lastIndex=0;;){let r=Hc.exec(n),a=Hc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){nf(e,c===void 0?new Wc(o,s,t):new Xc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new qc(o),nf(e,u)),e=u}}}function sf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}function l1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function c1(s){pe._getMatrix(rf,pe.workingColorSpace,s);let t=`mat3( ${rf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(s)){case Tr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function af(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+l1(s.getShaderSource(t),o)}else return r}function h1(s,t){let e=c1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function u1(s,t){let e;switch(t){case xu:e="Linear";break;case vu:e="Reinhard";break;case yu:e="Cineon";break;case _u:e="ACESFilmic";break;case bu:e="AgX";break;case wu:e="Neutral";break;case Mu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function f1(){pe.getLuminanceCoefficients(gl);let s=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function p1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ua(s){return s!==""}function of(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Yc(s){return s.replace(g1,v1)}function v1(s,t){let e=ie[t];if(e===void 0){let n=x1.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yc(e)}function cf(s){return s.replace(y1,_1)}function _1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function hf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function M1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===xc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===bo?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function b1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fs:case ds:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function w1(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ds&&(t="ENVMAP_MODE_REFRACTION"),t}function S1(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case _c:t="ENVMAP_BLENDING_MULTIPLY";break;case mu:t="ENVMAP_BLENDING_MIX";break;case gu:t="ENVMAP_BLENDING_ADD";break}return t}function T1(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function E1(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=M1(e),c=b1(e),h=w1(e),u=S1(e),f=T1(e),d=d1(e),g=p1(r),x=i.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ua).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ua).join(`
`),p.length>0&&(p+=`
`)):(m=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),p=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Xn?u1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,h1("linearToOutputTexel",e.outputColorSpace),f1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),a=Yc(a),a=of(a,e),a=lf(a,e),o=Yc(o),o=of(o,e),o=lf(o,e),a=cf(a),o=cf(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+a,v=_+p+o,M=sf(i,i.VERTEX_SHADER,y),b=sf(i,i.FRAGMENT_SHADER,v);i.attachShader(x,M),i.attachShader(x,b),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(x)||"",U=i.getShaderInfoLog(M)||"",F=i.getShaderInfoLog(b)||"",G=N.trim(),H=U.trim(),j=F.trim(),$=!0,st=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,M,b);else{let ct=af(i,M,"vertex"),ht=af(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+ct+`
`+ht)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||j==="")&&(st=!1);st&&(R.diagnostics={runnable:$,programLog:G,vertexShader:{log:H,prefix:m},fragmentShader:{log:j,prefix:p}})}i.deleteShader(M),i.deleteShader(b),A=new rr(i,x),S=m1(i,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,a1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}function C1(s,t,e,n,i,r,a){let o=new Ir,l=new $c,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,R,N,U){let F=N.fog,G=U.geometry,H=S.isMeshStandardMaterial?N.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),$=j&&j.mapping===sa?j.image.height:null,st=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ht=ct!==void 0?ct.length:0,zt=0;G.morphAttributes.position!==void 0&&(zt=1),G.morphAttributes.normal!==void 0&&(zt=2),G.morphAttributes.color!==void 0&&(zt=3);let Kt,te,ee,K;if(st){let ve=si[st];Kt=ve.vertexShader,te=ve.fragmentShader}else Kt=S.vertexShader,te=S.fragmentShader,l.update(S),ee=l.getVertexShaderID(S),K=l.getFragmentShaderID(S);let nt=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),Lt=U.isInstancedMesh===!0,At=U.isBatchedMesh===!0,Jt=!!S.map,de=!!S.matcap,L=!!j,et=!!S.aoMap,Q=!!S.lightMap,J=!!S.bumpMap,Z=!!S.normalMap,mt=!!S.displacementMap,rt=!!S.emissiveMap,gt=!!S.metalnessMap,Xt=!!S.roughnessMap,$t=S.anisotropy>0,P=S.clearcoat>0,E=S.dispersion>0,V=S.iridescence>0,Y=S.sheen>0,it=S.transmission>0,W=$t&&!!S.anisotropyMap,bt=P&&!!S.clearcoatMap,ft=P&&!!S.clearcoatNormalMap,Et=P&&!!S.clearcoatRoughnessMap,Pt=V&&!!S.iridescenceMap,at=V&&!!S.iridescenceThicknessMap,wt=Y&&!!S.sheenColorMap,Ft=Y&&!!S.sheenRoughnessMap,Ot=!!S.specularMap,St=!!S.specularColorMap,ne=!!S.specularIntensityMap,O=it&&!!S.transmissionMap,dt=it&&!!S.thicknessMap,yt=!!S.gradientMap,It=!!S.alphaMap,lt=S.alphaTest>0,tt=!!S.alphaHash,Ut=!!S.extensions,jt=Xn;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(jt=s.toneMapping);let Te={shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:Kt,fragmentShader:te,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:At,batchingColor:At&&U._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&U.instanceColor!==null,instancingMorph:Lt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?s.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:gi,alphaToCoverage:!!S.alphaToCoverage,map:Jt,matcap:de,envMap:L,envMapMode:L&&j.mapping,envMapCubeUVHeight:$,aoMap:et,lightMap:Q,bumpMap:J,normalMap:Z,displacementMap:f&&mt,emissiveMap:rt,normalMapObjectSpace:Z&&S.normalMapType===Au,normalMapTangentSpace:Z&&S.normalMapType===Cc,metalnessMap:gt,roughnessMap:Xt,anisotropy:$t,anisotropyMap:W,clearcoat:P,clearcoatMap:bt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Et,dispersion:E,iridescence:V,iridescenceMap:Pt,iridescenceThicknessMap:at,sheen:Y,sheenColorMap:wt,sheenRoughnessMap:Ft,specularMap:Ot,specularColorMap:St,specularIntensityMap:ne,transmission:it,transmissionMap:O,thicknessMap:dt,gradientMap:yt,opaque:S.transparent===!1&&S.blending===ns&&S.alphaToCoverage===!1,alphaMap:It,alphaTest:lt,alphaHash:tt,combine:S.combine,mapUv:Jt&&x(S.map.channel),aoMapUv:et&&x(S.aoMap.channel),lightMapUv:Q&&x(S.lightMap.channel),bumpMapUv:J&&x(S.bumpMap.channel),normalMapUv:Z&&x(S.normalMap.channel),displacementMapUv:mt&&x(S.displacementMap.channel),emissiveMapUv:rt&&x(S.emissiveMap.channel),metalnessMapUv:gt&&x(S.metalnessMap.channel),roughnessMapUv:Xt&&x(S.roughnessMap.channel),anisotropyMapUv:W&&x(S.anisotropyMap.channel),clearcoatMapUv:bt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ft&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(S.sheenRoughnessMap.channel),specularMapUv:Ot&&x(S.specularMap.channel),specularColorMapUv:St&&x(S.specularColorMap.channel),specularIntensityMapUv:ne&&x(S.specularIntensityMap.channel),transmissionMapUv:O&&x(S.transmissionMap.channel),thicknessMapUv:dt&&x(S.thicknessMap.channel),alphaMapUv:It&&x(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Z||$t),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Jt||It),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:U.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:zt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:jt,decodeVideoTexture:Jt&&S.map.isVideoTexture===!0&&pe.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:rt&&S.emissiveMap.isVideoTexture===!0&&pe.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Oe,flipSided:S.side===je,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ut&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&S.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)w.push(R),w.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(_(w,S),y(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function _(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let w=g[S.type],R;if(w){let N=si[w];R=zu.clone(N.uniforms)}else R=S.uniforms;return R}function M(S,w){let R;for(let N=0,U=h.length;N<U;N++){let F=h[N];if(F.cacheKey===w){R=F,++R.usedTimes;break}}return R===void 0&&(R=new E1(s,w,S,r),h.push(R)),R}function b(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:A}}function R1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function P1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function uf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ff(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||P1),n.length>1&&n.sort(f||uf),i.length>1&&i.sort(f||uf)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function I1(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new ff,s.set(n,[a])):i>=r.length?(a=new ff,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function L1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Yt};break;case"SpotLight":e={position:new I,direction:new I,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function D1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function U1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function F1(s){let t=new L1,e=D1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new fe,a=new fe;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,y=0,v=0,M=0,b=0,T=0;c.sort(U1);for(let S=0,w=c.length;S<w;S++){let R=c[S],N=R.color,U=R.intensity,F=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*U,u+=N.g*U,f+=N.b*U;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],U);T++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,$=e.get(R);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=R.shadow.matrix,_++}n.directional[d]=H,d++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(N).multiplyScalar(U),H.distance=F,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[x]=H;let j=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,j.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[x]=j.matrix,R.castShadow){let $=e.get(R);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=G,v++}x++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(N).multiplyScalar(U),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=H,m++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let j=R.shadow,$=e.get(R);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,$.shadowCameraNear=j.camera.near,$.shadowCameraFar=j.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=H,g++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(U),H.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[p]=H,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==M||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=M,A.numLightProbes=T,n.version=N1++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function df(s){let t=new F1(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function O1(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new df(s),t.set(i,[o])):r>=a.length?(o=new df(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function k1(s,t,e){let n=new qs,i=new ot,r=new ot,a=new xe,o=new lo({depthPacking:Eu}),l=new co,c={},h=e.maxTextureSize,u={[mi]:je,[je]:mi,[Oe]:Oe},f=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:z1,fragmentShader:B1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new he;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xc;let p=this.type;this.render=function(b,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=s.getRenderTarget(),w=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),N=s.state;N.setBlending(bi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=p!==ni&&this.type===ni,F=p===ni&&this.type!==ni;for(let G=0,H=b.length;G<H;G++){let j=b[G],$=j.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);let st=$.getFrameExtents();if(i.multiply(st),r.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/st.x),i.x=r.x*st.x,$.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/st.y),i.y=r.y*st.y,$.mapSize.y=r.y)),$.map===null||U===!0||F===!0){let ht=this.type!==ni?{minFilter:Ze,magFilter:Ze}:{};$.map!==null&&$.map.dispose(),$.map=new Sn(i.x,i.y,ht),$.map.texture.name=j.name+".shadowMap",$.camera.updateProjectionMatrix()}s.setRenderTarget($.map),s.clear();let ct=$.getViewportCount();for(let ht=0;ht<ct;ht++){let zt=$.getViewport(ht);a.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),N.viewport(a),$.updateMatrices(j,ht),n=$.getFrustum(),v(T,A,$.camera,j,this.type)}$.isPointLightShadow!==!0&&this.type===ni&&_($,A),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,w,R)};function _(b,T){let A=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Sn(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,A,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,A,d,x,null)}function y(b,T,A,S){let w=null,R=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)w=R;else if(w=A.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let N=w.uuid,U=T.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let G=F[U];G===void 0&&(G=w.clone(),F[U]=G,T.addEventListener("dispose",M)),w=G}if(w.visible=T.visible,w.wireframe=T.wireframe,S===ni?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=s.properties.get(w);N.light=A}return w}function v(b,T,A,S,w){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===ni)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let U=t.update(b),F=b.material;if(Array.isArray(F)){let G=U.groups;for(let H=0,j=G.length;H<j;H++){let $=G[H],st=F[$.materialIndex];if(st&&st.visible){let ct=y(b,st,S,w);b.onBeforeShadow(s,b,T,A,U,ct,$),s.renderBufferDirect(A,null,U,ct,b,$),b.onAfterShadow(s,b,T,A,U,ct,$)}}}else if(F.visible){let G=y(b,F,S,w);b.onBeforeShadow(s,b,T,A,U,G,null),s.renderBufferDirect(A,null,U,G,b,null),b.onAfterShadow(s,b,T,A,U,G,null)}}let N=b.children;for(let U=0,F=N.length;U<F;U++)v(N[U],T,A,S,w)}function M(b){b.target.removeEventListener("dispose",M);for(let A in c){let S=c[A],w=b.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}function G1(s,t){function e(){let O=!1,dt=new xe,yt=null,It=new xe(0,0,0,0);return{setMask:function(lt){yt!==lt&&!O&&(s.colorMask(lt,lt,lt,lt),yt=lt)},setLocked:function(lt){O=lt},setClear:function(lt,tt,Ut,jt,Te){Te===!0&&(lt*=jt,tt*=jt,Ut*=jt),dt.set(lt,tt,Ut,jt),It.equals(dt)===!1&&(s.clearColor(lt,tt,Ut,jt),It.copy(dt))},reset:function(){O=!1,yt=null,It.set(-1,0,0,0)}}}function n(){let O=!1,dt=!1,yt=null,It=null,lt=null;return{setReversed:function(tt){if(dt!==tt){let Ut=t.get("EXT_clip_control");tt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),dt=tt;let jt=lt;lt=null,this.setClear(jt)}},getReversed:function(){return dt},setTest:function(tt){tt?nt(s.DEPTH_TEST):Mt(s.DEPTH_TEST)},setMask:function(tt){yt!==tt&&!O&&(s.depthMask(tt),yt=tt)},setFunc:function(tt){if(dt&&(tt=V1[tt]),It!==tt){switch(tt){case wo:s.depthFunc(s.NEVER);break;case So:s.depthFunc(s.ALWAYS);break;case To:s.depthFunc(s.LESS);break;case is:s.depthFunc(s.LEQUAL);break;case Eo:s.depthFunc(s.EQUAL);break;case Ao:s.depthFunc(s.GEQUAL);break;case Co:s.depthFunc(s.GREATER);break;case Ro:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}It=tt}},setLocked:function(tt){O=tt},setClear:function(tt){lt!==tt&&(dt&&(tt=1-tt),s.clearDepth(tt),lt=tt)},reset:function(){O=!1,yt=null,It=null,lt=null,dt=!1}}}function i(){let O=!1,dt=null,yt=null,It=null,lt=null,tt=null,Ut=null,jt=null,Te=null;return{setTest:function(ve){O||(ve?nt(s.STENCIL_TEST):Mt(s.STENCIL_TEST))},setMask:function(ve){dt!==ve&&!O&&(s.stencilMask(ve),dt=ve)},setFunc:function(ve,oi,Qn){(yt!==ve||It!==oi||lt!==Qn)&&(s.stencilFunc(ve,oi,Qn),yt=ve,It=oi,lt=Qn)},setOp:function(ve,oi,Qn){(tt!==ve||Ut!==oi||jt!==Qn)&&(s.stencilOp(ve,oi,Qn),tt=ve,Ut=oi,jt=Qn)},setLocked:function(ve){O=ve},setClear:function(ve){Te!==ve&&(s.clearStencil(ve),Te=ve)},reset:function(){O=!1,dt=null,yt=null,It=null,lt=null,tt=null,Ut=null,jt=null,Te=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,M=null,b=null,T=new Yt(0,0,0),A=0,S=!1,w=null,R=null,N=null,U=null,F=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec($)[1]),H=j>=1):$.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=j>=2);let st=null,ct={},ht=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),Kt=new xe().fromArray(ht),te=new xe().fromArray(zt);function ee(O,dt,yt,It){let lt=new Uint8Array(4),tt=s.createTexture();s.bindTexture(O,tt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<yt;Ut++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,It,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(dt+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return tt}let K={};K[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(s.DEPTH_TEST),a.setFunc(is),J(!1),Z(gc),nt(s.CULL_FACE),et(bi);function nt(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Mt(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Lt(O,dt){return u[O]!==dt?(s.bindFramebuffer(O,dt),u[O]=dt,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=dt),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function At(O,dt){let yt=d,It=!1;if(O){yt=f.get(dt),yt===void 0&&(yt=[],f.set(dt,yt));let lt=O.textures;if(yt.length!==lt.length||yt[0]!==s.COLOR_ATTACHMENT0){for(let tt=0,Ut=lt.length;tt<Ut;tt++)yt[tt]=s.COLOR_ATTACHMENT0+tt;yt.length=lt.length,It=!0}}else yt[0]!==s.BACK&&(yt[0]=s.BACK,It=!0);It&&s.drawBuffers(yt)}function Jt(O){return g!==O?(s.useProgram(O),g=O,!0):!1}let de={[Ui]:s.FUNC_ADD,[jh]:s.FUNC_SUBTRACT,[Qh]:s.FUNC_REVERSE_SUBTRACT};de[tu]=s.MIN,de[eu]=s.MAX;let L={[nu]:s.ZERO,[iu]:s.ONE,[su]:s.SRC_COLOR,[Ya]:s.SRC_ALPHA,[hu]:s.SRC_ALPHA_SATURATE,[lu]:s.DST_COLOR,[au]:s.DST_ALPHA,[ru]:s.ONE_MINUS_SRC_COLOR,[$a]:s.ONE_MINUS_SRC_ALPHA,[cu]:s.ONE_MINUS_DST_COLOR,[ou]:s.ONE_MINUS_DST_ALPHA,[uu]:s.CONSTANT_COLOR,[fu]:s.ONE_MINUS_CONSTANT_COLOR,[du]:s.CONSTANT_ALPHA,[pu]:s.ONE_MINUS_CONSTANT_ALPHA};function et(O,dt,yt,It,lt,tt,Ut,jt,Te,ve){if(O===bi){x===!0&&(Mt(s.BLEND),x=!1);return}if(x===!1&&(nt(s.BLEND),x=!0),O!==Jh){if(O!==m||ve!==S){if((p!==Ui||v!==Ui)&&(s.blendEquation(s.FUNC_ADD),p=Ui,v=Ui),ve)switch(O){case ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wn:s.blendFunc(s.ONE,s.ONE);break;case vc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,y=null,M=null,b=null,T.set(0,0,0),A=0,m=O,S=ve}return}lt=lt||dt,tt=tt||yt,Ut=Ut||It,(dt!==p||lt!==v)&&(s.blendEquationSeparate(de[dt],de[lt]),p=dt,v=lt),(yt!==_||It!==y||tt!==M||Ut!==b)&&(s.blendFuncSeparate(L[yt],L[It],L[tt],L[Ut]),_=yt,y=It,M=tt,b=Ut),(jt.equals(T)===!1||Te!==A)&&(s.blendColor(jt.r,jt.g,jt.b,Te),T.copy(jt),A=Te),m=O,S=!1}function Q(O,dt){O.side===Oe?Mt(s.CULL_FACE):nt(s.CULL_FACE);let yt=O.side===je;dt&&(yt=!yt),J(yt),O.blending===ns&&O.transparent===!1?et(bi):et(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let It=O.stencilWrite;o.setTest(It),It&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),rt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):Mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function J(O){w!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),w=O)}function Z(O){O!==Zh?(nt(s.CULL_FACE),O!==R&&(O===gc?s.cullFace(s.BACK):O===Kh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Mt(s.CULL_FACE),R=O}function mt(O){O!==N&&(H&&s.lineWidth(O),N=O)}function rt(O,dt,yt){O?(nt(s.POLYGON_OFFSET_FILL),(U!==dt||F!==yt)&&(s.polygonOffset(dt,yt),U=dt,F=yt)):Mt(s.POLYGON_OFFSET_FILL)}function gt(O){O?nt(s.SCISSOR_TEST):Mt(s.SCISSOR_TEST)}function Xt(O){O===void 0&&(O=s.TEXTURE0+G-1),st!==O&&(s.activeTexture(O),st=O)}function $t(O,dt,yt){yt===void 0&&(st===null?yt=s.TEXTURE0+G-1:yt=st);let It=ct[yt];It===void 0&&(It={type:void 0,texture:void 0},ct[yt]=It),(It.type!==O||It.texture!==dt)&&(st!==yt&&(s.activeTexture(yt),st=yt),s.bindTexture(O,dt||K[O]),It.type=O,It.texture=dt)}function P(){let O=ct[st];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(O){Kt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Kt.copy(O))}function Ft(O){te.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),te.copy(O))}function Ot(O,dt){let yt=c.get(dt);yt===void 0&&(yt=new WeakMap,c.set(dt,yt));let It=yt.get(O);It===void 0&&(It=s.getUniformBlockIndex(dt,O.name),yt.set(O,It))}function St(O,dt){let It=c.get(dt).get(O);l.get(dt)!==It&&(s.uniformBlockBinding(dt,It,O.__bindingPointIndex),l.set(dt,It))}function ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},st=null,ct={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,M=null,b=null,T=new Yt(0,0,0),A=0,S=!1,w=null,R=null,N=null,U=null,F=null,Kt.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:Mt,bindFramebuffer:Lt,drawBuffers:At,useProgram:Jt,setBlending:et,setMaterial:Q,setFlipSided:J,setCullFace:Z,setLineWidth:mt,setPolygonOffset:rt,setScissorTest:gt,activeTexture:Xt,bindTexture:$t,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:Pt,texImage3D:at,updateUBOMapping:Ot,uniformBlockBinding:St,texStorage2D:ft,texStorage3D:Et,texSubImage2D:Y,texSubImage3D:it,compressedTexSubImage2D:W,compressedTexSubImage3D:bt,scissor:wt,viewport:Ft,reset:ne}}function H1(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return d?new OffscreenCanvas(P,E):Cr("canvas")}function x(P,E,V){let Y=1,it=$t(P);if((it.width>V||it.height>V)&&(Y=V/Math.max(it.width,it.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let W=Math.floor(Y*it.width),bt=Math.floor(Y*it.height);u===void 0&&(u=g(W,bt));let ft=E?g(W,bt):u;return ft.width=W,ft.height=bt,ft.getContext("2d").drawImage(P,0,0,W,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+W+"x"+bt+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,E,V,Y,it=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let W=E;if(E===s.RED&&(V===s.FLOAT&&(W=s.R32F),V===s.HALF_FLOAT&&(W=s.R16F),V===s.UNSIGNED_BYTE&&(W=s.R8)),E===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(W=s.R8UI),V===s.UNSIGNED_SHORT&&(W=s.R16UI),V===s.UNSIGNED_INT&&(W=s.R32UI),V===s.BYTE&&(W=s.R8I),V===s.SHORT&&(W=s.R16I),V===s.INT&&(W=s.R32I)),E===s.RG&&(V===s.FLOAT&&(W=s.RG32F),V===s.HALF_FLOAT&&(W=s.RG16F),V===s.UNSIGNED_BYTE&&(W=s.RG8)),E===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(W=s.RG8UI),V===s.UNSIGNED_SHORT&&(W=s.RG16UI),V===s.UNSIGNED_INT&&(W=s.RG32UI),V===s.BYTE&&(W=s.RG8I),V===s.SHORT&&(W=s.RG16I),V===s.INT&&(W=s.RG32I)),E===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(W=s.RGB8UI),V===s.UNSIGNED_SHORT&&(W=s.RGB16UI),V===s.UNSIGNED_INT&&(W=s.RGB32UI),V===s.BYTE&&(W=s.RGB8I),V===s.SHORT&&(W=s.RGB16I),V===s.INT&&(W=s.RGB32I)),E===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),V===s.UNSIGNED_INT&&(W=s.RGBA32UI),V===s.BYTE&&(W=s.RGBA8I),V===s.SHORT&&(W=s.RGBA16I),V===s.INT&&(W=s.RGBA32I)),E===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(W=s.R11F_G11F_B10F)),E===s.RGBA){let bt=it?Tr:pe.getTransfer(Y);V===s.FLOAT&&(W=s.RGBA32F),V===s.HALF_FLOAT&&(W=s.RGBA16F),V===s.UNSIGNED_BYTE&&(W=bt===ye?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function v(P,E){let V;return P?E===null||E===ii||E===Qs?V=s.DEPTH24_STENCIL8:E===qn?V=s.DEPTH32F_STENCIL8:E===js&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ii||E===Qs?V=s.DEPTH_COMPONENT24:E===qn?V=s.DEPTH_COMPONENT32F:E===js&&(V=s.DEPTH_COMPONENT16),V}function M(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ze&&P.minFilter!==Ke?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function b(P){let E=P.target;E.removeEventListener("dispose",b),A(E),E.isVideoTexture&&h.delete(E)}function T(P){let E=P.target;E.removeEventListener("dispose",T),w(E)}function A(P){let E=n.get(P);if(E.__webglInit===void 0)return;let V=P.source,Y=f.get(V);if(Y){let it=Y[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(P),Object.keys(Y).length===0&&f.delete(V)}n.remove(P)}function S(P){let E=n.get(P);s.deleteTexture(E.__webglTexture);let V=P.source,Y=f.get(V);delete Y[E.__cacheKey],a.memory.textures--}function w(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(E.__webglFramebuffer[Y]))for(let it=0;it<E.__webglFramebuffer[Y].length;it++)s.deleteFramebuffer(E.__webglFramebuffer[Y][it]);else s.deleteFramebuffer(E.__webglFramebuffer[Y]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Y])}else{if(Array.isArray(E.__webglFramebuffer))for(let Y=0;Y<E.__webglFramebuffer.length;Y++)s.deleteFramebuffer(E.__webglFramebuffer[Y]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Y=0;Y<E.__webglColorRenderbuffer.length;Y++)E.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Y]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=P.textures;for(let Y=0,it=V.length;Y<it;Y++){let W=n.get(V[Y]);W.__webglTexture&&(s.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(V[Y])}n.remove(P)}let R=0;function N(){R=0}function U(){let P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function F(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function G(P,E){let V=n.get(P);if(P.isVideoTexture&&gt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,P,E);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+E)}function H(P,E){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){K(V,P,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+E)}function j(P,E){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){K(V,P,E);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+E)}function $(P,E){let V=n.get(P);if(P.version>0&&V.__version!==P.version){nt(V,P,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+E)}let st={[Bs]:s.REPEAT,[Ni]:s.CLAMP_TO_EDGE,[Za]:s.MIRRORED_REPEAT},ct={[Ze]:s.NEAREST,[Su]:s.NEAREST_MIPMAP_NEAREST,[ra]:s.NEAREST_MIPMAP_LINEAR,[Ke]:s.LINEAR,[Lo]:s.LINEAR_MIPMAP_NEAREST,[vn]:s.LINEAR_MIPMAP_LINEAR},ht={[Cu]:s.NEVER,[Nu]:s.ALWAYS,[Ru]:s.LESS,[Rc]:s.LEQUAL,[Pu]:s.EQUAL,[Du]:s.GEQUAL,[Iu]:s.GREATER,[Lu]:s.NOTEQUAL};function zt(P,E){if(E.type===qn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ke||E.magFilter===Lo||E.magFilter===ra||E.magFilter===vn||E.minFilter===Ke||E.minFilter===Lo||E.minFilter===ra||E.minFilter===vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,st[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,st[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,st[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ct[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ct[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ht[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ze||E.minFilter!==ra&&E.minFilter!==vn||E.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Kt(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",b));let Y=E.source,it=f.get(Y);it===void 0&&(it={},f.set(Y,it));let W=F(E);if(W!==P.__cacheKey){it[W]===void 0&&(it[W]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),it[W].usedTimes++;let bt=it[P.__cacheKey];bt!==void 0&&(it[P.__cacheKey].usedTimes--,bt.usedTimes===0&&S(E)),P.__cacheKey=W,P.__webglTexture=it[W].texture}return V}function te(P,E,V){return Math.floor(Math.floor(P/V)/E)}function ee(P,E,V,Y){let W=P.updateRanges;if(W.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,V,Y,E.data);else{W.sort((at,wt)=>at.start-wt.start);let bt=0;for(let at=1;at<W.length;at++){let wt=W[bt],Ft=W[at],Ot=wt.start+wt.count,St=te(Ft.start,E.width,4),ne=te(wt.start,E.width,4);Ft.start<=Ot+1&&St===ne&&te(Ft.start+Ft.count-1,E.width,4)===St?wt.count=Math.max(wt.count,Ft.start+Ft.count-wt.start):(++bt,W[bt]=Ft)}W.length=bt+1;let ft=s.getParameter(s.UNPACK_ROW_LENGTH),Et=s.getParameter(s.UNPACK_SKIP_PIXELS),Pt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let at=0,wt=W.length;at<wt;at++){let Ft=W[at],Ot=Math.floor(Ft.start/4),St=Math.ceil(Ft.count/4),ne=Ot%E.width,O=Math.floor(Ot/E.width),dt=St,yt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ne),s.pixelStorei(s.UNPACK_SKIP_ROWS,O),e.texSubImage2D(s.TEXTURE_2D,0,ne,O,dt,yt,V,Y,E.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ft),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Et),s.pixelStorei(s.UNPACK_SKIP_ROWS,Pt)}}function K(P,E,V){let Y=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Y=s.TEXTURE_3D);let it=Kt(P,E),W=E.source;e.bindTexture(Y,P.__webglTexture,s.TEXTURE0+V);let bt=n.get(W);if(W.version!==bt.__version||it===!0){e.activeTexture(s.TEXTURE0+V);let ft=pe.getPrimaries(pe.workingColorSpace),Et=E.colorSpace===wi?null:pe.getPrimaries(E.colorSpace),Pt=E.colorSpace===wi||ft===Et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let at=x(E.image,!1,i.maxTextureSize);at=Xt(E,at);let wt=r.convert(E.format,E.colorSpace),Ft=r.convert(E.type),Ot=y(E.internalFormat,wt,Ft,E.colorSpace,E.isVideoTexture);zt(Y,E);let St,ne=E.mipmaps,O=E.isVideoTexture!==!0,dt=bt.__version===void 0||it===!0,yt=W.dataReady,It=M(E,at);if(E.isDepthTexture)Ot=v(E.format===tr,E.type),dt&&(O?e.texStorage2D(s.TEXTURE_2D,1,Ot,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,Ot,at.width,at.height,0,wt,Ft,null));else if(E.isDataTexture)if(ne.length>0){O&&dt&&e.texStorage2D(s.TEXTURE_2D,It,Ot,ne[0].width,ne[0].height);for(let lt=0,tt=ne.length;lt<tt;lt++)St=ne[lt],O?yt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,St.width,St.height,wt,Ft,St.data):e.texImage2D(s.TEXTURE_2D,lt,Ot,St.width,St.height,0,wt,Ft,St.data);E.generateMipmaps=!1}else O?(dt&&e.texStorage2D(s.TEXTURE_2D,It,Ot,at.width,at.height),yt&&ee(E,at,wt,Ft)):e.texImage2D(s.TEXTURE_2D,0,Ot,at.width,at.height,0,wt,Ft,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){O&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,It,Ot,ne[0].width,ne[0].height,at.depth);for(let lt=0,tt=ne.length;lt<tt;lt++)if(St=ne[lt],E.format!==Un)if(wt!==null)if(O){if(yt)if(E.layerUpdates.size>0){let Ut=Fc(St.width,St.height,E.format,E.type);for(let jt of E.layerUpdates){let Te=St.data.subarray(jt*Ut/St.data.BYTES_PER_ELEMENT,(jt+1)*Ut/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,jt,St.width,St.height,1,wt,Te)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,St.width,St.height,at.depth,wt,St.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,Ot,St.width,St.height,at.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,St.width,St.height,at.depth,wt,Ft,St.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,Ot,St.width,St.height,at.depth,0,wt,Ft,St.data)}else{O&&dt&&e.texStorage2D(s.TEXTURE_2D,It,Ot,ne[0].width,ne[0].height);for(let lt=0,tt=ne.length;lt<tt;lt++)St=ne[lt],E.format!==Un?wt!==null?O?yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,St.width,St.height,wt,St.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,Ot,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?yt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,St.width,St.height,wt,Ft,St.data):e.texImage2D(s.TEXTURE_2D,lt,Ot,St.width,St.height,0,wt,Ft,St.data)}else if(E.isDataArrayTexture)if(O){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,It,Ot,at.width,at.height,at.depth),yt)if(E.layerUpdates.size>0){let lt=Fc(at.width,at.height,E.format,E.type);for(let tt of E.layerUpdates){let Ut=at.data.subarray(tt*lt/at.data.BYTES_PER_ELEMENT,(tt+1)*lt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,at.width,at.height,1,wt,Ft,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,wt,Ft,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ot,at.width,at.height,at.depth,0,wt,Ft,at.data);else if(E.isData3DTexture)O?(dt&&e.texStorage3D(s.TEXTURE_3D,It,Ot,at.width,at.height,at.depth),yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,wt,Ft,at.data)):e.texImage3D(s.TEXTURE_3D,0,Ot,at.width,at.height,at.depth,0,wt,Ft,at.data);else if(E.isFramebufferTexture){if(dt)if(O)e.texStorage2D(s.TEXTURE_2D,It,Ot,at.width,at.height);else{let lt=at.width,tt=at.height;for(let Ut=0;Ut<It;Ut++)e.texImage2D(s.TEXTURE_2D,Ut,Ot,lt,tt,0,wt,Ft,null),lt>>=1,tt>>=1}}else if(ne.length>0){if(O&&dt){let lt=$t(ne[0]);e.texStorage2D(s.TEXTURE_2D,It,Ot,lt.width,lt.height)}for(let lt=0,tt=ne.length;lt<tt;lt++)St=ne[lt],O?yt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,wt,Ft,St):e.texImage2D(s.TEXTURE_2D,lt,Ot,wt,Ft,St);E.generateMipmaps=!1}else if(O){if(dt){let lt=$t(at);e.texStorage2D(s.TEXTURE_2D,It,Ot,lt.width,lt.height)}yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt,Ft,at)}else e.texImage2D(s.TEXTURE_2D,0,Ot,wt,Ft,at);m(E)&&p(Y),bt.__version=W.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function nt(P,E,V){if(E.image.length!==6)return;let Y=Kt(P,E),it=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+V);let W=n.get(it);if(it.version!==W.__version||Y===!0){e.activeTexture(s.TEXTURE0+V);let bt=pe.getPrimaries(pe.workingColorSpace),ft=E.colorSpace===wi?null:pe.getPrimaries(E.colorSpace),Et=E.colorSpace===wi||bt===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Pt=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,wt=[];for(let tt=0;tt<6;tt++)!Pt&&!at?wt[tt]=x(E.image[tt],!0,i.maxCubemapSize):wt[tt]=at?E.image[tt].image:E.image[tt],wt[tt]=Xt(E,wt[tt]);let Ft=wt[0],Ot=r.convert(E.format,E.colorSpace),St=r.convert(E.type),ne=y(E.internalFormat,Ot,St,E.colorSpace),O=E.isVideoTexture!==!0,dt=W.__version===void 0||Y===!0,yt=it.dataReady,It=M(E,Ft);zt(s.TEXTURE_CUBE_MAP,E);let lt;if(Pt){O&&dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,It,ne,Ft.width,Ft.height);for(let tt=0;tt<6;tt++){lt=wt[tt].mipmaps;for(let Ut=0;Ut<lt.length;Ut++){let jt=lt[Ut];E.format!==Un?Ot!==null?O?yt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,0,0,jt.width,jt.height,Ot,jt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,ne,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,0,0,jt.width,jt.height,Ot,St,jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,ne,jt.width,jt.height,0,Ot,St,jt.data)}}}else{if(lt=E.mipmaps,O&&dt){lt.length>0&&It++;let tt=$t(wt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,It,ne,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(at){O?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,wt[tt].width,wt[tt].height,Ot,St,wt[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,wt[tt].width,wt[tt].height,0,Ot,St,wt[tt].data);for(let Ut=0;Ut<lt.length;Ut++){let Te=lt[Ut].image[tt].image;O?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,0,0,Te.width,Te.height,Ot,St,Te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,ne,Te.width,Te.height,0,Ot,St,Te.data)}}else{O?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ot,St,wt[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,Ot,St,wt[tt]);for(let Ut=0;Ut<lt.length;Ut++){let jt=lt[Ut];O?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,0,0,Ot,St,jt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,ne,Ot,St,jt.image[tt])}}}m(E)&&p(s.TEXTURE_CUBE_MAP),W.__version=it.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Mt(P,E,V,Y,it,W){let bt=r.convert(V.format,V.colorSpace),ft=r.convert(V.type),Et=y(V.internalFormat,bt,ft,V.colorSpace),Pt=n.get(E),at=n.get(V);if(at.__renderTarget=E,!Pt.__hasExternalTextures){let wt=Math.max(1,E.width>>W),Ft=Math.max(1,E.height>>W);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,W,Et,wt,Ft,E.depth,0,bt,ft,null):e.texImage2D(it,W,Et,wt,Ft,0,bt,ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),rt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,it,at.__webglTexture,0,mt(E)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,it,at.__webglTexture,W),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(P,E,V){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let Y=E.depthTexture,it=Y&&Y.isDepthTexture?Y.type:null,W=v(E.stencilBuffer,it),bt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=mt(E);rt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,W,E.width,E.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,W,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,W,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,P)}else{let Y=E.textures;for(let it=0;it<Y.length;it++){let W=Y[it],bt=r.convert(W.format,W.colorSpace),ft=r.convert(W.type),Et=y(W.internalFormat,bt,ft,W.colorSpace),Pt=mt(E);V&&rt(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,Et,E.width,E.height):rt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt,Et,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Et,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(E.depthTexture);Y.__renderTarget=E,(!Y.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);let it=Y.__webglTexture,W=mt(E);if(E.depthTexture.format===ks)rt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(E.depthTexture.format===tr)rt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Jt(P){let E=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let Y=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Y){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Y.removeEventListener("dispose",it)};Y.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=Y}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Y=P.texture.mipmaps;Y&&Y.length>0?At(E.__webglFramebuffer[0],P):At(E.__webglFramebuffer,P)}else if(V){E.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Y]),E.__webglDepthbuffer[Y]===void 0)E.__webglDepthbuffer[Y]=s.createRenderbuffer(),Lt(E.__webglDepthbuffer[Y],P,!1);else{let it=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=E.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,W)}}else{let Y=P.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Lt(E.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,W)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function de(P,E,V){let Y=n.get(P);E!==void 0&&Mt(Y.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Jt(P)}function L(P){let E=P.texture,V=n.get(P),Y=n.get(E);P.addEventListener("dispose",T);let it=P.textures,W=P.isWebGLCubeRenderTarget===!0,bt=it.length>1;if(bt||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=E.version,a.memory.textures++),W){V.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[ft]=[];for(let Et=0;Et<E.mipmaps.length;Et++)V.__webglFramebuffer[ft][Et]=s.createFramebuffer()}else V.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)V.__webglFramebuffer[ft]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(bt)for(let ft=0,Et=it.length;ft<Et;ft++){let Pt=n.get(it[ft]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&rt(P)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ft=0;ft<it.length;ft++){let Et=it[ft];V.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ft]);let Pt=r.convert(Et.format,Et.colorSpace),at=r.convert(Et.type),wt=y(Et.internalFormat,Pt,at,Et.colorSpace,P.isXRRenderTarget===!0),Ft=mt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,wt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,V.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Lt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(W){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),zt(s.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0)for(let Et=0;Et<E.mipmaps.length;Et++)Mt(V.__webglFramebuffer[ft][Et],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Et);else Mt(V.__webglFramebuffer[ft],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(E)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ft=0,Et=it.length;ft<Et;ft++){let Pt=it[ft],at=n.get(Pt),wt=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(wt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(wt,at.__webglTexture),zt(wt,Pt),Mt(V.__webglFramebuffer,P,Pt,s.COLOR_ATTACHMENT0+ft,wt,0),m(Pt)&&p(wt)}e.unbindTexture()}else{let ft=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,Y.__webglTexture),zt(ft,E),E.mipmaps&&E.mipmaps.length>0)for(let Et=0;Et<E.mipmaps.length;Et++)Mt(V.__webglFramebuffer[Et],P,E,s.COLOR_ATTACHMENT0,ft,Et);else Mt(V.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,ft,0);m(E)&&p(ft),e.unbindTexture()}P.depthBuffer&&Jt(P)}function et(P){let E=P.textures;for(let V=0,Y=E.length;V<Y;V++){let it=E[V];if(m(it)){let W=_(P),bt=n.get(it).__webglTexture;e.bindTexture(W,bt),p(W),e.unbindTexture()}}}let Q=[],J=[];function Z(P){if(P.samples>0){if(rt(P)===!1){let E=P.textures,V=P.width,Y=P.height,it=s.COLOR_BUFFER_BIT,W=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(P),ft=E.length>1;if(ft)for(let Pt=0;Pt<E.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);let Et=P.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[Pt]);let at=n.get(E[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,V,Y,0,0,V,Y,it,s.NEAREST),l===!0&&(Q.length=0,J.length=0,Q.push(s.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Q.push(W),J.push(W),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,J)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let Pt=0;Pt<E.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[Pt]);let at=n.get(E[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,at,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function mt(P){return Math.min(i.maxSamples,P.samples)}function rt(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function gt(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Xt(P,E){let V=P.colorSpace,Y=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==gi&&V!==wi&&(pe.getTransfer(V)===ye?(Y!==Un||it!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function $t(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=$,this.rebindTextures=de,this.setupRenderTarget=L,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=rt}function W1(s,t){function e(n,i=wi){let r,a=pe.getTransfer(i);if(n===Cn)return s.UNSIGNED_BYTE;if(n===No)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Sc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bc)return s.BYTE;if(n===wc)return s.SHORT;if(n===js)return s.UNSIGNED_SHORT;if(n===Do)return s.INT;if(n===ii)return s.UNSIGNED_INT;if(n===qn)return s.FLOAT;if(n===Nn)return s.HALF_FLOAT;if(n===Ec)return s.ALPHA;if(n===Ac)return s.RGB;if(n===Un)return s.RGBA;if(n===ks)return s.DEPTH_COMPONENT;if(n===tr)return s.DEPTH_STENCIL;if(n===Fo)return s.RED;if(n===Oo)return s.RED_INTEGER;if(n===aa)return s.RG;if(n===zo)return s.RG_INTEGER;if(n===Bo)return s.RGBA_INTEGER;if(n===oa||n===la||n===ca||n===ha)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Vo||n===Go||n===Ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yo||n===$o||n===Zo||n===Ko||n===Jo||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===fl||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}function $1(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,gs.copy(v),gs.x*=-1,gs.y*=-1,gs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),m.envMapRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(gs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Z1(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=i[_.id];v===void 0&&(g(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",m));let M=y.program;n.updateUBOMapping(_,M);let b=t.render.frame;r[_.id]!==b&&(f(_),r[_.id]=b)}function h(_){let y=u();_.__bindingPointIndex=y;let v=s.createBuffer(),M=_.__size,b=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=i[_.id],v=_.uniforms,M=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,T=v.length;b<T;b++){let A=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,w=A.length;S<w;S++){let R=A[S];if(d(R,b,S,M)===!0){let N=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],F=0;for(let G=0;G<U.length;G++){let H=U[G],j=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,N+F,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,y,v,M){let b=_.value,T=y+"_"+v;if(M[T]===void 0)return typeof b=="number"||typeof b=="boolean"?M[T]=b:M[T]=b.clone(),!0;{let A=M[T];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return M[T]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(_){let y=_.uniforms,v=0,M=16;for(let T=0,A=y.length;T<A;T++){let S=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,R=S.length;w<R;w++){let N=S[w],U=Array.isArray(N.value)?N.value:[N.value];for(let F=0,G=U.length;F<G;F++){let H=U[F],j=x(H),$=v%M,st=$%j.boundary,ct=$+st;v+=st,ct!==0&&M-ct<j.storage&&(v+=M-ct),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=j.storage}}}let b=v%M;return b>0&&(v+=M-b),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var wp,Sp,Tp,Ep,Ap,Cp,Rp,Pp,Ip,Lp,Dp,Np,Up,Fp,Op,zp,Bp,kp,Vp,Gp,Hp,Wp,Xp,qp,Yp,$p,Zp,Kp,Jp,jp,Qp,tm,em,nm,im,sm,rm,am,om,lm,cm,hm,um,fm,dm,pm,mm,gm,xm,vm,ym,_m,Mm,bm,wm,Sm,Tm,Em,Am,Cm,Rm,Pm,Im,Lm,Dm,Nm,Um,Fm,Om,zm,Bm,km,Vm,Gm,Hm,Wm,Xm,qm,Ym,$m,Zm,Km,Jm,jm,Qm,t0,e0,n0,i0,s0,r0,a0,o0,l0,c0,h0,u0,f0,d0,p0,m0,g0,x0,v0,y0,_0,M0,b0,w0,S0,T0,E0,A0,C0,R0,P0,I0,L0,D0,N0,U0,F0,O0,z0,B0,k0,V0,G0,H0,W0,X0,q0,Y0,$0,Z0,K0,J0,j0,Q0,tg,eg,ie,_t,si,pl,ms,ng,sr,Wu,vs,zc,Xu,Bc,kc,Vc,Gc,xs,ir,qu,cg,xl,mf,Ku,gf,xf,vf,Ju,ju,Qu,tf,ef,Wc,Xc,qc,Hc,rr,a1,o1,rf,gl,g1,x1,y1,A1,$c,Zc,N1,z1,B1,V1,X1,q1,Kc,Jc,gs,Y1,vl,Gi=Ne(()=>{Oc();Oc();wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,Mm=`struct PhysicalMaterial {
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
}`,bm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o0=`float getShadowMask() {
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,k0=`#define MATCAP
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
}`,V0=`#define MATCAP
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
}`,G0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,Z0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:wp,alphahash_pars_fragment:Sp,alphamap_fragment:Tp,alphamap_pars_fragment:Ep,alphatest_fragment:Ap,alphatest_pars_fragment:Cp,aomap_fragment:Rp,aomap_pars_fragment:Pp,batching_pars_vertex:Ip,batching_vertex:Lp,begin_vertex:Dp,beginnormal_vertex:Np,bsdfs:Up,iridescence_fragment:Fp,bumpmap_pars_fragment:Op,clipping_planes_fragment:zp,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Vp,color_fragment:Gp,color_pars_fragment:Hp,color_pars_vertex:Wp,color_vertex:Xp,common:qp,cube_uv_reflection_fragment:Yp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Zp,displacementmap_vertex:Kp,emissivemap_fragment:Jp,emissivemap_pars_fragment:jp,colorspace_fragment:Qp,colorspace_pars_fragment:tm,envmap_fragment:em,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:am,fog_pars_vertex:om,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:fm,lights_lambert_pars_fragment:dm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:xm,lights_phong_fragment:vm,lights_phong_pars_fragment:ym,lights_physical_fragment:_m,lights_physical_pars_fragment:Mm,lights_fragment_begin:bm,lights_fragment_maps:wm,lights_fragment_end:Sm,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Cm,map_fragment:Rm,map_pars_fragment:Pm,map_particle_fragment:Im,map_particle_pars_fragment:Lm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Um,morphcolor_vertex:Fm,morphnormal_vertex:Om,morphtarget_pars_vertex:zm,morphtarget_vertex:Bm,normal_fragment_begin:km,normal_fragment_maps:Vm,normal_pars_fragment:Gm,normal_pars_vertex:Hm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Zm,opaque_fragment:Km,packing:Jm,premultiplied_alpha_fragment:jm,project_vertex:Qm,dithering_fragment:t0,dithering_pars_fragment:e0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:r0,shadowmap_vertex:a0,shadowmask_pars_fragment:o0,skinbase_vertex:l0,skinning_pars_vertex:c0,skinning_vertex:h0,skinnormal_vertex:u0,specularmap_fragment:f0,specularmap_pars_fragment:d0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:x0,uv_pars_fragment:v0,uv_pars_vertex:y0,uv_vertex:_0,worldpos_vertex:M0,background_vert:b0,background_frag:w0,backgroundCube_vert:S0,backgroundCube_frag:T0,cube_vert:E0,cube_frag:A0,depth_vert:C0,depth_frag:R0,distanceRGBA_vert:P0,distanceRGBA_frag:I0,equirect_vert:L0,equirect_frag:D0,linedashed_vert:N0,linedashed_frag:U0,meshbasic_vert:F0,meshbasic_frag:O0,meshlambert_vert:z0,meshlambert_frag:B0,meshmatcap_vert:k0,meshmatcap_frag:V0,meshnormal_vert:G0,meshnormal_frag:H0,meshphong_vert:W0,meshphong_frag:X0,meshphysical_vert:q0,meshphysical_frag:Y0,meshtoon_vert:$0,meshtoon_frag:Z0,points_vert:K0,points_frag:J0,shadow_vert:j0,shadow_frag:Q0,sprite_vert:tg,sprite_frag:eg},_t={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},si={basic:{uniforms:on([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:on([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:on([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:on([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:on([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:on([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:on([_t.points,_t.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:on([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:on([_t.common,_t.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:on([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:on([_t.sprite,_t.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:on([_t.common,_t.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:on([_t.lights,_t.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};si.physical={uniforms:on([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};pl={r:0,b:0,g:0},ms=new rn,ng=new fe;sr=4,Wu=[.125,.215,.35,.446,.526,.582],vs=20,zc=new na,Xu=new Yt,Bc=null,kc=0,Vc=0,Gc=!1,xs=(1+Math.sqrt(5))/2,ir=1/xs,qu=[new I(-xs,ir,0),new I(xs,ir,0),new I(-ir,0,xs),new I(ir,0,xs),new I(0,xs,-ir),new I(0,xs,ir),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],cg=new I,xl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=cg}=r;Bc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bc,kc,Vc),this._renderer.xr.enabled=Gc,t.scissorTest=!1,ml(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:Nn,format:Un,colorSpace:gi,depthBuffer:!1},i=Yu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hg(r)),this._blurMaterial=ug(r,t,e)}return i}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,zc)}_sceneToCubeUV(t,e,n,i,r){let l=new Ye(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Xu),u.toneMapping=Xn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Fi({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new re(new Je,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(Xu),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let M=this._cubeSize;ml(i,v*M,y>2?M:0,M,M),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===fs||t.mapping===ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new re(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ml(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,zc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=qu[(i-r-1)%qu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new re(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let p=[],_=0;for(let T=0;T<vs;++T){let A=T/x,S=Math.exp(-A*A/2);p.push(S),T===0?_+=S:T<m&&(_+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let v=this._sizeLods[i],M=3*v*(i>y-sr?i-y+sr:0),b=4*(this._cubeSize-v);ml(e,M,b,3*v,2*v),l.setRenderTarget(e),l.render(u,zc)}};mf=new fn,Ku=new os(1,1),gf=new Rr,xf=new Qa,vf=new Ur,Ju=[],ju=[],Qu=new Float32Array(16),tf=new Float32Array(9),ef=new Float32Array(4);Wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zg(e.type)}},Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s1(e.type)}},qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);r1(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};a1=37297,o1=0;rf=new Qt;gl=new I;g1=/^[ \t]*#include +<([\w\d./]+)>/gm;x1=new Map;y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;A1=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zc(t),e.set(t,n)),n}},Zc=class{constructor(t){this.id=A1++,this.code=t,this.usedTimes=0}};N1=0;z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B1=`uniform sampler2D shadow_pass;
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
}`;V1={[wo]:So,[To]:Co,[Eo]:Ro,[is]:Ao,[So]:wo,[Co]:To,[Ro]:Eo,[Ao]:is};X1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q1=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:X1,fragmentShader:q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends xi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Kc,p={},_=e.getContextAttributes(),y=null,v=null,M=[],b=[],T=new ot,A=null,S=new Ye;S.viewport=new xe;let w=new Ye;w.viewport=new xe;let R=[S,w],N=new Mo,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let nt=M[K];return nt===void 0&&(nt=new Ws,M[K]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(K){let nt=M[K];return nt===void 0&&(nt=new Ws,M[K]=nt),nt.getGripSpace()},this.getHand=function(K){let nt=M[K];return nt===void 0&&(nt=new Ws,M[K]=nt),nt.getHandSpace()};function G(K){let nt=b.indexOf(K.inputSource);if(nt===-1)return;let Mt=M[nt];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,c||a),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",j);for(let K=0;K<M.length;K++){let nt=b[K];nt!==null&&(b[K]=null,M[K].disconnect(nt))}U=null,F=null,m.reset();for(let K in p)delete p[K];t.setRenderTarget(y),d=null,f=null,u=null,i=null,v=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",H),i.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Lt=null,At=null;_.depth&&(At=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?tr:ks,Lt=_.stencil?Qs:ii);let Jt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Jt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Sn(f.textureWidth,f.textureHeight,{format:Un,type:Cn,depthTexture:new os(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Sn(d.framebufferWidth,d.framebufferHeight,{format:Un,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(K){for(let nt=0;nt<K.removed.length;nt++){let Mt=K.removed[nt],Lt=b.indexOf(Mt);Lt>=0&&(b[Lt]=null,M[Lt].disconnect(Mt))}for(let nt=0;nt<K.added.length;nt++){let Mt=K.added[nt],Lt=b.indexOf(Mt);if(Lt===-1){for(let Jt=0;Jt<M.length;Jt++)if(Jt>=b.length){b.push(Mt),Lt=Jt;break}else if(b[Jt]===null){b[Jt]=Mt,Lt=Jt;break}if(Lt===-1)break}let At=M[Lt];At&&At.connect(Mt)}}let $=new I,st=new I;function ct(K,nt,Mt){$.setFromMatrixPosition(nt.matrixWorld),st.setFromMatrixPosition(Mt.matrixWorld);let Lt=$.distanceTo(st),At=nt.projectionMatrix.elements,Jt=Mt.projectionMatrix.elements,de=At[14]/(At[10]-1),L=At[14]/(At[10]+1),et=(At[9]+1)/At[5],Q=(At[9]-1)/At[5],J=(At[8]-1)/At[0],Z=(Jt[8]+1)/Jt[0],mt=de*J,rt=de*Z,gt=Lt/(-J+Z),Xt=gt*-J;if(nt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Xt),K.translateZ(gt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),At[10]===-1)K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let $t=de+gt,P=L+gt,E=mt-Xt,V=rt+(Lt-Xt),Y=et*L/P*$t,it=Q*L/P*$t;K.projectionMatrix.makePerspective(E,V,Y,it,$t,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ht(K,nt){nt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(nt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let nt=K.near,Mt=K.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),N.near=w.near=S.near=nt,N.far=w.far=S.far=Mt,(U!==N.near||F!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,F=N.far),N.layers.mask=K.layers.mask|6,S.layers.mask=N.layers.mask&3,w.layers.mask=N.layers.mask&5;let Lt=K.parent,At=N.cameras;ht(N,Lt);for(let Jt=0;Jt<At.length;Jt++)ht(At[Jt],Lt);At.length===2?ct(N,S,w):N.projectionMatrix.copy(S.projectionMatrix),zt(K,N,Lt)};function zt(K,nt,Mt){Mt===null?K.matrix.copy(nt.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(nt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ar*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return p[K]};let Kt=null;function te(K,nt){if(h=nt.getViewerPose(c||a),g=nt,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Lt=!1;Mt.length!==N.cameras.length&&(N.cameras.length=0,Lt=!0);for(let L=0;L<Mt.length;L++){let et=Mt[L],Q=null;if(d!==null)Q=d.getViewport(et);else{let Z=u.getViewSubImage(f,et);Q=Z.viewport,L===0&&(t.setRenderTargetTextures(v,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(v))}let J=R[L];J===void 0&&(J=new Ye,J.layers.enable(L),J.viewport=new xe,R[L]=J),J.matrix.fromArray(et.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(et.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Q.x,Q.y,Q.width,Q.height),L===0&&(N.matrix.copy(J.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Lt===!0&&N.cameras.push(J)}let At=i.enabledFeatures;if(At&&At.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(Mt[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<Mt.length;L++){let et=Mt[L].camera;if(et){let Q=p[et];Q||(Q=new Or,p[et]=Q);let J=u.getCameraImage(et);Q.sourceTexture=J}}}}for(let Mt=0;Mt<M.length;Mt++){let Lt=b[Mt],At=M[Mt];Lt!==null&&At!==void 0&&At.update(Lt,nt,c||a)}Kt&&Kt(K,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let ee=new pf;ee.setAnimationLoop(te),this.setAnimationLoop=function(K){Kt=K},this.dispose=function(){}}},gs=new rn,Y1=new fe;vl=class{constructor(t={}){let{canvas:e=Uu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=Ve;let b=0,T=0,A=null,S=-1,w=null,R=new xe,N=new xe,U=null,F=new Yt(0),G=0,H=e.width,j=e.height,$=1,st=null,ct=null,ht=new xe(0,0,H,j),zt=new xe(0,0,H,j),Kt=!1,te=new qs,ee=!1,K=!1,nt=new fe,Mt=new I,Lt=new xe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function de(){return A===null?$:1}let L=n;function et(C,z){return e.getContext(C,z)}try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",lt,!1),L===null){let z="webgl2";if(L=et(z,C),L===null)throw et(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Q,J,Z,mt,rt,gt,Xt,$t,P,E,V,Y,it,W,bt,ft,Et,Pt,at,wt,Ft,Ot,St,ne;function O(){Q=new dg(L),Q.init(),Ot=new W1(L,Q),J=new ag(L,Q,t,Ot),Z=new G1(L,Q),J.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),mt=new gg(L),rt=new R1,gt=new H1(L,Q,Z,rt,J,Ot,mt),Xt=new lg(v),$t=new fg(v),P=new bp(L),St=new sg(L,P),E=new pg(L,P,mt,St),V=new vg(L,E,P,mt),at=new xg(L,J,gt),ft=new og(rt),Y=new C1(v,Xt,$t,Q,J,St,ft),it=new $1(v,rt),W=new I1,bt=new O1(Q),Pt=new ig(v,Xt,$t,Z,V,d,l),Et=new k1(v,V,J),ne=new Z1(L,mt,J,Z),wt=new rg(L,Q,mt),Ft=new mg(L,Q,mt),mt.programs=Y.programs,v.capabilities=J,v.extensions=Q,v.properties=rt,v.renderLists=W,v.shadowMap=Et,v.state=Z,v.info=mt}O();let dt=new Jc(v,L);this.xr=dt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=Q.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Q.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(C){C!==void 0&&($=C,this.setSize(H,j,!1))},this.getSize=function(C){return C.set(H,j)},this.setSize=function(C,z,X=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,j=z,e.width=Math.floor(C*$),e.height=Math.floor(z*$),X===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(H*$,j*$).floor()},this.setDrawingBufferSize=function(C,z,X){H=C,j=z,$=X,e.width=Math.floor(C*X),e.height=Math.floor(z*X),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(ht)},this.setViewport=function(C,z,X,q){C.isVector4?ht.set(C.x,C.y,C.z,C.w):ht.set(C,z,X,q),Z.viewport(R.copy(ht).multiplyScalar($).round())},this.getScissor=function(C){return C.copy(zt)},this.setScissor=function(C,z,X,q){C.isVector4?zt.set(C.x,C.y,C.z,C.w):zt.set(C,z,X,q),Z.scissor(N.copy(zt).multiplyScalar($).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(C){Z.setScissorTest(Kt=C)},this.setOpaqueSort=function(C){st=C},this.setTransparentSort=function(C){ct=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,X=!0){let q=0;if(C){let k=!1;if(A!==null){let ut=A.texture.format;k=ut===Bo||ut===zo||ut===Oo}if(k){let ut=A.texture.type,Tt=ut===Cn||ut===ii||ut===js||ut===Qs||ut===No||ut===Uo,Dt=Pt.getClearColor(),Ct=Pt.getClearAlpha(),qt=Dt.r,Zt=Dt.g,Vt=Dt.b;Tt?(g[0]=qt,g[1]=Zt,g[2]=Vt,g[3]=Ct,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=qt,x[1]=Zt,x[2]=Vt,x[3]=Ct,L.clearBufferiv(L.COLOR,0,x))}else q|=L.COLOR_BUFFER_BIT}z&&(q|=L.DEPTH_BUFFER_BIT),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Pt.dispose(),W.dispose(),bt.dispose(),rt.dispose(),Xt.dispose(),$t.dispose(),V.dispose(),St.dispose(),ne.dispose(),Y.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Qn),dt.removeEventListener("sessionend",ph),$i.stop()};function yt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=mt.autoReset,z=Et.enabled,X=Et.autoUpdate,q=Et.needsUpdate,k=Et.type;O(),mt.autoReset=C,Et.enabled=z,Et.autoUpdate=X,Et.needsUpdate=q,Et.type=k}function lt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function tt(C){let z=C.target;z.removeEventListener("dispose",tt),Ut(z)}function Ut(C){jt(C),rt.remove(C)}function jt(C){let z=rt.get(C).programs;z!==void 0&&(z.forEach(function(X){Y.releaseProgram(X)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,X,q,k,ut){z===null&&(z=At);let Tt=k.isMesh&&k.matrixWorld.determinant()<0,Dt=ad(C,z,X,q,k);Z.setMaterial(q,Tt);let Ct=X.index,qt=1;if(q.wireframe===!0){if(Ct=E.getWireframeAttribute(X),Ct===void 0)return;qt=2}let Zt=X.drawRange,Vt=X.attributes.position,ce=Zt.start*qt,Me=(Zt.start+Zt.count)*qt;ut!==null&&(ce=Math.max(ce,ut.start*qt),Me=Math.min(Me,(ut.start+ut.count)*qt)),Ct!==null?(ce=Math.max(ce,0),Me=Math.min(Me,Ct.count)):Vt!=null&&(ce=Math.max(ce,0),Me=Math.min(Me,Vt.count));let De=Me-ce;if(De<0||De===1/0)return;St.setup(k,q,Dt,X,Ct);let Ee,be=wt;if(Ct!==null&&(Ee=P.get(Ct),be=Ft,be.setIndex(Ee)),k.isMesh)q.wireframe===!0?(Z.setLineWidth(q.wireframeLinewidth*de()),be.setMode(L.LINES)):be.setMode(L.TRIANGLES);else if(k.isLine){let Wt=q.linewidth;Wt===void 0&&(Wt=1),Z.setLineWidth(Wt*de()),k.isLineSegments?be.setMode(L.LINES):k.isLineLoop?be.setMode(L.LINE_LOOP):be.setMode(L.LINE_STRIP)}else k.isPoints?be.setMode(L.POINTS):k.isSprite&&be.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))be.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Wt=k._multiDrawStarts,Pe=k._multiDrawCounts,ge=k._multiDrawCount,yn=Ct?P.get(Ct).bytesPerElement:1,Ss=rt.get(q).currentProgram.getUniforms();for(let _n=0;_n<ge;_n++)Ss.setValue(L,"_gl_DrawID",_n),be.render(Wt[_n]/yn,Pe[_n])}else if(k.isInstancedMesh)be.renderInstances(ce,De,k.count);else if(X.isInstancedBufferGeometry){let Wt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Pe=Math.min(X.instanceCount,Wt);be.renderInstances(ce,De,Pe)}else be.render(ce,De)};function Te(C,z,X){C.transparent===!0&&C.side===Oe&&C.forceSinglePass===!1?(C.side=je,C.needsUpdate=!0,Ma(C,z,X),C.side=mi,C.needsUpdate=!0,Ma(C,z,X),C.side=Oe):Ma(C,z,X)}this.compile=function(C,z,X=null){X===null&&(X=C),p=bt.get(X),p.init(z),y.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),C!==X&&C.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let q=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ut=k.material;if(ut)if(Array.isArray(ut))for(let Tt=0;Tt<ut.length;Tt++){let Dt=ut[Tt];Te(Dt,X,k),q.add(Dt)}else Te(ut,X,k),q.add(ut)}),p=y.pop(),q},this.compileAsync=function(C,z,X=null){let q=this.compile(C,z,X);return new Promise(k=>{function ut(){if(q.forEach(function(Tt){rt.get(Tt).currentProgram.isReady()&&q.delete(Tt)}),q.size===0){k(C);return}setTimeout(ut,10)}Q.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ve=null;function oi(C){ve&&ve(C)}function Qn(){$i.stop()}function ph(){$i.start()}let $i=new pf;$i.setAnimationLoop(oi),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(C){ve=C,dt.setAnimationLoop(C),C===null?$i.stop():$i.start()},dt.addEventListener("sessionstart",Qn),dt.addEventListener("sessionend",ph),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(z),z=dt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,z,A),p=bt.get(C,y.length),p.init(z),y.push(p),nt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),te.setFromProjectionMatrix(nt,wn,z.reversedDepth),K=this.localClippingEnabled,ee=ft.init(this.clippingPlanes,K),m=W.get(C,_.length),m.init(),_.push(m),dt.enabled===!0&&dt.isPresenting===!0){let ut=v.xr.getDepthSensingMesh();ut!==null&&Rl(ut,z,-1/0,v.sortObjects)}Rl(C,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(st,ct),Jt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Jt&&Pt.addToRenderList(m,C),this.info.render.frame++,ee===!0&&ft.beginShadows();let X=p.state.shadowsArray;Et.render(X,C,z),ee===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){let ut=z.cameras;if(k.length>0)for(let Tt=0,Dt=ut.length;Tt<Dt;Tt++){let Ct=ut[Tt];gh(q,k,C,Ct)}Jt&&Pt.render(C);for(let Tt=0,Dt=ut.length;Tt<Dt;Tt++){let Ct=ut[Tt];mh(m,C,Ct,Ct.viewport)}}else k.length>0&&gh(q,k,C,z),Jt&&Pt.render(C),mh(m,C,z);A!==null&&T===0&&(gt.updateMultisampleRenderTarget(A),gt.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,z),St.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],ee===!0&&ft.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Rl(C,z,X,q){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||te.intersectsSprite(C)){q&&Lt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(nt);let Tt=V.update(C),Dt=C.material;Dt.visible&&m.push(C,Tt,Dt,X,Lt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||te.intersectsObject(C))){let Tt=V.update(C),Dt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Lt.copy(C.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Lt.copy(Tt.boundingSphere.center)),Lt.applyMatrix4(C.matrixWorld).applyMatrix4(nt)),Array.isArray(Dt)){let Ct=Tt.groups;for(let qt=0,Zt=Ct.length;qt<Zt;qt++){let Vt=Ct[qt],ce=Dt[Vt.materialIndex];ce&&ce.visible&&m.push(C,Tt,ce,X,Lt.z,Vt)}}else Dt.visible&&m.push(C,Tt,Dt,X,Lt.z,null)}}let ut=C.children;for(let Tt=0,Dt=ut.length;Tt<Dt;Tt++)Rl(ut[Tt],z,X,q)}function mh(C,z,X,q){let k=C.opaque,ut=C.transmissive,Tt=C.transparent;p.setupLightsView(X),ee===!0&&ft.setGlobalState(v.clippingPlanes,X),q&&Z.viewport(R.copy(q)),k.length>0&&_a(k,z,X),ut.length>0&&_a(ut,z,X),Tt.length>0&&_a(Tt,z,X),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function gh(C,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Sn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Nn:Cn,minFilter:vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let ut=p.state.transmissionRenderTarget[q.id],Tt=q.viewport||R;ut.setSize(Tt.z*v.transmissionResolutionScale,Tt.w*v.transmissionResolutionScale);let Dt=v.getRenderTarget(),Ct=v.getActiveCubeFace(),qt=v.getActiveMipmapLevel();v.setRenderTarget(ut),v.getClearColor(F),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Jt&&Pt.render(X);let Zt=v.toneMapping;v.toneMapping=Xn;let Vt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ee===!0&&ft.setGlobalState(v.clippingPlanes,q),_a(C,X,q),gt.updateMultisampleRenderTarget(ut),gt.updateRenderTargetMipmap(ut),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Me=0,De=z.length;Me<De;Me++){let Ee=z[Me],be=Ee.object,Wt=Ee.geometry,Pe=Ee.material,ge=Ee.group;if(Pe.side===Oe&&be.layers.test(q.layers)){let yn=Pe.side;Pe.side=je,Pe.needsUpdate=!0,xh(be,X,q,Wt,Pe,ge),Pe.side=yn,Pe.needsUpdate=!0,ce=!0}}ce===!0&&(gt.updateMultisampleRenderTarget(ut),gt.updateRenderTargetMipmap(ut))}v.setRenderTarget(Dt,Ct,qt),v.setClearColor(F,G),Vt!==void 0&&(q.viewport=Vt),v.toneMapping=Zt}function _a(C,z,X){let q=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ut=C.length;k<ut;k++){let Tt=C[k],Dt=Tt.object,Ct=Tt.geometry,qt=Tt.group,Zt=Tt.material;Zt.allowOverride===!0&&q!==null&&(Zt=q),Dt.layers.test(X.layers)&&xh(Dt,z,X,Ct,Zt,qt)}}function xh(C,z,X,q,k,ut){C.onBeforeRender(v,z,X,q,k,ut),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(v,z,X,q,C,ut),k.transparent===!0&&k.side===Oe&&k.forceSinglePass===!1?(k.side=je,k.needsUpdate=!0,v.renderBufferDirect(X,z,q,k,C,ut),k.side=mi,k.needsUpdate=!0,v.renderBufferDirect(X,z,q,k,C,ut),k.side=Oe):v.renderBufferDirect(X,z,q,k,C,ut),C.onAfterRender(v,z,X,q,k,ut)}function Ma(C,z,X){z.isScene!==!0&&(z=At);let q=rt.get(C),k=p.state.lights,ut=p.state.shadowsArray,Tt=k.state.version,Dt=Y.getParameters(C,k.state,ut,z,X),Ct=Y.getProgramCacheKey(Dt),qt=q.programs;q.environment=C.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(C.isMeshStandardMaterial?$t:Xt).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,qt===void 0&&(C.addEventListener("dispose",tt),qt=new Map,q.programs=qt);let Zt=qt.get(Ct);if(Zt!==void 0){if(q.currentProgram===Zt&&q.lightsStateVersion===Tt)return yh(C,Dt),Zt}else Dt.uniforms=Y.getUniforms(C),C.onBeforeCompile(Dt,v),Zt=Y.acquireProgram(Dt,Ct),qt.set(Ct,Zt),q.uniforms=Dt.uniforms;let Vt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Vt.clippingPlanes=ft.uniform),yh(C,Dt),q.needsLights=ld(C),q.lightsStateVersion=Tt,q.needsLights&&(Vt.ambientLightColor.value=k.state.ambient,Vt.lightProbe.value=k.state.probe,Vt.directionalLights.value=k.state.directional,Vt.directionalLightShadows.value=k.state.directionalShadow,Vt.spotLights.value=k.state.spot,Vt.spotLightShadows.value=k.state.spotShadow,Vt.rectAreaLights.value=k.state.rectArea,Vt.ltc_1.value=k.state.rectAreaLTC1,Vt.ltc_2.value=k.state.rectAreaLTC2,Vt.pointLights.value=k.state.point,Vt.pointLightShadows.value=k.state.pointShadow,Vt.hemisphereLights.value=k.state.hemi,Vt.directionalShadowMap.value=k.state.directionalShadowMap,Vt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Vt.spotShadowMap.value=k.state.spotShadowMap,Vt.spotLightMatrix.value=k.state.spotLightMatrix,Vt.spotLightMap.value=k.state.spotLightMap,Vt.pointShadowMap.value=k.state.pointShadowMap,Vt.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=Zt,q.uniformsList=null,Zt}function vh(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=rr.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function yh(C,z){let X=rt.get(C);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function ad(C,z,X,q,k){z.isScene!==!0&&(z=At),gt.resetTextureUnits();let ut=z.fog,Tt=q.isMeshStandardMaterial?z.environment:null,Dt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gi,Ct=(q.isMeshStandardMaterial?$t:Xt).get(q.envMap||Tt),qt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Zt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Vt=!!X.morphAttributes.position,ce=!!X.morphAttributes.normal,Me=!!X.morphAttributes.color,De=Xn;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(De=v.toneMapping);let Ee=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,be=Ee!==void 0?Ee.length:0,Wt=rt.get(q),Pe=p.state.lights;if(ee===!0&&(K===!0||C!==w)){let un=C===w&&q.id===S;ft.setState(q,C,un)}let ge=!1;q.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Pe.state.version||Wt.outputColorSpace!==Dt||k.isBatchedMesh&&Wt.batching===!1||!k.isBatchedMesh&&Wt.batching===!0||k.isBatchedMesh&&Wt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Wt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Wt.instancing===!1||!k.isInstancedMesh&&Wt.instancing===!0||k.isSkinnedMesh&&Wt.skinning===!1||!k.isSkinnedMesh&&Wt.skinning===!0||k.isInstancedMesh&&Wt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Wt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Wt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Wt.instancingMorph===!1&&k.morphTexture!==null||Wt.envMap!==Ct||q.fog===!0&&Wt.fog!==ut||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ft.numPlanes||Wt.numIntersection!==ft.numIntersection)||Wt.vertexAlphas!==qt||Wt.vertexTangents!==Zt||Wt.morphTargets!==Vt||Wt.morphNormals!==ce||Wt.morphColors!==Me||Wt.toneMapping!==De||Wt.morphTargetsCount!==be)&&(ge=!0):(ge=!0,Wt.__version=q.version);let yn=Wt.currentProgram;ge===!0&&(yn=Ma(q,z,k));let Ss=!1,_n=!1,fr=!1,Ie=yn.getUniforms(),Pn=Wt.uniforms;if(Z.useProgram(yn.program)&&(Ss=!0,_n=!0,fr=!0),q.id!==S&&(S=q.id,_n=!0),Ss||w!==C){Z.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ie.setValue(L,"projectionMatrix",C.projectionMatrix),Ie.setValue(L,"viewMatrix",C.matrixWorldInverse);let gn=Ie.map.cameraPosition;gn!==void 0&&gn.setValue(L,Mt.setFromMatrixPosition(C.matrixWorld)),J.logarithmicDepthBuffer&&Ie.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ie.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,_n=!0,fr=!0)}if(k.isSkinnedMesh){Ie.setOptional(L,k,"bindMatrix"),Ie.setOptional(L,k,"bindMatrixInverse");let un=k.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ie.setValue(L,"boneTexture",un.boneTexture,gt))}k.isBatchedMesh&&(Ie.setOptional(L,k,"batchingTexture"),Ie.setValue(L,"batchingTexture",k._matricesTexture,gt),Ie.setOptional(L,k,"batchingIdTexture"),Ie.setValue(L,"batchingIdTexture",k._indirectTexture,gt),Ie.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&Ie.setValue(L,"batchingColorTexture",k._colorsTexture,gt));let In=X.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&at.update(k,X,yn),(_n||Wt.receiveShadow!==k.receiveShadow)&&(Wt.receiveShadow=k.receiveShadow,Ie.setValue(L,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Pn.envMap.value=Ct,Pn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(Pn.envMapIntensity.value=z.environmentIntensity),_n&&(Ie.setValue(L,"toneMappingExposure",v.toneMappingExposure),Wt.needsLights&&od(Pn,fr),ut&&q.fog===!0&&it.refreshFogUniforms(Pn,ut),it.refreshMaterialUniforms(Pn,q,$,j,p.state.transmissionRenderTarget[C.id]),rr.upload(L,vh(Wt),Pn,gt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(rr.upload(L,vh(Wt),Pn,gt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ie.setValue(L,"center",k.center),Ie.setValue(L,"modelViewMatrix",k.modelViewMatrix),Ie.setValue(L,"normalMatrix",k.normalMatrix),Ie.setValue(L,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let un=q.uniformsGroups;for(let gn=0,Pl=un.length;gn<Pl;gn++){let Zi=un[gn];ne.update(Zi,yn),ne.bind(Zi,yn)}}return yn}function od(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function ld(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,z,X){let q=rt.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),rt.get(C.texture).__webglTexture=z,rt.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let X=rt.get(C);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};let cd=L.createFramebuffer();this.setRenderTarget=function(C,z=0,X=0){A=C,b=z,T=X;let q=!0,k=null,ut=!1,Tt=!1;if(C){let Ct=rt.get(C);if(Ct.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(Ct.__webglFramebuffer===void 0)gt.setupRenderTarget(C);else if(Ct.__hasExternalTextures)gt.rebindTextures(C,rt.get(C.texture).__webglTexture,rt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Vt=C.depthTexture;if(Ct.__boundDepthTexture!==Vt){if(Vt!==null&&rt.has(Vt)&&(C.width!==Vt.image.width||C.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(C)}}let qt=C.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Tt=!0);let Zt=rt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[z])?k=Zt[z][X]:k=Zt[z],ut=!0):C.samples>0&&gt.useMultisampledRTT(C)===!1?k=rt.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?k=Zt[X]:k=Zt,R.copy(C.viewport),N.copy(C.scissor),U=C.scissorTest}else R.copy(ht).multiplyScalar($).floor(),N.copy(zt).multiplyScalar($).floor(),U=Kt;if(X!==0&&(k=cd),Z.bindFramebuffer(L.FRAMEBUFFER,k)&&q&&Z.drawBuffers(C,k),Z.viewport(R),Z.scissor(N),Z.setScissorTest(U),ut){let Ct=rt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ct.__webglTexture,X)}else if(Tt){let Ct=z;for(let qt=0;qt<C.textures.length;qt++){let Zt=rt.get(C.textures[qt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+qt,Zt.__webglTexture,X,Ct)}}else if(C!==null&&X!==0){let Ct=rt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(C,z,X,q,k,ut,Tt,Dt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ct=Ct[Tt]),Ct){Z.bindFramebuffer(L.FRAMEBUFFER,Ct);try{let qt=C.textures[Dt],Zt=qt.format,Vt=qt.type;if(!J.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-q&&X>=0&&X<=C.height-k&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Dt),L.readPixels(z,X,q,k,Ot.convert(Zt),Ot.convert(Vt),ut))}finally{let qt=A!==null?rt.get(A).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(C,z,X,q,k,ut,Tt,Dt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ct=Ct[Tt]),Ct)if(z>=0&&z<=C.width-q&&X>=0&&X<=C.height-k){Z.bindFramebuffer(L.FRAMEBUFFER,Ct);let qt=C.textures[Dt],Zt=qt.format,Vt=qt.type;if(!J.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.bufferData(L.PIXEL_PACK_BUFFER,ut.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Dt),L.readPixels(z,X,q,k,Ot.convert(Zt),Ot.convert(Vt),0);let Me=A!==null?rt.get(A).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,Me);let De=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Fu(L,De,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ut),L.deleteBuffer(ce),L.deleteSync(De),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,X=0){let q=Math.pow(2,-X),k=Math.floor(C.image.width*q),ut=Math.floor(C.image.height*q),Tt=z!==null?z.x:0,Dt=z!==null?z.y:0;gt.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Tt,Dt,k,ut),Z.unbindTexture()};let hd=L.createFramebuffer(),ud=L.createFramebuffer();this.copyTextureToTexture=function(C,z,X=null,q=null,k=0,ut=null){ut===null&&(k!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=k,k=0):ut=0);let Tt,Dt,Ct,qt,Zt,Vt,ce,Me,De,Ee=C.isCompressedTexture?C.mipmaps[ut]:C.image;if(X!==null)Tt=X.max.x-X.min.x,Dt=X.max.y-X.min.y,Ct=X.isBox3?X.max.z-X.min.z:1,qt=X.min.x,Zt=X.min.y,Vt=X.isBox3?X.min.z:0;else{let In=Math.pow(2,-k);Tt=Math.floor(Ee.width*In),Dt=Math.floor(Ee.height*In),C.isDataArrayTexture?Ct=Ee.depth:C.isData3DTexture?Ct=Math.floor(Ee.depth*In):Ct=1,qt=0,Zt=0,Vt=0}q!==null?(ce=q.x,Me=q.y,De=q.z):(ce=0,Me=0,De=0);let be=Ot.convert(z.format),Wt=Ot.convert(z.type),Pe;z.isData3DTexture?(gt.setTexture3D(z,0),Pe=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(gt.setTexture2DArray(z,0),Pe=L.TEXTURE_2D_ARRAY):(gt.setTexture2D(z,0),Pe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let ge=L.getParameter(L.UNPACK_ROW_LENGTH),yn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ss=L.getParameter(L.UNPACK_SKIP_PIXELS),_n=L.getParameter(L.UNPACK_SKIP_ROWS),fr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ee.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Vt);let Ie=C.isDataArrayTexture||C.isData3DTexture,Pn=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let In=rt.get(C),un=rt.get(z),gn=rt.get(In.__renderTarget),Pl=rt.get(un.__renderTarget);Z.bindFramebuffer(L.READ_FRAMEBUFFER,gn.__webglFramebuffer),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,Pl.__webglFramebuffer);for(let Zi=0;Zi<Ct;Zi++)Ie&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rt.get(C).__webglTexture,k,Vt+Zi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rt.get(z).__webglTexture,ut,De+Zi)),L.blitFramebuffer(qt,Zt,Tt,Dt,ce,Me,Tt,Dt,L.DEPTH_BUFFER_BIT,L.NEAREST);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||C.isRenderTargetTexture||rt.has(C)){let In=rt.get(C),un=rt.get(z);Z.bindFramebuffer(L.READ_FRAMEBUFFER,hd),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,ud);for(let gn=0;gn<Ct;gn++)Ie?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,In.__webglTexture,k,Vt+gn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,In.__webglTexture,k),Pn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,un.__webglTexture,ut,De+gn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,un.__webglTexture,ut),k!==0?L.blitFramebuffer(qt,Zt,Tt,Dt,ce,Me,Tt,Dt,L.COLOR_BUFFER_BIT,L.NEAREST):Pn?L.copyTexSubImage3D(Pe,ut,ce,Me,De+gn,qt,Zt,Tt,Dt):L.copyTexSubImage2D(Pe,ut,ce,Me,qt,Zt,Tt,Dt);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Pn?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Pe,ut,ce,Me,De,Tt,Dt,Ct,be,Wt,Ee.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Pe,ut,ce,Me,De,Tt,Dt,Ct,be,Ee.data):L.texSubImage3D(Pe,ut,ce,Me,De,Tt,Dt,Ct,be,Wt,Ee):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ut,ce,Me,Tt,Dt,be,Wt,Ee.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ut,ce,Me,Ee.width,Ee.height,be,Ee.data):L.texSubImage2D(L.TEXTURE_2D,ut,ce,Me,Tt,Dt,be,Wt,Ee);L.pixelStorei(L.UNPACK_ROW_LENGTH,ge),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ss),L.pixelStorei(L.UNPACK_SKIP_ROWS,_n),L.pixelStorei(L.UNPACK_SKIP_IMAGES,fr),ut===0&&z.generateMipmaps&&L.generateMipmap(Pe),Z.unbindTexture()},this.initRenderTarget=function(C){rt.get(C).__webglFramebuffer===void 0&&gt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?gt.setTextureCube(C,0):C.isData3DTexture?gt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?gt.setTexture2DArray(C,0):gt.setTexture2D(C,0),Z.unbindTexture()},this.resetState=function(){b=0,T=0,A=null,Z.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}});function fa(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var xt,pt,_e,We,Hi,Yn,pn,Se,ln=Ne(()=>{xt=(s,t=0,e=1)=>s<t?t:s>e?e:s,pt=(s,t,e)=>s+(t-s)*e,_e=(s,t,e)=>(e=xt((e-s)/(t-s)),e*e*(3-2*e)),We=(s,t,e,n)=>pt(s,t,1-Math.exp(-e*n)),Hi=s=>{for(;s>Math.PI;)s-=2*Math.PI;for(;s<-Math.PI;)s+=2*Math.PI;return s};Yn=(s,t)=>t[Math.floor(s()*t.length)],pn=s=>{if(!isFinite(s))return"--:--.--";let t=Math.floor(s/60),e=s-t*60;return t+":"+(e<10?"0":"")+e.toFixed(2)},Se=s=>Math.round(s).toString().replace(/\B(?=(\d{3})+(?!\d))/g," ")});function J1(s,t,e=2.5){let n=s.length,i=[],r=a=>t?s[(a+n)%n]:s[xt(a,0,n-1)];for(let a=0;a<(t?n:n-1);a++){let o=r(a-1),l=r(a),c=r(a+1),h=r(a+2),u=Math.hypot(c[0]-l[0],c[1]-l[1]),f=Math.max(2,Math.round(u/e));for(let d=0;d<f;d++){let g=d/f,x=g*g,m=x*g;i.push([0,1].map(p=>.5*(2*l[p]+(c[p]-o[p])*g+(2*o[p]-5*l[p]+4*c[p]-h[p])*x+(3*l[p]-o[p]-3*c[p]+h[p])*m)))}}return t||i.push(s[n-1].slice()),i}function j1(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){let a=e[i],o=e[r];a[1]>t!=o[1]>t&&s<(o[0]-a[0])*(t-a[1])/(o[1]-a[1])+a[0]&&(n=!n)}return n}function _l(s,t){if(t<372||s<-560||s>380)return 0;let e=Math.min(1,(t-372)/60,(s+560)/70,(380-s)/60,(900-t)/40),n=Bt(s,t);if(n<3||e<=0)return 0;let i=Math.min(1,(n-3)/46);return Math.max(0,e)*(i*i*(3-2*i)*30+Math.min(n-3,8)*.5)*(.72+.28*Math.sin(s*.043+Math.sin(t*.031)*2)*Math.cos(t*.037))}function Bt(s,t){let e=xt(s+Gt,0,me-1.001),n=xt(t+Gt,0,me-1.001),i=e|0,r=n|0,a=e-i,o=n-r,l=r*me+i;return pt(pt(cn[l],cn[l+1],a),pt(cn[l+me],cn[l+me+1],a),o)}function $n(s,t){let n=Bt(s+1,t)-Bt(s-1,t),i=Bt(s,t+1)-Bt(s,t-1),r=Math.hypot(n,i)||1;return[n/r,i/r]}function Zn(s,t,e){let n=0,i=1e9;for(let r=0;r<s.length;r++){let a=(s[r][0]-t)**2+(s[r][1]-e)**2;a<i&&(i=a,n=r)}return n}function Fn(s,t,e,n=1){let i=Xe(s).line,r=i.length,a=Zn(i,...t),o=Zn(i,...e),l=[];for(let c=0;c<r+2&&(l.push(i[a].slice()),a!==o);c++)a=Xe(s).closed?(a+n+r)%r:a+Math.sign(o-a);return l}function yf(s,t){let e=[],n=0,i=s.length;for(let r=0;r<i;r++){let a=s[r],o=s[(r+1)%i],l=Math.hypot(o[0]-a[0],o[1]-a[1]);for(;n<l;)e.push([pt(a[0],o[0],n/l),pt(a[1],o[1],n/l)]),n+=t;n-=l}return e}function tx(s,t,e){let n=yf(s,4),i=n.length;for(let r=0;r<t;r++){let a=n.map((o,l)=>{let c=n[(l+i-3)%i],h=n[(l+3)%i];return[pt(o[0],(c[0]+h[0])/2,.5),pt(o[1],(c[1]+h[1])/2,.5)]});for(let o of a)for(let l=0;l<3;l++){let c=Bt(o[0],o[1]);if(c>-e){let h=$n(o[0],o[1]);o[0]-=h[0]*(c+e),o[1]-=h[1]*(c+e)}}n=a}n=yf(n,4);for(let r=0;r<6;r++)for(let a of n){let o=Bt(a[0],a[1]);if(o>-e){let l=$n(a[0],a[1]);a[0]-=l[0]*(o+e),a[1]-=l[1]*(o+e)}}return n}function da(s,t,e,n,i,r,a){let o=tx(n,r,a),l=o.length,c=[],h=[];for(let u=0;u<l;u++){let f=o[(u+l-2)%l],d=o[(u+2)%l],g=Math.hypot(d[0]-f[0],d[1]-f[1]);c.push([(d[0]-f[0])/g,(d[1]-f[1])/g])}for(let u=0;u<l;u++){let f=c[(u+l-2)%l],d=c[(u+2)%l];h.push(Math.asin(xt(f[0]*d[1]-f[1]*d[0],-1,1))/16)}return{id:s,name:t,desc:e,laps:i,line:o,tan:c,curv:h,length:l*4}}function ex(){let s=Xe("highway").line;return[Zn(s,...On.from),Zn(s,...On.to)]}function lr(s,t){let e=nx(s,t);return e>=On.a&&e<=On.b&&Math.hypot(ys[e][0]-s,ys[e][1]-t)<14}function nx(s,t){return t<-280&&s<-60?Zn(ys,s,t):-1}function _f(s,t){if(lr(s,t))return"Mizukage Tunnel";for(let i of Kn)if(Math.abs(s-i.x)<i.hx&&Math.abs(t-i.z)<i.hz)return i.id==="parking"&&Math.abs(s-ri.x)<ri.hx?"Underground Parking":i.name;let e=Qe[0],n=1e9;for(let i of Qe){let r=i.line;for(let a=0;a<r.length;a+=3){let o=Math.hypot(r[a][0]-s,r[a][1]-t)-i.hw;o<n&&(n=o,e=i)}}return e.id==="highway"&&s>330&&t<-60?"Akatsuki Bay Bridge":e.name}var Gt,K1,me,Qe,Xe,Kn,pa,ma,Q1,Wi,Xi,cn,ys,Si,On,ri,ga,zn=Ne(()=>{ln();Gt=900,K1=1,me=Gt*2/K1+1;Qe=[{id:"highway",name:"Bayshore Highway",hw:12.5,closed:!0,pts:[[-380,-300],[-150,-360],[120,-350],[350,-300],[440,-130],[410,110],[320,295],[80,350],[-180,335],[-385,275],[-445,60],[-435,-160]]},{id:"neon",name:"Neon Alley",hw:6.2,pts:[[-442,-20],[-330,-28],[-235,-88],[-130,-56],[-20,-105],[70,-66],[150,-108],[250,-58],[330,-42],[430,-30]]},{id:"avenue",name:"Central Avenue",hw:8.5,pts:[[-20,-357],[2,-225],[-20,-105],[12,40],[0,140],[6,230],[-30,345]]},{id:"southwest",name:"Dockside Road",hw:8,pts:[[-440,100],[-370,128],[-290,140]]},{id:"southmid",name:"South Street",hw:8,pts:[[-170,140],[-90,152],[0,140],[70,128],[135,140]]},{id:"southeast",name:"Harbor Road",hw:8,pts:[[265,140],[330,134],[404,120]]},{id:"port1",name:"Container Road",hw:7.5,pts:[[-442,-20],[-500,-8],[-580,-20]]},{id:"port2",name:"Dock Gate Road",hw:7.5,pts:[[-441,100],[-505,128],[-580,110]]},{id:"pass",name:"Kurokami Pass",hw:6.8,pts:[[-88,345],[-112,420],[-200,468],[-300,448],[-385,500],[-338,578],[-205,560],[-122,618],[-215,690],[-330,722],[-262,796],[-95,772],[20,705],[62,612],[0,538],[70,468],[182,500],[262,440],[232,330]]},{id:"speedlink",name:"Stadium Road",hw:8,pts:[[404,120],[500,168],[560,262],[602,386]]},{id:"speedway",name:"Kaminari Speedway",hw:9,closed:!0,pts:[[490,408],[600,386],[735,402],[806,474],[766,556],[655,542],[592,602],[664,672],[782,690],[794,786],[645,816],[505,772],[446,682],[508,596],[456,508]]},{id:"gas",name:"Fuel Lane",hw:7,pts:[[-14,-190],[-100,-200],[-190,-215],[-290,-200],[-433,-190]]}];for(let s of Qe){s.line=J1(s.pts,s.closed),s.len=0;for(let t=1;t<s.line.length;t++)s.len+=Math.hypot(s.line[t][0]-s.line[t-1][0],s.line[t][1]-s.line[t-1][1])}Xe=s=>Qe.find(t=>t.id===s),Kn=[{id:"drift",name:"Drift Training Ground",x:-230,z:140,hx:66,hz:50,r:18},{id:"parking",name:"Parking Arena",x:200,z:140,hx:70,hz:54,r:10},{id:"port",name:"Container Port",x:-700,z:45,hx:135,hz:165,r:14},{id:"station",name:"Gas Station",x:-150,z:-178,hx:26,hz:16,r:4}],pa=[[-650,45,26,22],[-730,-60,22,26],[-745,45,22,30],[-730,150,22,26],[-645,-97,30,7],[-645,187,30,7]].map(([s,t,e,n])=>({x:s,z:t,hx:e,hz:n})),ma=(s,t)=>{let e=1e9;for(let n of pa){let i=Math.abs(s-n.x)-n.hx,r=Math.abs(t-n.z)-n.hz;e=Math.min(e,Math.hypot(Math.max(i,0),Math.max(r,0))+Math.min(Math.max(i,r),0))}return e};Q1=[[330,-1200],[1200,-1200],[1200,-30],[455,-60],[392,-78],[362,-140],[318,-214],[262,-262],[250,-300],[300,-420]],Wi=(s,t)=>s<-846&&t>-420&&t<330||s>240&&t<-20&&j1(s,t,Q1),Xi=(s,t)=>s<-548&&t>-300&&t<300?"port":t>388&&s>-540&&s<352?"forest":s>400&&t>250?"speed":"city";cn=new Float32Array(me*me).fill(60);(function(){let t=new Float32Array(me*me),e=34,n=(i,r,a)=>{let o=Math.max(a-Math.abs(i-r),0)/a;return Math.min(i,r)-o*o*a*.25};for(let i of Qe){t.fill(60);let r=i.line,a=r.length;for(let o=0;o<(i.closed?a:a-1);o++){let l=r[o],c=r[(o+1)%a],h=c[0]-l[0],u=c[1]-l[1],f=h*h+u*u||1,d=i.hw+e,g=Math.max(0,Math.floor(Math.min(l[0],c[0])-d+Gt)),x=Math.min(me-1,Math.ceil(Math.max(l[0],c[0])+d+Gt)),m=Math.max(0,Math.floor(Math.min(l[1],c[1])-d+Gt)),p=Math.min(me-1,Math.ceil(Math.max(l[1],c[1])+d+Gt));for(let _=m;_<=p;_++)for(let y=g;y<=x;y++){let v=y-Gt-l[0],M=_-Gt-l[1],b=xt((v*h+M*u)/f),T=v-h*b,A=M-u*b,S=Math.sqrt(T*T+A*A)-i.hw,w=_*me+y;S<t[w]&&(t[w]=S)}}for(let o=0;o<me*me;o++)t[o]<60&&(cn[o]=n(cn[o],t[o],7))}for(let i of Kn)for(let r=0;r<me;r++)for(let a=0;a<me;a++){let o=Math.abs(a-Gt-i.x)-i.hx+i.r,l=Math.abs(r-Gt-i.z)-i.hz+i.r;if(o>40||l>40)continue;let c=Math.hypot(Math.max(o,0),Math.max(l,0))+Math.min(Math.max(o,l),0)-i.r,h=r*me+a;cn[h]=n(cn[h],c,7)}for(let i=Gt-140;i<Gt+230;i++)for(let r=Gt-790;r<Gt-600;r++){let a=i*me+r;cn[a]=Math.max(cn[a],-ma(r-Gt,i-Gt))}})();ys=Xe("highway").line,Si=[da("ring","Bayshore Ring","Fast highway lap with the tunnel and the bay bridge",ys.slice(Zn(ys,-60,-360)).concat(ys.slice(0,Zn(ys,-60,-360))),2,40,4.2),da("neon","Neon Circuit","Technical lap through Neon Alley, the harbor and both drift grounds",[...Fn("neon",[-400,-22],[412,-31]),...Fn("highway",[437,-10],[414,100]),...Fn("southeast",[390,122],[265,140]),[230,138],[200,136],[165,139],...Fn("southmid",[135,140],[-170,140]),[-200,140],[-230,142],[-260,141],...Fn("southwest",[-290,140],[-430,104]),...Fn("highway",[-442,70],[-441,-6])],2,26,3.4),da("pass","Kurokami Pass","Mountain hairpins through the pines, under the red gates",[...Fn("highway",[75,350],[-84,345]),...Fn("pass",[-92,358],[234,345]),...Fn("highway",[224,332],[82,349])],2,22,3.5),da("speedway","Kaminari Speedway","Purpose-built drift circuit under the floodlights",Xe("speedway").line.map(s=>s.slice()),3,14,3.8),da("port","Container Port","Tight lap between the container stacks and the highway",[...Fn("port1",[-452,-19],[-580,-20]),[-622,-24],[-668,-42],[-692,-92],[-740,-104],[-788,-86],[-802,-10],[-798,68],[-768,99],[-705,100],[-640,98],...Fn("port2",[-580,110],[-455,107]),...Fn("highway",[-444,85],[-441,-4])],3,14,3.6)],On={road:"highway",from:[-362,-309],to:[-95,-364]};{let[s,t]=ex();On.a=s,On.b=t}ri={x:232,z:140,hx:36,hz:50,h:4.4,cols:[]};for(let s=-2;s<=2;s++)for(let t=-3;t<=3;t++)t!==0&&ri.cols.push([ri.x+s*16.5,ri.z+t*14.5]);ga=[{id:"city",name:"City centre",text:"Central Avenue at South Street",at:[-20,190,3.1]},{id:"neon",name:"Neon Alley",text:"Narrow, bright, covered in signs",at:[-385,-24,1.6]},{id:"pass",name:"Kurokami Pass",text:"Mountain road with hairpins and cherry trees",at:[-96,372,-.3]},{id:"speed",name:"Kaminari Speedway",text:"Wide drift circuit with grandstands",at:[545,394,1.75]},{id:"port",name:"Container Port",text:"Open concrete between the stacks",at:[-600,-20,-1.57]},{id:"bridge",name:"Bay Bridge",text:"Flat out over the water",at:[355,-296,1.1]},{id:"drift",name:"Drift grounds",text:"Cones, circles and lots of space",at:[-280,158,1.75]}]});var bf={};Ei(bf,{LAYER_DETAIL:()=>cr,LAYER_NOREFL:()=>mn,QUALITY:()=>Mf,Renderer:()=>Qc,U:()=>ae,box:()=>B,cyl:()=>oe,merge:()=>Nt,part:()=>D,patch:()=>Rn,uber:()=>tn});function Rn(s,t={}){return s.onBeforeCompile=e=>{Object.assign(e.uniforms,ae,t.uniforms||{}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
`+(t.vpars||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vert||"")).replace("#include <project_vertex>",`#include <project_vertex>
        {vec4 w=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        w=instanceMatrix*w;
        #endif
        vWP=(modelMatrix*w).xyz;}`+(t.vertEnd||"")),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+ix+(t.pars||"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(t.color||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(t.rough||"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(t.metal||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.normal||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.emis||"")).replace("#include <lights_fragment_end>",`{vec3 wn=inverseTransformDirection(normal,viewMatrix);vec3 cl=cityLight(vWP,wn);
        ${t.light||""}
        #if defined(RE_IndirectDiffuse)
        irradiance+=cl;
        #endif
        }
        #include <lights_fragment_end>
        ${t.after||""}`).replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
float keyShadow(){float s=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow d=directionalLightShadows[0];s=receiveShadow?getShadow(directionalShadowMap[0],d.shadowMapSize,d.shadowIntensity,d.shadowBias,d.shadowRadius,vDirectionalShadowCoord[0]):1.;
#endif
return s;}`).replace("#include <opaque_fragment>",(t.out||"")+`
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>t.key||s.uuid,s}function D(s,t,e=0,n=.7,i=0){s=s.index?s.toNonIndexed():s;let r=s.attributes.position.count,a=new Yt(t),o=new Float32Array(r*3),l=new Float32Array(r*3);for(let c=0;c<r;c++)o.set([a.r,a.g,a.b],c*3),l.set([e,n,i],c*3);return s.setAttribute("color",new we(o,3)),s.setAttribute("aMat",new we(l,3)),s.deleteAttribute("uv"),s.deleteAttribute("uv1"),s}function Nt(s){let t=0;for(let n of s)t+=n.attributes.position.count;let e=new he;for(let[n,i]of[["position",3],["normal",3],["color",3],["aMat",3]]){let r=new Float32Array(t*i),a=0;for(let o of s)r.set(o.attributes[n].array,a),a+=o.attributes[n].array.length;e.setAttribute(n,new we(r,i))}for(let n of s)n.dispose();return e}function sx(){let t=(o,l,c)=>{let h=o*374761393+l*668265263+c*1274126177|0;return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/4294967295},e=(o,l,c,h)=>{let u=o*c/512,f=l*c/512,d=Math.floor(u),g=Math.floor(f),x=u-d,m=f-g,p=x*x*(3-2*x),_=m*m*(3-2*m),y=(v,M)=>t((v%c+c)%c,(M%c+c)%c,h);return(y(d,g)*(1-p)+y(d+1,g)*p)*(1-_)+(y(d,g+1)*(1-p)+y(d+1,g+1)*p)*_},n=new Uint8Array(1048576),i=new Float32Array(512*512);for(let o=0;o<512;o++)for(let l=0;l<512;l++){let c=o*512+l,h=t(l,o,1)*.55+e(l,o,256,2)*.45,u=e(l,o,32,3)*.6+e(l,o,64,4)*.4,f=e(l,o,4,5)*.5+e(l,o,8,6)*.28+e(l,o,16,7)*.14+e(l,o,32,8)*.08,d=Math.abs(e(l,o,6,9)*.7+e(l,o,24,10)*.3-.5),g=xt(1-d*70);n[c*4]=h*255,n[c*4+1]=u*255,n[c*4+2]=xt((f-.2)/.6)*255,n[c*4+3]=g*255,i[c]=h*.8+u*.5-g*.6}let r=new Uint8Array(512*512*4);for(let o=0;o<512;o++)for(let l=0;l<512;l++){let c=o*512+l,h=i[o*512+(l+1)%512]-i[o*512+(l+512-1)%512],u=i[(o+1)%512*512+l]-i[(o+512-1)%512*512+l];r.set([128-h*110,128-u*110,255,255],c*4)}let a=o=>{let l=new _i(o,512,512);return l.wrapS=l.wrapT=Bs,l.magFilter=Ke,l.minFilter=vn,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,l};ae.uNoise.value=a(n),ae.uNrm.value=a(r)}var ae,Mf,mn,cr,ix,tn,B,oe,rx,_s,Qc,Ms=Ne(()=>{Gi();zn();ln();ae={uLight:{value:null},uSdf:{value:null},uNoise:{value:null},uNrm:{value:null},uRefl:{value:null},uReflM:{value:new fe},uReflOn:{value:0},uCube:{value:null},uTime:{value:0},uWet:{value:1},uCubeOn:{value:1}},Mf={low:{scale:1,refl:.34,cube:64,cubeEvery:8,steps:6,ao:0,shadow:1024,msaa:0,blur:0,part:160,cap:92e4,lod:.5,half:1,headSh:0,mfar:260,layers:0},medium:{scale:1,refl:.4,cube:128,cubeEvery:3,steps:10,ao:0,shadow:1024,msaa:0,blur:1,part:260,cap:15e5,lod:.7,half:1,headSh:0,mfar:380,layers:0},high:{scale:1,refl:.5,cube:192,cubeEvery:2,steps:14,ao:1,shadow:2048,msaa:4,blur:1,part:420,cap:3e6,lod:1,half:0,headSh:1,mfar:800,layers:1},ultra:{scale:1.3,refl:.75,cube:256,cubeEvery:1,steps:22,ao:1,shadow:4096,msaa:4,blur:1,part:420,cap:9e6,lod:1.3,half:0,headSh:1,mfar:900,layers:1}},mn=1,cr=2,ix=`
varying vec3 vWP;uniform sampler2D uLight,uSdf,uNoise,uNrm,uRefl;uniform samplerCube uCube;uniform float uTime,uReflOn,uWet,uCubeOn;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 cityLight(vec3 p,vec3 n){
  vec2 uv=(p.xz+n.xz*2.2)/${(Gt*2).toFixed(1)}+.5;float h=max(p.y,0.);
  vec3 c=textureLod(uLight,uv,clamp(h*.22,0.,5.)).rgb;
  return c*mix(1.,.68+.32*n.y,.75)*8.6/(1.+h*h*.0045);}
vec3 envS(vec3 r,float l){return uCubeOn>.5?min(textureLod(uCube,r,l).rgb,vec3(14.)):vec3(.02,.022,.035)+vec3(.12,.07,.05)*smoothstep(.25,.0,abs(r.y-.08));}
`;tn=Rn(new an({vertexColors:!0}),{key:"uber",vpars:"attribute vec3 aMat;varying vec3 vMat;",vert:"vMat=aMat;",pars:"varying vec3 vMat;",rough:"roughnessFactor=vMat.y;",metal:"metalnessFactor=vMat.x;",emis:"totalEmissiveRadiance+=diffuseColor.rgb*vMat.z;",after:`{vec3 V=normalize(cameraPosition-vWP),N=inverseTransformDirection(normal,viewMatrix),R=reflect(-V,N);float f=pow(1.-saturate(dot(N,V)),5.);
   reflectedLight.indirectSpecular+=envS(R,vMat.y*7.)*(material.specularColor*(1.-vMat.y*.6)+f*.35*(1.-vMat.y));}`});B=(s,t,e,n=0,i=0,r=0,a=0,o=0,l=0)=>{let c=new Je(s,t,e);return o&&c.rotateX(o),l&&c.rotateZ(l),a&&c.rotateY(a),c.translate(n,i,r)},oe=(s,t,e,n,i=0,r=0,a=0)=>new Fe(s,t,e,n).translate(i,r,a);rx="varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",_s=(s,t,e={})=>new Ce({vertexShader:rx,fragmentShader:`varying vec2 vUv;
`+s,uniforms:t,defines:e,depthTest:!1,depthWrite:!1}),Qc=class{constructor(t){let e=this.gl=new vl({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});e.shadowMap.enabled=!0,e.shadowMap.type=bo,e.shadowMap.autoUpdate=!1,e.toneMapping=Xn,e.info.autoReset=!1,e.outputColorSpace=gi,sx(),this.scene=new Xs,this.scene.fog=new Fr(723992,.0017),this.cam=new Ye(60,1,.12,2600),this.cam.layers.enable(mn),this.cam.layers.enable(cr),this.mirror=new Ye,this.fsScene=new Xs,this.fsCam=new ss;let n=new he;n.setAttribute("position",new we(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.fs=new re(n),this.fs.frustumCulled=!1,this.fsScene.add(this.fs),this.key=new ia(16760969,.55),this.key.castShadow=!0;let i=this.key.shadow.camera;i.left=i.bottom=-26,i.right=i.top=26,i.near=1,i.far=70,this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.03,this.key.shadow.radius=3,this.head=new ea(15134463,330,130,.56,.8,1.55),this.head.castShadow=!0,this.head.shadow.bias=-.002,this.head.shadow.mapSize.set(512,512),this.head.shadow.camera.near=.6,this.scene.add(this.key,this.key.target,this.head,this.head.target,new ta(5926059,3351084,1.05)),this.black=new _i(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0,this.dummyCube=new rs(4).texture,this.q=null,this.auto=!0,this.frame=0,this.dyn=1,this.speed=0,this.flash=0,this.focus=new I,this.exp=[0,1].map(()=>new Sn(1,1,{type:Nn,depthBuffer:!1,minFilter:Ze,magFilter:Ze})),this.mats(),this.lights=[new I,new I],this.lightDir=new I(0,0,1)}mats(){let t=e=>({value:e});this.vol=_s(`uniform sampler2D tD,uLight,uNoise;uniform mat4 iVP,VP;uniform vec3 cam,l0,l1,ld;uniform float uTime,near,far,headOn;uniform vec2 px;
      float dep(vec2 u){return texture2D(tD,u).x;}
      vec3 wp(vec2 u,float d){vec4 p=iVP*vec4(u*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
      float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      float cone(vec3 p,vec3 l){vec3 v=p-l;float d=length(v);float c=dot(v/d,ld);return smoothstep(.93,.995,c)/(1.+d*d*.012)*smoothstep(.2,1.5,d);}
      void main(){float d=dep(vUv);vec3 P=wp(vUv,d);vec3 v=P-cam;float L=length(v);vec3 dir=v/L;float M=min(L,190.);
        float j=ign(gl_FragCoord.xy);vec3 s=vec3(0.);float pt=0.;
        for(int i=0;i<STEPS;i++){float a=(float(i)+j)/float(STEPS);float t=M*a*a;float dt=t-pt;pt=t;vec3 p=cam+dir*t;if(p.y<-.5)break;
          vec2 uv=p.xz/${(Gt*2).toFixed(1)}+.5;vec3 c=textureLod(uLight,uv,1.+p.y*.16).rgb;
          float n=texture2D(uNoise,p.xz*.006+vec2(uTime*.004,p.y*.02)).b;
          s+=c*exp(-max(p.y,0.)*.095)*dt*(.35+1.1*n)*exp(-t*.006);
          s+=vec3(.75,.85,1.)*headOn*(cone(p,l0)+cone(p,l1))*dt*.12*(.5+n);}
        float ao=1.;
        #if AO
        if(d<1.&&L<90.){vec3 dx=dFdx(P),dy=dFdy(P);vec3 N=normalize(cross(dx,dy));if(dot(N,dir)>0.)N=-N;float o=0.;float r0=j*6.283;
          for(int i=0;i<8;i++){float a=r0+float(i)*2.4,q=(float(i)+.5)/8.;vec3 k=vec3(cos(a)*sqrt(1.-q*q),q,sin(a)*sqrt(1.-q*q));vec3 t=normalize(abs(N.y)<.9?cross(N,vec3(0,1,0)):cross(N,vec3(1,0,0))),b=cross(N,t);
            vec3 sp=P+N*.04+(t*k.x+b*k.z+N*k.y)*mix(.15,1.1,fract(q*3.7));vec4 c=VP*vec4(sp,1.);vec2 u=c.xy/c.w*.5+.5;float zd=dep(u);vec3 Q=wp(u,zd);
            float ds=length(sp-cam)-length(Q-cam);o+=step(.04,ds)*smoothstep(1.6,.4,ds);}
          ao=1.-o/8.*.85*smoothstep(90.,40.,L);}
        #endif
        gl_FragColor=vec4(s*.0044,ao);}`,{tD:t(null),uLight:ae.uLight,uNoise:ae.uNoise,uTime:ae.uTime,iVP:t(new fe),VP:t(new fe),cam:t(new I),l0:t(new I),l1:t(new I),ld:t(new I),near:t(.1),far:t(1),headOn:t(1),px:t(new ot)},{STEPS:14,AO:1}),this.pre=_s("uniform sampler2D t,v;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i==0||i==3?-1.:1.,i<2?-1.:1.)*px;vec3 a=min(texture2D(t,vUv+o).rgb,vec3(30.));c+=a/(1.+max(a.r,max(a.g,a.b))*.25);}c*=.25;float l=max(c.r,max(c.g,c.b));c*=smoothstep(.55,1.9,l);gl_FragColor=vec4(c,1.);}",{t:t(null),v:t(null),px:t(new ot)}),this.down=_s("uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture2D(t,vUv).rgb*4.;c+=texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+vec2(px.x,-px.y)).rgb+texture2D(t,vUv+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c/8.,1.);}",{t:t(null),px:t(new ot)}),this.up=_s("uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);c+=(texture2D(t,vUv+px*vec2(-1,-1)).rgb+texture2D(t,vUv+px*vec2(1,-1)).rgb+texture2D(t,vUv+px*vec2(-1,1)).rgb+texture2D(t,vUv+px).rgb);c+=2.*(texture2D(t,vUv+px*vec2(0,-1)).rgb+texture2D(t,vUv+px*vec2(0,1)).rgb+texture2D(t,vUv+px*vec2(1,0)).rgb+texture2D(t,vUv+px*vec2(-1,0)).rgb);c+=4.*texture2D(t,vUv).rgb;gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.*k,1.);}",{t:t(null),b:t(null),px:t(new ot),k:t(.9)}),this.lum=_s("uniform sampler2D t,p;uniform float k;void main(){float l=0.;for(int i=0;i<16;i++){vec2 u=(vec2(float(i%4),float(i/4))+.5)/4.;u=mix(vec2(.5),u,.8);l+=log(.004+dot(texture2D(t,u).rgb,vec3(.3,.6,.1)));}l=exp(l/16.);float o=texture2D(p,vec2(.5)).r;gl_FragColor=vec4(o<=0.?l:mix(o,l,k));}",{t:t(null),p:t(null),k:t(.03)}),this.fin=_s(`uniform sampler2D t,v,b,e;uniform vec2 res;uniform float uTime,speed,flash,blurOn,fade;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec2 c=vUv-.5;float r2=dot(c,c);vec2 px=1./res;vec3 col;
        float amt=blurOn*speed*smoothstep(.035,.32,r2)*.05;
        if(amt>.0004){vec3 s=vec3(0.);float j=h(gl_FragCoord.xy+fract(uTime)*61.);for(int i=0;i<8;i++)s+=min(texture2D(t,vUv-c*amt*(float(i)+j)*.5).rgb,vec3(12.));col=s/8.;}
        else{vec2 a=c*r2*.006;col=vec3(texture2D(t,vUv+a).r,texture2D(t,vUv).g,texture2D(t,vUv-a).b);}
        vec4 vo=vec4(0.);vec2 q=px*1.6;vo+=texture2D(v,vUv+q*vec2(-1,-.5));vo+=texture2D(v,vUv+q*vec2(.5,-1));vo+=texture2D(v,vUv+q*vec2(1,.5));vo+=texture2D(v,vUv+q*vec2(-.5,1));vo*=.25;
        col=col*mix(1.,vo.a,.85)+vo.rgb;col+=texture2D(b,vUv).rgb*.16;
        float ex=clamp(.15/max(texture2D(e,vec2(.5)).r,.012),.95,1.9);col*=ex*(1.+flash);
        col=aces(col*.95);
        float l=dot(col,vec3(.2126,.7152,.0722));
        col=mix(col,col*vec3(.82,.94,1.2),(1.-smoothstep(0.,.35,l))*.55);      // cool shadows
        col=mix(col,col*vec3(1.07,1.,.9),smoothstep(.35,.95,l)*.6);            // warm highlights
        col=mix(vec3(l),col,1.06);
        col*=1.-smoothstep(.16,.7,r2)*.4;col=pow(col,vec3(1./2.2));col=mix(col,col*col*(3.-2.*col),.52);
        col+=(h(gl_FragCoord.xy+uTime*37.)-.5)*.012;gl_FragColor=vec4(col*fade,dot(col,vec3(.299,.587,.114)));}`,{t:t(null),v:t(null),b:t(null),e:t(null),res:t(new ot),uTime:ae.uTime,speed:t(0),flash:t(0),blurOn:t(1),fade:t(1)})}makeFx(){this.fx=_s(`uniform sampler2D t;uniform vec2 px;uniform float sharp;
      void main(){vec2 u=vUv;vec4 m=texture2D(t,u);float nw=texture2D(t,u+vec2(-1,-1)*px).a,ne=texture2D(t,u+vec2(1,-1)*px).a,sw=texture2D(t,u+vec2(-1,1)*px).a,se=texture2D(t,u+px).a;
        float lo=min(m.a,min(min(nw,ne),min(sw,se))),hi=max(m.a,max(max(nw,ne),max(sw,se)));vec2 d=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se));float rd=max((nw+ne+sw+se)*.03125,.0078),k=1./(min(abs(d.x),abs(d.y))+rd);d=clamp(d*k,-8.,8.)*px;
        vec4 A=.5*(texture2D(t,u+d*(1./3.-.5))+texture2D(t,u+d*(2./3.-.5))),B=A*.5+.25*(texture2D(t,u-d*.5)+texture2D(t,u+d*.5));vec4 c=(B.a<lo||B.a>hi)?A:B;
        vec3 n=(texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb+texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb)*.25;float e=smoothstep(.25,.04,hi-lo);gl_FragColor=vec4(clamp(c.rgb+(c.rgb-n)*sharp*e,0.,1.),1.);}`,{t:{value:null},px:{value:new ot},sharp:{value:.35}})}setQuality(t){this.fx||this.makeFx();let e=this.q=Mf[t];this.qname=t,this.vol.defines.STEPS=e.steps,this.vol.defines.AO=e.ao,this.vol.needsUpdate=!0,this.key.shadow.mapSize.x!==e.shadow&&(this.key.shadow.mapSize.set(e.shadow,e.shadow),this.key.shadow.map?.dispose(),this.key.shadow.map=null),e.cube?((!this.cubeRT||this.cubeRT.width!==e.cube)&&(this.cubeRT?.dispose(),this.cubeRT=new rs(e.cube,{type:Nn,generateMipmaps:!0,minFilter:vn}),this.cubeCam=new Hs(.4,900,this.cubeRT),this.cubeCam.coordinateSystem=wn,this.cubeCam.updateCoordinateSystem(),this.scene.add(this.cubeCam),ae.uCube.value=this.cubeRT.texture,this.cubeFace=0,this.cubeFull=!0),ae.uCubeOn.value=1):(ae.uCubeOn.value=0,ae.uCube.value=this.dummyCube),this.head.castShadow=!!e.headSh,this.lod=e.lod,this.mirrorOK=!1,this.fin.uniforms.blurOn.value=e.blur,this.dyn=1,this.resize()}resize(){let t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio||1,2),i=this.q.scale*this.dyn*n;i*=Math.min(1,Math.sqrt(this.q.cap/(t*e*i*i))),i=Math.max(i,Math.min(1,n)*.85);let r=Math.max(64,Math.round(t*i)),a=Math.max(64,Math.round(e*i));this.gl.setPixelRatio(1),this.gl.setSize(r,a,!1),this.mirrorOK=!1;let o=(l,c,h={})=>new Sn(Math.max(1,l|0),Math.max(1,c|0),{type:Nn,depthBuffer:!1,...h});for(let l of[this.main,this.ldr,this.half,this.refl,...this.mip||[],...this.mup||[]])l?.dispose();this.main=o(r,a,{depthBuffer:!0,samples:this.q.msaa}),this.main.depthTexture=new os(r,a,ii),this.ldr=o(r,a,{type:Cn,minFilter:Ke}),this.half=o(r/2,a/2),this.refl=o(r*this.q.refl,a*this.q.refl,{depthBuffer:!0,generateMipmaps:!0,minFilter:vn}),this.mip=[],this.mup=[];for(let l=0,c=r/2,h=a/2;l<6;l++,c/=2,h/=2)this.mip.push(o(c,h)),this.mup.push(o(c,h));ae.uRefl.value=this.refl.texture,this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.fin.uniforms.res.value.set(r,a),this.W=r,this.H=a}pass(t,e){this.fs.material=t,this.gl.setRenderTarget(e),this.gl.render(this.fsScene,this.fsCam)}adapt(t){if(!(!this.auto||t>.3)){if(this.qname==="low"&&!this.upped&&this.avg<.0174&&this.adT>7){this.upped=1,this.adT=0,this.setQuality("medium");return}if(this.avg=We(this.avg??.016,t,1.2,t),this.adT=(this.adT||0)+t,!(this.adT<3)&&this.avg>.0225){this.adT=0;let e={ultra:"high",high:"medium",medium:"low"}[this.qname];e?this.setQuality(e):this.dyn>.87&&(this.dyn=.86,this.resize()),this.avg=.017}}}render(t){let e=this.gl,n=this.scene,i=this.cam,r=this.q;if(this.frame++,e.info.reset(),i.updateMatrixWorld(),ae.uReflOn.value=0,ae.uRefl.value=this.black,e.shadowMap.needsUpdate=!1,r.cube&&(this.cubeFull||this.frame%r.cubeEvery===0)){this.cubeCam.position.copy(this.focus),this.cubeCam.updateMatrixWorld(!0);let h=this.cubeHide?.visible;this.cubeHide&&(this.cubeHide.visible=!1);let u=ae.uCubeOn.value;ae.uCubeOn.value=0,ae.uCube.value=this.dummyCube;for(let f=0;f<(this.cubeFull?6:1);f++)e.setRenderTarget(this.cubeRT,this.cubeFace),e.render(n,this.cubeCam.children[this.cubeFace]),this.cubeFace=(this.cubeFace+1)%6;this.cubeHide&&(this.cubeHide.visible=h),this.cubeFull=!1,ae.uCube.value=this.cubeRT.texture,ae.uCubeOn.value=u}if(!r.half||!this.mirrorOK||this.frame%2){this.mirrorOK=!0;let h=this.mirror,u=new I().setFromMatrixPosition(i.matrixWorld),f=new fe().extractRotation(i.matrixWorld),d=new I(0,0,-1).applyMatrix4(f).add(u),g=new I(0,1,0).applyMatrix4(f);h.position.set(u.x,-u.y,u.z),h.up.set(g.x,-g.y,g.z),h.lookAt(d.x,-d.y,d.z),h.near=i.near,h.far=r.mfar,h.fov=Math.min(100,i.fov),h.aspect=i.aspect,h.updateProjectionMatrix(),h.updateMatrixWorld(),h.layers.set(0),r.layers&&h.layers.enable(cr),ae.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(h.projectionMatrix).multiply(h.matrixWorldInverse);let x=this.ground?.visible;this.ground&&(this.ground.visible=!1),e.setRenderTarget(this.refl),e.render(n,h),this.ground&&(this.ground.visible=x)}let a=new I().setFromMatrixPosition(i.matrixWorld);e.shadowMap.needsUpdate=!r.half||this.frame%2===0||this.frame<3,ae.uReflOn.value=1,ae.uRefl.value=this.refl.texture,e.setRenderTarget(this.main),e.render(n,i);let o=this.vol.uniforms;o.tD.value=this.main.depthTexture,o.VP.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o.iVP.value.copy(o.VP.value).invert(),o.cam.value.copy(a),o.l0.value.copy(this.lights[0]),o.l1.value.copy(this.lights[1]),o.ld.value.copy(this.lightDir),o.headOn.value=this.head.intensity>1?1:0,this.pass(this.vol,this.half),this.pre.uniforms.t.value=this.main.texture,this.pre.uniforms.px.value.set(1/this.W,1/this.H),this.pass(this.pre,this.mip[0]);for(let h=1;h<6;h++){let u=this.mip[h-1];this.down.uniforms.t.value=u.texture,this.down.uniforms.px.value.set(1/u.width,1/u.height),this.pass(this.down,this.mip[h])}let l=this.mip[5];for(let h=4;h>=0;h--)this.up.uniforms.t.value=l.texture,this.up.uniforms.b.value=this.mip[h].texture,this.up.uniforms.px.value.set(1/l.width,1/l.height),this.pass(this.up,this.mup[h]),l=this.mup[h];this.down.uniforms.t.value=this.main.texture,this.down.uniforms.px.value.set(.02,.02),this.pass(this.down,this.mup[5]),this.lum.uniforms.t.value=this.mup[5].texture,this.lum.uniforms.p.value=this.exp[0].texture,this.lum.uniforms.k.value=this.frame<4?1:1-Math.exp(-t*1.4),this.pass(this.lum,this.exp[1]),this.exp.reverse();let c=this.fin.uniforms;c.t.value=this.main.texture,c.v.value=this.half.texture,c.b.value=l.texture,c.e.value=this.exp[0].texture,c.speed.value=this.speed,c.flash.value=this.flash,this.pass(this.fin,this.ldr),this.fx.uniforms.t.value=this.ldr.texture,this.fx.uniforms.px.value.set(1/this.W,1/this.H),this.pass(this.fx,null)}}});var wf,Sf=Ne(()=>{wf=`flat varying vec4 vD,vT;flat varying vec3 vNe;varying vec3 vLP,vLN,vVl;float gGl,gR;vec3 gEm;
float ngt(vec2 p){return texture2D(uNoise,p).g;}
// room interior: p position in the opening, d ray (x along wall, y up, z inwards), s room size, D depth
vec3 room(vec2 p,vec3 d,vec2 s,float D,float r,vec3 lamp,bool office){
  float tx=(d.x>0.?s.x-p.x:p.x)/max(abs(d.x),1e-4),ty=(d.y>0.?s.y-p.y:p.y)/max(abs(d.y),1e-4),tz=D/max(d.z,1e-4);float t=min(tx,min(ty,tz));vec3 h=vec3(p,0.)+d*t;
  vec3 wall=mix(vec3(.78,.7,.6),mix(vec3(.62,.66,.72),vec3(.72,.55,.46),h11(r*7.1)),h11(r*13.7));vec3 c;
  if(ty<=tx&&ty<=tz){if(d.y>0.){vec2 q=vec2(h.x/s.x-.5,h.z/D-.5);c=vec3(.8)+vec3(5.)*(office?smoothstep(.34,.3,abs(q.x))*smoothstep(.06,.04,abs(fract(q.y*3.)-.5)):smoothstep(.16,.13,length(q*vec2(s.x/D,1.))));}else c=vec3(.34,.24,.17)*(.8+.3*step(.5,fract(h.x*3.)));}
  else if(tz<=tx){c=wall;float f=h.x/s.x;float cab=step(h.y,.45+.75*h11(r+floor(f*3.)*3.3))*step(.35,h11(r*3.+floor(f*3.)));c=mix(c,wall*vec3(.34,.3,.28),cab*.85);float pic=step(abs(fract(f*2.)-.5),.24)*step(abs(h.y-1.75),.34)*step(.5,h11(r*5.+floor(f*2.)));c=mix(c,mix(vec3(.2,.28,.36),vec3(.6,.32,.2),h11(r+floor(f*2.))),pic);}
  else{c=wall*.82;float sh=step(.62,fract(h.y*1.7))*step(.4,h11(r*9.));c*=1.-.3*sh;}
  vec3 L=vec3(s.x*.5,s.y-.25,D*.5)-h;return c*lamp*(.22+1.5/(1.+dot(L,L)*.55));}
void facade(inout vec3 alb){gEm=vec3(0.);gGl=0.;gR=.85;float sd=vD.w*97.;
  if(vLN.y>.5){alb=vec3(.07)+.05*ngt(vLP.xz*.05);return;}
  bool sx=abs(vLN.x)>.5;float sg=sx?sign(vLN.x):sign(vLN.z);float u=sx?vLP.z+vD.z*.5:vLP.x+vD.x*.5,W=sx?vD.z:vD.x,y=vLP.y,H=vD.y;float st=vT.x;
  vec3 v=normalize(vVl);vec3 ray=sx?vec3(v.z,v.y,-v.x*sg):vec3(v.x,v.y,-v.z*sg);ray.z=max(ray.z,.02);float dist=length(vVl);
  vec3 tone=mix(mix(vec3(.34,.31,.3),vec3(.46,.42,.36),h11(sd+3.)),mix(vec3(.4,.25,.2),vec3(.23,.27,.34),h11(sd+5.)),step(.52,h11(sd+1.)));
  vec2 cs=st<.5?vec2(3.3,3.1):st<1.5?vec2(1.9,3.7):st<2.5?vec2(1.7,3.9):vec2(2.7,3.2);
  float n=max(1.,floor(W/cs.x));cs.x=W/n;float base=H>9.?4.2:3.6;vec2 fwv=fwidth(vec2(u,y));float fine=smoothstep(.09,.02,max(fwv.x,fwv.y));
  // wall material: brick, tile or concrete panels, with rain streaks
  float br=1.;if(st>2.5||(st<.5&&h11(sd+8.)>.55)){vec2 b=vec2(u*4.,y*11.);b.x+=.5*mod(floor(b.y),2.);vec2 q=abs(fract(b)-.5);br=mix(1.,.72+.28*smoothstep(.5,.44,q.x)*smoothstep(.5,.4,q.y),fine)*(.86+.28*mix(.5,h21(floor(b)),fine));}
  else{vec2 q=abs(fract(vec2(u/cs.x,(y-base)/cs.y))-.5);br=1.-.4*smoothstep(.485,.497,max(q.x,q.y))*smoothstep(.3,.08,max(fwv.x,fwv.y));}
  alb=tone*br*(.72+.5*ngt(vec2(u,y)*.07+sd));alb*=.78+.35*ngt(vec2(u*.35,y*.02)+sd);alb*=1.-.35*smoothstep(2.5,0.,H-y);
  float wash=step(.45,h11(sd+12.));gEm+=tone*mix(vec3(1.,.66,.36),vNe*.8+.2,step(.75,h11(sd+13.)))*wash*exp(-max(y-base,0.)*.17)*.13*br;
  if(y<base){ // shops
    float k=max(1.,floor(W/5.2)),sw=W/k,ci=floor(u/sw),cu=u-ci*sw,r=h21(vec2(ci,sd));bool open=r<.74;float top=base-.95;
    vec2 a=vec2(.26,.42),b=vec2(sw-.26,top);vec2 f1=max(fwv,vec2(1e-4));float gl=smoothstep(a.x-f1.x,a.x+f1.x,cu)*smoothstep(b.x+f1.x,b.x-f1.x,cu)*smoothstep(a.y-f1.y,a.y+f1.y,y)*smoothstep(b.y+f1.y,b.y-f1.y,y);
    if(open){vec3 lamp=r<.34?vec3(1.,.78,.52):r<.52?vec3(.86,.94,1.):r<.62?mix(vNe,vec3(1.),.35):vec3(1.,.88,.7);vec2 s=vec2(sw-.5,top+.35);vec2 p=clamp(vec2(cu-.25,y-.05),vec2(.01),s-.01);
      vec3 in0=room(p,ray,s,5.5,r*41.+ci,lamp,true);
      // back shelves and a front display, soft-edged so nothing breaks into squares
      float tz=4.9/ray.z;vec2 h=p+ray.xy*tz;if(h.x>0.&&h.x<s.x&&h.y>.1&&h.y<2.3){float ry=h.y*2.4,row=floor(ry),ix=h.x*(3.2+h11(row+r*9.)*2.),id=floor(ix);vec2 q=vec2(fract(ix),fract(ry));float it=smoothstep(.02,.16,q.x)*smoothstep(.98,.84,q.x)*smoothstep(.12,.2,q.y)*smoothstep(.92,.7,q.y);vec3 g=mix(vec3(.75,.7,.62),.35+.65*cos(6.283*(h21(vec2(id,row+r*50.))+vec3(0.,.33,.67))),.24);in0=mix(in0*.5,g*lamp*(.35+.55*h21(vec2(id*3.+1.,row+r*20.))),it*fine)+lamp*.25*smoothstep(.1,.0,q.y)*fine;}
      tz=.9/ray.z;h=p+ray.xy*tz;float dh=.62+.3*h11(floor(h.x/1.3)+r*31.);if(h.x>.1&&h.x<s.x-.1&&h.y<dh&&h.y>0.){float q=fract(h.x/1.3);float m=smoothstep(.06,.12,q)*smoothstep(.94,.88,q);in0=mix(in0,lamp*mix(vec3(.2,.13,.09),vec3(.42,.4,.38),h11(floor(h.x/1.3)+r*7.))*(.45+.5*smoothstep(dh-.1,dh,h.y)),m*.95);}
      float mul=smoothstep(.03,.045,abs(fract(cu/sw*3.+.5)-.5)*sw/3.);
      gEm+=in0*gl*.5*mix(.25,1.,mul);alb=mix(alb,vec3(.012),gl);gGl=gl;
    }else{float s=abs(fract(y*5.5)-.5)*2.;alb=mix(alb,vec3(.3,.31,.33)*(.6+.4*mix(.7,s,fine)),gl);gR=mix(gR,.45,gl);}
    // lit fascia over the shop
    float fa=smoothstep(top+.12,top+.16,y)*smoothstep(base-.1,base-.14,y);vec3 fc=mix(vNe,vec3(1.,.93,.84),step(.55,h11(ci+sd+2.)));alb=mix(alb,vec3(.05),fa);gEm+=fc*fa*(open?.42:.05)*(.75+.25*smoothstep(0.,.5,abs(cu-sw*.5)));gEm+=fc*(open?1.3:.0)*smoothstep(.05,.02,abs(y-top-.06));
  }else{
    float yy=y-base;vec2 c=vec2(u/cs.x,yy/cs.y),id=floor(c),f=c-id;float top=step(yy+cs.y*.9,H-base+.4);
    vec2 a,b;if(st<.5){a=vec2(.13,.06);b=vec2(.87,.8);}else if(st<1.5){a=vec2(.05,.24);b=vec2(.95,.88);}else if(st<2.5){a=vec2(.03,.04);b=vec2(.97,.96);}else{a=vec2(.17,.22);b=vec2(.83,.8);}
    vec2 fw=max(fwv/cs,1e-4)*.8;vec2 e0=smoothstep(a-fw,a+fw,f),e1=1.-smoothstep(b-fw,b+fw,f);float win=e0.x*e0.y*e1.x*e1.y*top;float lod=smoothstep(.45,1.2,max(fw.x,fw.y));win=mix(win,(b.x-a.x)*(b.y-a.y)*top,lod);
    vec2 m=vec2(.05,.05)/cs;vec2 g0=smoothstep(a+m-fw,a+m+fw,f),g1=1.-smoothstep(b-m-fw,b-m+fw,f);float pane=mix(g0.x*g0.y*g1.x*g1.y,.8,lod);if(st<.5||st>2.5)pane*=mix(smoothstep(.02,.03,abs(f.x-.5)*1.),.95,lod);
    bool off=st>.5&&st<2.5;float unit=off?floor(id.x/4.)+floor(id.y)*17.:id.x+id.y*31.;float r=h21(vec2(unit,sd+id.y)),r2=h21(id+sd+7.);float on=step(r,vT.z*1.15)*(off?1.:step(.12,r2));on=mix(on,vT.z,lod);
    vec3 lamp=off?mix(vec3(.88,.95,1.),vec3(1.,.87,.66),step(.45,h11(sd+id.y*step(st,1.5)))):mix(vec3(1.,.72,.42),mix(vec3(1.,.88,.7),vec3(.66,.8,1.),step(.82,r2)),step(.55,h21(id*3.+sd)));
    vec3 in0=lamp*.62;if(lod<.95&&on>.01)in0=mix(room(clamp(f*cs,vec2(.02),cs-.02),ray,cs,off?6.:3.6,h21(id+sd)*37.,lamp,off),lamp*.62,lod);
    // curtains and blinds
    if(!off){float cw=.1+.5*r2*step(.35,r2);float cx=min(f.x-a.x,b.x-f.x)/(b.x-a.x)*2.;float cu=1.-smoothstep(cw-.03,cw+.03,cx);vec3 cl=mix(vec3(.9,.8,.64),mix(vec3(.75,.42,.36),vec3(.55,.66,.75),h11(r2*9.)),.45*step(.6,r2));in0=mix(in0,lamp*cl*.55*(.86+.14*sin(f.x*70.*fine)),cu*(1.-lod));}
    else{float bl=step(.45,r2)*smoothstep(b.y-.5*r2-.02,b.y-.5*r2,f.y);in0=mix(in0,lamp*.42*(.85+.15*sin(yy*75.*fine)),bl*(1.-lod));}
    gEm+=in0*win*pane*on*(.2+.38*r2);vec3 fr=st>1.5&&st<2.5?vec3(.05,.055,.065):vec3(.12,.115,.11);alb=mix(alb,mix(fr,vec3(.012,.015,.022),pane),win);gGl=win*pane;
    // reveal shadow, sill and slab edge give depth
    float rv=smoothstep(a.x-.06,a.x,f.x)*smoothstep(b.x+.06,b.x,f.x);alb*=1.-.45*rv*smoothstep(b.y+.09,b.y+.01,f.y)*step(b.y,f.y)*(1.-lod);alb=mix(alb,tone*1.45,rv*smoothstep(a.y-.05,a.y-.035,f.y)*step(f.y,a.y)*.8*(1.-lod)*step(st,.5+3.*step(2.5,st)));
    if(st<.5)alb=mix(alb,tone*1.35,smoothstep(.0,.02,f.y)*(1.-smoothstep(.045,.06,f.y))*.8*(1.-lod));
    if(st>1.5&&st<2.5){float ed=smoothstep(W-.28,W-.22,u)+smoothstep(.28,.22,u);gEm+=vNe*ed*step(.62,h11(sd+9.))*1.5;float crown=smoothstep(H-7.,H,y)*step(.5,h11(sd+10.));gEm+=mix(vNe,vec3(1.,.8,.55),.4)*crown*(1.-win)*.3;}
    gEm+=vNe*smoothstep(H-.38,H-.32,y)*step(.55,h11(sd+4.))*2.;
  }
  gR=mix(gR,.07,gGl);}`});function Tf(s){let t=s.extra={};ax(s,t),ox(s,t),lx(s,t),cx(s,t),hx(s,t),ux(s,t)}function ax(s,t){["#a83035","#2f6cad","#449a6c","#d98438","#b4b8bd","#7d3459"].forEach((r,a)=>{let o=[D(B(12.1,2.5,2.4),r,.35,.55)];for(let l=0;l<8;l++)for(let c of[-1,1])o.push(D(B(.75,2.3,.07,-5.3+l*1.51,0,c*1.22),r,.35,.5));for(let l of[-1,1]){o.push(D(B(.08,2.45,2.42,l*6.06,0,0),"#26262b",.4,.6));for(let c of[-1.22,1.22])for(let h of[-.5,.5])o.push(D(B(.05,2.3,.05,l*6.12,0,h),"#b9bcc4",.8,.3))}for(let l of[-1.22,1.22])o.push(D(B(12.2,.12,2.46,0,l,0),"#2b2b30",.4,.6));t["cont"+a]=[Nt(o),{shadow:!0,far:900}]});for(let r of pa){let a=Math.max(1,Math.floor(r.hx*2/12.5)),o=Math.max(1,Math.floor(r.hz*2/2.62)),l=[];for(let c=0;c<a;c++){l.push([]);for(let h=0;h<o;h++)l[c].push(1+(ke()*4|0))}for(let c=0;c<a;c++)for(let h=0;h<o;h++)for(let u=0;u<l[c][h];u++)!(c===0||h===0||c===a-1||h===o-1)&&u<l[c][h]-1&&u<Math.min(l[c][h-1],l[c][h+1])||s.add("cont"+(ke()*6|0),ze(r.x+(c-(a-1)/2)*12.5,1.3+u*2.6,r.z+(h-(o-1)/2)*2.62,ke()>.5?0:Math.PI))}let n="#c4541e",i="#d8d4cc";t.crane=[Nt([...[-7,7].flatMap(r=>[-9,9].map(a=>D(B(1.1,30,1.1,a,15,r),n,.3,.5))),...[-7,7].map(r=>D(B(19,1.3,1.1,0,17,r),n,.3,.5)),...[-9,9].map(r=>D(B(1.1,1.3,15,r,29.5,0),n,.3,.5)),D(B(74,2,2.4,-14,31.5,0),n,.3,.5),D(B(5,3.4,4,3,33.8,0),i,.2,.5),D(B(1.2,16,1.2,3,42,0),n,.3,.5),D(B(36,.35,.35,-14,41,0,0,0,.42),n,.3,.5),D(B(3,2.4,2.6,-6,28.6,0),i,.2,.4),D(B(2.6,1.2,.1,-6,28.7,1.32),"#ffe2b0",0,.4,5),...Array.from({length:9},(r,a)=>D(B(.7,.2,2.6,-48+a*8.4,30.4,0),"#fff0d2",0,.4,10)),...[-9,9].flatMap(r=>[-7,7].map(a=>D(B(1.8,.9,2.2,r,.5,a),"#26262b",.4,.6)))]),{shadow:!0}];for(let r of[-70,45,160]){s.add("crane",ze(-845,0,r,0));for(let a=0;a<4;a++)s.splat(-862+a*14,r,26,"#ffd9a0",.4);s.obstacles.push([-836,r-7,1],[-836,r+7,1]),s.add("beacon",ze(-842,50.5,r,0,1.6,1.6,1.6))}t.ship=[Nt([D(B(24,13,150,0,3,0),"#2a1a22",.3,.6),D(B(24.2,1,150.2,0,8.6,0),"#8a1430",.2,.5),D(B(22,16,14,0,17,-62),i,.1,.5),...[0,1,2,3].map(r=>D(B(20,1,.1,0,12.5+r*3.2,-54.95),"#ffe3b5",0,.4,3)),...Array.from({length:8},(r,a)=>D(B(21,7+a*7%3*2.6,12,0,13,-42+a*13.4),["#7a1f22","#1f4a78","#2f6a4c","#b0672a"][a%4],.3,.55))]),{}],s.add("ship",ze(-878,0,44));for(let[r,a]of[[-575,-105],[-575,195],[-820,-105],[-820,195],[-690,-8],[-695,112]])(Bt(r,a)>-.5||ma(r,a)>1)&&(s.add("mast",ze(r,0,a)),Bt(r,a)<0&&s.obstacles.push([r,a,.6])),s.splat(r,a,52,"#ffdcae",.7);for(let r=0;r<9;r++)for(let a=0;a<10;a++)s.splat(-822+r*31,-105+a*33,26,r%2?"#ffd2a0":"#cfe0ff",.42);s.sign(-560,8.5,-34,-Math.PI/2,20,5,hr(5),1.6),s.sign(-560,8.5,132,-Math.PI/2,20,5,hr(6),1.6),s.sign(-650,9.5,22.6,Math.PI,18,4.5,hr(0),1.5),s.sign(-707.6,9,-60,Math.PI/2,18,4.5,hr(9),1.5),t.warehouse=[Nt([D(B(40,11,26,0,5.5,0),"#4d4a52",.3,.7),D(B(41,.6,27,0,11.2,0),"#2c2b31",.3,.6),...[-12,0,12].flatMap(r=>[D(B(8,6,.3,r,3,13.05),"#7d8088",.5,.5),D(B(9,.3,1.4,r,6.7,13.6),"#ffe0b0",0,.5,2.4)])]),{shadow:!0}];for(let r=0;r<5;r++){let a=-800+r*50;s.add("warehouse",ze(a,0,-143)),s.splat(a,-126,18,"#ffd6a0",.4),s.add("warehouse",ze(a,0,234,Math.PI)),s.splat(a,217,18,"#ffd6a0",.4)}}function ox(s,t){let o=[],l=[],c=[],h=[],u=new he;for(let x=0;x<=76;x++)for(let m=0;m<=135;m++){let p=-560+m*7,_=372+x*7,y=_l(p,_),v=Math.sin(p*.31+_*.17)*Math.cos(_*.23-p*.11);o.push(p,y>0?y+v*.5*Math.min(1,y*.3):-.6,_);let M=xt(.5+v*.5);c.push(pt(.03,.055,M),pt(.06,.085,M),pt(.028,.035,M)),h.push(0,.95,0)}for(let x=0;x<76;x++)for(let m=0;m<135;m++){let p=x*136+m,_=p+135+1;l.push(p,_,p+1,p+1,_,_+1)}u.setAttribute("position",new kt(o,3)),u.setAttribute("color",new kt(c,3)),u.setAttribute("aMat",new kt(h,3)),u.setIndex(l),u.computeVertexNormals();let f=new re(u,tn);f.receiveShadow=!0,s.g.add(f);for(let x=-552;x<372;x+=8.5)for(let m=378;m<888;m+=8.5){let p=x+ke()*7,_=m+ke()*7,y=Bt(p,_),v=_l(p,_);if(y<3.4||v<=0&&y<8)continue;let M=y<11,b=.75+ke()*.7;if(M&&ke()<.4){let T=ze(p,v-.2,_,ke()*6,b*.95,b*.95,b*.95);s.add("trunk",T),s.add("sakura",T),s.splat(p,_,8,"#ffbfd0",.2)}else ke()<.8&&s.add("pine",ze(p,v-.4,_,ke()*6,b,b*(.9+ke()*.5),b))}let d=Xe("pass").line;t.toro=[Nt([D(B(.62,.2,.62,0,.1,0),"#7d7a76",0,.9),D(oe(.13,.17,.75,8,0,.55,0),"#7d7a76",0,.9),D(B(.5,.1,.5,0,.95,0),"#7d7a76",0,.9),D(B(.32,.3,.32,0,1.15,0),"#ffb765",0,.6,5),D(new Bi(.5,.32,4).rotateY(Math.PI/4).translate(0,1.46,0),"#6c6966",0,.9)]),{far:240,shadow:!0}];for(let x=6;x<d.length-4;x+=9)for(let m of[1,-1]){let p=Ti(d,x),_=p.x+p.tz*m*8.3,y=p.z-p.tx*m*8.3,v=Bt(_,y);v<.7||v>3||(s.add("toro",ze(_,Math.max(0,_l(_,y)-.1),y,p.ry)),s.splat(_-p.tz*m*1.5,y+p.tx*m*1.5,11,"#ff9c4a",.5))}let g="#b3241c";t.torii=[Nt([...[-8.6,8.6].flatMap(x=>[D(oe(.42,.5,8.6,16,x,4.3,0),g,0,.45,.05),D(oe(.6,.62,.8,16,x,.4,0),"#141214",0,.6)]),D(B(21.5,.75,.95,0,8.9,0),g,0,.45,.05),D(B(23.4,.42,1.25,0,9.45,0),"#161316",.1,.5),D(B(17.6,.55,.6,0,7.3,0),g,0,.45,.05),D(B(1.5,1.2,.35,0,8.1,0),"#1a1214",.2,.5),D(B(17.6,.09,.09,0,6.95,.32),"#ffcf96",0,.4,8)]),{shadow:!0}];for(let x of[[-104,392],[-262,452],[-352,560],[-175,652],[-232,797],[10,715],[36,500],[250,390]]){let m=Zn(d,...x),p=Ti(d,m);Bt(p.x+p.tz*8.6,p.z-p.tx*8.6)>.3&&Bt(p.x-p.tz*8.6,p.z+p.tx*8.6)>.3&&(s.add("torii",ze(p.x,0,p.z,p.ry)),s.splat(p.x,p.z,17,"#ff8a50",.5))}}function lx(s,t){let e=Xe("speedway").line,n=e.length;t.stand=[Nt([...Array.from({length:9},(a,o)=>D(B(40,.55,1.15,0,.9+o*.62,o*1.12),o%2?"#6d1028":"#8b8890",0,.8)),D(B(40,6.4,.4,0,3.2,10.2),"#3f3c44",.1,.8),D(B(42,.35,13,0,11.4,4.6,0,-.06),"#c9c6c0",.2,.5),...[-20,-7,7,20].map(a=>D(B(.35,11.4,.35,a,5.7,10),"#8b8d94",.6,.4)),...[-13,0,13].map(a=>D(B(9,.12,.5,a,11.1,1.2),"#fff2dc",0,.4,14)),D(B(41,.5,.1,0,11.3,-1.9),"#ff3a55",0,.5,3.4)]),{shadow:!0}];let i=(a,o,l)=>{for(let c=0;c<8;c++)if(Bt(a+Math.cos(c*.785)*l,o+Math.sin(c*.785)*l)<1.2)return!1;return!0},r=[];for(let a=4;a<n;a+=7)for(let o of[1,-1]){let l=Ti(e,a),c=l.tz*o,h=-l.tx*o,u=Math.atan2(-c,-h),f=(m,p,_)=>r.every(y=>Math.hypot(y[0]-m,y[1]-p)>y[2]+_),d=l.x+c*21,g=l.z+h*21,x=!0;for(let m=-20;m<=20;m+=5)for(let p of[-8,0,8])Bt(d+h*m+c*p,g-c*m+h*p)<1.4&&(x=!1);if(x&&f(d,g,21)){r.push([d,g,22]),s.add("stand",ze(l.x+c*13.5,0,l.z+h*13.5,u+Math.PI)),s.splat(l.x+c*11,l.z+h*11,22,"#fff0dc",.3);continue}d=l.x+c*13.2,g=l.z+h*13.2,a%2===0&&i(d,g,5)&&f(d,g,5)&&(r.push([d,g,6]),s.sign(d,2.1,g,u,11,2.5,hr(ke()*16|0),1.35))}for(let a=0;a<n;a+=30)for(let o of[1,-1]){let l=Ti(e,a),c=l.x+l.tz*o*12,h=l.z-l.tx*o*12;if(!(Bt(c,h)<2)){s.add("mast",ze(c,0,h,l.ry)),s.splat(l.x,l.z,44,"#fff2dc",.34);break}}for(let a=0;a<n;a+=9){let o=Ti(e,a);s.splat(o.x,o.z,24,"#ffe9cf",.13)}for(let a=2;a<n;a+=2){let o=Ti(e,a-2),l=Ti(e,(a+4)%n),c=l.ry-o.ry;if(c=Math.atan2(Math.sin(c),Math.cos(c)),Math.abs(c)>.16){let h=c>0?-1:1,u=l.x+l.tz*h*10.8,f=l.z-l.tx*h*10.8;Bt(u,f)>.9&&Bt(u,f)<4&&s.add("tyrewall",ze(u,0,f,l.ry+Math.PI/2))}}for(let a=0;a<260;a++){let o=405+ke()*480,l=262+ke()*620;if(Bt(o,l)>16&&Xi(o,l)==="speed"&&r.every(c=>Math.hypot(c[0]-o,c[1]-l)>c[2]+4)){let c=.8+ke()*.6,h=ze(o,0,l,ke()*6,c,c,c);ke()<.35?(s.add("trunk",h),s.add(ke()<.5?"sakura":"leaf",h)):s.add("pine",h)}}}function cx(s,t){t.deck=[Nt([D(B(24,1.1,9.4,0,10.4,0),"#6d6970",0,.85),...[-4.6,4.6].map(a=>D(B(24,1.1,.3,0,11.4,a),"#827d84",0,.8)),...[-2.9,-1.4,1.4,2.9].map(a=>D(B(24,.16,.12,0,11.05,a),"#a9acb4",.9,.3)),D(B(10,.1,.5,0,9.82,0),"#dfe9ff",0,.5,7)]),{shadow:!1}],t.pier=[Nt([D(oe(.85,1,9.4,14,0,4.7,0),"#77727a",0,.85),D(B(2,1,8.6,0,9.4,0),"#77727a",0,.85)]),{shadow:!0}];for(let a=-24;a<=28;a++){let o=a*24;s.add("deck",ze(o,0,235)),s.splat(o,235,15,"#cfe0ff",.22);let l=o+12;Bt(l,235)>1.6&&s.add("pier",ze(l,0,235))}for(let a=-590;a<690;a+=3)s.busy(a,235,5,!0);let n=a=>[D(B(17.6,2.9,2.8,a,13.1,0),"#c9ccd2",.6,.35),D(B(17.7,.5,2.84,a,12.2,0),"#7d1230",.4,.35),D(B(17,.3,2.2,a,14.65,0),"#6b6e75",.5,.5),...[-1,1].flatMap(o=>Array.from({length:7},(l,c)=>D(B(1.75,.95,.05,a-7.2+c*2.4,13.5,o*1.41),"#ffeccb",0,.3,3.2)))],i=[];for(let a=0;a<6;a++)i.push(...n(a*18.4));i.push(D(B(.1,.5,2,101.2,12.6,0),"#fff6e0",0,.3,16),D(B(.1,.3,2,-9,12.4,0),"#ff2038",0,.3,10));let r=Nt(i);s.trains=[1,-1].map(a=>{let o=new re(r,tn);return o.position.z=235+a*2.1,o.rotation.y=a>0?0:Math.PI,s.g.add(o),{m:o,s:a}})}function hx(s,t){let e=Xe("neon").line;t.string=[Nt([D(B(15.4,.025,.025,0,6.7,0),"#1a1a1d",0,.8),...Array.from({length:8},(n,i)=>{let r=-6.6+i*1.88,a=6.32-.32*(1-(r/7)**2);return D(new Hn(.2,7,5).scale(1,1.2,1).translate(r,a,0),i%2?"#ff4030":"#ffd9a0",0,.6,i%2?3.4:3.2)})]),{far:320}];for(let n=10;n<e.length-8;n+=7){let i=Ti(e,n);Bt(i.x,i.z)<-8||(s.add("string",ze(i.x,0,i.z,i.ry)),s.splat(i.x,i.z,11,"#ff9a72",.3))}t.planter=[Nt([D(B(1.8,.55,.6,0,.28,0),"#5b5458",0,.8),...[-.6,-.2,.2,.6].map((n,i)=>D(new Zr(.3,1).scale(1,.9,.9).translate(n,.68,0),i%2?"#2c4a30":"#3a5c38",0,.95))]),{far:160}],t.shelter=[Nt([D(B(4.6,.12,1.7,0,2.6,0),"#2d2f36",.4,.4),...[-2.2,2.2].map(n=>D(B(.1,2.6,.1,n,1.3,-.75),"#80838b",.7,.35)),D(B(4.3,1.7,.05,0,1.3,-.78),"#5a6b7c",.2,.1,.05),D(B(1.2,1.75,.12,1.6,1.35,.2),"#1c1d22",.3,.5),D(B(1.05,1.55,.14,1.6,1.38,.2),"#ffe9cf",0,.4,1.6),D(B(3,.08,.45,-.5,.5,-.4),"#8a6a48",0,.7),D(B(4.2,.05,.12,0,2.52,.3),"#eef4ff",0,.4,8)]),{far:240,shadow:!0}];for(let n of Qe)if(!["pass","speedway","port1","port2","highway"].includes(n.id))for(let i=8;i<n.line.length-6;i+=n.id==="neon"?8:11)for(let r of[1,-1]){let a=Ti(n.line,i),o=a.x+a.tz*r*(n.hw+1.5),l=a.z-a.tx*r*(n.hw+1.5),c=Bt(o,l);if(c<1||c>2.4||ke()<.35)continue;let h=Math.atan2(-a.tz*r,a.tx*r);n.id!=="neon"&&ke()<.12?(s.add("shelter",ze(o+a.tz*r*.5,0,l-a.tx*r*.5,h)),s.splat(o,l,8,"#eaf0ff",.4)):s.add("planter",ze(o,0,l,a.ry+Math.PI/2))}}function ux(s,t){t.arch=[Nt([...[-1,1].flatMap(e=>[D(B(.05,8,.9,e,4,0),"#26262c",.5,.4),D(B(.012,7.4,.95,e*.972,3.9,0),"#ff3355",0,.4,6)]),D(B(2.05,1.7,1,0,8.2,0),"#1c1c21",.4,.4),D(B(2.05,.12,1.05,0,7.3,0),"#fff0d8",0,.4,9)]),{shadow:!0}];for(let e of Si){let n=e.line[5],i=e.tan[5],r=0,a=0;for(;Bt(n[0]+i[1]*r,n[1]-i[0]*r)<.9&&r<18;)r+=.25;for(;Bt(n[0]-i[1]*a,n[1]+i[0]*a)<.9&&a<18;)a+=.25;if(r>17||a>17)continue;let o=(r-a)/2,l=(r+a)/2+.3,c=n[0]+i[1]*o,h=n[1]-i[0]*o,u=Math.atan2(i[0],i[1]);s.add("arch",ze(c,0,h,u,l,1,1));for(let f of[1,-1])s.sign(c+i[0]*.53*f,8.2,h+i[1]*.53*f,u+(f<0?Math.PI:0),l*1.5,1.5,hr(f<0?0:9),1.5);s.splat(n[0],n[1],20,"#ffe6d0",.5)}}function Ef(s){let t=(m,p,_)=>{let y=document.createElement("canvas");y.width=m,y.height=p,_(y.getContext("2d"));let v=new Mi(y);return v.colorSpace=Ve,v.anisotropy=4,v},e=fa(31),n=m=>t(256,256,p=>{for(let _=0;_<250;_++){let y=e()*th,v=Math.sqrt(e())*112,M=128+Math.cos(y)*v,b=128+Math.sin(y)*v;p.fillStyle=Yn(e,m),p.save(),p.translate(M,b),p.rotate(e()*6);for(let T=0;T<3;T++)p.rotate(2.1),p.beginPath(),p.ellipse(6,0,8,4.6,0,0,th),p.fill();p.restore()}}),i=t(256,512,m=>{m.fillStyle="#2a1d16",m.fillRect(122,40,12,472);for(let p=0;p<17;p++){let _=16+p*27,y=16+p*6.6;for(let v=0;v<70;v++){let M=e()*2-1;m.strokeStyle=Yn(e,["#1d3a2c","#274a36","#16301f","#315a40"]),m.lineWidth=3+e()*3,m.beginPath(),m.moveTo(128+M*y*.35,_+e()*10),m.lineTo(128+M*y,_+20+Math.abs(M)*16+e()*12),m.stroke()}}}),r=(m,p,_)=>Rn(new an({map:m,alphaTest:.42,side:Oe,roughness:.9,emissive:_,emissiveMap:m,emissiveIntensity:1}),{key:p,light:"cl*=1.7;",normal:"normal=normalize(vNormal);"}),a=(()=>{let m=[],p=[],_=[],y=[],v=new sn,M=new I,b=new I;for(let A=0;A<84;A++){let S=e()*th,w=e()*1.5-.35,R=.55+e()*.55;b.set(Math.cos(S)*Math.cos(w)*1.75*R,3.55+Math.sin(w)*1.25*R,Math.sin(S)*Math.cos(w)*1.75*R),v.setFromEuler(new rn(e()*3,e()*6,e()*3));let N=.62+e()*.45,U=m.length/3;for(let[F,G]of[[-1,-1],[1,-1],[1,1],[-1,1]])M.set(F*N,G*N,0).applyQuaternion(v).add(b),m.push(M.x,M.y,M.z),M.sub(new I(0,3.1,0)).normalize(),p.push(M.x,M.y,M.z),_.push((F+1)/2,(G+1)/2);y.push(U,U+1,U+2,U,U+2,U+3)}let T=new he;return T.setAttribute("position",new kt(m,3)),T.setAttribute("normal",new kt(p,3)),T.setAttribute("uv",new kt(_,2)),T.setIndex(y),T})(),o=(()=>{let m=[],p=[],_=[],y=[];for(let M=0;M<3;M++){let b=M*Math.PI/3,T=Math.cos(b)*2.5,A=Math.sin(b)*2.5,S=m.length/3;for(let[w,R]of[[-1,0],[1,0],[1,1],[-1,1]]){m.push(T*w,R*10,A*w);let N=Math.hypot(1,.5);p.push(Math.cos(b)*w*.8,.6,Math.sin(b)*w*.8),_.push((w+1)/2,R)}y.push(S,S+1,S+2,S,S+2,S+3)}let v=new he;return v.setAttribute("position",new kt(m,3)),v.setAttribute("normal",new kt(p,3)),v.setAttribute("uv",new kt(_,2)),v.setIndex(y),v})(),l=(()=>{let m=[D(oe(.1,.2,2.6,8,0,1.3,0),"#3b2a26",0,.95)];for(let p=0;p<6;p++){let _=p*1.05,y=new I(0,1.7+p*.14,0),v=new I(Math.cos(_)*1.3,3.2+p%3*.4,Math.sin(_)*1.3),M=y.distanceTo(v);m.push(D(new Fe(.03,.08,M,5).applyQuaternion(new sn().setFromUnitVectors(new I(0,1,0),v.clone().sub(y).normalize())).translate((y.x+v.x)/2,(y.y+v.y)/2,(y.z+v.z)/2),"#3b2a26",0,.95))}return Nt(m)})(),c=s.items;for(let m of["trunk","sakura","leaf","pine"])c[m]??=[];s.inst(l,tn,c.trunk,{far:260,shadow:!0,refl:!1}),s.inst(a,r(n(["#ffd3df","#ffb7cb","#fff0f3","#f79ab6"]),"sak",3806754),c.sakura,{far:380,refl:2}),s.inst(a,r(n(["#4d7a4a","#6b9a55","#365c3c","#87a95c"]),"lea",660490),c.leaf,{far:380,refl:2}),s.inst(o,r(i,"pin",725775),c.pine,{far:520,refl:2});let h=260,u=new us,f=new dn(.075,.05);u.index=f.index,u.setAttribute("position",f.attributes.position);let d=new Float32Array(h*4);for(let m=0;m<h*4;m++)d[m]=e();u.setAttribute("s",new Tn(d,4)),u.instanceCount=h;let g=new Ce({side:Oe,uniforms:{uTime:ae.uTime,uLight:ae.uLight},vertexShader:`attribute vec4 s;varying vec3 c;uniform float uTime;uniform sampler2D uLight;void main(){vec3 b=vec3(34.,9.,34.);vec3 p=s.xyz*b+vec3(uTime*(.5+s.w*.5),-uTime*(.45+s.w*.4),uTime*.35);p.xz+=vec2(sin(uTime*1.3+s.w*40.),cos(uTime*1.1+s.x*40.))*.35;vec3 o=vec3(cameraPosition.x,4.5,cameraPosition.z);p=mod(p-o+b*.5,b)-b*.5+o;float a=uTime*(2.+s.w*3.)+s.x*9.;mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));vec3 q=position;q.xy=m*q.xy;q.yz=m*q.yz;p+=q;c=vec3(1.,.72,.8)*(textureLod(uLight,p.xz/${(Gt*2).toFixed(1)}+.5,1.).rgb*3.+.1);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:"varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}"}),x=s.petals=new re(u,g);x.frustumCulled=!1,x.layers.set(mn),s.g.add(x)}var ke,th,ze,hr,Ti,Af=Ne(()=>{Gi();zn();ln();Ms();ke=fa(777),th=Math.PI*2,ze=(s,t,e,n=0,i=1,r=1,a=1,o=0,l=0)=>new fe().compose(new I(s,t,e),new sn().setFromEuler(new rn(o,n,l,"YXZ")),new I(i,r,a)),hr=s=>[s%4/4,1-.5-((s>>2)+1)*.125,.25,.125],Ti=(s,t)=>{let e=s.length,n=s[(t-1+e)%e],i=s[(t+1)%e],r=Math.hypot(i[0]-n[0],i[1]-n[1])||1;return{x:s[t%e][0],z:s[t%e][1],tx:(i[0]-n[0])/r,tz:(i[1]-n[1])/r,ry:Math.atan2(i[0]-n[0],i[1]-n[1])}}});var Cf={};Ei(Cf,{City:()=>nh,NEON:()=>bs});function px(){let s=document.createElement("canvas");s.width=s.height=2048;let t=s.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,2048,2048);let e='"Yu Gothic","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","MS Gothic",sans-serif';t.textAlign="center",t.textBaseline="middle",fx.forEach((i,r)=>{let a=r%16*128,o=(r>>4)*512,l=bs[r%8],c=r%3===0;t.fillStyle=c?l:"#0b0710",t.fillRect(a+4,o+4,120,504),t.strokeStyle=c?"#fff6ea":l,t.lineWidth=5,t.strokeRect(a+11,o+11,106,490);let h=[...i.replace(" ","")],u=Math.min(84,440/h.length);t.font=`900 ${u}px ${e}`,h.forEach((f,d)=>{let g=o+256+(d-(h.length-1)/2)*u*1.08;c||(t.shadowColor=l,t.shadowBlur=18),t.fillStyle=c?l==="#ffd9a0"?"#5a0d1e":"#fffaf2":d%5===4?"#fff":l,f==="ー"?(t.save(),t.translate(a+64,g),t.rotate(Math.PI/2),t.fillText(f,0,0),t.restore()):t.fillText(f,a+64,g),t.shadowBlur=0})}),dx.forEach(([i,r],a)=>{let o=a%4*512,l=1024+(a>>2)*256,c=[345,350,28,205,268,190,322,15,140,335,215,36,232,220,50,290][a],h=t.createLinearGradient(o,l,o+512,l+256),u=a%2===0;if(h.addColorStop(0,`hsl(${c},75%,${u?10:46}%)`),h.addColorStop(1,`hsl(${c+35},80%,${u?24:22}%)`),t.fillStyle=h,t.fillRect(o+3,l+3,506,250),t.save(),t.beginPath(),t.rect(o+3,l+3,506,250),t.clip(),t.globalAlpha=.35,t.fillStyle=`hsl(${c+20},95%,65%)`,a%4===0)for(let d=0;d<7;d++)t.fillRect(o+300+d*34,l,9,256);else if(a%4===1)t.beginPath(),t.arc(o+430,l+70,120,0,qi),t.fill();else if(a%4===2)for(let d=0;d<5;d++)t.beginPath(),t.moveTo(o+330+d*46,l+256),t.lineTo(o+430+d*46,l),t.lineTo(o+446+d*46,l),t.lineTo(o+346+d*46,l+256),t.fill();else{t.lineWidth=7,t.strokeStyle=t.fillStyle;for(let d=1;d<6;d++)t.beginPath(),t.arc(o+460,l+230,d*38,0,qi),t.stroke()}t.restore(),t.fillStyle="#fff",t.shadowColor=`hsl(${c},100%,60%)`,t.shadowBlur=22;let f=92;for(t.font=`900 ${f}px ${e}`;t.measureText(i).width>440;)t.font=`900 ${--f}px ${e}`;t.fillText(i,o+256,l+108),t.shadowBlur=0,t.font=`700 34px ${e}`,t.globalAlpha=.9,t.fillText(r,o+256,l+194),t.globalAlpha=1});let n=new Mi(s);return n.colorSpace=Ve,n.anisotropy=8,n}var vt,qi,Ht,bs,fx,dx,eh,Jn,mx,nh,Rf=Ne(()=>{Gi();zn();Sf();Af();ln();Ms();vt=fa(20260227),qi=Math.PI*2,Ht=(s,t,e,n=0,i=1,r=1,a=1,o=0,l=0)=>new fe().compose(new I(s,t,e),new sn().setFromEuler(new rn(o,n,l,"YXZ")),new I(i,r,a)),bs=["#ff2e63","#3a8bff","#9b4dff","#19d3e6","#ff7a2f","#ff4fa8","#5a5cff","#ffd9a0"],fx=["ラーメン龍","居酒屋 月","カラオケ","寿司 海風","夜走倶楽部","ホテル紫","麻雀 白虎","薬局 二十四","喫茶 深夜","焼肉 大将","酒場 鬼火","電気 雷鳴","本屋 夢路","時計 銀座","質屋 福丸","占い 星","タイヤ専門","車検 整備","ドリフト","改造工房","中古車 王","洗車 二時","油 給油所","駐車場 P","漫画 喫茶","花屋 霞","銭湯 松の湯","餃子 太郎","うどん 波","天ぷら 福","薬膳 緑","靴 修理"],dx=[["NIGHT RUN","夜を走れ"],["KURENAI","紅 — ONE OF ONE"],["霧島タイヤ","GRIP IN THE WET"],["NEO COLA","ひと口、目が覚める"],["雷神 TURBO","BOOST CULTURE"],["MIZUKAGE","水影銀行"],["AKATSUKI FM","88.6 深夜放送"],["OCTANE 98","ハイオク満タン"],["コンビニ 24","OPEN ALL NIGHT"],["ドリフト祭","DRIFT FESTIVAL 2AM"],["TSUBAME","燕 GT"],["夜カレー","SPICE AFTER DARK"],["HOSHI PHONE","星電話 X"],["首都高速","BAYSHORE ROUTE"],["VOLT 飲料","ENERGY"],["ゲームセンター","ARCADE 1F–4F"]];eh=s=>[s%16/16,1-((s>>4)+1)*.25,1/16,.25],Jn=s=>[s%4/4,1-.5-((s>>2)+1)*.125,.25,.125],mx=new Set(["lamp","lampCool","mast","tower","bulb","canopy","tubeWarm","tubeCool","tubeRed","slab","gantry","torii","toro","string","stand","arch","crane","deck","ship","mastTower","warehouse","vending","lantern","shelter"]),nh=class{constructor(t){this.scene=t,this.g=new $e,t.add(this.g),this.cells=[],this.lampPos=[],this.obstacles=[],this.items={},this.blink=[],this.cones=[],this.lc=document.createElement("canvas"),this.lc.width=this.lc.height=2048,this.lx=this.lc.getContext("2d"),this.lx.fillStyle="#000",this.lx.fillRect(0,0,2048,2048),this.lx.globalCompositeOperation="lighter",this.occ=new Uint8Array(Gt*Gt),this.signs=[],this.build()}splat(t,e,n,i,r){let a=2048/(Gt*2),o=(t+Gt)*a,l=(e+Gt)*a,c=n*a,h=this.lx.createRadialGradient(o,l,0,o,l,c),u=new Yt(i),f=d=>`rgba(${u.r**(1/2.2)*255|0},${u.g**(1/2.2)*255|0},${u.b**(1/2.2)*255|0},${r*d})`;h.addColorStop(0,f(1)),h.addColorStop(.18,f(.72)),h.addColorStop(.42,f(.3)),h.addColorStop(.7,f(.08)),h.addColorStop(1,f(0)),this.lx.fillStyle=h,this.lx.fillRect(o-c,l-c,c*2,c*2)}add(t,e,n){(this.items[t]??=[]).push(n?[e,n]:[e])}busy(t,e,n,i){let r=Math.floor((t-n+Gt)/2),a=Math.ceil((t+n+Gt)/2),o=Math.floor((e-n+Gt)/2),l=Math.ceil((e+n+Gt)/2);for(let c=o;c<=l;c++)for(let h=r;h<=a;h++){if(h<0||c<0||h>=Gt||c>=Gt)return!0;if(i)this.occ[c*Gt+h]=1;else if(this.occ[c*Gt+h])return!0}return!1}rect(t,e,n,i,r,a){let o=Math.sin(r),l=Math.cos(r);for(let c=-n/2;c<=n/2+.01;c+=Math.min(2,n/4))for(let h=-i/2;h<=i/2+.01;h+=Math.min(2,i/4)){let u=t+l*c+o*h,f=e-o*c+l*h,d=Math.floor((u+Gt)/2),g=Math.floor((f+Gt)/2);if(d<0||g<0||d>=Gt||g>=Gt)return!0;if(a)this.occ[g*Gt+d]=1;else if(this.occ[g*Gt+d]||Bt(u,f)<3||Wi(u,f))return!0}return!1}inst(t,e,n,{shadow:i=!1,recv:r=!0,far:a=0,attrs:o=null,refl:l=!0}={}){let c=new Map,h=a?a<=300?120:180:230;for(let u of n){let f=u[0].elements,d=Math.floor((f[12]+Gt)/h)*99+Math.floor((f[14]+Gt)/h);c.has(d)||c.set(d,[]),c.get(d).push(u)}for(let u of c.values()){let f=t;if(o){f=t.clone();for(let[g,x]of o){let m=new Float32Array(u.length*x);u.forEach((p,_)=>m.set(p[1][g],_*x)),f.setAttribute(g,new Tn(m,x))}}let d=new Oi(f,e,u.length);u.forEach((g,x)=>d.setMatrixAt(x,g[0])),d.castShadow=i,d.receiveShadow=r,d.computeBoundingSphere(),l?l===2&&d.layers.set(cr):d.layers.set(mn),this.g.add(d),a&&this.cells.push([d,a]),d.matrixAutoUpdate=!1}}build(){this.tunnelParts(),this.bridge(),this.station(),this.parking(),this.drift(),Tf(this),this.streets(),this.buildings(),this.props(),this.skyline(),this.barriers(),this.signMesh(),this.emit(),this.lightmap(),this.ground(),this.markings(),this.sky()}streets(){let t=[];for(let a of Qe){let o=a.line,l=o.length,c=a.id==="pass",h=a.id==="neon"?11:a.id==="highway"?14:c?13:11,u=1;for(let f=3;f<l-2;f+=h){let d=o[Math.max(0,f-1)],g=o[Math.min(l-1,f+1)],x=Math.hypot(g[0]-d[0],g[1]-d[1]),m=(g[0]-d[0])/x,p=(g[1]-d[1])/x;for(let _ of a.id==="highway"?[1,-1]:[u]){let y=p*_,v=-m*_,M=a.hw+.95,b=o[f][0]+y*M,T=o[f][1]+v*M;if(Bt(b,T)<.55||Bt(b,T)>2.4||lr(o[f][0],o[f][1]))continue;let A=Math.atan2(-y,-v),S=a.id==="highway",w=a.id==="neon"?"#cfe0ff":"#ffab5e";this.add(a.id==="neon"?"lampCool":"lamp",Ht(b,0,T,A));let R=b-y*2.6,N=T-v*2.6;this.lampPos.push([R,N]),this.splat(R,N,S?25:21,w,S?.55:.42),this.add("cone",Ht(R,0,N),{aCol:new Yt(w).toArray()})}u*=-1}if(!["highway","pass","speedway","port1","port2","speedlink"].includes(a.id)){let f=null;for(let d=9;d<l-4;d+=13){let g=o[d-1],x=o[d+1],m=Math.hypot(x[0]-g[0],x[1]-g[1]),p=(x[1]-g[1])/m,_=-(x[0]-g[0])/m,y=o[d][0]-p*(a.hw+1.6),v=o[d][1]-_*(a.hw+1.6);if(Bt(y,v)<1.1||Bt(y,v)>3){f=null;continue}if(this.add("pole",Ht(y,0,v,Math.atan2(p,_))),f&&Math.hypot(f[0]-y,f[1]-v)<48)for(let[M,b]of[[8.6,.7],[8.6,-.7],[8.6,0],[7.3,.15],[7.1,-.1]])for(let A=0;A<8;A++)for(let S of[A/8,(A+1)/8])t.push(pt(f[0],y,S)+p*b,M-Math.sin(S*Math.PI)*.8,pt(f[1],v,S)+_*b);f=[y,v]}}}let e=new he;e.setAttribute("position",new kt(t,3));let n=new as(e,new zi({color:526348}));n.layers.set(mn),this.g.add(n);let i=Xe("highway").line,r=[[58,13],[128,9],[330,13],[455,2],[600,13],[760,0],[905,13]];for(let[a]of r){let o=a%i.length,l=i[o],c=i[o+1],h=c[0]-l[0],u=c[1]-l[1],f=Math.hypot(h,u),d=u/f,g=-h/f;if(lr(...l)||Bt(l[0]+d*14.2,l[1]+g*14.2)<.3||Bt(l[0]-d*14.2,l[1]-g*14.2)<.3)continue;let x=Math.atan2(d,g);this.add("gantry",Ht(l[0],0,l[1],x+Math.PI/2));for(let m of[-1,1])for(let p of[0,1])this.road??=0;this.roadSign(l[0]+d*6,7.2,l[1]+g*6,Math.atan2(h,u)+Math.PI,0),this.roadSign(l[0]-d*6,7.2,l[1]-g*6,Math.atan2(h,u),1)}for(let[a,o,l]of[[-31,-91,.3],[-9,-121,3.4],[8,129,0],[-10,151,3.14],[391,111,1.6],[-425,-34,1.6],[-424,-6,1.6]])Bt(a,o)>.4&&Bt(a,o)<5&&this.add("traffic",Ht(a,0,o,l))}roadSign(t,e,n,i,r){(this.rs??=[]).push([t,e,n,i,r])}tunnelParts(){let t=Xe("highway").line,e=On.a,n=On.b,i=[],r=[[13.1,0],[13.1,4.4],[11.2,6.4],[7.5,7.1],[0,7.3],[-7.5,7.1],[-11.2,6.4],[-13.1,4.4],[-13.1,0]],a=[0,1,2,3,4,5,6,7],o=[],l=[],c=[],h=[],u=p=>{let _=new Yt(p);return[_.r,_.g,_.b]},f=(p,_,y,v,M,b)=>{let T=new I().subVectors(_,p).cross(new I().subVectors(v,p)).normalize();for(let A of[p,_,y,p,y,v])o.push(A.x,A.y,A.z),h.push(T.x,T.y,T.z),l.push(...M),c.push(...b)},d=p=>{let _=t[p],y=t[p+1],v=Math.hypot(y[0]-_[0],y[1]-_[1]);return{p:_,nx:(y[1]-_[1])/v,nz:-(y[0]-_[0])/v,t:Math.atan2(y[0]-_[0],y[1]-_[1])}},g=(p,[_,y])=>new I(p.p[0]+p.nx*_,y,p.p[1]+p.nz*_);for(let p=e;p<n;p++){let _=d(p),y=d(p+1);for(let v=0;v<r.length-1;v++)if(v===0||v===r.length-2){let b=v===0?1:-1,T=[0,1,1.18,3.1,3.3,4.4],A=["#5b5a5e","#7a1028","#d9d2c4","#d9d2c4","#4b4a50"],S=[[0,.8,.02],[.1,.4,.5],[0,.22,.045],[0,.8,.03],[0,.8,.03]];for(let w=0;w<5;w++){let R=g(_,[13.1*b,T[w]]),N=g(y,[13.1*b,T[w]]),U=g(y,[13.1*b,T[w+1]]),F=g(_,[13.1*b,T[w+1]]);b>0?f(R,F,U,N,u(A[w]),S[w]):f(R,N,U,F,u(A[w]),S[w])}}else{let b=g(_,r[v]),T=g(y,r[v]),A=g(y,r[v+1]),S=g(_,r[v+1]),w=p%6===0;f(b,S,A,T,u(w?"#3a3438":"#6a625f"),[0,.85,.035])}for(let v=0;v<r.length-1;v++){let b=g(_,[r[v][0]*1.09,r[v][1]*1.09+(r[v][1]>5?.5:0)]),T=g(y,[r[v][0]*1.09,r[v][1]*1.09+(r[v][1]>5?.5:0)]),A=g(y,[r[v+1][0]*1.09,r[v+1][1]*1.09+(r[v+1][1]>5?.5:0)]),S=g(_,[r[v+1][0]*1.09,r[v+1][1]*1.09+(r[v+1][1]>5?.5:0)]);f(b,T,A,S,u("#36343a"),[0,.9,0])}if((p-e)%3===0){for(let v of[-1,1])this.add("tubeWarm",Ht(_.p[0]+_.nx*8.6*v,6.62,_.p[1]+_.nz*8.6*v,_.t,1,1,1,0,-.38*v)),this.splat(_.p[0]+_.nx*7*v,_.p[1]+_.nz*7*v,14,"#ff9a45",.5);this.lampPos.push([_.p[0],_.p[1]])}(p-e)%14===7&&this.add("jetfan",Ht(_.p[0],6.2,_.p[1],_.t));for(let v=-16;v<=16;v+=3)this.busy(_.p[0]+_.nx*v,_.p[1]+_.nz*v,2,!0)}for(let[p,_]of[[e,-1],[n-1,1]]){let y=d(p),v=y.t;for(let T of[-17.4,17.4])this.add("slab",Ht(y.p[0]+y.nx*T,5.2,y.p[1]+y.nz*T,v,6.4,10.4,2.4));this.add("slab",Ht(y.p[0],9.4,y.p[1],v,30,3.2,2.4));let M=Math.cos(v),b=Math.sin(v);this.sign(y.p[0]+b*1.35*_,9.4,y.p[1]+M*1.35*_,_>0?v:v+Math.PI,11,2.4,Jn(13),1.5);for(let T of[-12.6,12.6])this.add("tubeRed",Ht(y.p[0]+y.nx*T+b*1.4*_,3.6,y.p[1]+y.nz*T+M*1.4*_,v,1,1,1,Math.PI/2))}let x=new he;for(let[p,_]of[["position",o],["normal",h],["color",l],["aMat",c]])x.setAttribute(p,new kt(_,3));let m=new re(x,tn);m.receiveShadow=!0,this.g.add(m)}bridge(){let t=Xe("highway").line,e=t.length,n=[];for(let f=0;f<e;f++){let d=t[f],g=t[(f+1)%e],x=Math.hypot(g[0]-d[0],g[1]-d[1]),m=(g[1]-d[1])/x,p=-(g[0]-d[0])/x;Wi(d[0]+m*20,d[1]+p*20)&&Wi(d[0]-m*20,d[1]-p*20)&&n.push(f)}let i=n[0]-6,r=n[n.length-1]+6,a=r-i,o=Math.round(i+a*.22),l=Math.round(i+a*.78),c=f=>{let d=t[f%e],g=t[(f+1)%e],x=Math.hypot(g[0]-d[0],g[1]-d[1]);return{x:d[0],z:d[1],nx:(g[1]-d[1])/x,nz:-(g[0]-d[0])/x,ry:Math.atan2(g[0]-d[0],g[1]-d[1])}};this.bridgeMid=c(Math.round((i+r)/2));for(let f of[o,l]){let d=c(f);this.add("tower",Ht(d.x,0,d.z,d.ry));for(let g of[-14.6,14.6])this.splat(d.x+d.nx*g,d.z+d.nz*g,24,"#ff3158",.4)}let h=46,u=f=>{if(f<o)return pt(2.5,h,_e(0,1,(f-i)/(o-i))*.4+.6*((f-i)/(o-i))**1.6);if(f>l)return pt(2.5,h,((r-f)/(r-l))**1.6*.6+.4*_e(0,1,(r-f)/(r-l)));let d=(f-o)/(l-o)*2-1;return pt(6,h,d*d)};for(let f of[-1,1]){let d=[];for(let x=i;x<=r;x+=2){let m=c(x);d.push(new I(m.x+m.nx*14.6*f,u(x),m.z+m.nz*14.6*f)),(x-i)%4===0&&u(x)>4&&this.add("hanger",Ht(m.x+m.nx*14.6*f,0,m.z+m.nz*14.6*f,0,1,u(x),1)),(x-i)%4===2&&this.add("bulb",Ht(m.x+m.nx*14.6*f,u(x)+.35,m.z+m.nz*14.6*f))}let g=new re(Nt([D(new jr(new $s(d),90,.24,6),"#5b4a50",.3,.6)]),tn);this.g.add(g)}}station(){this.add("canopy",Ht(-150,0,-178));for(let[n,i]of[[-13,-5],[13,-5],[-13,5],[13,5]])this.obstacles.push([-150+n,-178+i,.55]);for(let n of[-8,0,8])this.add("pump",Ht(-150+n,0,-178)),this.obstacles.push([-150+n-.6,-178,.7],[-150+n+.6,-178,.7]);for(let n=-2;n<=2;n++)this.splat(-150+n*7,-178,16,"#eef4ff",.5);this.sign(-150,5.35,-178+9.12,0,18,1.05,Jn(7),1.6),this.sign(-150,5.35,-178-9.12,Math.PI,18,1.05,Jn(7),1.6),this.sign(-119,7,-166,.4,3,6,eh(22),1.5,!0),this.box(-154,-151,26,12,0,5.2,3,.95,"#ff7a2f"),this.sign(-154,4.5,-178+20.9,Math.PI,20,1.3,Jn(8),1.9)}parking(){let t=ri,e=(n,i)=>this.add("slab",Ht(t.x+1,n,t.z,0,t.hx*2+2,i,t.hz*2+2));e(t.h+.45,.9),e(t.h+4.2,.5),e(t.h+7.9,.5);for(let n of t.cols){this.add("column",Ht(n[0],0,n[1]));for(let i of[4.9,8.6])this.add("column2",Ht(n[0],i,n[1]));this.obstacles.push([n[0],n[1],.62])}for(let n=-2;n<2;n++)for(let i=-3;i<=3;i++){let r=t.x+n*16.5+8.2,a=t.z+i*14.5-6;this.add("tubeCool",Ht(r,t.h-.12,a));for(let o of[t.h+3.8,t.h+7.5])vt()>.35&&this.add("tubeCool",Ht(r,o,a));this.splat(r,a,14,"#d6e6ff",.5),this.lampPos.push([r,a])}for(let n=-3;n<=3;n++)this.add("tubeRed",Ht(t.x-t.hx-.05,t.h+.2,t.z+n*14.5,0,1,1,3.5));for(let n of[5.4,9.1,12.6])for(let i of[-1,1])this.add("slab",Ht(t.x+1,n+.1,t.z+i*(t.hz+.9),0,t.hx*2+2,.95,.18)),this.add("slab",Ht(t.x+(i>0?t.hx+2:-t.hx),n+.1,t.z,0,.18,.95,t.hz*2+2));this.sign(t.x-t.hx-.35,t.h+2.1,t.z-22,-Math.PI/2,17,2.4,Jn(9),1.7),this.sign(t.x-t.hx-.4,t.h+6,t.z+24,-Math.PI/2,2.6,9.5,eh(23),1.7,!0);for(let[n,i]of[[-62,-46],[-62,46]])this.add("mast",Ht(200+n,0,140+i)),this.splat(200+n*.8,140+i*.8,38,"#ffd7a3",.55);this.splat(158,140,40,"#ffc58a",.3);for(let n=0;n<2;n++)for(let i=0;i<11;i++)vt()>.4&&this.add("parked",Ht(t.x-28+i*5.6,[4.9,8.85][n],t.z+(vt()>.5?44:-44)*1,vt()>.5?0:Math.PI),{c:vt()})}drift(){let t=Kn[0];for(let[n,i]of[[-58,-42],[58,-42],[-58,42],[58,42]])this.add("mast",Ht(t.x+n*1.08,0,t.z+i*1.13)),this.splat(t.x+n*.8,t.z+i*.8,44,"#fff0da",.5);this.splat(t.x,t.z,50,"#ffe1bd",.25),this.clip=[];let e=(n,i,r,a,o=0)=>{for(let l=0;l<a;l++){let c=l/a*qi+o;this.cones.push([n+Math.cos(c)*r,i+Math.sin(c)*r])}};e(t.x-30,t.z-4,5.5,10),e(t.x+30,t.z+4,5.5,10);for(let n=0;n<9;n++)this.cones.push([t.x-46+n*11.5,t.z+(n%2?33:29)]);for(let n=0;n<8;n++)this.cones.push([t.x-40+n*11.5,t.z-34]);for(let[n,i]of[[t.x-30,t.z-4],[t.x+30,t.z+4]])this.add("tyres",Ht(n,0,i)),this.obstacles.push([n,i,1.5]);this.sign(t.x,6.5,t.z-t.hz-3.5,0,22,5.5,Jn(9),1.8),this.sign(t.x-t.hx-3.4,5.5,t.z-26,Math.PI/2,16,4,Jn(0),1.8),this.sign(t.x-28,5.5,t.z+t.hz+3.5,Math.PI,16,4,Jn(2),1.6),this.sign(t.x+24,5.5,t.z+t.hz+3.5,Math.PI,16,4,Jn(1),1.6);for(let n=0;n<14;n++)for(let i of[-1,1]){let r=t.x-52+n*8,a=t.z+i*(t.hz+1.6);Bt(r,a)>.8&&this.add("tyrewall",Ht(r,0,a))}}box(t,e,n,i,r,a,o,l,c){let h=vt();this.add("building",Ht(t,0,e,r,n,a,i),{iDim:[n,a,i,h],iSty:[o,vt(),l??pt(.22,.6,vt()),0],iCol:new Yt(c||Yn(vt,bs)).toArray()})}mass(t,e,n,i,r,a,o){let l=a>60?vt()>.4?2:1:a>26?Yn(vt,[0,1,1,2]):o?Yn(vt,[0,3,3]):Yn(vt,[0,1,3]),c=this.box(t,e,n,i,r,a,l),h=Math.cos(r),u=Math.sin(r),f=(g,x)=>[t+h*g+u*x,e-u*g+h*x];if(this.front){if(this.add("cornice",Ht(t,a-.1,e,r,n+.7,1,i+.7)),this.add("ledge",Ht(t,a>9?4.2:3.6,e,r,n+.36,1,i+.36)),l===0&&a<46){let g=Math.max(1,Math.round(n/3.3)),x=n/g;for(let m=7.3;m<a-2;m+=3.1)this.add("balcony",Ht(t-Math.sin(r)*0+Math.sin(r)*i/2,m,e+Math.cos(r)*i/2,r,n*.97,1,1))}else if(l===3)for(let g=7.4;g<a-2;g+=3.2)this.add("ledge",Ht(t,g,e,r,n+.16,.45,i+.16))}if(a>34&&vt()>.35){let g=.55+vt()*.25,x=a*(1.12+vt()*.3);this.box(t,e,n*g,i*g,r,x,l),a=x,n*=g,i*=g}let d=a>12?1+(vt()*3|0):1;for(let g=0;g<d;g++){let[x,m]=f((vt()-.5)*n*.6,(vt()-.5)*i*.6);this.add(Yn(vt,["roofbox","ac","tank","ac"]),Ht(x,a,m,r+(vt()>.5?Math.PI/2:0),.8+vt()*.9))}if(a>58){let[g,x]=f(0,0);this.add("antenna",Ht(g,a,x,0,1,.8+vt()*1.4,1)),this.add("beacon",Ht(g,a+10,x))}return a}sign(t,e,n,i,r,a,o,l=1.4,c=!1,h=0){this.signs.push([Ht(t,e,n,i,r,a,c?.5:.16),{iUV:o,iK:[l,h]}])}buildings(){for(let t of Qe){if(["pass","speedway"].includes(t.id))continue;let e=t.line,n=e.length,i=t.id==="neon";for(let r of[1,-1]){let a=2;for(;a<n-2;){let o=i?7+vt()*8:t.id==="highway"?16+vt()*18:10+vt()*13,l=i?9+vt()*7:12+vt()*12,c=Math.min(n-2,a+Math.round(o/5)),h=e[c-1],u=e[c+1],f=Math.hypot(u[0]-h[0],u[1]-h[1]),d=(u[1]-h[1])/f*r,g=-(u[0]-h[0])/f*r,x=t.hw+(i?3.4:t.id==="highway"?7:4.4)+l/2,m=e[c][0]+d*x,p=e[c][1]+g*x,_=Math.atan2(-d,-g);if(Xi(m,p)==="city"&&!this.rect(m,p,o,l,_)){this.rect(m,p,o,l,_,!0),this.front=1;let y=Math.hypot(m+20,p+90),v=i?9+vt()*17:t.id==="highway"?16+vt()*46*(1-_e(200,560,y))+vt()*22:10+vt()*26,M=this.mass(m,p,o,l,_,v,i),b=this.front=0,T=m-d*(l/2),A=p-g*(l/2),S=g,w=-d,R=Math.min(M,v),N=i?.2:.13;this.splat(T-d*3,A-g*3,i?11:12,Yn(vt,bs),N);let U=i?1+(vt()*3|0):vt()>.45?1:0;for(let F=0;F<U;F++){let G=vt()*32|0,H=(vt()-.5)*(o-1.5),j=xt(R*(.3+vt()*.25),3.2,i?7.5:11),$=Math.min(R-j/2-.3,4.6+j/2+vt()*3);this.sign(T-d*1.05+S*H,$,A-g*1.05+w*H,_+Math.PI/2,j/4,j,eh(G),1.5+vt()*.8,!0,vt()>.9?1:0),this.splat(T-d*3+S*H,A-g*3+w*H,i?12:15,bs[G%8],i?.3:.24)}if(vt()<(i?.75:.4)){let F=vt()*16|0,G=Math.min(o*.86,8.5);this.sign(T-d*.16,i?4.25:4.9,A-g*.16,_,G,G*.22+.35,Jn(F),1.35)}if(i){for(let F of[-o/2+.2,o/2-.2])vt()>.55&&this.add("neonV",Ht(T-d*.12+S*F,0,A-g*.12+w*F,_,1,R*.92,1),{aCol:new Yt(Yn(vt,bs)).multiplyScalar(3.2).toArray()});vt()>.4&&this.add("awning",Ht(T,3.3,A,_,o*.9,1,1),{}),vt()>.35&&(this.add("vending",Ht(T-d*.55+S*(o/2-1.2),0,A-g*.55+w*(o/2-1.2),_)),this.splat(T-d*1.6+S*(o/2-1.2),A-g*1.6+w*(o/2-1.2),5,"#dfeaff",.5));for(let F=0;F<3;F++)vt()>.4&&this.add("lantern",Ht(T-d*.8+S*(F-1)*1.4,3,A-g*.8+w*(F-1)*1.4,vt()*3));for(let F=5;F<R-3;F+=3.1)vt()>.55&&this.add("acwall",Ht(T-d*.3+S*(vt()-.5)*o*.8,F,A-g*.3+w*(vt()-.5)*o*.8,_))}else if(R>15&&R<48&&vt()>.62){let F=vt()*16|0,G=Math.min(o*.95,15);this.sign(T+d*1.2,M+G*.27+.9,A+g*1.2,_,G,G*.5,Jn(F),1.35),this.splat(T-d*8,A-g*8,26,bs[F%8],.22),this.add("frame",Ht(T+d*1.5,M,A+g*1.5,_,G,1,1))}a=c+Math.round(o/5)+(vt()>.85?3:0)}else a+=2}}}for(let t=-880;t<880;t+=21)for(let e=-880;e<880;e+=21){if(Math.max(Math.abs(t+10),Math.abs(e))>640&&vt()>.45)continue;let n=13+vt()*13,i=13+vt()*13,r=t+vt()*8,a=e+vt()*8,o=vt()>.8?vt()*.4:0;if(Bt(r,a)<9||Xi(r,a)!=="city"||this.rect(r,a,n,i,o))continue;this.rect(r,a,n,i,o,!0);let c=Math.hypot(r+20,a+80),h=pt(14,64,(1-_e(60,460,c))*vt())+vt()*vt()*70*(1-_e(350,620,c))+vt()*12;this.mass(r,a,n,i,o,h,!1)}this.add("mastTower",Ht(-262,0,-92.5+52))}skyline(){for(let t=0;t<380;t++){let e=vt()*qi,n=1010+vt()*560,i=Math.cos(e)*n,r=Math.sin(e)*n;if(Wi(i*.7,r*.7)&&n<1250)continue;let o=40+vt()*vt()*260;this.box(i,r,24+vt()*34,24+vt()*34,vt()*3,o,vt()>.5?1:2,.2+vt()*.35),o>130&&this.add("beacon",Ht(i,o+2,r,0,3,3,3))}}props(){for(let t of Qe){if(t.id==="speedway"||t.id==="port1"||t.id==="port2")continue;let e=t.line;for(let n=5;n<e.length-3;n+=3){let i=e[n],r=e[n+1],a=Math.hypot(r[0]-i[0],r[1]-i[1]);for(let o of[1,-1]){let l=(r[1]-i[1])/a*o,c=-(r[0]-i[0])/a*o,h=t.hw+1.7+vt()*1.2,u=i[0]+l*h,f=i[1]+c*h,d=Bt(u,f);if(d<1.1||d>4.5||Wi(u,f)||lr(i[0],i[1]))continue;let g=Math.atan2(-l,-c),x=vt();if(t.id!=="neon"&&n%6===2&&x>.25&&!this.busy(u,f,.6)){{let m=Ht(u+l*.8,0,f+c*.8,vt()*6,.85+vt()*.4,.85+vt()*.4,.85+vt()*.4);this.add("trunk",m),this.add(vt()<(t.id==="avenue"||t.id==="pass"||t.id==="southmid"?.8:.3)?"sakura":"leaf",m),this.splat(u+l*.8,f+c*.8,7,"#ffc9d6",.16)}continue}x<.07?this.add("bin",Ht(u,0,f,g)):x<.12?this.add("coneS",Ht(u,0,f)):x<.17?this.add("box3",Ht(u,0,f,g)):x<.2&&t.id!=="highway"&&this.add("bikerack",Ht(u,0,f,g))}}}for(let t of this.cones)t[2]=1}barriers(){let e=(M,b,T,A,S,w)=>{let R=(.35-T)/(w-T);return[pt(M,A,R)-Gt,pt(b,S,R)-Gt]},n=new Map,i=M=>(M[0]*50|0)+","+(M[1]*50|0),r=[];for(let M=0;M<me-1;M++)for(let b=0;b<me-1;b++){let T=cn[M*me+b],A=cn[M*me+b+1],S=cn[(M+1)*me+b+1],w=cn[(M+1)*me+b],R=T<.35|(A<.35)<<1|(S<.35)<<2|(w<.35)<<3;if(!R||R===15)continue;let N=[()=>e(b,M,T,b+1,M,A),()=>e(b+1,M,A,b+1,M+1,S),()=>e(b,M+1,w,b+1,M+1,S),()=>e(b,M,T,b,M+1,w)],U={1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],5:[[3,0],[1,2]],6:[[0,2]],7:[[3,2]],8:[[2,3]],9:[[2,0]],10:[[0,1],[2,3]],11:[[2,1]],12:[[1,3]],13:[[1,0]],14:[[0,3]]}[R];for(let[F,G]of U){let H=N[F](),j=N[G]();r.push([H,j]),n.set(i(H),r.length-1)}}let a=new Uint8Array(r.length),o=[];for(let M=0;M<r.length;M++){if(a[M])continue;let b=[r[M][0]],T=M;for(;T!==void 0&&!a[T];)a[T]=1,b.push(r[T][1]),T=n.get(i(r[T][1]));b.length>8&&o.push(b)}let l=[],c=[],h=[],u=[],f=M=>{let b=new Yt(M);return[b.r,b.g,b.b]},d=[[0,0],[.02,.12],[.2,.36],[.27,.86],[.45,.86],[.5,0]],g=[[.1,.42],[.02,.5],[.12,.58],[.12,.62],[.02,.7],[.1,.78],[.16,.78],[.16,.42]],x=f("#75727a"),m=f("#9aa0aa"),p=f("#8a1430"),_=Xe("highway").line,y=(M,b)=>{let T=1e9;for(let A=0;A<_.length;A+=4){let S=(_[A][0]-M)**2+(_[A][1]-b)**2;S<T&&(T=S)}return T<289};for(let M of o){M=M.filter((A,S)=>S%2===0||S===M.length-1);for(let A=0;A<3;A++)M=M.map((S,w)=>w&&w<M.length-1?[(M[w-1][0]+S[0]*2+M[w+1][0])/4,(M[w-1][1]+S[1]*2+M[w+1][1])/4]:S);let b=0,T=M.map((A,S)=>$n(A[0],A[1]));for(let A=0;A<M.length-1;A++){let S=M[A],w=M[A+1],R=(S[0]+w[0])/2,N=(S[1]+w[1])/2,U=Math.hypot(w[0]-S[0],w[1]-S[1]);if(lr(R,N)||ma(R,N)<1.2&&R<-600)continue;let F=Xi(R,N)==="speed",G=F||y(R,N),H=Wi(R+T[A][0]*6,N+T[A][1]*6),j=G?d:g;b+=U;let $=G&&Math.floor(b/2.4)%(F?2:9)===0,st=(ct,ht,[zt,Kt])=>[ct[0]+ht[0]*zt,Kt,ct[1]+ht[1]*zt];for(let ct=0;ct<j.length-1;ct++){let ht=st(S,T[A],j[ct]),zt=st(w,T[A+1],j[ct]),Kt=st(w,T[A+1],j[ct+1]),te=st(S,T[A],j[ct+1]),ee=zt[0]-ht[0],K=zt[1]-ht[1],nt=zt[2]-ht[2],Mt=te[0]-ht[0],Lt=te[1]-ht[1],At=te[2]-ht[2],Jt=K*At-nt*Lt,de=nt*Mt-ee*At,L=ee*Lt-K*Mt,et=Math.hypot(Jt,de,L)||1,Q=[j[ct+1][1]-j[ct][1],-(j[ct+1][0]-j[ct][0])],J=[-T[A][0]*Q[0],-Q[1],-T[A][1]*Q[0]],Z=Jt*J[0]+de*J[1]+L*J[2]<0?-1:1;Jt*=Z/et,de*=Z/et,L*=Z/et;for(let mt of Z>0?[ht,zt,Kt,ht,Kt,te]:[ht,Kt,zt,ht,te,Kt])l.push(...mt),c.push(Jt,de,L),h.push(...G?$&&ct===2?p:x:m),u.push(...G?[0,.75,0]:[.85,.38,0])}if(!G&&A%2===0&&this.add("post",Ht(S[0]+T[A][0]*.22,0,S[1]+T[A][1]*.22,Math.atan2(T[A][0],T[A][1]))),G&&A%8===0&&this.add("reflector",Ht(S[0]+T[A][0]*.24,.62,S[1]+T[A][1]*.24,Math.atan2(-T[A][0],-T[A][1]))),H){let ct=st(S,T[A],[.5,.05]),ht=st(w,T[A+1],[.5,.05]),zt=st(w,T[A+1],[1.4,-5]),Kt=st(S,T[A],[1.4,-5]);(this.skirt??=[]).push(...ct,...ht,...zt,...ct,...zt,...Kt)}}}let v=new Map;for(let M=0;M<l.length;M+=9){let b=Math.floor((l[M]+Gt)/150)*99+Math.floor((l[M+2]+Gt)/150);v.has(b)||v.set(b,[]),v.get(b).push(M)}for(let M of v.values()){let b=new he;for(let[A,S]of[["position",l],["normal",c],["color",h],["aMat",u]]){let w=new Float32Array(M.length*9);M.forEach((R,N)=>{for(let U=0;U<9;U++)w[N*9+U]=S[R+U]}),b.setAttribute(A,new we(w,3))}let T=new re(b,tn);T.castShadow=T.receiveShadow=!0,b.computeBoundingSphere(),T.boundingSphere=b.boundingSphere,T.layers.set(cr),this.cells.push([T,460]),this.g.add(T)}if(this.skirt){let M=new he;M.setAttribute("position",new kt(this.skirt,3)),M.computeVertexNormals();let b=new re(M,Rn(new an({color:2763312,side:Oe,roughness:.9}),{key:"skirt"}));b.layers.set(mn),this.g.add(b)}}signMesh(){let t=px(),e=new Je(1,1,1),n=Rn(new an({color:1118486,roughness:.35,metalness:.2}),{key:"sign",uniforms:{uAtlas:{value:t}},vpars:"attribute vec4 iUV;attribute vec2 iK;varying vec2 vS,vK;varying float vF;",vert:"vS=iUV.xy+uv*iUV.zw;vK=iK;vF=step(.5,abs(normal.z));",pars:"uniform sampler2D uAtlas;varying vec2 vS,vK;varying float vF;",emis:"float fl=1.;if(vK.y>.5){float q=floor(uTime*13.);fl=mix(1.,.12,step(.72,h11(q+vS.x*91.))*step(.5,h11(floor(uTime*.7)+vS.x*7.)));}totalEmissiveRadiance+=texture2D(uAtlas,vS).rgb*vK.x*vF*fl*1.15;"});this.inst(e,n,this.signs,{attrs:[["iUV",4],["iK",2]],recv:!1});let i=document.createElement("canvas");i.width=1024,i.height=256;let r=i.getContext("2d"),a='"Yu Gothic","Noto Sans CJK JP","MS Gothic",sans-serif';[["湾岸線","Bayshore","都心 →","Central"],["首都高速","Highway","← 夜走","Neon Alley"]].forEach(([l,c,h,u],f)=>{let d=f*512;r.fillStyle="#0c4a33",r.fillRect(d,0,512,256),r.strokeStyle="#e9efe9",r.lineWidth=6,r.strokeRect(d+10,10,492,236),r.fillStyle="#f3f6f1",r.textBaseline="middle",r.font=`800 74px ${a}`,r.fillText(l,d+34,82),r.font=`600 40px ${a}`,r.fillText(c,d+36,164),r.font=`800 54px ${a}`,r.fillText(h,d+300,86),r.font=`600 32px ${a}`,r.fillText(u,d+302,162)});let o=new Mi(i);o.colorSpace=Ve,o.anisotropy=8;for(let l of[0,1]){let c=new dn(8.4,3.4),h=c.attributes.uv;for(let f=0;f<4;f++)h.setX(f,h.getX(f)*.5+l*.5);let u=(this.rs||[]).filter(f=>f[4]===l).map(f=>[Ht(f[0],f[1],f[2],f[3])]);u.length&&this.inst(Nt([D(B(8.5,3.5,.1,0,0,-.08),"#55585f",.6,.5)]),tn,u),u.length&&this.inst(c,Rn(new an({map:o,emissiveMap:o,emissive:16777215,emissiveIntensity:.38,roughness:.5}),{key:"rs"}),u)}}emit(){let t="#24232a",e={},n=(h,u)=>Nt([D(oe(.09,.14,8.4,8,0,4.2,0),"#3d3f47",.6,.5),D(oe(.24,.28,.5,8,0,.25,0),"#2c2d33",.4,.6),D(B(.09,.09,2.7,0,8.45,1.25,0,-.09),"#3d3f47",.6,.5),D(B(.36,.13,.95,0,8.6,2.65),"#33353c",.5,.5),D(B(.28,.04,.8,0,8.52,2.65),h,0,.5,u)]);e.lamp=[n("#ffb066",26),{shadow:!0}],e.lampCool=[n("#d5e4ff",16),{shadow:!0}],e.pole=[Nt([D(oe(.13,.19,9.4,8,0,4.7,0),"#5d5a58",0,.9),D(B(1.7,.1,.1,0,8.6,.05),"#46444a",.4,.6),D(B(1.2,.1,.1,0,7.2,.05),"#46444a",.4,.6),D(oe(.27,.27,.85,10,.42,6.6,.1),"#8b8c90",.5,.5),D(B(.5,.72,.3,-.05,2.2,.28),"#77787c",.3,.6),D(oe(.05,.07,.14,6,.7,8.7,.05),"#c8c8c8",0,.3),D(oe(.05,.07,.14,6,-.7,8.7,.05),"#c8c8c8",0,.3),D(B(.3,1.6,.02,0,1.7,.17),"#d8a11a",0,.7)]),{shadow:!0,far:330}],e.traffic=[Nt([D(oe(.08,.12,6,8,0,3,0),"#8b8d92",.5,.5),D(B(4.6,.09,.09,-2.2,5.8,0),"#8b8d92",.5,.5),D(B(1.3,.42,.26,-4,5.6,0),"#1c1d20",.3,.5),...[-4.4,-4,-3.6].flatMap((h,u)=>[1,-1].map(f=>D(new Fe(.14,.14,.05,14).rotateX(Math.PI/2).translate(h,5.6,.15*f),["#1fe0a0","#4a3208","#470a10"][u],0,.4,u===0?7:.4)))]),{shadow:!0}],e.gantry=[Nt([...[-14.3,14.3].map(h=>D(oe(.2,.26,8.9,10,h,4.45,0),"#6d7078",.6,.5)),...[8.7,7.7].map(h=>D(B(28.8,.16,.16,0,h,0),"#6d7078",.6,.5)),...Array.from({length:14},(h,u)=>D(B(.08,1.35,.08,-13+u*2,8.2,0,0,0,(u%2?1:-1)*.8),"#6d7078",.6,.5))]),{shadow:!0}],e.tower=[Nt([...[-14.6,14.6].flatMap(h=>[D(B(2,48,2.6,h,23,0),"#8d8790",.2,.6),D(B(.16,44,.16,h+1.05,23,1.35),"#ff2d55",0,.5,9),D(B(.16,44,.16,h-1.05,23,-1.35),"#ff2d55",0,.5,9),D(B(3.4,1.6,4,h,.2,0),"#5e5a62",0,.8)]),...[17,33,46].map(h=>D(B(29,2.1,1.9,0,h,0),"#8d8790",.2,.6)),D(B(27,.14,.14,0,15.9,1),"#ff2d55",0,.5,8)]),{}],e.hanger=[Nt([D(oe(.05,.05,1,4,0,.5,0),"#6f6a72",.5,.5)]),{far:420}],e.bulb=[Nt([D(new Jr(.2),"#ffd9a8",0,.5,16)]),{}],e.slab=[Nt([D(B(1,1,1),"#7a757c",0,.86,.02)]),{shadow:!1}],e.column=[Nt([D(B(.86,4.4,.86,0,2.2,0),"#6e6b70",0,.8),D(B(.9,.5,.9,0,.55,0),"#d99a17",0,.6),D(B(.9,.22,.9,0,1.05,0),"#1b1a1d",0,.6),D(B(.9,.3,.9,0,1.75,0),"#6d1028",0,.6,.4)]),{shadow:!0}],e.column2=[Nt([D(B(.7,3.4,.7,0,1.7,0),"#5f5c62",0,.85)]),{}];let i=(h,u,f=4.2)=>[Nt([D(B(.16,.07,f),h,0,.5,u),D(B(.34,.06,f+.2,0,.06,0),"#2a2a30",.3,.6)]),{}];e.tubeWarm=i("#ffa050",18),e.tubeCool=i("#dbe8ff",11,5),e.tubeRed=i("#ff2145",9),e.jetfan=[Nt([D(new Fe(.62,.62,4,16,1,!0).rotateX(Math.PI/2).translate(-1.4,0,0),"#80838a",.7,.4),D(new Fe(.62,.62,4,16,1,!0).rotateX(Math.PI/2).translate(1.4,0,0),"#80838a",.7,.4)]),{}],e.canopy=[Nt([D(B(32,.9,18,0,5.5,0),"#c9c4bd",.1,.5),...[[32.2,.14,0,9.06],[32.2,.14,0,-9.06],[.14,18.2,16.06,0],[.14,18.2,-16.06,0]].map(([h,u,f,d])=>D(B(h,.12,u,f,5.08,d),"#ff6a2a",0,.5,5)),...[-10,-3.4,3.4,10].flatMap(h=>[-5,0,5].map(u=>D(B(2.4,.05,.9,h,5.01,u),"#f2f6ff",0,.4,9))),...[[-13,-5],[13,-5],[-13,5],[13,5]].map(([h,u])=>D(B(.6,5.1,.6,h,2.55,u),"#d8d4cc",.2,.4)),...[-8,0,8].map(h=>D(B(3.4,.2,1.3,h,.1,0),"#8b8890",0,.8))]),{shadow:!0}],e.pump=[Nt([...[-.62,.62].flatMap(h=>[D(B(.78,1.75,.56,h,1.07,0),"#e2ded6",.1,.35),D(B(.8,.3,.58,h,1.78,0),"#8a1430",.1,.4,.5),D(B(.5,.3,.02,h,1.4,.29),"#9fe3ff",0,.3,2.4),D(B(.5,.3,.02,h,1.4,-.29),"#9fe3ff",0,.3,2.4),D(oe(.03,.03,1,6,h+.44,1.1,.1),"#111",0,.6)])]),{shadow:!0}],e.mast=[Nt([D(oe(.18,.3,15,10,0,7.5,0),"#5d6068",.6,.5),D(B(3.6,.14,.4,0,14.9,0),"#3b3d44",.5,.5),...[-1.4,-.5,.5,1.4].flatMap(h=>[.32,-.32].map(u=>D(B(.62,.42,.1,h,14.6,u,0,u>0?.5:-.5),"#fff0d8",0,.4,22)))]),{shadow:!0}];let r=(h,u=0,f=0)=>D(new Dn(.3,.13,5,9).rotateX(Math.PI/2).translate(u,h,f),"#17171a",0,.85);e.tyres=[Nt([...[0,1,2,3].flatMap(h=>[0,1,2,3,4,5].map(u=>r(.13+h*.25,Math.cos(u/6*qi)*.95,Math.sin(u/6*qi)*.95))),D(oe(.05,.05,3.4,8,0,1.7,0),"#ddd",.4,.4),D(B(1.3,.7,.03,.7,3,0),"#d2183f",0,.6,1.2)]),{shadow:!0}],e.tyrewall=[Nt([0,1,2].flatMap(h=>[-1.6,-.95,-.3,.35,1,1.65].map(u=>r(.13+h*.25,u)))),{shadow:!0,far:220}],e.building=null,Object.assign(e,this.extra),e.roofbox=[Nt([D(B(3.4,2.4,3,0,1.2,0),"#3b3a42",0,.9),D(B(.9,1.7,.05,.6,.95,1.53),"#22232a",.3,.6),D(B(3.6,.15,3.2,0,2.45,0),"#2b2a31",0,.9)]),{far:520}],e.ac=[Nt([D(B(1.5,1.1,1,0,.7,0),"#8a8c92",.4,.6),D(oe(.42,.42,.05,14,0,1.28,0),"#1f2025",.3,.6),D(B(1.5,1.1,1,1.8,.7,0),"#7c7e84",.4,.6),D(oe(.42,.42,.05,14,1.8,1.28,0),"#1f2025",.3,.6)]),{far:360}],e.tank=[Nt([D(oe(1.25,1.25,2,14,0,2.4,0),"#77716c",0,.8),D(new Bi(1.35,.6,14).translate(0,3.7,0),"#514d4a",0,.8),...[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].map(([h,u])=>D(B(.12,1.5,.12,h,.75,u),"#333",.4,.6))]),{far:420}],e.antenna=[Nt([D(oe(.05,.16,10,6,0,5,0),"#6c6f77",.6,.5),D(B(1.6,.06,.06,0,6,0),"#6c6f77",.6,.5),D(B(.06,.06,1.2,0,7.4,0),"#6c6f77",.6,.5)]),{far:600}],e.acwall=[Nt([D(B(.8,.56,.32),"#b3b0aa",.1,.7),D(new Fe(.22,.22,.03,12).rotateX(Math.PI/2).translate(-.12,0,.17),"#2c2c30",.3,.6)]),{far:150}],e.vending=[Nt([D(B(1.05,1.85,.72,0,.95,0),"#b9172f",.2,.35),D(B(.86,1.02,.03,0,1.26,.37),"#eaf4ff",0,.3,2.6),...[0,1,2].flatMap(h=>[-.3,-.1,.1,.3].map((u,f)=>D(oe(.055,.055,.2,7,u,.92+h*.32,.385),["#d5203e","#1f64d2","#19a35b","#f0a020"][(f+h)%4],.3,.3,.5))),D(B(.6,.16,.03,0,.36,.37),"#111",0,.5)]),{far:220,shadow:!0}],e.lantern=[Nt([D(new Hn(.24,12,10).scale(1,1.25,1),"#ff3326",0,.6,2.6),D(oe(.13,.13,.06,10,0,.3,0),"#111",0,.5),D(oe(.13,.13,.06,10,0,-.3,0),"#111",0,.5)]),{far:200}],e.awning=[Nt([D(B(1,.07,1.5,0,0,.72,0,.3),"#5a1226",0,.85),D(B(1,.26,.04,0,-.32,1.42),"#c8bfae",0,.85)]),{far:260}],e.cornice=[Nt([D(B(1,.34,1,0,0,0),"#6a6366",0,.8),D(B(.985,.5,.985,0,.3,0),"#4c474b",0,.85)]),{far:420,refl:!1}],e.ledge=[Nt([D(B(1,.24,1),"#8a8284",0,.75)]),{far:300}],e.balcony=[Nt([D(B(1,.16,1.05,0,0,.5),"#8c8584",0,.8),D(B(1,.05,.05,0,1.02,1),"#b9bcc4",.8,.35),D(B(1,.86,.03,0,.55,1),"#39424e",.2,.12,.02),...[-.5,-.25,0,.25,.5].map(h=>D(B(.004,1.05,.05,h*.995,.5,1),"#b9bcc4",.8,.35)),...[-.497,.497].map(h=>D(B(.006,1,1,h,.5,.5),"#6a6464",0,.8))]),{far:260}],e.bin=[Nt([D(B(.55,.95,.5,0,.5,0),"#2e4a46",.1,.6),D(B(.6,.08,.55,0,1,0),"#1d1f22",.1,.6)]),{far:120}];let a=Nt([D(B(.42,.04,.42,0,.02,0),"#1a1a1d",0,.8),D(new Bi(.16,.68,14).translate(0,.37,0),"#ff4a17",0,.6,.12),D(oe(.088,.112,.11,14,0,.36,0),"#f4f4f4",0,.4,.35)]);e.coneS=[a,{far:160,shadow:!0}],this.coneGeo=a,e.box3=[Nt([D(B(.9,1.25,.42,0,.63,0),"#74787a",.3,.6),D(B(.7,.9,.02,0,.7,.22),"#5e6264",.3,.6)]),{far:150}],e.bikerack=[Nt([-.6,0,.6].flatMap(h=>[D(new Dn(.35,.03,6,14,Math.PI).translate(h,.4,0),"#9a9da3",.8,.35)])),{far:120}],e.post=[Nt([D(B(.12,.86,.1,0,.43,0),"#85888f",.8,.45)]),{far:190}],e.reflector=[Nt([D(B(.12,.12,.04),"#ffb347",0,.3,3.2)]),{far:260}],e.frame=[Nt([D(B(1,.12,.12,0,.5,0),"#2b2b31",.4,.6),...[-.42,-.14,.14,.42].map(h=>D(B(.018,3,.16,h,1.4,.1),"#2b2b31",.4,.6))]),{far:400}],e.mastTower=[Nt([...[0,1,2,3].flatMap(h=>{let u=h*Math.PI/2+Math.PI/4;return[0,1,2,3,4,5,6,7].map(f=>{let d=7*(1-f/9)**1.35,g=7*(1-(f+1)/9)**1.35,x=f*11,m=(f+1)*11,p=new I(Math.cos(u)*d,x,Math.sin(u)*d),_=new I(Math.cos(u)*g,m,Math.sin(u)*g),y=p.distanceTo(_),v=new Je(.42,y,.42).applyQuaternion(new sn().setFromUnitVectors(new I(0,1,0),_.clone().sub(p).normalize())).translate(...p.add(_).multiplyScalar(.5).toArray());return D(v,f%2?"#a8182f":"#d5cfc8",.2,.6,f%2?.5:.3)})}),...[1,2,3,4,5,6,7].flatMap(h=>{let u=7*(1-h/9)**1.35;return[D(B(u*1.5,.25,u*1.5,0,h*11,0),"#ff5a30",0,.6,1.6)]}),D(oe(.15,.3,20,8,0,98,0),"#ddd",.3,.5,.4)]),{}];for(let[h,u]of Object.entries(e))u&&this.items[h]&&(mx.has(h)||(u[1].refl=u[1].far&&u[1].far<250?!1:u[1].refl??2),1)&&this.inst(u[0],tn,this.items[h].map(f=>[f[0]]),u[1]);let o=new Fi({color:16777215});o.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aCol;varying vec3 vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=aCol;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb*=vC;")},this.inst(new Je(.07,1,.07).translate(0,.5,0),o,this.items.neonV,{attrs:[["aCol",3]]});let l=new Ce({transparent:!0,depthWrite:!1,blending:Wn,side:Oe,vertexShader:"attribute vec3 aCol;varying vec3 vC,vN,vV;varying float vY;void main(){vC=aCol;vY=position.y/8.4;vec4 w=instanceMatrix*vec4(position,1.);vN=mat3(instanceMatrix)*normal;vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 vC,vN,vV;varying float vY;void main(){float d=length(vV);float f=abs(dot(normalize(vN),normalize(vec3(vV.x,0.,vV.z))));gl_FragColor=vec4(vC*pow(f,2.2)*pow(clamp(vY,0.,1.),1.7)*.11*smoothstep(3.,14.,d)*smoothstep(240.,90.,d),1.);}"});this.inst(new Fe(.25,4.4,8.4,20,1,!0).translate(0,4.2,0),l,this.items.cone,{attrs:[["aCol",3]],refl:!1,far:260});let c=this.beaconMat=new Fi({color:16719920});this.inst(new Hn(.38,8,6),c,this.items.beacon,{}),Ef(this),this.buildingMesh()}buildingMesh(){let t=new Je(1,1,1).translate(0,.5,0),e=Rn(new an({color:16777215,roughness:.8}),{key:"bld",vpars:"attribute vec4 iDim,iSty;attribute vec3 iCol;flat varying vec4 vD,vT;flat varying vec3 vNe;varying vec3 vLP,vLN,vVl;",vert:"vD=iDim;vT=iSty;vNe=iCol;vLP=position*iDim.xyz;vLN=normal;",vertEnd:`
{vec3 d=vWP-cameraPosition;vVl=vec3(dot(normalize(instanceMatrix[0].xyz),d),dot(normalize(instanceMatrix[1].xyz),d),dot(normalize(instanceMatrix[2].xyz),d));}`,pars:wf,color:"facade(diffuseColor.rgb);",rough:"roughnessFactor=gR;",emis:"totalEmissiveRadiance+=gEm;",after:"if(gGl>.01){vec3 V=normalize(cameraPosition-vWP),N=inverseTransformDirection(normal,viewMatrix);float f=.04+.96*pow(1.-saturate(dot(N,V)),5.);reflectedLight.indirectSpecular+=(envS(reflect(-V,N),2.5)*.8+vec3(.012,.014,.024))*f*gGl;}"});this.inst(t,e,this.items.building,{attrs:[["iDim",4],["iSty",4],["iCol",3]],recv:!1})}lightmap(){let t=new Mi(this.lc);t.colorSpace=Ve,t.flipY=!1,t.generateMipmaps=!0,t.minFilter=vn,t.magFilter=Ke,ae.uLight.value=t;let e=new Float32Array(me*me*2);for(let r=0;r<me;r++)for(let a=0;a<me;a++){let o=r*me+a;e[o*2]=cn[o];let l=a-Gt,c=r-Gt,h=Xi(l,c);e[o*2+1]=Wi(l,c)?1:h==="speed"?-1:h==="forest"?-.6:0}let n=new Uint16Array(e.length);for(let r=0;r<e.length;r++)n[r]=Lr.toHalfFloat(e[r]);let i=new _i(n,me,me,aa,Nn);i.minFilter=i.magFilter=Ke,i.needsUpdate=!0,ae.uSdf.value=i}groundMat(t){return Rn(new an({color:16777215,roughness:.6,...t?{transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexColors:!0}:{}}),{key:t?"gmark":"ground",uniforms:{},vpars:"uniform mat4 uReflM;varying vec4 vRP;",vertEnd:`
vRP=uReflM*vec4(vWP,1.);`,pars:`varying vec4 vRP;float gGs,gPud,gRough,gWat,gSd;vec3 gNw;
      void surf(inout vec3 alb,inout float al){vec2 p=vWP.xz;vec2 sd=texture2D(uSdf,(p+${Gt.toFixed(1)}+.5)/${me.toFixed(1)}).rg;gSd=sd.x;gGs=0.;float d=sd.x;
        vec4 n1=texture2D(uNoise,p*.23),n2=texture2D(uNoise,p*.031),n3=texture2D(uNoise,p*.0083+.37),n4=texture2D(uNoise,p*.011+.7);float dc=length(cameraPosition-vWP);
        gWat=${t?"0.":"step(.5,sd.y)*step(1.35,d)"};
        float low=n2.b*.55+n3.b*.65;float edge=smoothstep(-2.6,-.2,d)*.22;
        gPud=smoothstep(.6,.82,low+edge)*uWet;vec3 nm=texture2D(uNrm,p*.23).xyz*2.-1.;vec3 nl=texture2D(uNrm,p*.05).xyz*2.-1.;
        vec2 q=mix(nm.xy*.16+nl.xy*.05,nl.xy*.012+vec2(sin(p.x*2.1+uTime*1.3),cos(p.y*1.9+uTime*1.1))*.0025,gPud)*smoothstep(110.,12.,dc);
        ${t?"float wear=smoothstep(.18,.5,n1.g*.6+n2.g*.55);al*=wear*.92*(1.-.5*gPud);gRough=mix(.34,.08,gPud);":`if(d<0.){vec3 as=vec3(.078,.078,.086)*(.6+.75*n1.r)*(.72+.5*n2.g)*(.85+.4*n4.b);as=mix(as,as*.35,texture2D(uNoise,p*.019).a*.3);as*=1.-.3*smoothstep(.25,.0,abs(fract(n4.b*3.)-.5));alb=as*mix(1.,.5,gPud);gRough=mix(mix(.55,.36,uWet),.03,gPud);
           float ln=smoothstep(.1,.06,abs(d+.75))*smoothstep(.15,.45,n1.g*.6+n2.g*.6);alb=mix(alb,vec3(.42,.41,.38),ln*.9*(1.-.4*gPud));
         }else{vec2 t=p/.6;vec2 f=abs(fract(t)-.5);float g=smoothstep(.5,.46,max(f.x,f.y));alb=vec3(.13,.125,.13)*(.55+.45*g)*(.7+.5*h21(floor(t)))*(.75+.45*n2.g);alb=mix(alb,vec3(.05),smoothstep(3.6,3.7,d));gRough=mix(.55,.1,gPud);
           if(d<.35)alb=vec3(.13);float gs=smoothstep(-.1,-.5,sd.y)*smoothstep(.9,1.6,d);gGs=gs;alb=mix(alb,vec3(.03,.062,.022)*(.45+.9*n1.r)*(.6+.8*n2.g),gs);gRough=mix(gRough,.9,gs);gPud*=1.-gs;}
         if(gWat>.5){alb=vec3(.004,.007,.012);gRough=.05;gPud=1.;vec2 w=texture2D(uNrm,p*.012+uTime*vec2(.006,.004)).xy+texture2D(uNrm,p*.027-uTime*vec2(.005,.007)).xy-1.;q=w*.22*smoothstep(420.,20.,dc)+w*.03;}`}
        gNw=normalize(vec3(q.x,1.,q.y));}`,color:"surf(diffuseColor.rgb,diffuseColor.a);",rough:"roughnessFactor=gRough;",normal:"normal=normalize((viewMatrix*vec4(gNw,0.)).xyz);",light:"cl*=mix(.3,1.,keyShadow());cl*=1.-.4*gPud;",after:`{vec3 V=normalize(cameraPosition-vWP);float nv=saturate(dot(vec3(gNw.x*.5,gNw.y,gNw.z*.5),V));float f=.025+.975*pow(1.-nv,4.6);float dc=length(cameraPosition-vWP);
        vec3 rf=vec3(0.);if(uReflOn>.5){vec2 uv=vRP.xy/vRP.w+gNw.xz*vec2(.55,.9)*(gWat>.5?1.4:1.);float l=gRough*6.2;float sp=gRough*.075+.0015;
          for(int i=0;i<5;i++){float k=float(i)-2.;vec2 o=vec2(k*.0012*gRough*8.,k*sp);rf+=min(textureLod(uRefl,uv+o,l*.72).rgb,vec3(18.))*(1.-abs(k)*.22);}rf/=3.68;}
        else rf=cityLight(vWP,vec3(0.,1.,0.))*.12;
        float amt=mix(.55,1.2,gPud)*uWet*(1.-.94*gGs);reflectedLight.indirectSpecular+=rf*f*amt*2.1;}`})}ground(){let t=new dn(3e3,3e3,1,1).rotateX(-Math.PI/2),e=this.groundMesh=new re(t,this.groundMat(!1));e.receiveShadow=!0,this.scene.add(e),this.markMat=this.groundMat(!0)}markings(){let t=[],e=[],n=[.62,.6,.56],i=[.62,.36,.05],r=[.5,.03,.07],a=(g,x,m,p,_)=>{for(let y of[g,x,m,g,m,p])t.push(y[0],.012,y[1]),e.push(..._)},o=(g,x,m,p,_,y)=>{let v=Math.hypot(m,p)||1,M=p/v*_/2,b=-m/v*_/2;a([g+M,x+b],[g+m+M,x+p+b],[g+m-M,x+p-b],[g-M,x-b],y)},l=(g,x,m)=>Qe.some(p=>p.id!==m&&p.line.some((_,y)=>y%2===0&&(_[0]-g)**2+(_[1]-x)**2<(p.hw+1.5)**2))||Kn.some(p=>Math.abs(p.x-g)<p.hx+2&&Math.abs(p.z-x)<p.hz+2);for(let g of Qe){let x=g.line,m=x.length,p=g.id==="highway"?[[-6.2,3],[6.2,3],[-.16,0,1],[.16,0,1]]:g.id==="neon"?[]:[[0,2,1]];for(let _=0;_<(g.closed?m:m-1);_++){let y=x[_],v=x[(_+1)%m],M=Math.hypot(v[0]-y[0],v[1]-y[1]),b=(v[1]-y[1])/M,T=-(v[0]-y[0])/M;if(!(g.id!=="highway"&&l(y[0],y[1],g.id))){for(let[A,S,w]of p)S&&_%(S+1)>=S-1&&S>1||o(y[0]+b*A,y[1]+T*A,v[0]-y[0],v[1]-y[1],.14,w?i:n);if(g.id==="highway"&&_%70===35)for(let A of[-3,-9.2,3,9.2]){let S=A>0?1:-1,w=(R,N)=>[y[0]+b*(A+R)+T*-N*S,y[1]+T*(A+R)+b*N*S];a(w(-.09,-1.8),w(.09,-1.8),w(.09,.8),w(-.09,.8),n),a(w(-.42,.7),w(.42,.7),w(0,2.2),w(0,2.2),n)}}}}for(let[g,x]of[["neon",10],["neon",95],["neon",132],["neon",215],["avenue",52],["avenue",88],["avenue",135],["southmid",28],["southeast",26],["southwest",30],["gas",40],["gas",110]]){let m=Xe(g).line,p=m[x],_=m[x+1];if(!p||!_)continue;let y=Math.hypot(_[0]-p[0],_[1]-p[1]),v=(_[0]-p[0])/y,M=(_[1]-p[1])/y,b=Xe(g).hw-1.2;for(let T=-b;T<b;T+=.95)o(p[0]+M*T,p[1]-v*T,v*3.2,M*3.2,.46,n)}let c=Kn[1];for(let g of[-1,1])for(let x=c.x-c.hx+7;x<c.x+c.hx-6;x+=2.9)o(x,c.z+g*(c.hz-6.4),0,g*5.4,.12,n);for(let g of[-17,17])for(let x=c.x-c.hx+20;x<c.x-14;x+=2.9)o(x,c.z+g-5,0,10,.12,n);for(let g of[-17,17])o(c.x-c.hx+20,c.z+g,37,0,.12,n);let h=Kn[0],u=(g,x,m,p,_=.2)=>{for(let y=0;y<64;y++){let v=y/64*qi,M=(y+1)/64*qi;_<.3&&y%2||o(g+Math.cos(v)*m,x+Math.sin(v)*m,(Math.cos(M)-Math.cos(v))*m,(Math.sin(M)-Math.sin(v))*m,_,p)}};for(let[g,x]of[[h.x-30,h.z-4],[h.x+30,h.z+4]])u(g,x,6.6,r,.5),u(g,x,16,n),u(g,x,22,i);for(let g of["speedway","pass"]){let x=Xe(g),m=x.line,p=m.length;for(let _=2;_<p-3;_++){let y=m[_],v=m[_+1],M=m[Math.min(p-1,_+4)],b=m[Math.max(0,_-3)],T=Math.atan2(v[0]-b[0],v[1]-b[1]),A=Math.atan2(M[0]-v[0],M[1]-v[1]),S=Math.atan2(Math.sin(A-T),Math.cos(A-T));if(Math.abs(S)<.09)continue;let w=Math.hypot(v[0]-y[0],v[1]-y[1]),R=(v[1]-y[1])/w,N=-(v[0]-y[0])/w;for(let U of[1,-1])o(y[0]+R*U*(x.hw-.55),y[1]+N*U*(x.hw-.55),v[0]-y[0],v[1]-y[1],.8,_%2?[.62,.05,.07]:n)}}for(let g of Si){let x=g.line[4],m=g.tan[4],p=0;for(;Bt(x[0]+m[1]*p,x[1]-m[0]*p)<-.6&&p<14;)p+=.5;let _=0;for(;Bt(x[0]-m[1]*_,x[1]+m[0]*_)<-.6&&_<14;)_+=.5;for(let y=-_;y<p-.5;y+=.7)for(let v=0;v<3;v++)(Math.round((y+_)/.7)+v)%2&&o(x[0]+m[1]*(y+.35)+m[0]*v*.7,x[1]-m[0]*(y+.35)+m[1]*v*.7,m[0]*.7,m[1]*.7,.7,n)}let f=new he;f.setAttribute("position",new kt(t,3)),f.setAttribute("color",new kt(e,3)),f.setAttribute("normal",new kt(new Float32Array(t.length).map((g,x)=>x%3===1?1:0),3));let d=new re(f,this.markMat);d.receiveShadow=!0,d.renderOrder=1,d.layers.set(mn),this.scene.add(d)}sky(){let t=new Ce({side:je,depthWrite:!1,uniforms:{uNoise:ae.uNoise,uTime:ae.uTime},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform sampler2D uNoise;uniform float uTime;void main(){vec3 v=normalize(d);float h=max(v.y,0.);vec3 c=mix(vec3(.085,.05,.085),vec3(.012,.017,.045),smoothstep(0.,.5,h));c+=vec3(.12,.05,.035)*exp(-h*8.);vec3 mo=normalize(vec3(-.42,.36,-.62));float md=dot(v,mo);c+=vec3(.9,.92,1.)*smoothstep(.99955,.9997,md)*1.6*(.8+.3*texture2D(uNoise,v.xy*3.).g)+vec3(.05,.06,.1)*pow(max(md,0.),220.);
      vec2 u=v.xz/(h+.16);float n=texture2D(uNoise,u*.045+uTime*.0006).b*.6+texture2D(uNoise,u*.13-uTime*.0009).b*.4;float cl=smoothstep(.42,.8,n)*smoothstep(.02,.2,h);c=mix(c,vec3(.085,.06,.09)*(.5+n),cl*.7);
      vec3 q=floor(v*260.);float s=fract(sin(dot(q,vec3(12.98,78.23,37.7)))*43758.5);c+=vec3(.7,.8,1.)*step(.9993,s)*(1.-cl)*smoothstep(.15,.4,h)*.5;gl_FragColor=vec4(c,1.);}`}),e=new re(new Hn(1e3,32,16),t);e.frustumCulled=!1,e.renderOrder=-5,this.scene.add(e)}update(t,e,n=1){for(let[a,o]of this.cells){let l=a.boundingSphere;a.visible=Math.hypot(l.center.x-t.x,l.center.z-t.z)-l.radius<o*n}for(let a of this.trains)a.m.position.x=a.s*(((e*26+(a.s>0?0:700))%2100+2100)%2100-1050);let i=Xi(t.x,t.z);this.petals.geometry.instanceCount=i==="forest"?260:i==="port"?0:90;let r=.5+.5*Math.sin(e*2.4);this.beaconMat.color.setRGB(.4+9*r*r,.1*r,.2*r)}nearestLamp(t,e,n){let i=null,r=1e9;for(let a of this.lampPos){let o=(a[0]-t)**2+(a[1]-e)**2;o<r&&(r=o,i=a)}return n.x=i[0],n.z=i[1],Math.sqrt(r)}}});var Pf={};Ei(Pf,{Effects:()=>ih});var ih,If=Ne(()=>{Gi();Ms();zn();ln();ih=class{constructor(t,e){this.scene=t,this.smoke(420),this.skids(2600),this.spark(160),this.flames(),this.coneSet(e),this.chev=null}smoke(t){let e=new us,n=new dn(1,1);e.index=n.index,e.setAttribute("position",n.attributes.position),this.sA=new Tn(new Float32Array(t*4),4),this.sB=new Tn(new Float32Array(t*4),4),this.sA.setUsage(er),this.sB.setUsage(er),e.setAttribute("a",this.sA),e.setAttribute("b",this.sB),e.instanceCount=t;let i=new Ce({transparent:!0,depthWrite:!1,uniforms:{uLight:ae.uLight,uNoise:ae.uNoise,tail:{value:new xe}},vertexShader:`attribute vec4 a,b;varying vec2 u;varying vec3 L;varying float al,sd;uniform sampler2D uLight;uniform vec4 tail;void main(){u=position.xy*2.;al=b.x;sd=b.z;float c=cos(b.y),s=sin(b.y);vec2 q=mat2(c,s,-s,c)*position.xy*a.w;vec4 v=viewMatrix*vec4(a.xyz,1.);v.xy+=q;al*=smoothstep(2.2,8.5,-v.z);gl_Position=projectionMatrix*v;
      vec3 l=textureLod(uLight,a.xz/${(Gt*2).toFixed(1)}+.5,1.5).rgb;float td=distance(a.xyz,tail.xyz);L=l*1.7+vec3(.24,.245,.27)+vec3(.42,.05,.06)*tail.w*exp(-td*td*.12);}`,fragmentShader:"varying vec2 u;varying vec3 L;varying float al,sd;uniform sampler2D uNoise;void main(){float r=length(u);if(r>1.)discard;float n=texture2D(uNoise,u*.11+sd).b*.65+texture2D(uNoise,u*.27+sd*1.7).g*.45;float n2=texture2D(uNoise,u*.55+sd*2.3).g;n=n*.8+n2*.25;float a=smoothstep(1.,.1,r+(.55-n)*.75);a*=a*al;vec3 N=normalize(vec3(u+(n-.5)*.9,sqrt(max(1.-r*r,.02))));float l=.5+.5*dot(N,normalize(vec3(.25,.85,.45)));vec3 c=L*(.5+.75*l)*(.72+.42*n);gl_FragColor=vec4(c,a);}"}),r=this.sm=new re(e,i);r.frustumCulled=!1,r.renderOrder=8,r.layers.set(mn),this.scene.add(r),this.p=Array.from({length:t},()=>({l:0})),this.pi=0,this.max=t,this.acc=0}puff(t,e,n,i,r,a,o=1){let l=this.p[this.pi];this.pi=(this.pi+1)%this.max,Object.assign(l,{x:t,y:e,z:n,vx:i+(Math.random()-.5)*1.4,vy:.35+Math.random()*.7,vz:r+(Math.random()-.5)*1.4,l:1,d:1/(1.6+Math.random()*1.9),s:.5+Math.random()*.35,g:(2.3+Math.random()*1.9)*o,k:a,r:Math.random()*6,w:(Math.random()-.5)*1.1,q:Math.random()})}emitCar(t,e,n=0){let i=t.spec,r=Math.abs(t.vl-i.b*t.r),a=t.wheelspin*(t.speed<6?1:.55),o=xt((r-2.4)/7)+a*.8+(t.hand&&t.speed>4?.4:0)+(t.brake>.8&&t.speed>14?.12:0),l=xt(o,0,1.25);t._sm=(t._sm||0)+l*e*(n?22:66);let c=Math.sin(t.yaw),h=Math.cos(t.yaw),u=i.wid/2-.17,f=[1,-1].map(g=>[t.x-c*i.b+h*u*g,t.z-h*i.b-c*u*g]);for(;t._sm>1;){t._sm--;let g=f[Math.random()>.5?0:1];this.puff(g[0]+(Math.random()-.5)*.3,.22,g[1]+(Math.random()-.5)*.3,t.vx*.24-c*1.2*a,t.vz*.24-h*1.2*a,.36*Math.min(1,.35+l),.8+l*.5)}let d=l>.1&&t.speed>1.5;[0,1].forEach(g=>{let x="_t"+g;if(d){let m=t[x];m&&Math.hypot(m[0]-f[g][0],m[1]-f[g][1])>.28?(Math.hypot(m[0]-f[g][0],m[1]-f[g][1])<3&&this.mark(m,f[g],.13,xt(.25+l*.6,.2,.82),m[2]||0,t,g),t[x]=[f[g][0],f[g][1],xt(.25+l*.6,.2,.82)]):m||(t[x]=[f[g][0],f[g][1],0])}else t[x]=null})}skids(t){let e=new he;this.kp=new we(new Float32Array(t*12),3),this.ka=new we(new Float32Array(t*4),1);let n=new Uint32Array(t*6);for(let a=0;a<t;a++)n.set([a*4,a*4+1,a*4+2,a*4+1,a*4+3,a*4+2],a*6);e.setIndex(new we(n,1)),e.setAttribute("position",this.kp),e.setAttribute("al",this.ka),this.kp.setUsage(er),this.ka.setUsage(er);let i=new Ce({transparent:!0,depthWrite:!1,side:Oe,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{uNoise:ae.uNoise},vertexShader:"attribute float al;varying float a;varying vec2 p;void main(){a=al;p=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;varying vec2 p;uniform sampler2D uNoise;void main(){float n=texture2D(uNoise,p*.4).r;gl_FragColor=vec4(.004,.004,.005,a*(.55+.6*n));}"}),r=this.km=new re(e,i);r.frustumCulled=!1,r.renderOrder=2,r.layers.set(mn),this.scene.add(r),this.ki=0,this.kn=t}mark(t,e,n,i,r,a,o){let l=e[0]-t[0],c=e[1]-t[1],h=Math.hypot(l,c)||1,u=c/h*n,f=-l/h*n,d=this.ki;this.ki=(d+1)%this.kn;let g=a["_e"+o],x=g&&r?g:[t[0]+u,t[1]+f,t[0]-u,t[1]-f],m=[e[0]+u,e[1]+f,e[0]-u,e[1]-f];a["_e"+o]=m,this.kp.array.set([x[0],.016,x[1],x[2],.016,x[3],m[0],.016,m[1],m[2],.016,m[3]],d*12),this.ka.array.set([r,r,i,i],d*4),this.kp.needsUpdate=this.ka.needsUpdate=!0}spark(t){let e=new he;this.xp=new we(new Float32Array(t*6),3),this.xc=new we(new Float32Array(t*6),3),e.setAttribute("position",this.xp),e.setAttribute("color",this.xc);let n=new as(e,new zi({vertexColors:!0,blending:Wn,transparent:!0,depthWrite:!1}));n.frustumCulled=!1,n.renderOrder=9,this.scene.add(n),this.x=Array.from({length:t},()=>({l:0})),this.xi=0}sparks(t,e,n,i,r,a,o){for(let l=0;l<o;l++){let c=this.x[this.xi];this.xi=(this.xi+1)%this.x.length,Object.assign(c,{x:t,y:.3+Math.random()*.4,z:e,vx:r*.55+n*(1+Math.random()*4)+(Math.random()-.5)*4,vy:1+Math.random()*4,vz:a*.55+i*(1+Math.random()*4)+(Math.random()-.5)*4,l:.35+Math.random()*.5})}}flames(){let t=new Ce({transparent:!0,depthWrite:!1,blending:Wn,side:Oe,uniforms:{uTime:ae.uTime,k:{value:0},blue:{value:1}},vertexShader:"varying float y;varying vec3 n,v;uniform float k,uTime;void main(){vec3 p=position;y=-p.z;p.z*=k*(1.+.18*sin(uTime*90.));vec4 w=modelMatrix*vec4(p,1.);n=mat3(modelMatrix)*normal;v=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying float y;varying vec3 n,v;uniform float k,blue;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),1.5);vec3 c=mix(mix(vec3(9.,3.2,.6),vec3(2.4,4.6,11.),blue),vec3(8.,1.2,.5),smoothstep(.1,.9,y));gl_FragColor=vec4(c*f*pow(clamp(1.-y,0.,1.),1.6)*min(k*2.,1.),1.);}"});this.fm=t,this.fg=new $e;let e=new Fe(.055,.012,1,14,1,!0).rotateX(Math.PI/2).translate(0,0,-.5);this.fl=[0,1].map(()=>{let n=new re(e,t);return n.renderOrder=9,this.fg.add(n),n}),this.fk=0,this.pop=0}attach(t){let e=t.S.type,n=e===0?-2.42:e===2?-2.44:-2.27,i=[[[-.115,.49],[.115,.49]],[[.52,.32],[.52,.32]],[[-.58,.35],[.58,.35]],[[-.09,.36],[.09,.36]]][e];this.fl.forEach((r,a)=>r.position.set(i[a][0],i[a][1],n)),t.body.add(this.fg)}coneSet(t){this.cones=t.cones.map(n=>({x:n[0],z:n[1],hx:n[0],hz:n[1],y:0,a:0,ry:0,vx:0,vy:0,vz:0,w:0,on:0}));let e=this.cm=new Oi(t.coneGeo,tn,this.cones.length);e.castShadow=!0,e.frustumCulled=!1,this.scene.add(e),this.o=new Ue,this.placeCones(!0)}placeCones(t){this.cones.forEach((e,n)=>{t&&Object.assign(e,{x:e.hx,z:e.hz,y:0,a:0,vx:0,vy:0,vz:0,w:0,on:0}),this.o.position.set(e.x,e.y,e.z),this.o.rotation.set(e.a,e.ry,0,"YXZ"),this.o.updateMatrix(),this.cm.setMatrixAt(n,this.o.matrix)}),this.cm.instanceMatrix.needsUpdate=!0}coneHit(t,e){let n=Kn[0];this.cm.visible=!0;let i=!1,r=0,a=Math.abs(t.x-n.x)<90&&Math.abs(t.z-n.z)<75,o=Math.sin(t.yaw),l=Math.cos(t.yaw);for(let c of this.cones){if(a&&!c.on){let h=c.x-t.x,u=c.z-t.z,f=h*o+u*l,d=h*l-u*o;Math.abs(f)<t.spec.len/2+.15&&Math.abs(d)<t.spec.wid/2+.15&&t.speed>1&&(c.on=1,c.t=0,c.vx=t.vx*.8+(Math.random()-.5)*3,c.vz=t.vz*.8+(Math.random()-.5)*3,c.vy=1.5+t.speed*.12,c.w=4+Math.random()*8,c.ry=Math.atan2(t.vx,t.vz),r++)}c.on&&(i=!0,c.t+=e,c.vy-=9.8*e,c.x+=c.vx*e,c.z+=c.vz*e,c.y+=c.vy*e,c.a+=c.w*e,c.y<.12&&(c.y=.12,c.vy*=-.3,c.vx*=.9,c.vz*=.9,c.w*=.85,Math.hypot(c.vx,c.vz)<.6&&(c.w=0,c.a=Math.PI/2+.2)),c.t>14&&Object.assign(c,{x:c.hx,z:c.hz,y:0,a:0,on:0,ry:0}))}return i&&this.placeCones(!1),r}setLine(t){if(this.chev&&(this.scene.remove(this.chev),this.chev.geometry.dispose(),this.chev=null),!t)return;let e=t.line,n=e.length,i=3,r=Math.floor(n/i),a=new dn(2.6,4).rotateX(-Math.PI/2),o=new Float32Array(r),l=new Ce({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,blending:Wn,uniforms:{uTime:ae.uTime},vertexShader:"attribute float h;varying float H,D,I;varying vec2 u;void main(){H=h;u=uv*2.-1.;I=float(gl_InstanceID);vec4 w=instanceMatrix*vec4(position,1.);D=distance(cameraPosition,w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying float H,D,I;varying vec2 u;uniform float uTime;void main(){float y=u.y+abs(u.x)*.85-.05;float a=smoothstep(.27,.2,abs(y))*smoothstep(1.,.9,abs(u.x));vec3 c=mix(vec3(.75,.7,.62),vec3(1.6,.06,.12),H);a*=smoothstep(130.,50.,D)*smoothstep(7.,14.,D)*(.55+.45*sin(uTime*7.-I*.8));gl_FragColor=vec4(c*a*1.5,1.);}"}),c=new Oi(a,l,r),h=this.o;for(let u=0;u<r;u++){let f=u*i,d=t.tan[f],g=0;for(let x=0;x<9;x++)g=Math.max(g,Math.abs(t.curv[(f+x)%n]));o[u]=xt((g-.012)/.028),h.position.set(e[f][0],.03,e[f][1]),h.rotation.set(0,Math.atan2(d[0],d[1])+Math.PI,0),h.updateMatrix(),c.setMatrixAt(u,h.matrix)}a.setAttribute("h",new Tn(o,1)),c.frustumCulled=!1,c.renderOrder=6,c.layers.set(mn),this.scene.add(c),this.chev=c}clear(){for(let t of this.p)t.l=0;for(let t of this.x)t.l=0;this.ka.array.fill(0),this.ka.needsUpdate=!0,this.placeCones(!0)}update(t,e,n,i){let r=this.sA.array,a=this.sB.array;for(let c=0;c<this.max;c++){let h=this.p[c];if(h.l<=0){a[c*4]=0,r[c*4+3]=0;continue}h.l-=t*h.d;let u=Math.exp(-t*1.5);h.vx*=u,h.vz*=u,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t,h.s+=h.g*t*(.4+h.l),h.r+=h.w*t,r[c*4]=h.x,r[c*4+1]=h.y+h.s*.3,r[c*4+2]=h.z,r[c*4+3]=h.s,a[c*4]=Math.max(0,h.k*Math.min(1,h.l*1.5)*Math.min(1,(1-h.l)*7)),a[c*4+1]=h.r,a[c*4+2]=h.q}this.sA.needsUpdate=this.sB.needsUpdate=!0,this.sm.material.uniforms.tail.value.copy(n);let o=this.xp.array,l=this.xc.array;this.x.forEach((c,h)=>{if(c.l<=0){l.fill(0,h*6,h*6+6);return}c.l-=t,c.vy-=11*t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,c.y<.03&&(c.y=.03,c.vy*=-.4);let u=xt(c.l*3);o.set([c.x,c.y,c.z,c.x-c.vx*.009,c.y-c.vy*.012,c.z-c.vz*.009],h*6),l.set([9*u,4.6*u,1.4*u,3*u,.9*u,.15*u],h*6)}),this.xp.needsUpdate=this.xc.needsUpdate=!0,this.pop=Math.max(0,this.pop-t*7),this.fk=pt(this.fk,i?1:0,1-Math.exp(-t*12)),this.fm.uniforms.k.value=Math.max(this.fk*.85,this.pop*.5),this.fm.uniforms.blue.value=this.fk>.2?1:0,this.fg.visible=this.fm.uniforms.k.value>.02}}});var Lf={};Ei(Lf,{AudioEngine:()=>sh});var sh,Df=Ne(()=>{ln();sh=class{constructor(){this.ctx=null,this.vol=.8,this.mus=.5,this.last={}}start(){if(this.ctx){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e;try{e=this.ctx=new t}catch{return}let n=(p,_)=>{let y=e.createGain();return y.gain.value=p,y.connect(_),y},i=(p,_,y,v)=>{let M=e.createBiquadFilter();return M.type=p,M.frequency.value=_,M.Q.value=y,M.connect(v),M},r=e.createDynamicsCompressor();r.threshold.value=-14,r.ratio.value=5,r.connect(e.destination),this.out=n(this.vol,r),this.sfx=n(0,this.out),this.music=n(this.mus*.55,this.out);let a=e.sampleRate*2,o=this.noise=e.createBuffer(1,a,e.sampleRate),l=o.getChannelData(0);for(let p=0;p<a;p++)l[p]=Math.random()*2-1;let c=p=>{let _=e.createBufferSource();return _.buffer=o,_.loop=!0,_.loopStart=Math.random(),_.connect(p),_.start(),_},h=e.createWaveShaper(),u=new Float32Array(1024);for(let p=0;p<1024;p++){let _=p/512-1;u[p]=Math.tanh(_*2.6)}h.curve=u,this.eGain=n(0,this.sfx),this.eLp=i("lowpass",900,.8,this.eGain);let f=i("peaking",220,1.1,this.eLp);f.gain.value=7,h.connect(f),this.osc=[[.5,"sawtooth",.42],[1,"sawtooth",.4],[1.5,"square",.13],[2,"sawtooth",.18],[3,"triangle",.14],[.25,"triangle",.3]].map(([p,_,y])=>{let v=e.createOscillator();return v.type=_,v.connect(n(y,h)),v.start(),[v,p,(Math.random()-.5)*5]}),this.inG=n(0,this.sfx),this.inF=i("bandpass",500,.9,this.inG),c(this.inF),this.tG=n(0,this.sfx),this.tO=e.createOscillator(),this.tO.type="sine",this.tO.connect(this.tG),this.tO.start(),this.tn=n(0,this.sfx),this.tnF=i("bandpass",5200,3,this.tn),c(this.tnF),this.sG=n(0,this.sfx),this.s1=i("bandpass",980,9,this.sG),this.s2=i("bandpass",1530,12,this.sG),c(this.s1),c(this.s2),this.sq=n(0,this.sfx),this.sqF=i("bandpass",1100,3,this.sq),this.sqO=e.createOscillator(),this.sqO.type="sawtooth",this.sqO.frequency.value=620,this.sqO.connect(this.sqF),this.sqO.start(),this.smG=n(0,this.sfx),c(i("lowpass",420,.4,this.smG)),this.wG=n(0,this.sfx),this.wF=i("lowpass",700,.3,this.wG),c(this.wF),this.nG=n(0,this.sfx),c(i("bandpass",2100,.7,this.nG)),this.amb=n(.05,this.out),c(i("lowpass",240,.3,this.amb));let d=e.createOscillator();d.frequency.value=59,d.connect(n(.05,this.amb)),d.start();let g=e.createDelay(1);g.delayTime.value=.34;let x=n(.38,g),m=i("lowpass",2200,.3,x);g.connect(m),g.connect(this.music),this.echo=g,this.step=0,this.next=e.currentTime+.2}setVol(t,e){this.vol=t,this.mus=e,this.ctx&&(this.out.gain.setTargetAtTime(t,this.ctx.currentTime,.05),this.music.gain.setTargetAtTime(e*.55,this.ctx.currentTime,.05))}burst(t,e,n,i,r="bandpass",a=1){if(!this.ctx)return;let o=this.ctx,l=o.currentTime,c=o.createBufferSource();c.buffer=this.noise,c.loop=!0;let h=o.createBiquadFilter();h.type=r,h.Q.value=e,h.frequency.setValueAtTime(t,l),h.frequency.exponentialRampToValueAtTime(Math.max(40,t*a),l+i);let u=o.createGain();u.gain.setValueAtTime(n,l),u.gain.exponentialRampToValueAtTime(8e-4,l+i),c.connect(h),h.connect(u),u.connect(this.sfx),c.start(l,Math.random()),c.stop(l+i+.02)}tone(t,e,n,i,r="sine",a=this.sfx,o=0){if(!this.ctx)return;let l=this.ctx,c=l.currentTime+o,h=l.createOscillator(),u=l.createGain();h.type=r,h.frequency.setValueAtTime(t,c),h.frequency.exponentialRampToValueAtTime(e,c+i),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(n,c+.008),u.gain.exponentialRampToValueAtTime(8e-4,c+i),h.connect(u),u.connect(a),h.start(c),h.stop(c+i+.02)}ui(t="tick"){if(!this.ctx)return;let e=this.out;t==="tick"?this.tone(1500,1200,.035,.05,"triangle",e):t==="ok"?(this.tone(520,780,.07,.12,"triangle",e),this.tone(1040,1560,.04,.16,"sine",e,.05)):t==="no"?this.tone(220,130,.09,.18,"triangle",e):t==="count"?this.tone(440,440,.14,.22,"triangle",e):t==="go"?this.tone(880,880,.17,.55,"triangle",e):t==="bank"?[523,659,784,1046].forEach((n,i)=>this.tone(n,n,.05,.24,"triangle",e,i*.055)):t==="mult"&&this.tone(760,1140,.05,.13,"triangle",e)}hit(t){this.burst(170,.6,xt(t/9)*.9,.28,"lowpass",.4),this.burst(2300,3,xt(t/14)*.3,.35,"bandpass",.7)}shift(t){this.burst(900,1.2,.16,.06),t&&this.tone(120,60,.16,.09)}pop(){let t=1+(Math.random()*3|0);for(let e=0;e<t;e++)setTimeout(()=>{this.burst(320+Math.random()*320,.8,.5,.075,"lowpass",.4),this.burst(1700,1,.13,.045)},e*(45+Math.random()*60))}blow(t){this.burst(3400,1.1,.22*t,.34,"bandpass",.32)}update(t,e,n,i=1){if(!this.ctx)return;let r=this.ctx,a=r.currentTime,o=(g,x,m=.03)=>g.setTargetAtTime(x,a,m);if(o(this.sfx.gain,n?.9:0,.08),o(this.amb.gain,n?.05:.09,.4),this.track(),!n||!e)return;let l=xt(e.rpm/e.spec.red),c=e.rpm/60*3*i,h=e.throttle*(e.shiftT>0?.25:1);for(let[g,x,m]of this.osc)o(g.frequency,Math.max(18,c*x),.018),g.detune.value=m;o(this.eLp.frequency,pt(320,1150,l)+h*pt(900,3600,l),.03),o(this.eGain.gain,(.1+.13*h+.05*l)*.85,.03),o(this.inF.frequency,300+l*1500,.04),o(this.inG.gain,h*l*.12,.04),o(this.tO.frequency,2400+e.boost*7200,.05),o(this.tG.gain,e.boost**2*.011,.06),o(this.tnF.frequency,3e3+e.boost*5200,.06),o(this.tn.gain,e.boost**2*.05,.06),this.last.th>.7&&e.throttle<.45&&this.last.b>.45&&!this.blown&&(this.blow(this.last.b),this.blown=1,l>.6&&this.pop()),e.throttle>.7&&(this.blown=0),this.last.th=pt(this.last.th||0,e.throttle,.2),this.last.b=pt(this.last.b||0,e.boost,.15);let u=xt((Math.abs(e.vl-e.spec.b*e.r)-2)/8)+xt((Math.abs(e.slipF)-.16)*2)*.25*_e(6,14,e.speed)+(e.hand&&e.speed>4?.35:0)+e.wheelspin*.35,f=xt(u),d=1+.05*Math.sin(a*23)+.04*Math.sin(a*37.7);o(this.s1.frequency,(760+e.speed*8)*d*i,.03),o(this.s2.frequency,(1250+e.speed*11)*d*i,.03),o(this.sG.gain,f*.85,.05),o(this.sqO.frequency,(520+e.speed*5)*d*i,.04),o(this.sqF.frequency,1e3+e.speed*9,.05),o(this.sq.gain,f*f*.05,.05),o(this.smG.gain,f*.12,.1),o(this.wF.frequency,300+e.speed*22),o(this.wG.gain,xt(e.speed/80)**1.6*.3,.1),o(this.nG.gain,e.nitroOn?.16:0,.05);for(let g of e.events)g==="up"||g==="down"?(this.shift(g==="up"),g==="up"&&l>.8&&Math.random()>.35&&this.pop()):g==="nitro"&&this.burst(700,.8,.35,.5,"bandpass",4)}track(){if(this.mus<=.01)return;let t=this.ctx,e=60/92/4;for(this.next<t.currentTime-.5&&(this.next=t.currentTime+.05);this.next<t.currentTime+.18;){let n=this.step++,i=n%16,r=(n>>4)%8,a=this.next;this.next+=e*(n%2?.92:1.08);let o=[45,45,41,41,48,48,43,40][r],l=u=>440*2**((u-69)/12),c=(u,f,d,g,x,m=this.music,p=.01)=>{let _=t.createOscillator(),y=t.createGain(),v=t.createBiquadFilter();return _.type=g,_.frequency.value=l(u),v.type="lowpass",v.frequency.setValueAtTime(x,a),v.frequency.exponentialRampToValueAtTime(Math.max(120,x*.35),a+d),y.gain.setValueAtTime(1e-4,a),y.gain.linearRampToValueAtTime(f,a+p),y.gain.exponentialRampToValueAtTime(5e-4,a+d),_.connect(v),v.connect(y),y.connect(m),_.start(a),_.stop(a+d+.05),_};if(i===0&&r%2===0)for(let u of[0,7,10,14,15]){let f=c(o+12+u,.045,e*30,"sawtooth",900,this.music,1.1);f.detune.value=(u%5-2)*4}if([0,3,6,10,11,14].includes(i)&&c(o-12+(i===11?12:0),.24,e*2.1,"sawtooth",420),n*7%16<5&&r>1){let u=[0,3,7,10,12,15,19];c(o+24+u[(n*5+r)%7],.045,.5,"triangle",2600,this.echo)}let h=(u,f,d,g,x)=>{let m=t.createBufferSource(),p=t.createBiquadFilter(),_=t.createGain();m.buffer=this.noise,p.type=x,p.frequency.value=u,p.Q.value=f,_.gain.setValueAtTime(d,a),_.gain.exponentialRampToValueAtTime(5e-4,a+g),m.connect(p),p.connect(_),_.connect(this.music),m.start(a,Math.random()),m.stop(a+g+.02)};if(i===0||i===8||i===10&&r%2){let u=t.createOscillator(),f=t.createGain();u.frequency.setValueAtTime(130,a),u.frequency.exponentialRampToValueAtTime(42,a+.12),f.gain.setValueAtTime(.55,a),f.gain.exponentialRampToValueAtTime(.001,a+.3),u.connect(f),f.connect(this.music),u.start(a),u.stop(a+.32)}(i===4||i===12)&&(h(1900,.8,.2,.17,"bandpass"),h(1900,.8,.05,.4,"bandpass")),i%2===0&&h(8200,.8,i%4===2?.075:.035,.05,"highpass")}}}});var gx,Ml,bl,ai,wl=Ne(()=>{gx={h:.5,front:1,down:.9,gears:[3.4,2.25,1.65,1.27,1.02,.84],final:3.5,red:8e3,len:4.5,wid:1.94},Ml=s=>{let t={...gx,...s};return t.inertia=t.mass*t.a*t.b*1.12,t},bl=[{id:"kurenai",name:"KURENAI ONE",jp:"紅",tag:"One-of-one mid-engine hypercar",price:0,locked:!0,desc:"Deep burgundy metallic over piano black, carbon aero, red calipers. The paint is a factory one-off and never changes.",look:{paint:"#4f0a1d",wheel:"#3a3a40",rim:0,spoiler:1,kit:1,tint:.72,glow:"#7a0f26",glowOn:!1},spec:Ml({mass:1420,a:1.42,b:1.24,h:.46,torque:820,power:64e4,grip:1.24,drag:.62,down:1.5,gears:[3.1,2.1,1.55,1.2,.97,.8,.67],final:3.3,red:8400,len:4.56,wid:2.02}),stats:[98,94,82]},{id:"tsubame",name:"TSUBAME GT",jp:"燕",tag:"Light front-engine coupe",price:12e3,desc:"Featherweight and playful. Changes direction faster than anything else here.",look:{paint:"#c9ccd2",wheel:"#c7a253",rim:1,spoiler:1,kit:0,tint:.5,glow:"#3d7bff",glowOn:!0},spec:Ml({mass:1130,a:1.24,b:1.3,torque:430,power:33e4,grip:1.12,drag:.7,red:8600,len:4.3,wid:1.84}),stats:[72,80,97]},{id:"raijin",name:"RAIJIN R",jp:"雷神",tag:"Wide-body turbo coupe",price:26e3,desc:"Boxy, heavy and brutally boosted. Huge smoke, huge angle.",look:{paint:"#15264f",wheel:"#d8d8dc",rim:2,spoiler:2,kit:1,tint:.6,glow:"#6a4dff",glowOn:!0},spec:Ml({mass:1450,a:1.3,b:1.38,torque:690,power:48e4,grip:1.13,drag:.8,red:7800,len:4.62,wid:1.96}),stats:[86,83,90]},{id:"kitsune",name:"KITSUNE S",jp:"狐",tag:"Low long-nose sports car",price:45e3,desc:"Long bonnet, rear-set cabin, endless slides. Built for linking corners.",look:{paint:"#1b1d20",wheel:"#b9bcc2",rim:3,spoiler:0,kit:1,tint:.65,glow:"#ff3b52",glowOn:!0},spec:Ml({mass:1290,a:1.36,b:1.2,torque:610,power:44e4,grip:1.16,drag:.66,red:8200,len:4.48,wid:1.92}),stats:[84,88,95]}],ai=s=>bl.find(t=>t.id===s)||bl[0]});var Uf={};Ei(Uf,{lookOf:()=>Yi,save:()=>Rt,store:()=>jn,wipe:()=>rh});var Nf,Sl,Rt,jn,Yi,rh,xa=Ne(()=>{wl();Nf="nightrun.v1",Sl=()=>({credits:0,owned:["kurenai"],car:"kurenai",looks:{},best:{drift:0,combo:0,lap:{},race:{}},done:{},set:{quality:"auto",vol:.8,mus:.5,assist:!0,driftCam:!0,shake:!0,mph:!1,line:!0,sens:1,autogas:!0,lane:!0}}),Rt=(()=>{let s=Sl();try{let t=JSON.parse(localStorage.getItem(Nf)||"null");t&&(Object.assign(s,t),s.best={...Sl().best,...t.best},s.set={...Sl().set,...t.set})}catch{}return s})(),jn=()=>{try{localStorage.setItem(Nf,JSON.stringify(Rt))}catch{}},Yi=s=>({...s.look,...Rt.looks[s.id]||{},...s.locked?{paint:s.look.paint}:{}}),rh=()=>{let s=Rt.set;Object.assign(Rt,Sl(),{set:s}),jn()}});var Ff={};Ei(Ff,{Hud:()=>ah});var hn,ah,Of=Ne(()=>{ln();zn();xa();hn=s=>document.getElementById(s),ah=class{constructor(){this.el=hn("hud"),this.dial=hn("ht-dial").getContext("2d"),this.map=hn("h-map").getContext("2d"),this.txt={},this.base=this.drawBase(),this.hintT=0,this.rt=0}set(t,e){this.txt[t]!==e&&(this.txt[t]=e,hn(t).textContent=e)}show(t){this.el.hidden=!t,hn("touch").hidden=!t||!document.body.classList.contains("touch")}drawBase(){let t=document.createElement("canvas");t.width=t.height=900;let e=t.getContext("2d");e.scale(.5,.5),e.lineCap=e.lineJoin="round";let n=(i,r)=>{e.beginPath(),i.forEach((a,o)=>o?e.lineTo(a[0]+900,a[1]+900):e.moveTo(a[0]+900,a[1]+900)),r&&e.closePath(),e.stroke()};for(let[i,r]of[["rgba(8,4,6,.75)",9],["#cfc4c0",1]]){e.strokeStyle=e.fillStyle=i;for(let a of Qe)e.lineWidth=Math.max(7,a.hw*.95)+r,n(a.line,a.closed);for(let a of Kn){let o=r>5?5:0;e.fillRect(a.x-a.hx+900-o,a.z-a.hz+900-o,a.hx*2+o*2,a.hz*2+o*2)}}e.fillStyle="#4a3a40";for(let i of pa)e.fillRect(i.x-i.hx+900,i.z-i.hz+900,i.hx*2,i.hz*2);return e.strokeStyle="#6f6467",e.lineWidth=9,n(Xe("highway").line.slice(On.a,On.b)),t}row(t){let e=t.map(([n,i])=>`<dt>${n}</dt><dd>${i}</dd>`).join("");e!==this.txt.rows&&(this.txt.rows=e,hn("hm-rows").innerHTML=e)}mode(t,e){this.set("hm-name",t),this.set("hm-area",e)}pop(t,e=""){let n=document.createElement("p");n.textContent=t,n.className=e;let i=hn("h-pop");for(i.prepend(n);i.children.length>3;)i.lastChild.remove();setTimeout(()=>n.remove(),1500)}msg(t,e){let n=hn("h-msg");this.txt.m!==t&&(this.txt.m=t,n.textContent=t,n.className=e?"s":"")}hint(t,e=6){hn("h-hint").textContent=t,hn("h-hint").classList.add("on"),this.hintT=e}score(t){let e=hn("h-score"),n=t.active&&t.cur>40;if(e.classList.toggle("on",n),e.classList.toggle("wall",n&&t.near>0),n){this.set("hs-cur",Se(t.cur));let i="x"+t.mult.toFixed(t.mult%1?1:0).replace(".25",".3").replace(".75",".8");if(i!==this.txt["hs-mult"]){let r=hn("hs-mult");r.classList.remove("hit"),r.offsetWidth,r.classList.add("hit")}this.set("hs-mult",i),this.set("hs-ang",Math.round(t.angle*57.3)+"°"),this.set("hs-time",t.time.toFixed(1)+" s"),hn("hs-bar").firstChild.style.width=(t.idle?100*(1-t.idle/1.25):100)+"%"}this.set("ht-total",Se(t.total)),this.set("ht-combo",Se(t.best)),this.set("ht-pb",Se(Math.max(Rt.best.combo,t.best)))}update(t,e,n,i,r){if(this.hintT>0&&(this.hintT-=t)<=0&&hn("h-hint").classList.remove("on"),this.set("ht-speed",String(Math.round(e.speed*(Rt.set.mph?2.237:3.6)))),this.set("ht-unit",Rt.set.mph?"mph":"km/h"),this.set("ht-gear",e.reverse?"R":e.speed<.4&&e.throttle<.05?"N":String(e.gear)),hn("h-nitro").children[1].firstChild.style.width=e.nitro*100+"%",this.rt+=t,this.rt<.045)return;if(this.rt=0,this.odd=!this.odd,this.odd){this.drawMap(e,n,i);return}if(this.touch??=document.body.classList.contains("touch")){let x=hn("ht-rpm").firstChild,m=xt(e.rpm/e.spec.red);x.style.transform=`scaleX(${m.toFixed(3)})`,x.style.background=m>.9?"#ff3d5e":"";return}let a=this.dial,o=600;a.setTransform(.5,0,0,.5,0,0);let l=o/2,c=xt(e.rpm/e.spec.red),h=Math.PI*.78,u=Math.PI*2.22,f=x=>h+(u-h)*x;a.clearRect(0,0,o,o),a.lineWidth=30,a.strokeStyle="rgba(10,5,8,.62)",a.beginPath(),a.arc(l,l,250,h,u),a.stroke();let d=c>.9;a.strokeStyle=d?"#ff3d5e":"#f3ebe2",a.beginPath(),a.arc(l,l,250,h,f(c)),a.stroke(),a.strokeStyle="#a81d43",a.lineWidth=8,a.beginPath(),a.arc(l,l,226,f(.9),u),a.stroke();let g=Math.ceil(e.spec.red/1e3);a.fillStyle="#d8cccb",a.font='600 34px "Barlow Condensed",sans-serif',a.textAlign="center",a.textBaseline="middle";for(let x=0;x<=g;x++){let m=x*1e3/e.spec.red;if(m>1)break;let p=f(m),_=Math.cos(p),y=Math.sin(p);a.strokeStyle="#d8cccb",a.lineWidth=4,a.beginPath(),a.moveTo(l+_*232,l+y*232),a.lineTo(l+_*216,l+y*216),a.stroke(),a.fillText(x,l+_*190,l+y*190)}a.strokeStyle="rgba(143,208,255,.85)",a.lineWidth=8,a.beginPath(),a.arc(l,l,276,h,f(e.boost*.999+.001)),a.stroke()}drawMap(t,e,n){let i=this.map,r=400,a=1.25;i.setTransform(.55,0,0,.55,0,0),i.save(),i.clearRect(0,0,r,r),i.beginPath(),i.arc(200,200,196,0,7),i.fillStyle="rgba(10,5,8,.6)",i.fill(),i.clip(),i.translate(200,235),i.rotate(t.yaw+Math.PI),i.scale(a,a),i.translate(-t.x-900,-t.z-900),i.globalAlpha=.82;{let l=Math.max(0,Math.min(1420,t.x+900-190)),c=Math.max(0,Math.min(1420,t.z+900-190));i.drawImage(this.base,l/2,c/2,190,190,l,c,380,380)}if(i.globalAlpha=1,n){i.strokeStyle="#c22a50",i.lineWidth=5,i.beginPath();let o=0;for(let l=0;l<=n.length;l+=2){let c=n[l%n.length];if(Math.abs(c[0]-t.x)>210||Math.abs(c[1]-t.z)>210){o=0;continue}o?i.lineTo(c[0]+900,c[1]+900):i.moveTo(c[0]+900,c[1]+900),o=1}i.stroke()}for(let o of e)i.fillStyle="#ffb36b",i.beginPath(),i.arc(o.x+900,o.z+900,6,0,7),i.fill();i.restore(),i.fillStyle="#fff",i.strokeStyle="#7d1230",i.lineWidth=5,i.beginPath(),i.moveTo(200,215),i.lineTo(215,252),i.lineTo(200,243),i.lineTo(185,252),i.closePath(),i.stroke(),i.fill(),i.strokeStyle="rgba(243,235,226,.35)",i.lineWidth=3,i.beginPath(),i.arc(200,200,195,0,7),i.stroke()}}});var Bf={};Ei(Bf,{Input:()=>oh});var zf,oh,kf=Ne(()=>{ln();zn();zf={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"hand",ShiftLeft:"nitro",ShiftRight:"nitro"},oh=class{constructor(t){this.k={},this.t={},this.steer=0,this.thr=0,this.brk=0,this.live=!1,this.pad={},addEventListener("keydown",o=>{let l=zf[o.code];l&&this.live&&(this.k[l]=!0,o.preventDefault()),!o.repeat&&!o.ctrlKey&&!o.metaKey&&t(o)}),addEventListener("keyup",o=>{let l=zf[o.code];l&&(this.k[l]=!1)}),addEventListener("blur",()=>{this.k={},this.t={}}),this.sens=1,this.auto=!0,this.touch=document.body.classList.contains("touch"),this.pad_=0,this.guide=null;let e=document.getElementById("steer"),n=e.firstElementChild,i=null,r=0,a=o=>{let l=Math.max(46,Math.min(90,e.clientWidth*.3)),c=Math.max(-1,Math.min(1,(o.clientX-r)/l));this.pad_=-Math.sign(c)*Math.abs(c)**1.15,n.style.transform=`translateX(${c*l}px)`};e.addEventListener("pointerdown",o=>{o.preventDefault(),i=o.pointerId;try{e.setPointerCapture(i)}catch{}r=o.clientX;let l=e.getBoundingClientRect();n.style.left=o.clientX-l.left+"px",n.style.top=o.clientY-l.top+"px",e.classList.add("on"),a(o)}),e.addEventListener("pointermove",o=>{o.pointerId===i&&a(o)});for(let o of["pointerup","pointercancel"])e.addEventListener(o,l=>{l.pointerId===i&&(i=null,this.pad_=0,e.classList.remove("on"),n.style.cssText="")});document.querySelectorAll("#touch [data-k]").forEach(o=>{let l=o.dataset.k,c=h=>u=>{u.preventDefault(),this.t[l]=h,o.classList.toggle("on",h)};o.addEventListener("pointerdown",c(!0));for(let h of["pointerup","pointercancel","pointerleave"])o.addEventListener(h,c(!1))})}read(t,e,n){let i=f=>this.k[f]||this.t[f],r=(i("left")?1:0)-(i("right")?1:0),a=i("up")?1:0,o=i("down")?1:0,l=!!i("hand"),c=!!i("nitro"),h=null,u=(navigator.getGamepads?.()||[]).find?.(f=>f&&f.connected&&f.axes.length>1);if(u){let f=u.axes[0],d=g=>u.buttons[g]?.value||0;Math.abs(f)>.12&&(h=-Math.sign(f)*((Math.abs(f)-.12)/.88)**1.3),a=Math.max(a,d(7)),o=Math.max(o,d(6)),l=l||d(0)>.5||d(5)>.5,c=c||d(1)>.5||d(2)>.5;for(let[g,x]of[[3,"cam"],[8,"reset"],[9,"pause"]]){let m=d(g)>.5;m&&!this.pad[g]&&e(x),this.pad[g]=m}}if(this.touch){let f=0;if(n&&n.vf>4){let g=n.vx/n.speed,x=n.vz/n.speed;if(this.auto&&!o&&!l){a=1;let m=8+n.speed*1.75,p=m;for(let y=5;y<m;y+=3.5){let v=1;for(let M of[-.3,-.15,0,.15,.3]){let b=Math.cos(M*y/m*1.6),T=Math.sin(M*y/m*1.6);v=Math.min(v,Bt(n.x+(g*b+x*T)*y,n.z+(x*b-g*T)*y))}if(v>-1.4){p=y;break}}let _=Math.sqrt(14*Math.max(0,p-7)+121);!n.drifting&&p<m&&!c&&(n.speed>_*1.12?(a=0,o=xt((n.speed-_)*.09,0,.7)):n.speed>_&&(a=.15))}if(this.lane&&!n.armed){let m=7+n.speed*.55,p=Bt(n.x+g*m+x*4.2,n.z+x*m-g*4.2),_=Bt(n.x+g*m-x*4.2,n.z+x*m+g*4.2);f=xt(this.guide===null?(_-p)*.1:this.guide*1.5+(_-p)*.04,-.7,.7)*(1-.45*Math.min(1,Math.abs(this.pad_)*1.3))}}else this.auto&&!o&&(a=1);let d=xt(this.pad_+f,-1,1);!h&&!r&&(h=0,this.steer+=xt(d-this.steer,-13*t,13*t),h=this.steer)}if(h!==null)this.steer=h;else{let f=r===0?9:Math.sign(r)!==Math.sign(this.steer)&&this.steer?15:7;this.steer+=xt(r-this.steer,-f*t,f*t)}return{steer:this.steer,throttle:a,brake:o,hand:l,nitro:c}}}});function lh(s,t){let e=t.x-s.x,n=t.z-s.z;if(e*e+n*n>30)return 0;let i=0;for(let r of[-1.35,0,1.35])for(let a of[-1.35,0,1.35]){let o=s.x+Math.sin(s.yaw)*r,l=s.z+Math.cos(s.yaw)*r,c=t.x+Math.sin(t.yaw)*a,h=t.z+Math.cos(t.yaw)*a,u=c-o,f=h-l,d=Math.hypot(u,f)||.01;if(d<1.86){let g=u/d,x=f/d,m=(1.86-d)/2;s.x-=g*m,s.z-=x*m,t.x+=g*m,t.z+=x*m;let p=(o+c)/2,_=(l+h)/2,y=(t.vx-s.vx)*g+(t.vz-s.vz)*x;if(y<0){let v=-y*.62;s.vx-=g*v,s.vz-=x*v,t.vx+=g*v,t.vz+=x*v,s.r-=xt(((_-s.z)*g-(p-s.x)*x)*v*.12,-.7,.7),t.r+=xt(((_-t.z)*g-(p-t.x)*x)*v*.12,-.7,.7),-y>i&&(i=-y,s.hit=Math.max(s.hit,-y),s.hitX=p,s.hitZ=_,s.hitN=[-g,-x])}}}return i}var Vf,Gf,va,Hf=Ne(()=>{ln();zn();Vf=9.81,Gf=(s,t,e)=>Math.sin(e*Math.atan(t*s)),va=class{constructor(t){this.spec=t,this.obstacles=null,this.assist=1,this.ai=!1,this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,yaw:n,vx:0,vz:0,r:0,steer:0,rpm:900,gear:1,shiftT:0,boost:0,nitro:this.nitro??.6,nitroOn:!1,ax:0,ay:0,pitch:0,pitchV:0,roll:0,rollV:0,heave:0,beta:0,speed:0,vf:0,vl:0,wheelRot:[0,0,0,0],wheelspin:0,slipR:0,slipF:0,drifting:!1,hit:0,hitX:0,hitZ:0,hitN:[0,0],events:[],throttle:0,brake:0,hand:0,reverse:!1,sinceHit:9,armed:0,push:0})}get fwd(){return[Math.sin(this.yaw),Math.cos(this.yaw)]}step(t,e){let n=this.spec,i=n.a+n.b,r=Math.sin(this.yaw),a=Math.cos(this.yaw),o=this.vx*r+this.vz*a,l=this.vx*a-this.vz*r,c=Math.hypot(o,l);this.sinceHit+=t;let h=e.throttle,u=e.brake;o<1.2&&u>.1&&h<.1&&!e.noReverse?this.reverse=!0:(h>.1||o>2)&&(this.reverse=!1);let f=h;this.reverse&&(f=-u*.55,u=h),this.reverse&&o>-1&&h>.1&&(this.reverse=!1),this.throttle=We(this.throttle,Math.abs(f),f?9:14,t),this.brake=u,this.hand=e.hand?1:0;let d=c>2?Math.atan2(l,Math.abs(o)):0;this.beta=d;let g=Math.abs(d),x=_e(12,55,c),m=this.ai?1.32:1.48+.95*x,p=this.sens||1,_=pt(.62,.25,_e(4,48,c))*(.6+.4*p),y=_e(.1,.3,g),v=xt(e.steer*pt(_,Math.max(_,.42),y)+(o>3?d*pt(.35,.86,y)*pt(.55,1,this.assist):0),-.78,.78);this.steer=We(this.steer,v,pt(16,18,y),t);let M=this.steer,b=n.mass*Vf,T=.5*1.2*n.down*c*c,A=Math.max(b*.15,b*n.b/i-n.mass*this.ax*n.h/i+T*.45),S=Math.max(b*.2,b*n.a/i+n.mass*this.ax*n.h/i+T*.55),w=n.gears,R=.33,N=w[this.gear-1]*n.final,U=Math.abs(o)+this.wheelspin*pt(16,5,_e(10,60,c)),F=U/R*N*9.549;this.shiftT=Math.max(0,this.shiftT-t),this.shiftT<=0&&!this.reverse&&(F>n.red*.965&&this.gear<w.length?(this.gear++,this.shiftT=.16,this.events.push("up")):this.gear>1&&U/R*w[this.gear-2]*n.final*9.549<n.red*(h>.5?.7:.5)&&(this.gear--,this.shiftT=.1,this.events.push("down"))),this.reverse&&(this.gear=1);let G=900+this.throttle*(c<2?3600:0);this.rpm=We(this.rpm,xt(Math.max(F,G),900,n.red*1.01),this.shiftT>0?9:20,t),this.boost=We(this.boost,this.throttle*_e(.3,.62,this.rpm/n.red),this.throttle>.4?2.4:7,t);let H=e.nitro&&this.nitro>.01&&h>.1&&o>2;H&&(this.nitro=Math.max(0,this.nitro-t*.2),this.nitroOn||this.events.push("nitro")),this.nitroOn=H;let j=this.rpm/n.red,st=n.torque*(.62+.52*Math.sin(xt(j,.05,1.05)*2.6))*(.72+.28*this.boost)*N*.86/R*(this.shiftT>0?.15:1)*Math.sign(f)*this.throttle;H&&(st+=n.mass*5.2),st=xt(st,-n.mass*6,n.power*(H?1.35:1)/Math.max(c,7));let ct=n.grip*m,ht=ct*S,zt=this.armed?1:_e(.45,.95,Math.abs(e.steer))*_e(.2,.5,this.push)*h,Kt=pt(this.ai?.55:.8,1.3,zt),te=0;Math.abs(st)>ht*Kt&&(st=Math.sign(st)*ht*Kt),Math.abs(st)>ht&&(te=xt(Math.abs(st)/ht-1,0,.6)/.6),c<5&&h>.8&&!this.ai&&(te=Math.max(te,.55*(1-c/5))),this.wheelspin=We(this.wheelspin,te,9,t);let ee=xt(st,-ht,ht)*(1-.12*te),K=xt(Math.abs(st)/ht,0,1),nt=Math.sqrt(1-K*K*(this.ai||this.armed?.72:.3)),Mt=Math.sign(o)*_e(0,.6,Math.abs(o)),Lt=-Mt*u*n.grip*A*.92;ee-=Mt*u*ht*.55,u>.2&&(nt*=pt(1,.86,u)),this.hand&&(ee=-Mt*ht*.42+ee*.25,nt*=pt(.3,.44,y));let At=l+n.a*this.r,Jt=l-n.b*this.r,de=Math.max(Math.abs(o),1.5),L=Math.atan2(At,de)-M*(o<-.5?-1:1),et=Math.atan2(Jt,de);this.slipF=L,this.slipR=et;let Q=-n.grip*m*n.front*A*Gf(L,10.5,1.42),J=-ht*Gf(et,11,1.5)*nt,Z=.5*1.2*n.drag*c,mt=n.mass*.13,rt=ee+Lt*Math.cos(M)-Q*Math.sin(M)-Z*o-mt*Mt-(this.throttle<.05&&!this.reverse?n.mass*.55*Mt:0),gt=J+Q*Math.cos(M)+Lt*Math.sin(M)-Z*l,Xt=n.a*(Q*Math.cos(M)+Lt*Math.sin(M))-n.b*J;if(this.push=h>.8&&Math.abs(e.steer)>.8&&c>8&&c<33?this.push+t:0,this.hand&&c>6||u>.5&&Math.abs(e.steer)>.7&&c>12||this.push>.5?this.armed=1:(g<.13||g<.3&&Math.abs(e.steer)<.2||h<.1&&g<.25)&&(this.armed=0),y>0&&o>4){let W=Math.sign(d),bt=-e.steer*W,ft=_e(14,46,c),Et=0;if(!this.ai&&this.armed){let Ft=pt(.9,.66,ft);this.hand?Et=W*Ft*1.12:h>.15?Et=W*(bt>=0?pt(Ft*.52,Ft,bt):pt(Ft*.52,-Ft*.35,-bt)):Et=bt>0?W*.3*bt:0}if(!this.ai&&this.armed){let Ft=-W*n.mass*y*(3.5+5*xt(bt,-.6,1))*(.35+.65*h);rt-=Ft*l/c,gt+=Ft*o/c}let Pt=(rt/n.mass*-l+gt/n.mass*o)/(c*c),at=this.ai?7:pt(1.6,3.4,this.assist),wt=xt(Pt+(d-Et)*at,-2.6,2.6);Xt=pt(Xt,(wt-this.r)*n.inertia*9,y*(this.ai?.9:pt(.5,.88,this.assist))),!this.ai&&this.armed&&(rt+=n.mass*y*(h*pt(3.4,1.2,ft)-g*c*.17))}if(this.push>.5&&!this.ai&&o>6&&(Xt+=e.steer*n.inertia*6*(1-y)),this.hand&&!this.ai&&o>6&&(Xt+=e.steer*n.inertia*8*(1-y)),!this.ai&&!this.armed&&o>5){let W=xt(e.steer*1.2*p,-1,1)*Math.min(n.grip*m*Vf*.92/c,2)*(.7+.3*p);Xt+=(W-this.r)*n.inertia*9*_e(5,9,o)*(1-y)}let $t=rt/n.mass,P=gt/n.mass;this.ax=We(this.ax,$t,12,t),this.ay=We(this.ay,P,12,t),o+=($t+l*this.r)*t,l+=(P-o*this.r)*t,this.r+=Xt/n.inertia*t;let E=1-_e(1.5,5,Math.hypot(o,l));if(E>0&&!(this.hand&&c>2)){let W=o*Math.tan(M)/i;this.r=pt(this.r,W,E*Math.min(1,t*18)),l=pt(l,W*n.b,E*Math.min(1,t*14))}c<.35&&Math.abs(f)<.05&&(o*=1-Math.min(1,t*8),l*=1-Math.min(1,t*8),this.r*=1-Math.min(1,t*8)),this.r=xt(this.r,-3.4,3.4),this.yaw=Hi(this.yaw+this.r*t);{let W=Math.sin(this.yaw),bt=Math.cos(this.yaw);this.vx=o*W+l*bt,this.vz=o*bt-l*W}this.x+=this.vx*t,this.z+=this.vz*t,this.vf=o,this.vl=l,this.speed=Math.hypot(o,l),this.drifting=this.speed>7&&o>3&&g>.19,this.drifting&&!H&&(this.nitro=Math.min(1,this.nitro+t*.075*(1+g))),this.nitro=Math.min(1,this.nitro+t*.006),this.collide();let V=(W,bt,ft,Et,Pt)=>{let at=(ft-W)*Et-bt*Pt;return[W+(bt+at*t)*t,bt+at*t]};[this.pitch,this.pitchV]=V(this.pitch,this.pitchV,xt(-this.ax*.0062,-.055,.055),130,13),[this.roll,this.rollV]=V(this.roll,this.rollV,xt(this.ay*.0075,-.085,.085),110,11);let Y=o/R*t,it=(this.hand&&o>2?0:(o+Math.sign(f||1)*this.wheelspin*14)/R)*t;this.wheelRot[0]+=Y,this.wheelRot[1]+=Y,this.wheelRot[2]+=it,this.wheelRot[3]+=it}impulse(t,e,n,i,r,a,o,l=1){let c=this.spec,h=t-this.x,u=e-this.z;this.x+=n*r,this.z+=i*r;let f=this.vx+this.r*u,d=this.vz-this.r*h,g=f*n+d*i;if(g>=0)return 0;let x=u*n-h*i,m=c.inertia*1.6,p=-(1+a)*g/(1/c.mass+x*x/m)*l,_=-i,y=n,v=f*_+d*y,M=u*_-h*y,b=xt(-v/(1/c.mass+M*M/m),-p*o,p*o),T=n*p+_*b,A=i*p+y*b;this.vx+=T/c.mass,this.vz+=A/c.mass,this.r+=(u*T-h*A)/m;let S=-g;return S>1&&(this.hit=Math.max(this.hit,S),this.hitX=t,this.hitZ=e,this.hitN=[n,i],S>2.2&&(this.sinceHit=0)),S}collide(){let t=this.spec,e=Math.sin(this.yaw),n=Math.cos(this.yaw),i=t.len/2-.1,r=t.wid/2-.02;if(Bt(this.x,this.z)>-3.2)for(let[a,o]of[[1,1],[1,-1],[-1,1],[-1,-1],[.2,1],[.2,-1]]){let l=this.x+e*i*a+n*r*o,c=this.z+n*i*a-e*r*o,h=Bt(l,c)+.12;if(h>0){let u=$n(l,c);this.impulse(l,c,-u[0],-u[1],Math.min(h,.6),.22,.22)}}if(this.obstacles)for(let a of this.obstacles){let o=a[0]-this.x,l=a[1]-this.z;if(o*o+l*l>14)continue;let c=xt(o*e+l*n,-i,i),h=xt(o*n-l*e,-r,r),u=this.x+e*c+n*h,f=this.z+n*c-e*h,d=u-a[0],g=f-a[1],x=Math.hypot(d,g)||.01,m=a[2]||.45;x<m&&this.impulse(u,f,d/x,g/x,m-x,.25,.2)}}}});function ue(s){return t=>{let e=s.length;if(t<=s[0][0])return s[0][1];if(t>=s[e-1][0])return s[e-1][1];let n=0;for(;t>s[n+1][0];)n++;let i=s[n+1][0]-s[n][0],r=(t-s[n][0])/i,a=(f,d)=>(s[d][1]-s[f][1])/(s[d][0]-s[f][0]),o=f=>{if(f===0)return a(0,1);if(f===e-1)return a(e-2,e-1);let d=a(f-1,f),g=a(f,f+1);return d*g<=0?0:2*d*g/(d+g)},l=o(n)*i,c=o(n+1)*i,h=r*r,u=h*r;return(2*u-3*h+1)*s[n][1]+(u-2*h+r)*l+(-2*u+3*h)*s[n+1][1]+(u-h)*c}}function $f(s,t){let e=s[0].length,n=[],i=[];for(let a of s)for(let o of a)n.push(...o);for(let a=0;a<s.length-1;a++)for(let o=0;o<e-1;o++){let l=a*e+o,c=l+1,h=l+e,u=h+1;i.push(l,c,h,c,u,h)}let r=new he;return r.setAttribute("position",new kt(n,3)),r.setIndex(i),r.computeVertexNormals(),r}function xx(s,t,e){let n=s===qf.raijin?-2.3:s.type===0?-2.28:-2.13,i=s.type===0?2.28:s.type===2?2.31:s.type===3?2.32:2.13,r=[],a=l=>{let c=s.w(l),h=s.tk(l),u=s.sl(l),f=s.sh(l),d=s.fe(l),g=s.dk(l),x=Yf([[c*.9,u],[c*h*.985,u+.05],[c*h,pt(u,f,.45)],[c,f],[c*.965,pt(f,d,.68)],[c*.86,d],[c*.62,pt(d,g,.72)],[c*.32,g],[0,g+.008]],e);x[x.length-1][0]=0;let m=x.map(([y,v])=>[y,v,l]);for(let y=x.length-2;y>=0;y--)m.push([-x[y][0],x[y][1],l]);let p=m[0],_=m[m.length-1];return[[0,u-.01,l],[p[0]*.97,u-.005,l],...m,[_[0]*.97,u-.005,l],[0,u-.01,l]]},o=(l,c)=>{let h=a(l),u=(s.sl(l)+s.dk(l))/2,f=[];for(let[d,g]of[[.985,.018],[.95,.034],[.86,.05],[.62,.062],[.3,.068],[.02,.07]])f.push(h.map(x=>[x[0]*pt(1,d,.96),u+(x[1]-u)*d,l+c*g*(1-.35*(x[0]/s.w(l))**2)]));return f};r.push(...o(n,-1).reverse());for(let l=0;l<=t;l++){let c=l/t,h=c-.055*Math.sin(c*2*le)*1.6;r.push(a(pt(n,i,h)))}return r.push(...o(i,1)),$f(r)}function vx(s,t,e){let n=[];for(let i=0;i<=t;i++){let r=i/t,a=pt(s.za,s.zb,r-.04*Math.sin(r*2*le)),o=s.cb(a),l=s.ct(a),c=s.ry(a),h=Math.min(s.dk(a)-.09,c-.03),u=c-h,f=Yf([[o,h],[o*.99,h+u*.22],[pt(o,l,.42),h+u*.56],[pt(o,l,.88),h+u*.86],[l*.8,c-u*.025],[l*.42,c],[0,c+.004]],e);f[f.length-1][0]=0;let d=f.map(([g,x])=>[g,x,a]);for(let g=f.length-2;g>=0;g--)d.push([-f[g][0],f[g][1],a]);n.push(d)}return $f(n)}function Wf(s,t,e,n,i=1){let r=s.wr,a=s.ww[n?0:1],o=[],l=a/2,c=r*.735,h=(m,p,_,y,v=0)=>o.push(D(new Kr(m.map(M=>new ot(M[0],M[1])),i?36:18).rotateZ(-le/2),p,_,y,v));h([[c*.98,-l*.9],[r*.84,-l],[r*.94,-l*.98],[r*.99,-l*.84],[r,-l*.6],[r,-l*.42],[r*.985,-l*.4],[r*.985,-l*.35],[r,-l*.33],[r,-l*.03],[r*.985,-l*.02],[r*.985,l*.02],[r,l*.03],[r,l*.33],[r*.985,l*.35],[r*.985,l*.4],[r,l*.42],[r,l*.6],[r*.99,l*.84],[r*.94,l*.98],[r*.84,l],[c*.98,l*.9]],"#0d0d0f",0,.82),h([[c*.93,-l*.86],[c*.88,-l*.4],[c*.86,l*.3],[c*.93,l*.86]].reverse(),"#1a1a1d",.8,.45),h([[c*.93,l*.8],[c*1,l*.9],[c*1.015,l*.99],[c*.985,l*1.02],[c*.95,l*.96],[c*.92,l*.8]],e,.92,.2);let u=(m,p)=>{for(let _=0;_<m;_++)for(let y of p(_))o.push(D(y.rotateX(_/m*2*le),e,.92,.24))},f=(m,p,_,y,v,M,b,T=0,A=0)=>{let S=new Je(v,1,1,1,6,1),w=S.attributes.position;for(let R=0;R<w.count;R++){let N=w.getY(R)+.5,U=w.getZ(R)*pt(_,y,N)*(w.getX(R)>0?.72:1);w.setXYZ(R,w.getX(R)+pt(M,b,N)-.018*Math.sin(N*le),pt(m,p,N),U+pt(0,A,N)+T*Math.sin(N*le*.5))}return S.computeVertexNormals(),S},d=l*.82;if(t===0)u(10,()=>[f(.04,c*.95,.03,.045,.026,d*.62,d*.96)]);else if(t===1)u(12,()=>[f(.045,c*.95,.018,.016,.022,d*.6,d*.92,0,.085),f(.045,c*.95,.018,.016,.022,d*.6,d*.92,0,-.085)]);else if(t===2)u(5,()=>[f(.03,c*.95,.085,.075,.034,d*.66,d*.98)]);else if(t===3)u(14,()=>[f(.045,c*.95,.022,.038,.02,d*.66,d*.95,.05,.02)]);else{u(6,()=>[f(.03,c*.78,.06,.05,.03,d*.1,d*.3)]),h([[c*.74,l*.2],[c*.82,l*.35],[c*.95,l*.95]].reverse(),e,.95,.12);for(let m=0;m<24;m++)o.push(D(oe(.006,.006,.012,6).rotateZ(le/2).translate(l*.33,c*.79,0).rotateX(m/24*2*le),"#d9d9dc",.9,.2))}let g=t===4?l*.12:d*.62;if(o.push(D(oe(.06,.075,.05,20).rotateZ(-le/2).translate(g,0,0),e,.9,.25),D(oe(.028,.032,.03,16).rotateZ(-le/2).translate(g+.03,0,0),"#6d1028",.6,.25)),i)for(let m=0;m<5;m++)o.push(D(oe(.008,.008,.02,6).rotateZ(le/2).translate(g+.028,.045,0).rotateX(m/5*2*le),"#cfcfd4",.95,.2));let x=-l*.12;if(o.push(D(oe(c*.8,c*.8,.026,40).rotateZ(le/2).translate(x,0,0),"#77787d",.95,.32),D(oe(c*.36,c*.38,.05,20).rotateZ(le/2).translate(x,0,0),"#222226",.6,.5)),i)for(let m=0;m<30;m++)o.push(D(oe(.0065,.0065,.029,5).rotateZ(le/2).translate(x,c*(.5+.09*(m%3)),0).rotateX(m/30*2*le),"#0b0b0c",.2,.8));return Nt(o)}function _x(s,t,e){let n=[],i=s.type,r="#0e0e10",a="#141417",o=s.type===0?2.28:s.type===3?2.32:s.type===2?2.31:2.13,l=s.type===0?-2.28:s.type===2?-2.3:-2.13,c=t.kit,h=1;for(let[M,b]of s.wb.entries())for(let T of[1,-1]){let A=s.arch+.012,S=s.w(b);for(let N of[1,-1]){let U=new Fe(A,A,.34,32,3,!0).rotateZ(le/2).scale(N,1,1).translate(T*(S-.21),s.axY,b),F=U.attributes.position;for(let G=0;G<F.count;G++)F.setY(G,xt(F.getY(G),.13,Xf(s,Math.abs(F.getX(G)),F.getZ(G))-.05));n.push(D(U,"#060607",0,.95))}{let N=new ls(A,28).rotateY(T*le/2).translate(T*(S-.37),s.axY,b),U=N.attributes.position;for(let F=0;F<U.count;F++)U.setY(F,xt(U.getY(F),.13,Xf(s,Math.abs(U.getX(F)),U.getZ(F))-.06));n.push(D(N,"#060607",0,.95))}let w=new Dn(s.arch+.004,c?.02:.011,8,40,le*1.16).rotateZ(-le*.08).rotateY(le/2),R=w.attributes.position;for(let N=0;N<R.count;N++){let U=b+R.getZ(N),F=s.axY+R.getY(N),G=bx(s,U,F);R.setXYZ(N,T*(G+(c?.014:.002)+R.getX(N)*.9),F,U)}w.computeVertexNormals(),n.push(D(w,i===0?r:c?a:"#1a1a1d",.35,.25))}n.push(D(B(1.5,.04,3.9,0,.16,0),"#050506",0,.95));let u=(M,b,T,A,S,w)=>{let R=new Zs,N=16;for(let U=0;U<=N;U++){let F=pt(-1,1,U/N)*(s.w(M)+.13+S),G=Math.abs(U/N*2-1),H=M+T-Math.pow(G,2.6)*.42;U?R.lineTo(F,H):R.moveTo(F,H)}return R.lineTo(s.w(M-.4)*.95,M-.55),R.lineTo(-s.w(M-.4)*.95,M-.55),D(new $r(R,{depth:A,bevelEnabled:!1}).rotateX(le/2).translate(0,b,0),w,.1,.55)};if(n.push(u(o-.12,s.sl(o-.1)-0,.2+(c?.06:0),.022,c?.05:0,a)),c)for(let M of[-1,1]){for(let[b,T]of[[.36,.12],[.47,.1]])n.push(D(B(.2,.012,.13,M*(s.w(o-.32)-0),b,o-.36,M*.35,-.22,M*.22),a,.3,.3));n.push(D(B(.018,.1,.3,M*(s.w(o-.2)*.86),s.sl(o)+.03,o-.05,M*-.3),a,.3,.3))}for(let M of[-1,1]){let b=new Je(1,1,1,1,1,16),T=b.attributes.position;for(let A=0;A<T.count;A++){let S=pt(s.wb[1]+s.arch+.05,s.wb[0]-s.arch-.05,T.getZ(A)+.5);T.setXYZ(A,M*(s.w(S)*s.tk(S)*.95+T.getX(A)*.16+(c?.05:.015)),s.sl(S)+0+T.getY(A)*.045,S)}M<0,b.computeVertexNormals(),n.push(D(b,a,.3,.3)),c&&n.push(D(B(.012,.13,.26,M*(s.w(s.wb[1]+s.arch+.12)*s.tk(-.6)+.06),s.sl(0)+.06,s.wb[1]+s.arch+.17,0,-.5),a,.3,.3))}n.push(D(B(s.w(l)*1.5,.02,.62,0,.24,l+.2,0,.3),a,.3,.3));let f=c?7:5;for(let M=0;M<f;M++){let b=pt(-.55,.55,M/(f-1));n.push(D(B(.014,.2,.52,b,.25,l+.12,0,.18),a,.05,.7))}let d=(M,b,T)=>{n.push(D(new Fe(T,T,.16,22,1,!0).rotateX(le/2).translate(M,b,l-.06),"#8f8a86",.95,.18),D(new Fe(T*.86,T*.86,.15,22,1,!0).rotateX(le/2).scale(-1,1,1).translate(M,b,l-.06),"#1a1412",.5,.6),D(new Dn(T*.94,T*.09,8,24).translate(M,b,l-.14),"#a5a0a0",.95,.15),D(new ls(T*.86,18).rotateY(le).translate(M,b,l+0),"#050404",0,.9))};if(i===0)d(-.115,.49,.062),d(.115,.49,.062),d(-.255,.47,.045),d(.255,.47,.045);else if(i===1)d(.52,.32,.065);else if(i===2)for(let M of[-1,1])d(M*.5,.35,.06),d(M*.66,.35,.06);else d(-.09,.36,.06),d(.09,.36,.06);let g=(M,b=0)=>l-.055*(1-.35*(M/s.w(l))**2)-.012-b,x=(M,b,T,A,S,w="#ff1526")=>{let R=Math.max(2,Math.round(Math.abs(b-M)/.07));for(let N=0;N<R;N++){let U=pt(M,b,N/R),F=pt(M,b,(N+1)/R);n.push(D(B(Math.abs(F-U)+.004,A,.02,(U+F)/2,T+(i===0?-.05*((U+F)/2/s.w(l))**2:0),g((U+F)/2)),w,0,.4,S))}};if(Mx.length=0,i===0){x(-.76,.76,.735,.016,-1);for(let M of[-1,1])for(let b=0;b<3;b++)x(M*(.44+b*.11),M*(.52+b*.11),.69-b*.012,.012,-1)}else if(i===1)for(let M of[-1,1])x(M*.38,M*.68,.8,.045,-1),x(M*.44,M*.66,.735,.016,-1);else if(i===2)for(let M of[-1,1])for(let b of[.42,.66]){let T=M*b;n.push(D(new Dn(.068,.013,8,28).translate(T,.83,g(T)+0),"#ff1526",0,.4,-1),D(new ls(.04,20).rotateY(le).translate(T,.83,g(T,.004)),"#ff1526",0,.4,-1))}else for(let M of[-1,1])x(M*.2,M*.62,.765,.02,-1),x(M*.34,M*.62,.72,.02,-1);n.push(D(B(.44,.11,.012,0,i===0?.61:.52,g(0,.004)),"#101013",0,.75,0));for(let M of[-1,1])n.push(D(B(.07,.02,.012,M*.3,i===0?.56:.44,g(.3,.002)),"#2a282c",0,.4,0));let m=s.zb-.42,p=s.cb(m);for(let M of[-1,1]){let b=new Hn(1,16,10).scale(.105,.055,.075),T=b.attributes.position;for(let A=0;A<T.count;A++)T.getZ(A)<-.03&&T.setZ(A,-.03);b.computeVertexNormals(),n.push(D(b.translate(M*(p+.24),s.dk(m)+.15,m),i===0?r:t.paint,i===0?.3:.6,.18),D(B(.17,.075,.006,M*(p+.24),s.dk(m)+.15,m-.034),"#8da0b8",1,.04),D(B(.2,.014,.05,M*(p+.09),s.dk(m)+.09,m,0,0,M*.35),a,.3,.3))}let _=(M,b,T,A,S)=>{let w=new Je(T,.028,A,14,1,6),R=w.attributes.position;for(let N=0;N<R.count;N++){let U=R.getX(N)/(T/2),F=R.getZ(N)/A;R.setY(N,R.getY(N)*(1-.6*Math.abs(F*2)**2)+.05*F*-1+.03*(1-U*U)-(.25-F*F)*.05),R.setZ(N,R.getZ(N)-0)}w.computeVertexNormals(),n.push(D(w.translate(0,M,b),S,.35,.25))},y=s.dk(l+.25),v=l+.24;if(t.spoiler===1)if(i===0){_(y+.115,v+.02,1.5,.3,r);for(let M of[-1,1])n.push(D(B(.03,.13,.17,M*.42,y+.05,v+.03,0,.2),a,.4,.3))}else _(y+.045,l+.1,s.w(l)*1.62,.2,i===3?r:t.paint);if(t.spoiler===2){let M=y+.34;_(M,v-.04,1.62,.34,a),_(M+.055,v-.24,1.6,.1,a);for(let b of[-1,1])n.push(D(B(.014,.2,.44,b*.815,M-.02,v-.06),r,.3,.3),D(B(.022,.36,.13,b*.4,y+.15,v+0,0,.22),a,.4,.3))}if(t.spoiler===3){let M=y+.2;_(M,v-.06,1.5,.24,t.paint);for(let b of[-1,1])n.push(D(B(.03,.2,.2,b*.62,y+.09,v-.03),t.paint,.6,.3))}if(i===0){n.push(D(B(.012,.1,.8,0,1.03,-1.1,0,-.2),a,.35,.28));for(let M of[-1,1])n.push(D(B(.016,.012,1.3,M*.17,s.dk(-1.75)+.01,-1.75),"#6d1028",.6,.3))}else n.push(D(B(.02,.05,.12,0,s.ry(-.8)+.02,-.8,0,.2),r,.2,.3));if(e){let M=s.dk(0)-.38,b=s.zb-.52;n.push(D(B(1.3,.05,2,0,M-.1,-.1),"#0b0a0c",0,.95));for(let w of[-1,1]){let R=w*.36,N=i===0?-.12:i===3?-.72:-.32;n.push(D(B(.44,.13,.5,R,M+.02,N+.12,0,-.08),"#4a0c1c",0,.55),D(B(.44,i===3?.5:.62,.13,R,M+(i===3?.24:.3),N-.17,0,-.24),"#4a0c1c",0,.55),D(B(.1,i===3?.46:.6,.18,R+.2,M+(i===3?.23:.29),N-.13,0,-.24),"#121013",0,.7),D(B(.1,i===3?.46:.6,.18,R-.2,M+(i===3?.23:.29),N-.13,0,-.24),"#121013",0,.7),D(B(.24,.14,.08,R,M+(i===0?.6:i===3?.5:.64),N-.27,0,-.2),"#121013",0,.6))}n.push(D(B(1.36,.2,.42,0,s.dk(b)-.17,b+.08,0,.12),"#141216",.05,.6),D(B(.22,.14,1.1,0,M+.06,b-.62),"#161418",.1,.5),D(B(.5,.02,.012,0,s.dk(b)-.085,b-.135),"#5a0f20",0,.4,1.2));let T=.36,A=b-.28,S=s.dk(b)-.09;n.push(D(B(.3,.08,.04,T,s.dk(b)-.045,b-.12,0,.25),"#0a0a0b",.2,.4),D(B(.23,.045,.01,T,s.dk(b)-.04,b-.147,0,.25),"#5a1416",0,.4,1.3),D(B(.26,.15,.012,0,s.dk(b)-.13,b-.14,0,.15),"#0e1a36",0,.4,1.3))}return n}function bx(s,t,e){let n=s.w(t),i=s.tk(t),r=s.sl(t),a=s.sh(t),o=s.fe(t);if(e<r)return n*.92;let l=pt(r,a,.45);return e<l?n*pt(i*.985,i,(e-r)/(l-r)):e<a?n*pt(i,1,_e(l,a,e))*.997:n*pt(.997,.9,xt((e-a)/(o-a+.001))**2)}function ch(s,t){let e=s==="glass",n=new an({color:16777215,roughness:.35,metalness:.6,...e?{transparent:!0,depthWrite:!1}:{}});return Rn(n,{key:"car"+s,uniforms:t,vpars:"varying vec3 vL,vLN2;",vert:"vL=position;vLN2=normal;",pars:wx+"float gGa;",color:s==="body"?"bodySurf(diffuseColor.rgb);":`{float g;cabinSurf(diffuseColor.rgb,g);gGa=g;${e?"if(g<.5)discard;diffuseColor.rgb=vec3(.004,.004,.006);diffuseColor.a=mix(.25,.97,uTint);pM=0.;pR=.03;ccK=1.;pE=vec3(0.);":"if(g>.5)discard;"}}`,rough:"roughnessFactor=pR;",metal:"metalnessFactor=pM;",emis:"totalEmissiveRadiance+=pE;",light:"cl*=.34;",after:`{vec3 V=normalize(cameraPosition-vWP),N=inverseTransformDirection(normal,viewMatrix);float nv=saturate(dot(N,V));vec3 R=reflect(-V,N);
      vec3 fk=vec3(h21(floor(vL.xz*900.)+floor(vL.y*700.)),h21(floor(vL.zy*900.)+31.),h21(floor(vL.xy*900.)+7.))-.5;float fd=smoothstep(9.,1.,length(cameraPosition-vWP));
      vec3 Nf=normalize(N+fk*.2*fd*pM*(1.-.8*max(uPaint.r,max(uPaint.g,uPaint.b))));vec3 e1=envS(reflect(-V,Nf),1.+pR*7.);float fr=pow(1.-nv,5.);
      float up=smoothstep(.15,.95,R.y);vec3 soft=mix(vec3(.10,.12,.17),vec3(.34,.31,.30),smoothstep(-.6,.7,R.x*.6+R.z*.5))*(up*.55+1.5*smoothstep(.44,.52,R.y)*(1.-smoothstep(.60,.70,R.y)))+vec3(.055,.06,.085)*smoothstep(-.35,.1,R.y);
      vec3 cl3=cityLight(vWP,N);e1=min(e1*.62,vec3(.85))*(1.-.6*smoothstep(.02,-.25,R.y))+soft*.7+cl3*.05;
      reflectedLight.directSpecular*=mix(.3,1.,smoothstep(.2,.4,pM));reflectedLight.indirectDiffuse+=(vec3(.05,.052,.065)*(.55+.45*N.y)+cl3*.06)*diffuseColor.rgb*1.5;
      reflectedLight.indirectSpecular+=e1*(material.specularColor*(1.05-pR*.5)+fr*.2)*(pM>.3?1.15:.32);
      float gl2=pow(max(fk.x*2.,0.),14.)*fd*pM;reflectedLight.indirectSpecular+=uPaint*(1.-max(uPaint.r,max(uPaint.g,uPaint.b)))*gl2*(cityLight(vWP,N)*1.6+directLight.color*.012);
      float F=.045+.955*fr;float dn=smoothstep(.02,-.25,R.y);vec3 sharp=min(envS(R,.0)*.9,vec3(6.))*(1.-.7*dn)+soft*.32;reflectedLight.indirectSpecular+=sharp*F*ccK*1.35;
      ${e?"diffuseColor.a=max(diffuseColor.a,saturate(F*1.6));":""}}`})}var le,qf,Yf,Zf,yx,Mx,Xf,wx,Sx,Tx,ya,hh=Ne(()=>{Gi();ln();Ms();le=Math.PI;qf={kurenai:{type:0,wb:[1.42,-1.24],wr:.355,ww:[.25,.33],arch:.42,axY:.355,w:ue([[-2.28,.86],[-2.1,.96],[-1.5,1.015],[-1,1],[-.3,.955],[.5,.95],[1.2,1],[1.7,.985],[2,.9],[2.18,.74],[2.28,.52]]),sh:ue([[-2.28,.66],[-1.6,.7],[-1,.68],[0,.62],[1,.63],[1.6,.62],[2,.49],[2.28,.36]]),fe:ue([[-2.28,.87],[-2,.905],[-1.35,.94],[-.8,.87],[-.2,.78],[.6,.775],[1.1,.845],[1.42,.862],[1.75,.79],[2.05,.625],[2.28,.42]]),dk:ue([[-2.28,.85],[-1.8,.9],[-1.2,.9],[-.6,.84],[.2,.8],[.9,.755],[1.3,.67],[1.8,.545],[2.1,.455],[2.28,.4]]),sl:ue([[-2.28,.34],[-1.9,.24],[-1.6,.17],[1.8,.13],[2.1,.13],[2.28,.17]]),tk:ue([[-2.28,.98],[-1.6,.99],[-.9,.93],[-.2,.895],[.5,.93],[1.2,.985],[2.28,.95]]),za:-1.62,zb:1.12,cb:ue([[-1.62,.3],[-1.1,.6],[-.5,.77],[.2,.8],[.7,.74],[1.12,.6]]),ct:ue([[-1.62,.14],[-1.1,.36],[-.5,.52],[.1,.56],[.5,.55],[1.12,.52]]),ry:ue([[-1.62,.915],[-1.2,1.015],[-.7,1.13],[-.2,1.185],[.12,1.18],[.42,1.1],[.8,.925],[1.12,.755]])},tsubame:{type:1,wb:[1.3,-1.24],wr:.32,ww:[.215,.235],arch:.385,axY:.32,w:ue([[-2.13,.74],[-2,.84],[-1.4,.915],[-.8,.9],[0,.875],[.7,.88],[1.3,.92],[1.7,.89],[1.98,.78],[2.13,.58]]),sh:ue([[-2.13,.72],[-1.4,.74],[-.5,.72],[.7,.68],[1.5,.6],[2.13,.46]]),fe:ue([[-2.13,.93],[-1.7,.985],[-1.2,.98],[-.5,.925],[.5,.89],[1.1,.865],[1.5,.8],[1.9,.69],[2.13,.54]]),dk:ue([[-2.13,.95],[-1.7,1],[-1.2,.985],[0,.93],[.85,.91],[1.3,.85],[1.8,.71],[2.13,.55]]),sl:ue([[-2.13,.36],[-1.8,.24],[-1.4,.19],[1.6,.17],[2.13,.2]]),tk:ue([[-2.13,.97],[-1.3,.98],[-.2,.93],[.6,.95],[1.3,.985],[2.13,.95]]),za:-1.78,zb:.98,cb:ue([[-1.78,.56],[-1.1,.7],[-.3,.75],[.4,.74],[.98,.66]]),ct:ue([[-1.78,.42],[-1.1,.5],[-.3,.55],[.2,.54],[.98,.5]]),ry:ue([[-1.78,1],[-1.35,1.12],[-.8,1.255],[-.25,1.3],[.1,1.275],[.5,1.12],[.98,.91]])},raijin:{type:2,wb:[1.34,-1.34],wr:.345,ww:[.265,.285],arch:.42,axY:.345,w:ue([[-2.3,.84],[-2.2,.92],[-1.5,.98],[-.8,.93],[0,.9],[.7,.915],[1.35,.98],[1.8,.95],[2.14,.86],[2.31,.72]]),sh:ue([[-2.3,.8],[-1.4,.82],[-.5,.79],[.7,.76],[1.5,.7],[2.31,.55]]),fe:ue([[-2.3,1],[-1.9,1.04],[-1.3,1.035],[-.5,.985],[.6,.955],[1.2,.94],[1.7,.87],[2.1,.77],[2.31,.66]]),dk:ue([[-2.3,1.03],[-1.8,1.06],[-1.2,1.04],[0,.98],[.8,.97],[1.3,.935],[1.9,.81],[2.31,.68]]),sl:ue([[-2.3,.38],[-1.9,.25],[-1.4,.19],[1.7,.17],[2.31,.2]]),tk:ue([[-2.3,.98],[-1.3,.985],[-.2,.95],[.6,.96],[1.3,.99],[2.31,.97]]),za:-1.72,zb:.92,cb:ue([[-1.72,.62],[-1.1,.74],[-.3,.78],[.4,.77],[.92,.7]]),ct:ue([[-1.72,.5],[-1.1,.56],[-.3,.6],[.2,.6],[.92,.56]]),ry:ue([[-1.72,1.05],[-1.3,1.21],[-.8,1.345],[-.3,1.385],[.05,1.365],[.45,1.2],[.92,.965]])},kitsune:{type:3,wb:[1.42,-1.16],wr:.335,ww:[.24,.275],arch:.405,axY:.335,w:ue([[-2.13,.7],[-2,.84],[-1.5,.95],[-1,.955],[-.2,.895],[.6,.885],[1.35,.95],[1.8,.9],[2.14,.72],[2.32,.45]]),sh:ue([[-2.13,.7],[-1.4,.74],[-.5,.7],[.7,.65],[1.5,.58],[2.32,.38]]),fe:ue([[-2.13,.86],[-1.7,.935],[-1.2,.965],[-.6,.9],[.4,.83],[1,.835],[1.42,.815],[1.85,.68],[2.32,.45]]),dk:ue([[-2.13,.87],[-1.7,.94],[-1.2,.95],[0,.89],[.6,.87],[1.2,.8],[1.8,.63],[2.32,.45]]),sl:ue([[-2.13,.36],[-1.8,.22],[-1.4,.16],[1.7,.14],[2.32,.17]]),tk:ue([[-2.13,.97],[-1.3,.99],[-.2,.915],[.6,.94],[1.35,.985],[2.32,.95]]),za:-1.8,zb:.62,cb:ue([[-1.8,.4],[-1.2,.62],[-.6,.72],[0,.735],[.62,.66]]),ct:ue([[-1.8,.24],[-1.2,.44],[-.6,.51],[-.2,.52],[.62,.48]]),ry:ue([[-1.8,.94],[-1.3,1.07],[-.8,1.19],[-.4,1.225],[-.1,1.195],[.25,1.04],[.62,.87]])}},Yf=(s,t)=>{let e=[],n=s.length-1,i=r=>s[xt(r,0,n)];for(let r=0;r<=t;r++){let a=r/t*n,o=Math.min(n-1,a|0),l=a-o,c=i(o-1),h=i(o),u=i(o+1),f=i(o+2);e.push([0,1].map(d=>{let g=((1-l)**3*c[d]+(3*l**3-6*l*l+4)*h[d]+(-3*l**3+3*l*l+3*l+1)*u[d]+l**3*f[d])/6,x=.5*(2*h[d]+(u[d]-c[d])*l+(2*c[d]-5*h[d]+4*u[d]-f[d])*l*l+(3*h[d]-c[d]-3*u[d]+f[d])*l**3);return pt(g,x,.45)}))}return e};Zf=["Kogarasu 10","Mesh RS","Star Five","Turbine","Deep Dish"];yx=(s,t)=>{let e=s.wr*.735,n=new Dn(e*.66,.04,8,14,le*.42).rotateY(le/2);n.scale(1.55,1,1);let i=new Fe(e*.83,e*.83,.1,20,1,!1,0,le*.42).rotateZ(le/2);return Nt([D(n,t,.25,.3,.12)])};Mx=[],Xf=(s,t,e)=>{let n=t/s.w(e),i=s.fe(e),r=s.dk(e);return n>.8?pt(i,s.sh(e),xt((n-.86)/.14)):pt(pt(i,r,.8),i,xt((n-.55)/.25))};wx=`
varying vec3 vL,vLN2;uniform vec4 uCab,uGl,uGr;uniform vec3 uGr2;uniform vec3 uPaint;uniform float uType,uTint,uBrake,uHead,uKit,uHeroK,uZf,uZr,uWr,uArch,uAy;uniform vec2 uWb;
float ccK,pM,pR;vec3 pE;
float ln(float v,float w){float f=fwidth(v);return 1.-smoothstep(w,w+max(f,.0015),abs(v));}
float st(float e,float v){float f=max(fwidth(v),.0012);return smoothstep(e-f,e+f,v);}
float hexa(vec2 p){p*=vec2(1.,1.732);vec2 a=fract(p)-.5,b=fract(p+.5)-.5;return min(dot(a,a*vec2(1.,.4)),dot(b,b*vec2(1.,.4)));}
vec3 carbon(vec2 p){vec2 q=p*95.;float a=step(.5,fract((floor(q.x)+floor(q.y))*.25));float s=a>.5?sin(fract(q.x)*3.1416):sin(fract(q.y)*3.1416);return vec3(.012,.012,.014)+.028*s*mix(.4,1.,a);}
void bodySurf(inout vec3 c){
  vec3 p=vL,n=normalize(vLN2);float ax=abs(p.x);vec3 g=vec3(.0035,.0033,.004);ccK=1.;pM=.62;pR=.36;pE=vec3(0.);c=uPaint;
  for(int i=0;i<2;i++){float zw=i==0?uWb.x:uWb.y;if(ax>.55&&length(vec2(p.z-zw,p.y-uAy))<uArch&&n.y<.62)discard;}
  if(n.y>.4&&ax<.58&&p.z<uCab.w-.36&&p.z>uCab.z+.8)discard;
  bool front=p.z>uZf-.62,rear=p.z<uZr+.12;float black=0.,cf=0.,pin=0.;
  float side=smoothstep(.45,.75,abs(n.x));
  if(uType<.5){ // KURENAI: burgundy over piano black
    float zz=(p.z+1.25)/2.6;float edge=mix(.79,.335,smoothstep(-.08,.62,zz))+.05*sin(clamp(zz,0.,1.)*3.1416);if(p.z>.98)edge=.315;if(p.z<-1.3)edge=mix(.79,.6,smoothstep(-1.3,-2.1,p.z));
    float sv=p.y-edge;float sideM=smoothstep(.55,.72,ax)*step(uZr+.1,p.z);black=max(black,(1.-smoothstep(-.012,.012,sv))*sideM);pin=max(pin,ln(sv-.016,.0035)*sideM*step(p.z,.96));
    float hz=(p.z-.75)/1.45;float hc=mix(.44,.1,clamp(hz,0.,1.)),hw2=mix(.13,.02,clamp(hz,0.,1.));float hood=step(.72,p.z)*step(.3,n.y);float hd=abs(ax-hc)-hw2;black=max(black,hood*(1.-smoothstep(-.012,.012,hd)));pin=max(pin,hood*ln(hd-.014,.003));
    float dk=step(p.z,-.55)*step(.35,n.y);float dd=ax-mix(.3,.56,smoothstep(-.6,-2.2,p.z));black=max(black,dk*(1.-smoothstep(-.012,.012,dd)));pin=max(pin,dk*ln(dd-.014,.003));
    float louv=dk*step(ax,.24)*step(-2.02,p.z)*step(p.z,-1.66)*step(.35,fract(p.z*17.));black=max(black,louv);
    c=mix(c,g,black);c=mix(c,vec3(.13,.012,.03),pin*.8);pM=mix(pM,.0,black);pR=mix(pR,.14,black);pR=mix(pR,.6,louv);ccK=mix(ccK,.15,louv);
    float sill=(1.-st(.255,p.y))*step(p.z,1.2)*sideM;c=mix(c,carbon(p.zy),sill);cf=sill;
    // side intake ahead of the rear wheel
    vec2 q=vec2(p.z+.6,p.y-.545);float sl=q.x*.55;float in1=max(abs(q.y+sl*.35)-(.115+q.x*.32),abs(q.x)-.17);float inn=(1.-st(0.,in1))*side;float fin=step(.42,fract((p.y+sl)*21.));c=mix(c,vec3(.0015)+fin*vec3(.012),inn);ccK=mix(ccK,.05+.2*fin,inn);pR=mix(pR,.55,inn);c=mix(c,vec3(.03,.03,.034),ln(in1,.005)*side);
  }else{ // other cars keep a single colour with black details
    float sill=(1.-st(mix(.24,.3,uKit),p.y))*step(uZr+.3,p.z)*step(p.z,uZf-.5);c=mix(c,mix(g,carbon(p.zy),uKit),sill);pM=mix(pM,.1,sill);cf=sill*uKit;
    if(uKit>.5){float v=max(abs(ax-.3)-.09,abs(p.z-uWb.x+.12)-.16+ax*.1);float ve=(1.-st(0.,v))*step(.6,n.y);c=mix(c,vec3(.004)+.02*step(.5,fract(p.z*19.)),ve);ccK=mix(ccK,.1,ve);
      float fv=max(abs(p.z-uWb.x+uArch+.13)-.05,abs(p.y-.6)-.075);float fe=(1.-st(0.,fv))*side;c=mix(c,vec3(.003),fe);ccK=mix(ccK,.1,fe);}
    if(uType>2.5){float dk=step(p.z,-1.2)*step(.4,n.y)*step(ax,.0);c=mix(c,g,dk);}
  }
  // front fascia
  float zN=uZf;float fr=smoothstep(.1,.3,n.z);
  if(front){
    float xx=ax,y=p.y;
    if(uType<.5){
      float m1=max(max(abs(y-.255)-.062,xx-.4-(y-.25)*.7),0.-1.);float m2=max(max(abs(y-.29-(xx-.6)*.28)-.075,.47-xx+(y-.29)*.5),xx-.86);float m=min(m1,m2);float k=(1.-st(0.,m))*step(.1,n.z);
      float hx=smoothstep(.05,.09,hexa(vec2(p.x,p.y)*26.));c=mix(c,mix(vec3(.028),vec3(.0008),hx),k);ccK=mix(ccK,.12,k);pM=mix(pM,.4,k);pR=mix(pR,.45,k);c=mix(c,vec3(.006),ln(m-.008,.006)*fr);
      // lamp: narrow blade that rises along the fender
      float ly=.43+(xx-.4)*.36;float lb=max(abs(y-ly)-mix(.012,.04,smoothstep(.4,.8,xx)),max(.4-xx,xx-.93));float lk=(1.-st(0.,lb))*step(uZf-.62,p.z);c=mix(c,vec3(.003),lk);pM=mix(pM,0.,lk);pR=mix(pR,.06,lk);
      float led=max(abs(y-ly-mix(.0,.014,smoothstep(.4,.8,xx)))-.0055,max(.43-xx,xx-.9));pE+=vec3(.78,.88,1.)*uHead*14.*(1.-st(0.,led))*lk;
      for(int i=0;i<3;i++){float cx=.63+float(i)*.085;float dl=length(vec2(xx-cx,(y-(.43+(cx-.4)*.36)+.013)*1.15));pE+=vec3(.85,.93,1.)*uHead*9.*(1.-smoothstep(.007,.012,dl))*lk;c=mix(c,vec3(.12),(1.-smoothstep(.014,.017,dl))*lk*.6);}
    }else{
      float wd=uType<1.5?.42:uType<2.5?.56:.5,yc=uType<1.5?.33:uType<2.5?.36:.29,hh=uType<1.5?.075:uType<2.5?.12:.07;
      float m1=max(abs(y-yc)-hh,xx-wd+abs(y-yc)*.5);float m2=max(abs(y-yc+.01)-hh*.72,abs(xx-wd-.17)-.09+(y-yc)*.3);float m=min(m1,m2);if(uType>1.5&&uType<2.5)m=min(m,max(abs(y-.6)-.028,xx-.4));
      float k=(1.-st(0.,m))*step(.1,n.z);float gr=step(.3,fract(y*30.));c=mix(c,vec3(.002)+.018*gr,k);ccK=mix(ccK,.1,k);pM=mix(pM,.2,k);pR=mix(pR,.5,k);
      vec2 lc=uType<1.5?vec2(.63,.575):uType<2.5?vec2(.66,.605):vec2(.62,.49);float sl=uType<1.5?.22:uType<2.5?.05:.34;float hhh=uType<1.5?.05:uType<2.5?.062:.036;float lw=uType<2.5?.16:.19;
      float yy=y-lc.y-(xx-lc.x)*sl;float lb=max(abs(yy)-hhh,abs(xx-lc.x)-lw+yy*.6);float lk=(1.-st(0.,lb))*step(.0,n.z);c=mix(c,vec3(.006),lk);pM=mix(pM,.1,lk);pR=mix(pR,.05,lk);
      float led=uType<1.5?abs(length(vec2(xx-lc.x-.05,yy))-.036)-.005:uType<2.5?min(abs(length(vec2(xx-lc.x-.07,yy))-.04)-.005,abs(length(vec2(xx-lc.x+.07,yy))-.04)-.005):max(abs(yy+hhh*.55)-.006,abs(xx-lc.x)-lw*.86);
      pE+=vec3(.95,.93,.85)*uHead*10.*(1.-st(0.,led))*lk;float pj=uType<1.5?length(vec2(xx-lc.x-.05,yy)):uType<2.5?min(length(vec2(xx-lc.x-.07,yy)),length(vec2(xx-lc.x+.07,yy))):length(vec2(xx-lc.x-.08,yy-.006));pE+=vec3(1.,.97,.9)*uHead*16.*(1.-smoothstep(.012,.024,pj))*lk;
    }
    c=mix(c,vec3(.001),ln(p.z-(uZf-.5-ax*ax*.22),.0028)*step(.5,n.y)*.9);
  }
  if(p.z<uZr+.02&&n.z<-.2){float y=p.y;float lo=uType<.5?.4:.38,hi=uType<.5?.79:uType<2.5?.87:.8;if(uType>1.5&&uType<2.5)hi=.92;
    float pn=(st(lo,y)-st(hi,y));if(uType>.5)pn*=st(uType<2.5?.64:.6,y);float ms=step(uType<.5?.0:9.,y)*(1.-st(.67,y))*smoothstep(.05,.09,hexa(vec2(p.x,p.y)*24.));c=mix(c,mix(vec3(.004),vec3(.0006),ms),pn);pM=mix(pM,.0,pn);pR=mix(pR,.12+.4*ms,pn);ccK=mix(ccK,.22*(1.-ms),pn);
    float d=1.-st(lo-.02,y);c=mix(c,carbon(p.xy),d);pM=mix(pM,.2,d);pR=mix(pR,.35,d);}
  // shut lines
  float zd0=uType<.5?.72:uType<2.5?.62:.4,zd1=uType<.5?-.36:uType<2.5?-.62:-.86;float yd=(p.y-.55);
  float d1=ln(p.z-(zd0-.1*yd*yd*8.),.0026)*step(.27,p.y),d2=ln(p.z-(zd1+.35*yd),.0026)*step(.27,p.y),d3=ln(p.y-.27,.0026)*step(zd1-.09,p.z)*step(p.z,zd0-.05);
  c=mix(c,vec3(.0004),max(max(d1,d2),d3)*side*.95);ccK*=1.-max(max(d1,d2),d3)*side;
  if(uType<2.5&&uType>.5||uType>2.5){float bl=ln(p.z-(uZr+(uType<1.5?.42:.5)),.0026)*step(.7,n.y);c=mix(c,vec3(.0004),bl);}
  float hl=ln(ax-(.62+.05*(p.z-1.)),.0026)*step(.62,n.y)*step(uType>2.5?.65:.95,p.z)*step(p.z,uZf-.5-ax*ax*.22);c=mix(c,vec3(.0004),hl*.9);
  float hdl=max(abs(p.y-(uType<.5?.665:.735))-.012,abs(p.z-zd1-.2)-.085);float hk=(1.-st(0.,hdl))*side;c=mix(c,vec3(.004),hk);
  if(cf>.5){pM=.25;pR=.3;}
}
void cabinSurf(inout vec3 c,out float gl){
  vec3 p=vL,n=normalize(vLN2);float ax=abs(p.x);vec3 g=vec3(.0035,.0033,.004);ccK=1.;pM=uType<.5?0.:.62;pR=uType<.5?.12:.36;pE=vec3(0.);c=uType<.5?g:uPaint;gl=0.;
  float yb=uCab.x,yt=uCab.y,za=uCab.z,zb=uCab.w;float h=(p.y-yb)/(yt-yb);
  float ws=smoothstep(.22,.34,n.z)*step(uGl.x,p.z);          // windscreen
  float pil=ax-(mix(uGl.y,uGl.z,clamp(h,0.,1.)));float w1=ws*(1.-st(0.,pil))*step(.02,h)*(1.-st(.93,h));
  float sd=step(.38,abs(n.x))*step(pil,9.);float zf=uGl.x+.5-(h)*uGl.w;float zr=uGr.x+h*uGr.y;float s1=max(max(p.z-zf,zr-p.z),max(uGr.z-p.y,h-.86));float bp=abs(p.z-uGr.w-h*.06)-.028;float w2=sd*(1.-st(0.,s1))*st(0.,bp)*step(.4,pil+.6)*(1.-w1);
  float rw=step(n.z,-.12)*step(.3,n.y)*(1.-st(uGr2.x*(1.-.12*h),ax))*(1.-st(uGr2.y,p.z))*st(uGr2.z,p.z)*(1.-w2);if(uType<.5){rw=0.;float lv=step(p.z,-.52)*step(ax,.34*smoothstep(-1.65,-.7,p.z)+.06)*step(.35,n.y)*step(.42,fract(p.z*12.));c=mix(c,vec3(.0008),lv);ccK=mix(1.,.15,lv);}
  gl=clamp(w1+w2+rw,0.,1.);
  float trim=sd*ln(s1-.012,.011);c=mix(c,g,trim);pM=mix(pM,0.,trim);float bl=sd*(1.-st(.0,-bp))*0.;c=mix(c,g,sd*(1.-st(0.,s1)));
  float base=1.-st(uType<.5?-9.:.05,h);c=mix(c,g,base*.9);
}`;Sx={kurenai:{uGl:[.05,.73,.55,.62],uGr:[-.95,.42,.845,-.52],uGr2:[0,-.6,-1.5]},tsubame:{uGl:[.05,.61,.49,.62],uGr:[-1.28,.62,.965,-.6],uGr2:[.52,-.85,-1.62]},raijin:{uGl:[0,.66,.55,.6],uGr:[-1.3,.56,1.03,-.66],uGr2:[.58,-.9,-1.6]},kitsune:{uGl:[-.3,.6,.47,.6],uGr:[-1.3,.6,.93,-.88],uGr2:[.46,-.95,-1.62]}},Tx={},ya=class{constructor(t,e,{detail:n=1}={}){this.def=t,this.S=qf[t.id],this.detail=n,this.group=new $e,this.body=new $e,this.group.add(this.body);let i=this.S,r=i.type===0?2.28:i.type===2?2.31:i.type===3?2.32:2.13,a=i.type===0?-2.28:i.type===2?-2.3:-2.13,o=Sx[t.id],l=(i.za+i.zb)/2;this.u={uPaint:{value:new Yt},uType:{value:i.type},uTint:{value:.6},uBrake:{value:0},uHead:{value:1},uKit:{value:0},uHeroK:{value:1},uZf:{value:r},uZr:{value:a},uWr:{value:i.wr},uArch:{value:i.arch},uAy:{value:i.axY},uWb:{value:new ot(...i.wb)},uCab:{value:new xe(i.dk(.2)-0,i.ry(-.25),i.za,i.zb)},uGl:{value:new xe(...o.uGl)},uGr:{value:new xe(...o.uGr)},uGr2:{value:new I(...o.uGr2)}};let c=t.id+n,h=Tx[c]??={body:xx(i,n?150:54,n?34:16),cabin:vx(i,n?80:34,n?26:12)},u=(g,x,m)=>{let p=new re(g,x);return p.castShadow=m!==0,p.receiveShadow=m!==0,this.body.add(p),p};if(this.mBody=u(h.body,ch("body",this.u)),this.mCab=u(h.cabin,ch("cabin",this.u)),this.mGlass=u(h.cabin,ch("glass",this.u),0),this.mGlass.renderOrder=4,this.lampMat=Rn(new an({vertexColors:!0}),{key:"cartrim",uniforms:this.u,vpars:"attribute vec3 aMat;varying vec3 vMat;",vert:"vMat=aMat;",pars:"varying vec3 vMat;uniform float uBrake,uHead;",rough:"roughnessFactor=vMat.y;",metal:"metalnessFactor=vMat.x;",emis:"totalEmissiveRadiance+=diffuseColor.rgb*(vMat.z<0.?uBrake*vec3(1.,.55,.6):vec3(vMat.z));",after:"{vec3 V=normalize(cameraPosition-vWP),N=inverseTransformDirection(normal,viewMatrix),R=reflect(-V,N);float f=pow(1.-saturate(dot(N,V)),5.);reflectedLight.indirectSpecular+=envS(R,vMat.y*7.)*(material.specularColor*(1.1-vMat.y*.6)+f*.5*(1.-vMat.y));}"}),this.wheels=[],this.calipers=[],this.setLook(e),n){let g=i.zb-.52,x=this.sw=new $e;x.position.set(.36,i.dk(g)-.045,g-.23),x.rotation.x=-.42;let m=new re(Nt([D(new Dn(.165,.017,10,36),"#3a2f35",.05,.45),D(B(.3,.03,.02),"#26242a",.5,.35),D(B(.03,.15,.02,0,-.075,0),"#26242a",.5,.35),D(oe(.045,.045,.03,18).rotateX(le/2),"#5c0f22",.4,.35),D(B(.05,.014,.022,0,.165,0),"#c81f3f",0,.5,.6)]),tn);x.add(m),this.swMesh=m,this.body.add(x)}let f=(g,x,m,p={})=>{let _=new re(new dn(g,x).rotateX(-le/2),new Ce({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{c:{value:new Yt(1,1,1)},k:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 c;uniform float k;void main(){"+m+"}",...p}));return _.layers.set(mn),_.position.y=.02,this.group.add(_),_};this.ao=f(3,5.6,"vec2 q=abs(u)*vec2(1.5,2.8);vec2 d=max(q-vec2(.72,1.95),0.);float a=1.-smoothstep(0.,.75,length(d));gl_FragColor=vec4(0.,0.,0.,a*a*.93);"),this.ao.renderOrder=3;let d={blending:Wn};this.beam=f(11,24,"float z=clamp(u.y*.5+.5,0.,1.);float w=.12+z*.75;float a=exp(-pow(abs(u.x)/w,2.)*3.2)*smoothstep(0.,.07,z)*pow(1.-z,1.7);gl_FragColor=vec4(c*a*k,1.);",d),this.beam.geometry.rotateY(le),this.beam.position.z=r+11.6,this.beam.material.uniforms.c.value.setRGB(.5,.55,.62),this.tail=f(5,6,"float a=exp(-dot(u*vec2(1.3,1.6),u*vec2(1.3,1.6))*2.8);gl_FragColor=vec4(c*a*k,1.);",d),this.tail.position.z=a-1.2,this.tail.material.uniforms.c.value.setRGB(1,.05,.08),this.glow=f(4,6.4,"vec2 q=abs(u)*vec2(2.,3.2);vec2 d=max(q-vec2(.75,2.),0.);float a=exp(-dot(d,d)*4.5);gl_FragColor=vec4(c*a*k*(1.-smoothstep(1.,0.,abs(u.x))*.2),1.);",d),this.glow.renderOrder=5,this.beam.renderOrder=this.tail.renderOrder=5,this.applyGlow()}setLook(t){let e=this.S;t=this.look=this.def.locked?{...t,paint:this.def.look.paint}:{...t},this.u.uPaint.value.set(t.paint),this.u.uTint.value=t.tint,this.u.uKit.value=t.kit?1:0,this.trim&&(this.body.remove(this.trim),this.trim.geometry.dispose()),this.trim=new re(Nt(_x(e,t,this.detail)),this.lampMat),this.trim.castShadow=!0,this.trim.receiveShadow=!0,this.body.add(this.trim);for(let a of this.wheels)this.group.remove(a),a.children.forEach(o=>o.children.forEach(l=>l.geometry.dispose()));this.wheels=[];let n=Wf(e,t.rim,t.wheel,!0,this.detail),i=Wf(e,t.rim,t.wheel,!1,this.detail),r=yx(e,"#c01226");[[1,0],[-1,0],[1,1],[-1,1]].forEach(([a,o])=>{let l=new $e,c=new $e,h=e.wb[o],u=e.ww[o];l.position.set(a*(e.w(h)-u/2-.012),e.axY,h);let f=new re(o?i:n,tn);f.castShadow=!0,a<0&&(f.rotation.y=le),c.add(f);let d=new re(r,tn);d.position.x=a*u*.02,d.rotation.x=o?le*.32:le*.78;let g=new $e;g.add(d),l.add(c,g),l.userData={spin:c,s:a,front:!o,y:e.axY},this.group.add(l),this.wheels.push(l)}),this.swMesh&&(this.swMesh.visible=!0),this.glow&&this.applyGlow()}applyGlow(){this.glow.visible=!!this.look.glowOn,this.glow.material.uniforms.c.value.set(this.look.glow).multiplyScalar(.6)}setLights(t,e,n){this.u.uHead.value=t?1:.25,this.u.uBrake.value=e?17:4.2,this.tail.material.uniforms.k.value=e?.34:.09,this.beam.material.uniforms.k.value=t?.2:0}sync(t,e=0){let n=this.group;n.position.set(t.x,0,t.z),n.rotation.y=t.yaw;let i=this.body;i.rotation.x=-t.pitch,i.rotation.z=t.roll,i.position.y=Math.abs(t.roll)*.02+(t.heave||0),this.wheels.forEach((r,a)=>{let o=[0,1,2,3][a],l=a<2;r.userData.spin.rotation.x=t.wheelRot[o]%(2*le),r.rotation.y=l?t.steer:0,r.rotation.z=-t.roll*.35-r.userData.s*.025}),this.sw&&(this.swMesh.rotation.z=-t.steer*3.2),this.setLights(!0,t.brake>.1||t.hand&&t.speed>1)}dispose(){this.group.removeFromParent()}}});function uh(s,t,e,n,i=30){let r=t.length,a=s.idx,o=1e9;for(let l=-10;l<=i;l++){let c=(s.idx+l+r)%r,h=(t[c][0]-e)**2+(t[c][1]-n)**2;h<o&&(o=h,a=c)}return a<s.idx-r/2?s.lap++:a>s.idx+r/2&&s.lap--,s.off=Math.sqrt(o),a}var Tl,Kf=Ne(()=>{ln();zn();Tl=class{constructor(t,e,n,i,r){Object.assign(this,{v:t,track:e,idx:n,skill:i,lane:r,stuck:0,prog:0,lap:0,side:0})}think(t,e,n=0){let i=this.v,r=this.track,a=r.line,o=a.length;this.idx=uh(this,a,i.x,i.z,24);let l=Math.round(xt(1.5+i.speed*.14,2,11)),c=(this.idx+l)%o,h=r.tan[c],u=this.lane;for(let M of e){if(M===i)continue;let b=M.x-i.x,T=M.z-i.z,A=b*Math.sin(i.yaw)+T*Math.cos(i.yaw),S=b*Math.cos(i.yaw)-T*Math.sin(i.yaw);A>0&&A<16&&Math.abs(S)<2.6&&(u+=(S>0?-1:1)*2.6)}this.side+=xt(u-this.side,-3*t,3*t);let f=a[c][0]+h[1]*this.side,d=a[c][1]-h[0]*this.side,g=Bt(f,d);if(g>-2.4){let M=$n(f,d);f-=M[0]*(g+2.4),d-=M[1]*(g+2.4)}let x=Math.atan2(f-i.x,d-i.z),m=Hi(x-i.yaw),p=95,_=9.81*i.spec.grip*(.65+.2*this.skill+n*.08);for(let M=0;M<84;M++){let b=Math.abs(r.curv[(this.idx+M)%o]),T=Math.sqrt(_/Math.max(b,.0011)),A=Math.max(0,M*4-6);p=Math.min(p,Math.sqrt(T*T+2*6.4*A))}p*=1+n*.06;let y=p-i.speed,v={steer:xt(m*2.6-i.r*.12,-1,1),throttle:y>0?xt(.35+y*.25,0,1)*(.86+.14*this.skill+n*.1):0,brake:y<-1?xt(-y*.35,0,1):0,hand:!1,nitro:!1,noReverse:!0};if(i.speed<1.5?this.stuck+=t:this.stuck=Math.max(0,this.stuck-t*2),this.stuck>2.2){let M=a[this.idx],b=r.tan[this.idx];i.reset(M[0],M[1],Math.atan2(b[0],b[1])),this.stuck=0}return v}}});var El,Jf=Ne(()=>{ln();El=class{constructor(t){this.on=t,this.reset()}reset(){this.total=0,this.cur=0,this.mult=1,this.best=0,this.time=0,this.links=0,this.idle=0,this.active=!1,this.side=0,this.walls=0,this.near=0,this.wallT=0,this.long=0,this.maxAngle=0,this.topSpeed=0,this.count=0,this.angle=0,this.flips=0}update(t,e,n){let i=Math.abs(e.beta);if(this.angle=i,e.hit>6&&this.active){this.on("crash",this.cur*this.mult),this.end(!0);return}if(e.drifting&&i<1.75){let r=Math.sign(e.beta);if(!this.active)this.active=!0,this.cur=0,this.mult=1,this.time=0,this.links=0,this.walls=0,this.maxAngle=0,this.topSpeed=0,this.side=r,this.peak=0,this.on("start");else if(r!==this.side){this.side=r;let o=this.peak>.34;if(this.peak=0,o&&this.time>.5){this.links++,this.flips++;let l=300+this.links*120;this.cur+=l,this.on("link",l,this.links)}}this.peak=Math.max(this.peak||0,i),this.idle=0,this.time+=t,this.long=Math.max(this.long,this.time),this.maxAngle=Math.max(this.maxAngle,i),this.topSpeed=Math.max(this.topSpeed,e.speed),this.near=n<1.5?xt(1.5-n,.2,1):0,this.near?(this.wallT+=t,this.wallT>.22&&!this.wallHit&&(this.wallHit=!0,this.walls++,this.cur+=400,this.on("wall",400))):(this.wallT=0,this.wallHit=!1),this.cur+=t*210*xt(i/.6,.25,1.7)*xt(e.speed/17,.4,3.2)*(1+this.near*1.2);let a=Math.min(8,1+Math.floor(this.time/2.2)*.5+this.links*.5+this.walls*.25);a>this.mult&&(this.mult=a,this.on("mult",a))}else this.active&&(this.near=0,this.idle+=t,i>2.2&&e.speed>4?(this.on("spin"),this.end(!0)):(this.idle>1.25||e.speed<3)&&this.end(!1))}end(t){if(this.active){if(this.active=!1,!t&&this.cur>120){let e=Math.round(this.cur*this.mult);this.total+=e,this.count++,this.last={points:e,time:this.time,links:this.links,walls:this.walls,angle:this.maxAngle,speed:this.topSpeed},e>this.best&&(this.best=e),this.on("bank",e,this.last)}this.cur=0,this.mult=1}}}});var jf,Al,Qf=Ne(()=>{ln();zn();Gi();jf=["Chase","Close cinematic","Low angle","Front bumper","Side follow","Cockpit"],Al=class{constructor(t){this.cam=t,this.mode=0,this.yaw=0,this.fov=60,this.blend=1,this.p=new I,this.t=new I,this.p0=new I,this.t0=new I,this.auto=0,this.side=1,this.shake=0,this.shakeOn=!0,this.driftCam=!0,this.acc=0,this.orbit=0,this.time=0}snap(t){this.yaw=t.yaw,this.blend=1,this.auto=0,this.acc=0}next(){return this.cut(),this.mode=(this.mode+1)%jf.length,jf[this.mode]}cut(){this.p0.copy(this.p),this.t0.copy(this.t),this.blend=0}free(t,e,n,i,r=.75){for(let c=0;c<6;c++){let h=Bt(n,i);if(h<-r)break;let u=$n(n,i);n-=u[0]*(h+r+.05),i-=u[1]*(h+r+.05)}let a=n-t,o=i-e,l=Math.hypot(a,o);if(l<3){let c=3/(l||1);return[t+(l?a*c:0),e+(l?o*c:3)]}return[n,i]}drive(t,e,n,i){this.show=!1,this.time+=n;let r=e.S,a=t.speed,o=a>4&&t.vf>0?Math.atan2(t.vx,t.vz):t.yaw,l=xt(Hi(o-t.yaw),-1.2,1.2),c=t.yaw+l*(this.mode===2?.45:.62);this.yaw+=Hi(c-this.yaw)*(1-Math.exp(-n*pt(4,7.5,_e(4,30,a)))),this.yaw=Hi(this.yaw),this.acc=We(this.acc,xt(t.ax,-9,9),3,n);let h=(y,v)=>[Math.sin(y)*v,Math.cos(y)*v],u=t.x,f=t.z,d=_e(10,75,a),g=this.p,x=this.t,m=60,p=this.mode,_=this.driftCam&&i.active&&i.time>1.6&&(p===0||p===1);if(_&&(this.side=Math.sign(t.beta)||this.side),this.auto=We(this.auto,_?1:0,_?1.5:2.4,n),p<=2||p===4){let y,v,M,b=0,T=3.4;p===0?(y=5.7+d*1.1+this.acc*.055,v=1.95-d*.25,M=.95,m=58+d*20):p===1?(y=4.35+this.acc*.04,v=1.15,M=.82,b=.16,m=50+d*18):p===2?(y=4.7,v=.42,M=.72,b=.24,m=64+d*16):(y=5.2,v=.95,M=.62,b=-1.45,T=.6,m=50+d*10);let A=this.auto,S=A*A*(3-2*A);b+=this.side*S*.72,y+=S*.5,v=pt(v,.85,S*.8),T=pt(T,1.3,S),m=pt(m,56+d*10,S),this.cam.aspect<.95&&(y*=1.12,v*=1.16);let w=h(this.yaw+b,-y),[R,N]=this.free(u,f,u+w[0],f+w[1]);g.set(R,v,N);let U=h(this.yaw+b*.35,T);x.set(u+U[0],M,f+U[1])}else{let y=(v,M,b=0)=>[u+Math.sin(t.yaw)*v+Math.cos(t.yaw)*b,M,f+Math.cos(t.yaw)*v-Math.sin(t.yaw)*b];if(p===3)g.set(...y(1.55,1.02-t.pitch*.6)),x.set(...y(20,.35)),m=70+d*18;else{let v=e.S,M=v.type===0?-.1:v.type===3?-.72:-.3;g.set(...y(M,v.ry(M)-.205+t.heave*.5,.36));let b=t.beta*.35;x.set(g.x+Math.sin(t.yaw+b)*10,g.y-1.15-t.pitch*6,g.z+Math.cos(t.yaw+b)*10),m=74+d*8}}t.nitroOn&&(m+=6),this.fov=We(this.fov,m,3.2,n),this.shake=We(this.shake,d*d*.32+t.wheelspin*.12+(t.nitroOn?.3:0)+(t.drifting?.1:0),5,n),this.bump=Math.max(0,(this.bump||0)-n*2.2),this.apply(n,t.roll*(p===5?1:-.25))}apply(t,e=0){let n=this.cam,i=this.p,r=this.t;if(this.blend<1){this.blend=Math.min(1,this.blend+t*1.7);let h=_e(0,1,this.blend);n.position.lerpVectors(this.p0,i,h),this.tmp??=new I,this.tmp.lerpVectors(this.t0,r,h)}else n.position.copy(i),(this.tmp??=new I).copy(r);let a=this.shakeOn?(this.shake||0)*.035+(this.bump||0)*.16:0,o=this.time;n.position.x+=Math.sin(o*41)*a,n.position.y=Math.max(.22,n.position.y+Math.sin(o*53+1)*a*.8),n.position.z+=Math.cos(o*47)*a,n.up.set(0,1,0),n.lookAt(this.tmp),e&&n.rotateZ(e*.5);let l=this.fov;if(n.aspect<.95){let h=this.show?46:pt(47,58,xt((this.fov-56)/22));l=Math.min(92,2*Math.atan(Math.tan(h*Math.PI/360)/n.aspect)*180/Math.PI),(this.mode!==5&&this.mode!==3||this.show)&&n.rotateX(-(this.show?.02:.19))}Math.abs(n.fov-l)>.02&&(n.fov=l,n.updateProjectionMatrix())}showcase(t,e,n,i=0){this.show=!0;let r=this.cam.aspect<.95;this.time+=e,this.orbit+=e*(n?.1:0)+i;let a=this.time*.11,o=n?t.yaw+.62+this.orbit:t.yaw+.55+Math.sin(a)*.34,l=(n?6.1:6.4)*(r?1.12:1),c=n?1.35:.95+Math.sin(a*.7)*.25;this.p.set(t.x+Math.sin(o)*l,c,t.z+Math.cos(o)*l);let h=r?0:n?-1:-1.5;this.t.set(t.x+Math.cos(o)*h,r?n?-1.5:-.55:innerWidth>800?.62:.1,t.z-Math.sin(o)*h),this.fov=n?38:36,this.shake=0,this.apply(e)}replay(t,e,n){this.show=!0,this.time+=e;let i=Math.floor(n/2.6)%5;if(i!==this.shot){this.shot=i;let a=t.yaw+(i%2?1:-1)*.5,o=Math.max(9,t.speed*.9),l=t.x+Math.sin(t.yaw)*o+Math.cos(a)*3.4*(i%2?1:-1),c=t.z+Math.cos(t.yaw)*o-Math.sin(a)*3.4*(i%2?1:-1);for(let h=0;h<6;h++){let u=Bt(l,c);if(u>-1){let f=$n(l,c);l-=f[0]*(u+1.1),c-=f[1]*(u+1.1)}}this.fx=l,this.fz=c,this.blend=1}let r=(a,o,l)=>{let[c,h]=this.free(t.x,t.z,t.x+Math.sin(t.yaw+a)*o,t.z+Math.cos(t.yaw+a)*o);this.p.set(c,l,h)};if(i===0||i===3){this.p.set(this.fx,i?.5:1.1,this.fz),this.t.set(t.x,.6,t.z);let a=Math.hypot(this.fx-t.x,this.fz-t.z);this.fov=xt(420/Math.max(a,7),16,58)}else i===1?(r(2.5,4.4,.42),this.t.set(t.x,.6,t.z),this.fov=46):i===2?(r(-1.25+this.time*.12%1,5,.8),this.t.set(t.x,.55,t.z),this.fov=42):(r(.55,5.4,.65),this.t.set(t.x,.6,t.z),this.fov=44);this.shake=.2,this.apply(e)}}});var Cl,ws,fh=Ne(()=>{Cl=[{id:"free",name:"Free roam",text:"Drive anywhere in the city. No clock, light traffic."},{id:"drift",name:"Drift mode",text:"Two minutes. Bank the biggest score you can."},{id:"race",name:"Race",text:"Against five AI rivals, five circuits to choose from.",track:!0},{id:"time",name:"Time attack",text:"You, the circuit and the clock.",track:!0},{id:"challenge",name:"Drift challenge",text:"Six drift objectives, one after another."}],ws=[{id:"c1",name:"First slide",goal:"Bank 4 000 points in one combo",place:[-256,120,1.35],time:90,reward:1500,val:s=>s.lastPoints,need:4e3},{id:"c2",name:"Hold it",goal:"Hold one drift for 7 seconds",place:[-256,160,1.8],time:90,reward:2e3,val:s=>s.longest,need:7,unit:" s"},{id:"c3",name:"Switchback",goal:"Link 4 direction changes in one combo",place:[-20,300,3.1],time:100,reward:2500,val:s=>s.maxLinks,need:4},{id:"c4",name:"Kiss the wall",goal:"Get 3 wall runs in one combo",place:[-300,-46,2.13],time:120,reward:3e3,val:s=>s.maxWalls,need:3},{id:"c5",name:"High speed",goal:"Drift past 20° at 140 km/h or more",place:[120,-350,1.5],time:100,reward:3500,val:s=>s.fastDrift*3.6,need:140,unit:" km/h"},{id:"c6",name:"City master",goal:"Bank 60 000 points in total",place:[150,150,-1.4],time:150,reward:8e3,val:s=>s.total,need:6e4}]});var Bn,Ex,Ax,Cx,Re,td=Ne(()=>{wl();hh();fh();zn();xa();ln();Bn=document.getElementById("ui"),Ex=["#c9ccd2","#15264f","#1b1d20","#0f3d33","#6b6f78","#b88a2e","#2b5fa8","#d9d4c7","#4b2a63","#8b1a1a","#1f6b73","#e8e8ea"],Ax=["#3a3a40","#101012","#d8d8dc","#c7a253","#8a5a3a","#7d1230"],Cx=["#7a0f26","#ff3b52","#3d7bff","#6a4dff","#19d3e6","#ff7a2f","#f3ebe2"],Re={open(s,t=""){Bn.innerHTML=`<section class="scr ${t}">${s}</section>`,Bn.className="on",Bn.querySelector(".p,.mi,.mode:not([disabled])")?.focus({preventScroll:!0})},close(){Bn.className="",Bn.innerHTML="",document.getElementById("view").focus({preventScroll:!0})},menu(){this.open(`<p class="jp">夜走</p><h1>Night<br> Run</h1><h2>Drift Culture</h2><nav><button class="mi" data-a="play">Play</button><button class="mi" data-a="garage">Garage</button><button class="mi" data-a="settings">Settings</button><button class="mi" data-a="controls">Controls</button></nav><div class="foot"><span>Car<b>${ai(Rt.car).name}</b></span><span>Credits<b>${Se(Rt.credits)}</b></span><span>Best combo<b>${Se(Rt.best.combo)}</b></span>${document.fullscreenEnabled?'<button class="lnk" data-a="full">Full screen</button>':""}</div>`,"menu")},play(){let s=ws.filter(e=>Rt.done[e.id]).length,t={drift:Rt.best.drift?"Best "+Se(Rt.best.drift):"",challenge:s+" of 6 done",race:"",time:"",free:""};this.open(`<div class="title">Choose a mode</div><div class="modes">${Cl.map(e=>`<button class="mode" data-a="mode:${e.id}"><b>${e.name}</b><span>${e.text}</span><em>${t[e.id]}</em></button>`).join("")}</div><div class="acts"><button class="btn" data-a="menu">Back</button></div>`)},track(s){this.open(`<div class="title">${s==="race"?"Race":"Time attack"}</div><p class="sub">Pick a circuit.</p><div class="modes">${Si.map(t=>`<button class="mode" data-a="go:${s}:${t.id}"><b>${t.name}</b><span>${t.desc}. ${(t.length/1e3).toFixed(1)} km</span><em>${s==="race"?Rt.best.race[t.id]?"Best place "+Rt.best.race[t.id]:"":Rt.best.lap[t.id]?pn(Rt.best.lap[t.id]):""}</em></button>`).join("")}</div><div class="acts"><button class="btn" data-a="play">Back</button></div>`)},areas(){this.open(`<div class="title">Where to?</div><div class="modes two">${ga.map(s=>`<button class="mode" data-a="go:free:${s.id}"><b>${s.name}</b><span>${s.text}</span></button>`).join("")}</div><div class="acts"><button class="btn" data-a="play">Back</button></div>`)},challenge(){let s=!0;this.open(`<div class="title">Drift challenge</div><div class="modes">${ws.map(t=>{let e=Rt.done[t.id],n=s;return e||(s=!1),`<button class="mode" ${n?"":"disabled"} data-a="go:challenge:${t.id}"><b>${t.name}</b><span>${t.goal}. ${t.time} seconds</span><em>${e?"Done":n?Se(t.reward)+" credits":"Locked"}</em></button>`}).join("")}</div><div class="acts"><button class="btn" data-a="play">Back</button></div>`)},garage(s,t=0){let e=ai(s),n=Yi(e),i=Rt.owned.includes(s),r=Bn.querySelector(".opts")?.scrollTop||0,a=(c,h)=>`<div class="sw">${h.map(u=>`<button style="background:${u}" class="${n[c].toLowerCase()===u?"on":""}" data-a="look:${c}:${u}" aria-label="${c} ${u}"></button>`).join("")}</div>`,o=(c,h)=>`<div class="seg">${h.map(([u,f])=>`<button class="${String(n[c])===String(u)?"on":""}" data-a="look:${c}:${u}">${f}</button>`).join("")}</div>`;this.open(`<header><div><div class="title">${e.name}<i>${e.jp}</i></div><p class="sub">${e.desc}</p></div><div class="cred"><span>Credits</span>${Se(Rt.credits)}</div></header><div class="opts">
     <div class="opt">${["Power","Grip","Agility"].map((c,h)=>`<div class="stat">${c}<i><u style="width:${e.stats[h]}%"></u></i></div>`).join("")}</div>
     <div class="opt"><p>Paint</p>${e.locked?'<div class="lock">Burgundy metallic over piano black. Factory one-off, permanently fixed.</div>':a("paint",Ex)}</div>
     <div class="opt"><p>Rims</p>${o("rim",Zf.map((c,h)=>[h,c]))}</div><div class="opt"><p>Rim color</p>${a("wheel",Ax)}</div>
     <div class="opt"><p>Spoiler</p>${o("spoiler",[[0,"None"],[1,"Street"],[2,"GT wing"],[3,"Drift wing"]])}</div><div class="opt"><p>Body kit</p>${o("kit",[[0,"Stock"],[1,"Aero kit"]])}</div>
     <div class="opt"><p>Window tint</p>${o("tint",[[.2,"Light"],[.5,"Medium"],[.72,"Dark"],[.95,"Limo"]])}</div><div class="opt"><p>Neon underglow</p>${o("glowOn",[[!1,"Off"],[!0,"On"]])}<div style="height:7px"></div>${a("glow",Cx)}</div></div>
     <footer><div class="cars">${bl.map(c=>`<button class="${c.id===s?"on":""}" data-a="car:${c.id}">${c.name}<small>${Rt.owned.includes(c.id)?Rt.car===c.id?"Selected":"Owned":Se(c.price)+" credits"}</small></button>`).join("")}</div>${i?`<button class="btn p" data-a="use:${s}">Drive this car</button>`:`<button class="btn p" data-a="buy:${s}" ${Rt.credits<e.price?"disabled":""}>Buy for ${Se(e.price)}</button>`}<button class="btn" data-a="menu">Back</button></footer>`,"gar");let l=Bn.querySelector(".opts");l.scrollTop=r,document.activeElement?.blur?.()},settings(s="menu"){let t=Rt.set,e=(n,i,r)=>`<div class="row"><div>${i}<small>${r}</small></div><div class="seg"><button class="${t[n]?"":"on"}" data-a="set:${n}:0">Off</button><button class="${t[n]?"on":""}" data-a="set:${n}:1">On</button></div></div>`;this.open(`<div class="title">Settings</div><div class="pan"><div class="row"><div>Graphics<small>Auto lowers detail when frames drop</small></div><div class="seg">${["auto","low","medium","high","ultra"].map(n=>`<button class="${t.quality===n?"on":""}" data-a="set:quality:${n}">${n[0].toUpperCase()+n.slice(1)}</button>`).join("")}</div></div>
     <div class="row"><div>Sound</div><input type="range" id="vol" data-r="vol" min="0" max="1" step=".05" value="${t.vol}" aria-label="Sound volume"></div><div class="row"><div>Music</div><input type="range" id="mus" data-r="mus" min="0" max="1" step=".05" value="${t.mus}" aria-label="Music volume"></div>
     <div class="row"><div>Steering<small>Higher turns harder and faster</small></div><input type="range" id="sens" data-r="sens" min=".6" max="1.6" step=".05" value="${t.sens}" aria-label="Steering sensitivity"></div>
     ${document.body.classList.contains("touch")?e("autogas","Auto gas","Accelerates by itself and slows for corners")+e("lane","Steering help","Gently keeps the car off the walls"):""}
     ${e("assist","Drift assist","Helps with counter-steer and stops spins")}${e("driftCam","Drift camera","Swings out low and wide on long slides")}${e("shake","Camera shake","Shake at speed and on impact")}${e("line","Racing line","Arrows on the road in races")}
     <div class="row"><div>Speed</div><div class="seg"><button class="${t.mph?"":"on"}" data-a="set:mph:0">km/h</button><button class="${t.mph?"on":""}" data-a="set:mph:1">mph</button></div></div>
     <div class="row"><div>Progress<small>Clears credits, cars and records</small></div><div class="seg"><button data-a="wipe:${s}">Reset progress</button></div></div></div><div class="acts"><button class="btn p" data-a="${s}">Done</button></div>`,"dk")},controls(s="menu"){let t=document.body.classList.contains("touch");this.open(`<div class="title">Controls</div><div class="pan"><div class="keys">${t?[["Steer","Slide left thumb"],["Drift","Hold Drift"],["Slow down","Brake"],["Boost","Nitro"]].map(([e,n])=>`<p><span>${e}</span><b>${n}</b></p>`).join(""):[["Accelerate","W","↑"],["Brake, reverse","S","↓"],["Steer left","A","←"],["Steer right","D","→"],["Handbrake","Space"],["Nitro","Shift"],["Change camera","C"],["Reset car","R"],["Instant replay","V"],["Pause","Esc"]].map(([e,...n])=>`<p><span>${e}</span><span>${n.map(i=>`<kbd>${i}</kbd>`).join("")}</span></p>`).join("")}</div>
     <ol class="tips"><li>Start: turn in at 60 to 120 km/h and tap the handbrake, or hold full lock on the gas.</li><li>Hold: stay on the gas. Steer into the corner for more angle, release for less.</li><li>Link: steer the other way to swing straight into the next slide.</li><li>Exit: counter-steer gently, then center the wheel.</li></ol><p class="sub">Gamepads work too: triggers for gas and brake, A for handbrake, B for nitro.</p></div><div class="acts"><button class="btn p" data-a="${s}">Done</button></div>`,"dk")},pause(){this.open('<div class="title">Paused</div><nav><button class="mi" data-a="resume">Resume</button><button class="mi" data-a="restart">Restart</button><button class="mi" data-a="psettings">Settings</button><button class="mi" data-a="pcontrols">Controls</button><button class="mi" data-a="quit">Quit to menu</button></nav>',"menu")},result(s){this.open(`<div class="title">${s.title}</div><div style="margin-top:auto"><div class="big">${s.big}</div>${s.best?`<p class="newbest">${s.best}</p>`:""}<dl class="res">${s.rows.map(([t,e])=>`<dt>${t}</dt><dd>${e}</dd>`).join("")}</dl></div><div class="acts">${s.next?`<button class="btn p" data-a="${s.next[1]}">${s.next[0]}</button><button class="btn" data-a="restart">Again</button>`:'<button class="btn p" data-a="restart">Again</button>'}<button class="btn" data-a="quit">Menu</button></div>`)},bind(s,t,e){Bn.addEventListener("click",n=>{let i=n.target.closest("[data-a]");i&&s(i.dataset.a)}),Bn.addEventListener("input",n=>{n.target.dataset.r&&t(n.target.dataset.r,+n.target.value)}),Bn.addEventListener("pointerover",n=>{let i=n.target.closest("button");i&&i!==this._h&&(this._h=i,e())}),Bn.addEventListener("keydown",n=>{let i={ArrowDown:1,ArrowUp:-1}[n.key];if(!i||n.target.type==="range")return;let r=[...Bn.querySelectorAll("button:not([disabled])")],a=r.indexOf(document.activeElement);r[(a+i+r.length)%r.length]?.focus(),n.preventDefault()})}}});var ed={};Ei(ed,{Game:()=>dh});var Rx,dh,nd=Ne(()=>{Gi();Ms();Hf();wl();hh();Kf();Jf();Qf();fh();zn();xa();td();ln();Rx=[["raijin",{paint:"#0f3d33",wheel:"#c7a253"}],["kitsune",{paint:"#b88a2e",wheel:"#101012",glowOn:!1}],["tsubame",{paint:"#2b5fa8",wheel:"#d8d8dc",spoiler:2,kit:1}],["raijin",{paint:"#d9d4c7",wheel:"#101012",spoiler:3,rim:4}],["kitsune",{paint:"#4b2a63",wheel:"#d8d8dc",spoiler:2,rim:1}]],dh=class{constructor(t,e,n,i,r,a){Object.assign(this,{R:t,city:e,fx:n,audio:i,hud:r,input:a}),this.rig=new Al(t.cam),this.state="menu",this.models={},this.rivals=[],this.time=0,this.key=new I(0,22,0),this.tail=new xe,this.score=new El((o,l,c)=>this.onScore(o,l,c)),this.applySettings(),this.setCar(Rt.car),this.toMenu(!0),Re.bind(o=>this.act(o),(o,l)=>{Rt.set[o]=l,jn(),this.applySettings()},()=>this.audio.ui("tick"))}applySettings(){let t=Rt.set;this.rig.driftCam=t.driftCam,this.rig.shakeOn=t.shake,this.v&&(this.v.assist=t.assist?1:.35,this.v.sens=t.sens),this.input.sens=t.sens,this.input.auto=t.autogas,this.input.lane=t.lane,document.body.classList.toggle("manualgas",!t.autogas),this.audio.setVol(t.vol,t.mus),this.fx.chev&&(this.fx.chev.visible=t.line)}setQuality(t){let e=this.R;e.auto=t==="auto",e.setQuality(t==="auto"?e.start:t)}setCar(t){let e=ai(t);this.model&&(this.model.group.visible=!1);let n=this.models[t];n||(n=this.models[t]=new ya(e,Yi(e),{detail:1}),n.beam.visible=!1,n.mCab.material.side=Oe,this.R.scene.add(n.group)),n.group.visible=!0,this.model=n;let i=this.v;this.v=new va(e.spec),this.v.obstacles=this.city.obstacles,this.v.assist=Rt.set.assist?1:.35,this.v.sens=Rt.set.sens,i&&this.v.reset(i.x,i.z,i.yaw),this.fx.attach(n),this.R.cubeHide=n.group,this.R.cubeFull=!0,this.carId=t}place(t,e,n){this.v.reset(t,e,n),this.rig.snap(this.v),this.R.cubeFull=!0,this.lampSnap=!0}toMenu(t){this.state="menu",this.mode=null,this.clearRivals(),this.fx.setLine(null),this.fx.clear(),this.hud.show(!1),this.carId!==Rt.car&&this.setCar(Rt.car),this.place(-229.5,-87.5,1.02),this.rig.time=0,this.model.setLook(Yi(ai(Rt.car))),Re.menu(),t||this.fade()}toGarage(){this.state="garage",this.place(ri.x-22,ri.z+8,-1.9),this.rig.orbit=0,Re.garage(this.carId),this.fade()}fade(){if(location.search.includes("manual"))return;let t=document.getElementById("fade");t.style.transition="none",t.style.opacity=1,requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.transition="",t.style.opacity=0}))}clearRivals(){for(let t of this.rivals)t.m.group.visible=!1;this.rivals=[]}addRivals(t,e,n,i,r){this.pool??=[];let a=t.line,o=a.length;for(let l=0;l<e;l++){let c=this.pool[l];if(!c){let[g,x]=Rx[l],m=ai(g);c=this.pool[l]=new ya(m,{...m.look,...x},{detail:0}),this.R.scene.add(c.group)}c.group.visible=!0;let h=new va(c.def.spec);h.ai=!0,h.obstacles=this.city.obstacles;let u=(r(l)%o+o)%o,f=t.tan[u],d=i*(l%2?-1:1);h.reset(a[u][0]+f[1]*d,a[u][1]-f[0]*d,Math.atan2(f[0],f[1])),this.rivals.push({m:c,v:h,d:new Tl(h,t,u,n-.07*l,i?(l%3-1)*1.1:0),name:c.def.name})}}start(t,e){if(this.audio.start(),this.earned=0,this.args=[t,e],this.mode=Cl.find(n=>n.id===t),Re.close(),this.clearRivals(),this.fx.clear(),this.score.reset(),this.t=0,this.count=0,this.finished=null,this.rec=[],this.recT=0,this.st={lastPoints:0,longest:0,maxLinks:0,maxWalls:0,fastDrift:0,total:0},this.trk=null,this.laps=[],this.wrong=0,this.carId!==Rt.car&&this.setCar(Rt.car),this.v.nitro=.6,t==="race"||t==="time"){let n=this.trk=Si.find(h=>h.id===e),i=n.line.length,r=t==="race"?26:8,a=i,o=i-r,l=n.tan[o],c=t==="race"?-1.9:0;this.place(n.line[o][0]+l[1]*c,n.line[o][1]-l[0]*c,Math.atan2(l[0],l[1])),this.pr={idx:o,lap:0},this.lapT=0,this.fx.setLine(n),this.fx.chev.visible=Rt.set.line,t==="race"&&this.addRivals(n,5,.95,1.9,h=>i-6-h*4),this.count=3.6,this.hud.hint(t==="race"?n.laps+" laps. Follow the arrows. Red means brake.":this.input.touch?"Cross the line to start the clock.":"Cross the line to start the clock. R returns you to the track.",7)}else if(this.fx.setLine(null),t==="free"){this.place(...(ga.find(n=>n.id===e)||ga[0]).at),this.addRivals(Si[0],3,-1.1,0,n=>120+n*190);for(let n of this.rivals)n.cruise=17+Math.random()*7;this.hud.hint(this.input.touch?"Slide your left thumb to steer. Tap Drift in a corner.":"W to drive. Turn in and tap Space to drift.",8)}else if(t==="drift")this.place(-280,158,1.75),this.limit=120,this.count=3.6,this.hud.hint("Link slides without straightening up. The multiplier keeps growing.",8);else{let n=this.ch=ws.find(i=>i.id===e);this.place(...n.place),this.limit=n.time,this.count=3.6,this.hud.hint(n.goal,9)}this.v.nitro=.6,this.state="drive",this.input.live=!0,this.hud.show(!0),this.hud.msg(""),this.fade(),this.cd=null}restart(){this.start(...this.args)}pause(){this.state==="drive"&&(this.state="pause",this.hud.show(!1),this.input.live=!1,this.input.k={},Re.pause())}resume(){this.mode&&(Re.close(),this.hud.show(!0),this.state="drive",this.input.live=!0)}resetCar(){if(this.state!=="drive"||this.count>0)return;let t=this.v,e,n;if(this.trk){let i=this.pr.idx;e=this.trk.line[i],n=this.trk.tan[i]}else{let i=null,r=1e9;for(let u of Qe){let f=Zn(u.line,t.x,t.z),d=Math.hypot(u.line[f][0]-t.x,u.line[f][1]-t.z)-u.hw;d<r&&(r=d,i=[u,f])}let a=i[0].line,o=xt(i[1],1,a.length-2),l=a[o-1],c=a[o+1],h=Math.hypot(c[0]-l[0],c[1]-l[1]);e=Bt(t.x,t.z)<-4?[t.x,t.z]:a[o],n=[(c[0]-l[0])/h,(c[1]-l[1])/h],n[0]*Math.sin(t.yaw)+n[1]*Math.cos(t.yaw)<0&&(n=[-n[0],-n[1]])}this.score.end(!0),this.place(e[0],e[1],Math.atan2(n[0],n[1])),this.fade()}onScore(t,e,n){let i=this.hud,r=this.audio;if(this.state==="drive"){if(t==="link")i.pop("Transition +"+e),r.ui("mult");else if(t==="wall")i.pop("Wall run +"+e),r.ui("mult");else if(t==="mult")r.ui("mult");else if(t==="crash")e>400&&i.pop("Combo lost","x"),r.ui("no");else if(t==="spin")i.pop("Spin out","x");else if(t==="bank"){let a=e>4e4?"Legendary":e>18e3?"Insane":e>8e3?"Superb":e>3e3?"Great":"Good";i.pop("+"+Se(e),"b"),i.pop(a),r.ui("bank"),this.R.flash=.12;let o=this.st;o.lastPoints=Math.max(o.lastPoints,e),o.total=this.score.total,this.earn(e/12),e>Rt.best.combo&&(Rt.best.combo>0&&i.pop("Personal best"),Rt.best.combo=e),jn()}}}earn(t){return t=Math.round(t),Rt.credits+=t,this.earned=(this.earned||0)+t,t}act(t){let[e,n,i]=t.split(":"),r=this.audio;if(r.start(),r.ui(e==="menu"||e==="quit"?"tick":"ok"),e==="play")Re.play();else if(e==="menu")this.state==="garage"?this.toMenu():Re.menu();else if(e==="garage")this.toGarage();else if(e==="settings")Re.settings();else if(e==="controls")Re.controls();else if(e==="mode")n==="free"?Re.areas():n==="race"||n==="time"?Re.track(n):n==="challenge"?Re.challenge():this.start(n);else if(e==="go")this.earned=0,this.start(n,i);else if(e==="car")this.setCar(n),this.model.setLook(Yi(ai(n))),Re.garage(n);else if(e==="use")Rt.car=n,jn(),this.toMenu();else if(e==="buy"){let a=ai(n);Rt.credits>=a.price&&!Rt.owned.includes(n)&&(Rt.credits-=a.price,Rt.owned.push(n),Rt.car=n,jn(),r.ui("bank"),Re.garage(n))}else if(e==="look"){let a=ai(this.carId);if(n==="paint"&&a.locked)return;let o=i==="true"?!0:i==="false"?!1:["rim","spoiler","kit","tint"].includes(n)?+i:i;(Rt.looks[a.id]??={})[n]=o,n==="glow"&&(Rt.looks[a.id].glowOn=!0),jn(),this.model.setLook(Yi(a)),Re.garage(a.id)}else if(e==="set")Rt.set[n]=n==="quality"?i:i==="1",jn(),this.applySettings(),n==="quality"&&this.setQuality(i),Re.settings(this.state==="pause"?"pmenu":"menu");else if(e==="wipe")rh(),this.setCar("kurenai"),this.place(this.v.x,this.v.z,this.v.yaw),Re.settings(n);else if(e==="full"){let a=document.documentElement;(document.fullscreenElement?document.exitFullscreen():a.requestFullscreen?.())?.then?.(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch?.(()=>{})}else e==="resume"?this.resume():e==="restart"?this.restart():e==="quit"?this.toMenu():e==="psettings"?Re.settings("pmenu"):e==="pcontrols"?Re.controls("pmenu"):e==="pmenu"?Re.pause():e==="pause"&&this.pause()}key_(t){let e=t.code;this.audio.start(),e==="Escape"?(this.state==="drive"?this.pause():this.state==="pause"?this.resume():this.state==="replay"?this.endReplay():this.state==="garage"?this.toMenu():this.state==="menu"&&Re.menu(),t.preventDefault()):this.state==="drive"?e==="KeyC"?this.camNext():e==="KeyR"?this.resetCar():e==="KeyV"?this.replay():e==="KeyP"&&this.pause():this.state==="replay"&&e==="KeyV"&&this.endReplay()}camNext(){this.hud.hint(this.rig.next()+" camera",1.6)}record(t){let e=this.v;for(this.rec.push({dt:t,x:e.x,z:e.z,yaw:e.yaw,vx:e.vx,vz:e.vz,vl:e.vl,vf:e.vf,r:e.r,steer:e.steer,pitch:e.pitch,roll:e.roll,brake:e.brake,hand:e.hand,wheelspin:e.wheelspin,speed:e.speed,beta:e.beta,wheelRot:[...e.wheelRot],nitroOn:e.nitroOn,rpm:e.rpm,throttle:e.throttle,boost:e.boost,o:this.rivals.map(n=>[n.v.x,n.v.z,n.v.yaw,n.v.steer])}),this.recT=(this.recT||0)+t;this.recT>9&&this.rec.length>2;)this.recT-=this.rec.shift().dt}replay(){this.rec.length<60||this.count>0||(this.state="replay",this.input.live=!1,this.keep={...this.v,wheelRot:[...this.v.wheelRot]},this.ri=0,this.rt=0,this.rf=0,this.rig.shot=-1,this.hud.show(!1),this.fade())}endReplay(){Object.assign(this.v,this.keep),this.rec=[],this.recT=0,this.state="drive",this.input.live=!0,this.hud.show(!0),this.rig.snap(this.v),this.fade()}playRec(t,e){let n=this.rec;if(n.length<3)return!1;for(this.rf+=t;this.rf>n[this.ri].dt;)if(this.rf-=n[this.ri].dt,this.ri++,this.ri>=n.length-1&&(this.ri=0,this.rf=0,this.rt=0,this.rig.shot=-1,!e))return!1;let i=n[this.ri],r=n[this.ri+1],a=xt(this.rf/i.dt),o=this.v,l=h=>pt(i[h],r[h],a);Object.assign(o,r,{events:[],shiftT:0});for(let h of["x","z","vx","vz","roll","pitch","steer","speed"])o[h]=l(h);let c=r.yaw-i.yaw;return c>3&&(c-=6.283),c<-3&&(c+=6.283),o.yaw=i.yaw+c*a,o.wheelRot=i.wheelRot.map((h,u)=>pt(h,r.wheelRot[u],a)),this.rivals.forEach((h,u)=>{let f=i.o[u],d=r.o[u];f&&d&&Object.assign(h.v,{x:pt(f[0],d[0],a),z:pt(f[1],d[1],a),yaw:d[2],steer:d[3]})}),this.rt+=t/.45,!0}finish(t){this.finished=t,this.state="result",this.input.live=!1,this.input.k={},this.hud.show(!1),jn(),Re.result(t),this.ri=0,this.rf=0,this.rt=0,this.rig.shot=-1,this.audio.ui("bank"),this.fade()}rank(){let t=this.trk.line.length,e=this.pr.lap*t+this.pr.idx;return 1+this.rivals.filter(n=>n.end!==void 0||n.d.lap*t+n.d.idx>e).length}rules(t){let e=this.v,n=this.score,i=this.hud,r=this.mode.id,a=this.st;if(this.t+=t,n.active&&(a.longest=Math.max(a.longest,n.time),a.maxLinks=Math.max(a.maxLinks,n.links),a.maxWalls=Math.max(a.maxWalls,n.walls),e.drifting&&n.angle>.35&&(a.fastDrift=Math.max(a.fastDrift,e.speed))),this.areaT=(this.areaT||0)-t,this.areaT<=0&&(this.areaT=.5,this.areaN=_f(e.x,e.z)),r==="free")i.row([["Credits",Se(Rt.credits)]]),i.mode("Free roam",this.areaN);else if(r==="drift"||r==="challenge"){let o=this.limit-this.t;if(r==="drift"){if(i.mode("Drift mode",this.areaN),i.row([["Time",pn(Math.max(0,o))],...this.input.touch?[["Score",Se(n.total)]]:[],["Best",Se(Rt.best.drift)]]),o<=0&&(!n.active||o<-12)){n.end(!1);let l=n.total>Rt.best.drift;l&&(Rt.best.drift=n.total);let c=this.earned||0;this.finish({title:"Time",big:Se(n.total),best:l?"New record":"",rows:[["Best combo",Se(n.best)],["Longest drift",a.longest.toFixed(1)+" s"],["Direction changes",n.flips],["Credits earned",Se(c)]]})}}else{let l=this.ch,c=l.val(a);if(i.mode(l.name,l.goal),i.row([["Time",pn(Math.max(0,o))],["Now",(l.need>=1e3?Se(c):l.need<20&&l.unit?c.toFixed(1):Math.floor(c))+(l.unit||"")+" of "+Se(l.need)+(l.unit||"")]]),c>=l.need){let h=!Rt.done[l.id],u=this.earn(h?l.reward:l.reward*.2);Rt.done[l.id]=1;let f=ws.indexOf(l),d=ws[f+1];this.finish({title:l.name,big:"Cleared",best:"",rows:[["Goal",l.goal],["Time used",pn(this.t)],["Credits earned",Se(u)]],next:d?["Next challenge","go:challenge:"+d.id]:null})}else o<=0&&(!n.active||o<-10)&&this.finish({title:l.name,big:"Missed",best:"",rows:[["Goal",l.goal],["Best try",(l.need<20&&l.unit?c.toFixed(1):Se(c))+(l.unit||"")]]})}}else{let o=this.trk.line.length,l=this.pr,c=l.lap;if(l.idx=uh(l,this.trk.line,e.x,e.z,34),l.lap>0&&(this.lapT+=t),l.lap>c&&l.lap>(l.max||0)){if(l.max=l.lap,c>0){this.laps.push(this.lapT);let d=Rt.best.lap[this.trk.id],g=!d||this.lapT<d;g&&(Rt.best.lap[this.trk.id]=this.lapT),i.pop(pn(this.lapT),"b"),i.pop(g?"Best lap":"Lap "+c),this.audio.ui("bank"),jn(),r==="time"&&this.earn(g?1200:400)}if(this.lapT=0,r==="race"&&l.lap>this.trk.laps){let d=this.rank(),g=[6e3,3800,2500,1500,900,500][d-1];this.earn(g);let x=Rt.best.race[this.trk.id];(!x||d<x)&&(Rt.best.race[this.trk.id]=d);let m=["1st","2nd","3rd","4th","5th","6th"][d-1];this.finish({title:d===1?"You win":"Finish",big:m,best:!x||d<x?"Best result here":"",rows:[["Race time",pn(this.laps.reduce((p,_)=>p+_,0))],["Best lap",pn(Math.min(...this.laps))],["Drift points",Se(this.score.total)],["Prize",Se(g)+" credits"]]});return}if(r==="time"&&this.laps.length>=3){this.finish({title:this.trk.name,big:pn(Math.min(...this.laps)),best:Math.min(...this.laps)<=Rt.best.lap[this.trk.id]?"Track record":"",rows:this.laps.map((d,g)=>["Lap "+(g+1),pn(d)]).concat([["Record",pn(Rt.best.lap[this.trk.id])]])});return}}let h=this.trk.tan[l.idx],u=e.vx*h[0]+e.vz*h[1];this.wrong=e.speed>6&&u<-4?this.wrong+t:0;let f=l.off>30;i.msg(this.wrong>1.2?"Wrong way":f?this.input.touch?"Off course. Tap reset":"Off course. Press R":"",!0),r==="race"?(i.mode("Race",this.trk.name),i.row([["Position",this.rank()+" of "+(this.rivals.length+1)],["Lap",xt(l.lap,1,this.trk.laps)+" of "+this.trk.laps],["Time",pn(this.lapT)]])):(i.mode("Time attack",this.trk.name),i.row([["Lap",Math.max(1,l.lap)+" of 3"],["Time",pn(this.lapT)],["Record",pn(Rt.best.lap[this.trk.id]??1/0)]]))}}update(t){this.time+=t,ae.uTime.value=this.time;let e=this.v,n=this.state,i=t,r=1;if(n==="drive"){if(this.input.guide=null,this.trk&&this.input.touch){let y=this.trk.line,v=y[(this.pr.idx+Math.round(2+e.speed*.15))%y.length],M=Math.atan2(v[0]-e.x,v[1]-e.z)-Math.atan2(e.vx,e.vz);M=Math.atan2(Math.sin(M),Math.cos(M)),e.vf>4&&Math.abs(M)<1.4&&(this.input.guide=M)}let _=this.input.read(t,y=>y==="cam"?this.camNext():y==="reset"?this.resetCar():this.pause(),e);if(e.events=[],e.hit=0,this.count>0){let y=Math.ceil(this.count-.6);this.count-=t;let v=Math.ceil(this.count-.6);(v!==y||this.cd===null)&&(this.cd=1,v>0?(this.hud.msg(String(v)),this.audio.ui("count")):(this.hud.msg("Go"),this.audio.ui("go"))),e.throttle=We(e.throttle,_.throttle,8,t),e.rpm=We(e.rpm,900+e.throttle*e.spec.red*.72,6,t),e.wheelspin=We(e.wheelspin,_.throttle>.5&&_.brake>.5?.8:0,6,t),this.count<=.6&&(this.count=0,this.msgT=.8)}else{this.msgT>0&&(this.msgT-=t)<=0&&this.hud.msg("");let y=Math.max(1,Math.ceil(t*120-.01)),v=t/y,M=this.trk?.line.length,b=this.pr?this.pr.lap*M+this.pr.idx:0;for(let U of this.rivals){let F=U.cruise?0:xt((b-(U.d.lap*M+U.d.idx))/40,-1,1.2);U.inp=U.d.think(t,[e,...this.rivals.map(G=>G.v)],F),U.v.hit=0,U.cruise&&U.v.speed>U.cruise&&(U.inp.throttle=0),this.mode.id==="race"&&U.d.lap>this.trk.laps&&U.end===void 0&&(U.end=this.t)}for(let U=0;U<y;U++){e.step(v,_);for(let F of this.rivals)F.v.step(v,F.inp);for(let F=0;F<this.rivals.length;F++){let G=this.rivals[F].v,H=lh(e,G);H>1.5&&(this.bumped=H);for(let j=F+1;j<this.rivals.length;j++)lh(G,this.rivals[j].v)}}if(e.hit>2.4){let U=e.hit;this.fx.sparks(e.hitX,e.hitZ,-e.hitN[0]*-1,-e.hitN[1]*-1,e.vx,e.vz,Math.min(46,6+U*4|0)),this.hitT>0||(this.audio.hit(U),this.rig.bump=Math.min(1.2,U*.09),this.hitT=.16)}else Bt(e.x,e.z)>-1.35&&e.speed>14&&e.hit>.2&&this.fx.sparks(e.hitX,e.hitZ,e.hitN[0],e.hitN[1],e.vx,e.vz,2);this.hitT=(this.hitT||0)-t;let T=9,A=Math.sin(e.yaw),S=Math.cos(e.yaw),w=e.spec.len/2,R=e.spec.wid/2;for(let[U,F]of[[-1,1],[-1,-1],[1,1],[1,-1]])T=Math.min(T,-Bt(e.x+A*w*U+S*R*F,e.z+S*w*U-A*R*F));this.score.update(t,e,T),this.fx.coneHit(e,t)&&(this.audio.hit(2),this.hud.pop("Cone hit","x")),this.rules(t),this.state==="drive"&&this.record(t)}this.state==="drive"&&(this.hud.score(this.score),this.hud.update(t,e,this.rivals.map(y=>y.v),this.trk?.line)),e.events.some(y=>y==="up")&&e.rpm>e.spec.red*.8&&Math.random()>.4&&(this.fx.pop=1),this.fx.emitCar(e,t);for(let y of this.rivals)Math.hypot(y.v.x-e.x,y.v.z-e.z)<70&&this.fx.emitCar(y.v,t,1);this.state==="drive"&&this.rig.drive(e,this.model,t,this.score)}else if(n==="replay"||n==="result"){if(r=.45,i=t*r,!this.playRec(i,n==="result")&&n==="replay"){this.endReplay();return}this.fx.emitCar(e,i),this.rig.replay(e,t,this.rt*r)}else n==="menu"||n==="garage"?(e.rpm=900,e.brake=0,this.rig.showcase(e,t,n==="garage",this.drag||0),this.drag=(this.drag||0)*.9):i=0;if(n!=="pause"){this.model.sync(e,i),(n==="menu"||n==="garage")&&this.model.setLights(!0,!1);for(let _ of this.rivals)_.m.sync(_.v,i),_.m.group.visible=Math.hypot(_.v.x-this.R.cam.position.x,_.v.z-this.R.cam.position.z)<420}let a=this.lamp??={x:0,z:0};this.city.nearestLamp(e.x,e.z,a);let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l)||1,h=Math.min(c,17)/c;o=o*h+.01,l=l*h;let u=this.lampSnap?1:1-Math.exp(-t*3.2);this.lampSnap=!1,this.key.x+=(o-this.key.x)*u,this.key.z+=(l-this.key.z)*u;let f=this.R,d=e.x,g=e.z,x=Math.sin(e.yaw),m=Math.cos(e.yaw);f.key.target.position.set(d,0,g),f.key.position.set(d+this.key.x,20,g+this.key.z),f.key.intensity=n==="garage"?1.5:n==="menu"?.22:pt(.9,.35,_e(8,40,c)),f.focus.set(d,1.05,g);let p=this.model.u.uZf.value-.25;f.head.position.set(d+x*p,.66,g+m*p),f.head.target.position.set(d+x*30,-1.1+e.pitch*25,g+m*30),f.lightDir.set(x,-.035,m).normalize(),[.72,-.72].forEach((_,y)=>f.lights[y].set(d+x*p+m*_,.62,g+m*p-x*_)),this.tail.set(d-x*2.3,.7,g-m*2.3,e.brake>.1?1.1:.45),n!=="pause"&&this.fx.update(i,f.cam,this.tail,e.nitroOn&&n!=="menu"),f.speed=n==="drive"?_e(22,80,e.speed)*(e.nitroOn?1.35:1):n==="replay"||n==="result"?.12:0,f.flash=Math.max(0,f.flash-t*.8),this.city.update(f.cam.position,this.time,f.lod),this.audio.update(t,e,n==="drive"||n==="replay"||n==="result",n==="drive"?1:.62)}}});var sd=document.querySelector("#lbar u"),rd=document.getElementById("ltxt"),id=document.getElementById("load"),ur=(s,t)=>(sd.style.width=s+"%",rd.textContent=t,new Promise(e=>setTimeout(e,30)));try{(navigator.maxTouchPoints>0&&!matchMedia("(any-pointer:fine)").matches||location.search.includes("touch"))&&document.body.classList.add("touch"),await ur(12,"Laying out the roads");let{Renderer:s}=await Promise.resolve().then(()=>(Ms(),bf)),{City:t}=await Promise.resolve().then(()=>(Rf(),Cf)),{Effects:e}=await Promise.resolve().then(()=>(If(),Pf)),{AudioEngine:n}=await Promise.resolve().then(()=>(Df(),Lf)),{Hud:i}=await Promise.resolve().then(()=>(Of(),Ff)),{Input:r}=await Promise.resolve().then(()=>(kf(),Bf)),{Game:a}=await Promise.resolve().then(()=>(nd(),ed)),{save:o}=await Promise.resolve().then(()=>(xa(),Uf));await Promise.race([document.fonts?.ready,new Promise(T=>setTimeout(T,1500))]),await ur(34,"Starting the renderer");let l=new s(document.getElementById("view"));await ur(48,"Building the city");let c=new t(l.scene);l.ground=c.groundMesh,await ur(72,"Preparing the car");let h=new URLSearchParams(location.search).get("q");l.auto=o.set.quality==="auto";let u=l.gl.getContext(),f=u.getExtension("WEBGL_debug_renderer_info"),d=f?u.getParameter(f.UNMASKED_RENDERER_WEBGL):"",g=document.body.classList.contains("touch");l.start=g&&/Apple/i.test(d)?"medium":/Intel|Iris|UHD|Mali|Adreno|PowerVR|SwiftShader|llvmpipe/i.test(d)||document.body.classList.contains("touch")?"low":"high",l.setQuality(h||(l.auto?l.start:o.set.quality));let x=new e(l.scene,c),m=new n,p,_=new r(T=>p?.key_(T));p=new a(l,c,x,m,new i,_);for(let T of document.querySelectorAll("#tt button"))T.onclick=()=>({cam:()=>p.camNext(),reset:()=>p.resetCar(),pause:()=>p.pause()})[T.dataset.t]();for(let T of["touchend","click"])addEventListener(T,()=>m.start(),{passive:!0});addEventListener("contextmenu",T=>T.preventDefault());let y=document.getElementById("view"),v=null;addEventListener("pointerdown",T=>{m.start(),(T.target===y||T.target.classList?.contains("gar"))&&(v=T.clientX)}),addEventListener("pointermove",T=>{v!==null&&(p.drag=-(T.clientX-v)*.006,v=T.clientX)}),addEventListener("pointerup",()=>v=null);let M;addEventListener("resize",()=>{clearTimeout(M),M=setTimeout(()=>l.resize(),120)}),document.addEventListener("visibilitychange",()=>{document.hidden&&p.pause()}),await ur(88,"Compiling shaders"),p.update(.016),l.render(.016),await ur(96,"Lights on"),l.render(.016);let b=T=>{p.update(T),l.render(T)};if(window.__game=p,window.__step=b,!location.search.includes("manual")){let T=performance.now();l.gl.setAnimationLoop(A=>{let S=Math.min(.1,Math.max(.001,(A-T)/1e3));T=A,b(S),document.hidden||l.adapt(S)})}id.classList.add("off"),setTimeout(()=>id.remove(),900),window.__ready=1}catch(s){console.error(s),sd.parentNode.remove(),rd.textContent=/webgl/i.test(s.message)?"This browser could not start WebGL 2. Turn on hardware acceleration, or open the page in a current Chrome, Edge or Firefox.":"The game could not start: "+s.message}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
