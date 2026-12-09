(()=>{var lr=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var zf=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Hf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function kf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ds(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ud(){let n=Ds("canvas");return n.style.display="block",n}function Bc(...n){let t="THREE."+n.shift();Ns?Ns("log",t,...n):console.log(t,...n)}function dd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Wt(...n){n=dd(n);let t="THREE."+n.shift();if(Ns)Ns("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Xt(...n){n=dd(n);let t="THREE."+n.shift();if(Ns)Ns("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ts(...n){let t=n.join(" ");t in tu||(tu[t]=!0,Wt(...n))}function fd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function ls(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function zc(n,t){return(n%t+t)%t}function Gf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Vf(n,t,e){return n!==t?(e-n)/(t-n):0}function _r(n,t,e){return(1-e)*n+e*t}function Wf(n,t,e,i){return _r(n,t,1-Math.exp(-e*i))}function Xf(n,t=1){return t-Math.abs(zc(n,t*2)-t)}function Yf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function qf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Zf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Jf(n,t){return n+Math.random()*(t-n)}function Kf(n){return n*(.5-Math.random())}function $f(n){n!==void 0&&(eu=n);let t=eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jf(n){return n*gr}function Qf(n){return n*Us}function tp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ep(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Hc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function np(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*u,o*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(n,t){if(t.constructor===Float32Array)return n;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function gd(n,t){if(t.constructor===Float32Array)return n;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function ip(){let n={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vr]:{primaries:t,whitePoint:i,transfer:Sr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Fl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?no.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}function Hl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function Zl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ki.fromArray(n,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),u=i.dot(Ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function yp(n,t,e,i,s,r,a,o){let l;if(t.side===je?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:n}}function Oa(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ia),n.getVertexPosition(l,La),n.getVertexPosition(c,Da);let u=yp(n,t,e,i,Ia,La,Da,mu);if(u){let h=new N;Pi.getBarycoord(mu,Ia,La,Da,h),s&&(u.uv=Pi.getInterpolatedAttribute(s,o,l,c,h,new lt)),r&&(u.uv1=Pi.getInterpolatedAttribute(r,o,l,c,h,new lt)),a&&(u.normal=Pi.getInterpolatedAttribute(a,o,l,c,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Pi.getNormal(Ia,La,Da,d.normal),u.face=d,u.barycoord=h}return u}function Vc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}function vu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Sp(n,t){let e=1-n;return e*e*t}function bp(n,t){return 2*(1-n)*n*t}function Ep(n,t){return n*n*t}function xr(n,t,e,i){return Sp(n,t)+bp(n,e)+Ep(n,i)}function Tp(n,t){let e=1-n;return e*e*e*t}function wp(n,t){let e=1-n;return 3*e*e*n*t}function Ap(n,t){return 3*(1-n)*n*n*t}function Rp(n,t){return n*n*n*t}function yr(n,t,e,i,s){return Tp(n,t)+wp(n,e)+Ap(n,i)+Rp(n,s)}function Cp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=xd(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Np(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,h=l;for(let d=e;d<s;d+=e){let f=n[d],m=n[d+1];f<o&&(o=f),m<l&&(l=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Br(r,a,e,o,l,c,0),a}function xd(n,t,e,i,s){let r;if(s===Xp(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Su(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Su(a/i|0,n[a],n[a+1],r);return r&&Hs(r,r.next)&&(Hr(r),r=r.next),r}function es(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Hs(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Br(n,t,e,i,s,r,a){if(!n)return;!a&&r&&zp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Ip(n,i,s,r):Pp(n)){t.push(l.i,n.i,c.i),Hr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Lp(es(n),t),Br(n,t,e,i,s,r,2)):a===2&&Dp(n,t,e,i,s,r):Br(es(n),t,e,i,s,r,1);break}}}function Pp(n){let t=n.prev,e=n,i=n.next;if(Ce(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&mr(s,o,r,l,a,c,m.x,m.y)&&Ce(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ip(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ce(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(u,h,d),M=Math.max(o,l,c),g=Math.max(u,h,d),p=lc(f,m,t,e,i),v=lc(M,g,t,e,i),b=n.prevZ,x=n.nextZ;for(;b&&b.z>=p&&x&&x.z<=v;){if(b.x>=f&&b.x<=M&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&mr(o,u,l,h,c,d,b.x,b.y)&&Ce(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=f&&x.x<=M&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&mr(o,u,l,h,c,d,x.x,x.y)&&Ce(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=M&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&mr(o,u,l,h,c,d,b.x,b.y)&&Ce(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=v;){if(x.x>=f&&x.x<=M&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&mr(o,u,l,h,c,d,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Lp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Hs(i,s)&&Md(i,e,e.next,s)&&zr(i,s)&&zr(s,i)&&(t.push(i.i,e.i,s.i),Hr(e),Hr(e.next),e=n=s),e=e.next}while(e!==n);return es(e)}function Dp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gp(a,o)){let l=vd(a,o);a=es(a,a.next),l=es(l,l.next),Br(a,t,e,i,s,r,0),Br(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Np(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=xd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(kp(c))}s.sort(Up);for(let r=0;r<s.length;r++)e=Op(s[r],e);return e}function Up(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Op(n,t){let e=Fp(n,t);if(!e)return t;let i=vd(e,n);return es(i,i.next),es(e,e.next)}function Fp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Hs(n,e))return e;do{if(Hs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&yd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);zr(e,n)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&Bp(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function Bp(n,t){return Ce(n.prev,n,t.prev)<0&&Ce(t.next,n,n.next)<0}function zp(n,t,e,i){let s=n;do s.z===0&&(s.z=lc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Hp(s)}function Hp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function lc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function kp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function yd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function mr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&yd(n,t,e,i,s,r,a,o)}function Gp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Vp(n,t)&&(zr(n,t)&&zr(t,n)&&Wp(n,t)&&(Ce(n.prev,n,t.prev)||Ce(n,t.prev,t))||Hs(n,t)&&Ce(n.prev,n,n.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Hs(n,t){return n.x===t.x&&n.y===t.y}function Md(n,t,e,i){let s=Ha(Ce(n,t,e)),r=Ha(Ce(n,t,i)),a=Ha(Ce(e,i,n)),o=Ha(Ce(e,i,t));return!!(s!==r&&a!==o||s===0&&za(n,e,t)||r===0&&za(n,i,t)||a===0&&za(e,n,i)||o===0&&za(e,t,i))}function za(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ha(n){return n>0?1:n<0?-1:0}function Vp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Md(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function zr(n,t){return Ce(n.prev,n,n.next)<0?Ce(n,t,n.next)>=0&&Ce(n,n.prev,t)>=0:Ce(n,t,n.prev)<0||Ce(n,n.next,t)<0}function Wp(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function vd(n,t){let e=cc(n.i,n.x,n.y),i=cc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Su(n,t,e,i){let s=cc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Hr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}function bu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Eu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function qp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Tu(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function on(n){let t={};for(let e=0;e<n.length;e++){let i=cs(n[e]);for(let s in i)t[s]=i[s]}return t}function Tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Wc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}function ws(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ka(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function bd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function $p(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function jp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=bd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=$p(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function wu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Au(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function Ru(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function qc(n,t,e,i){let s=om(i);switch(e){case Lc:return n*t;case Oo:return n*t/s.components*s.byteLength;case Fo:return n*t/s.components*s.byteLength;case Vi:return n*t*2/s.components*s.byteLength;case Bo:return n*t*2/s.components*s.byteLength;case Dc:return n*t*3/s.components*s.byteLength;case kn:return n*t*4/s.components*s.byteLength;case zo:return n*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ko:case Vo:return Math.max(n,16)*Math.max(t,8)/4;case Ho:case Go:return Math.max(n,8)*Math.max(t,8)/2;case Wo:case Xo:case qo:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yo:case sa:case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case hl:case ul:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case fl:case pl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ra:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function om(n){switch(n){case pn:case Rc:return{byteLength:1,components:1};case Js:case Cc:case Hn:return{byteLength:2,components:1};case No:case Uo:return{byteLength:2,components:4};case zn:case Do:case Cn:return{byteLength:4,components:1};case Pc:case Ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Hi,ki,Du,mc,Nu,$r,Ro,Ys,Gi,je,Qe,ss,qs,gc,_c,xc,Uu,rs,Ou,Fu,Bu,zu,Hu,ku,Gu,Vu,yc,Mc,Wu,Xu,Yu,qu,Zu,Ju,Ku,$u,ju,qa,Za,Ja,Is,Ka,$a,ja,Qa,Co,Qu,td,Jn,vc,Sc,bc,jr,Ec,Tc,wc,Ac,as,Zs,Po,Io,Fn,Wn,to,Ye,ed,Qr,cn,Lo,mi,pn,Rc,Cc,Js,Do,zn,Cn,Hn,No,Uo,os,Pc,Ic,Lc,Dc,kn,ci,gi,Oo,Fo,Vi,Bo,zo,ta,ea,na,ia,Ho,ko,Go,Vo,Wo,Xo,Yo,qo,Zo,sa,Jo,Ko,$o,jo,Qo,tl,el,nl,il,sl,rl,al,ol,ll,cl,hl,ul,dl,fl,pl,ra,ml,Mr,eo,Wa,sc,rc,ac,oc,nd,aa,id,_i,Xe,vr,Sr,_e,Xa,sd,rd,ad,od,Nc,ld,cd,Uc,Oc,hd,Fc,Rn,Ls,tu,Ns,pd,Bn,nn,eu,gr,Us,Gc,lt,Mn,N,Ul,nu,Jt,Ol,iu,su,ce,ms,no,sp,Os,rp,Bl,an,we,io,vn,br,so,me,gs,Nn,ap,op,Ti,va,_n,ru,au,Xn,Er,lp,ou,_s,ii,Sa,cr,cp,hp,lu,cu,hu,uu,up,xs,zl,qe,rn,dp,Fs,_d,wi,ba,qt,sn,Ii,Un,si,kl,ri,ys,Ms,du,Gl,Vl,Wl,Xl,Yl,ql,Pi,fn,ai,On,Ea,vs,Ss,bs,Ai,Ri,Ji,hr,Ta,wa,Ki,Ue,Aa,fp,dn,Tr,wr,de,pp,ur,Jl,Li,mp,An,Kl,Es,xn,dr,We,Ze,$l,gp,_p,yn,xp,Yn,oi,jl,Ra,Ca,Bs,ro,fu,$i,Pa,pu,Ia,La,Da,Ql,Na,mu,Ua,Ft,Ar,Rr,Ts,gu,Fa,_u,Mp,fr,pr,Cr,ji,vp,Ba,Di,xu,ao,Pr,hi,ui,Ir,Lr,he,Pe,oo,Sn,zs,lo,yu,Mu,tc,ec,nc,di,Dr,co,Nr,ho,Ur,Or,Fr,uo,fo,Ni,qn,hc,Qi,fi,Yp,kr,pi,ns,Ui,Oi,Gr,Sd,Jp,Kp,Zn,po,zt,bn,Vr,mo,go,Fi,_o,xo,yo,Mo,En,Bi,vo,So,bo,Wr,zi,Eo,Ya,To,Ed,ks,As,wo,Xr,Gs,Vs,ic,Cu,Pu,Yr,Ga,Va,Vn,qr,Ci,Iu,Lu,$e,uc,Zr,Jr,dc,is,Rs,Cs,Ws,Ao,Xc,Qp,Yc,tm,em,nm,im,sm,rm,am,fc,Te,cM,Xs,pc,Kr,Zc=lr(()=>{Hi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Du=0,mc=1,Nu=2,$r=1,Ro=2,Ys=3,Gi=0,je=1,Qe=2,ss=0,qs=1,gc=2,_c=3,xc=4,Uu=5,rs=100,Ou=101,Fu=102,Bu=103,zu=104,Hu=200,ku=201,Gu=202,Vu=203,yc=204,Mc=205,Wu=206,Xu=207,Yu=208,qu=209,Zu=210,Ju=211,Ku=212,$u=213,ju=214,qa=0,Za=1,Ja=2,Is=3,Ka=4,$a=5,ja=6,Qa=7,Co=0,Qu=1,td=2,Jn=0,vc=1,Sc=2,bc=3,jr=4,Ec=5,Tc=6,wc=7,Ac=300,as=301,Zs=302,Po=303,Io=304,Fn=1e3,Wn=1001,to=1002,Ye=1003,ed=1004,Qr=1005,cn=1006,Lo=1007,mi=1008,pn=1009,Rc=1010,Cc=1011,Js=1012,Do=1013,zn=1014,Cn=1015,Hn=1016,No=1017,Uo=1018,os=1020,Pc=35902,Ic=35899,Lc=1021,Dc=1022,kn=1023,ci=1026,gi=1027,Oo=1028,Fo=1029,Vi=1030,Bo=1031,zo=1033,ta=33776,ea=33777,na=33778,ia=33779,Ho=35840,ko=35841,Go=35842,Vo=35843,Wo=36196,Xo=37492,Yo=37496,qo=37488,Zo=37489,sa=37490,Jo=37491,Ko=37808,$o=37809,jo=37810,Qo=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,ll=37820,cl=37821,hl=36492,ul=36494,dl=36495,fl=36283,pl=36284,ra=36285,ml=36286,Mr=2300,eo=2301,Wa=2302,sc=2303,rc=2400,ac=2401,oc=2402,nd=3200,aa=0,id=1,_i="",Xe="srgb",vr="srgb-linear",Sr="linear",_e="srgb",Xa=7680,sd=519,rd=512,ad=513,od=514,Nc=515,ld=516,cd=517,Uc=518,Oc=519,hd=35044,Fc="300 es",Rn=2e3,Ls=2001;tu={},Ns=null;pd={[qa]:qa,[Ja]:ja,[Ka]:Ka,[Is]:$a,[Za]:Za,[ja]:Ja,[Qa]:Qa,[$a]:Is},Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,gr=Math.PI/180,Us=180/Math.PI;Gc={DEG2RAD:gr,RAD2DEG:Us,generateUUID:ls,clamp:te,euclideanModulo:zc,mapLinear:Gf,inverseLerp:Vf,lerp:_r,damp:Wf,pingpong:Xf,smoothstep:Yf,smootherstep:qf,randInt:Zf,randFloat:Jf,randFloatSpread:Kf,seededRandom:$f,degToRad:jf,radToDeg:Qf,isPowerOfTwo:tp,ceilPowerOfTwo:ep,floorPowerOfTwo:Hc,setQuaternionFromProperEuler:np,normalize:gd,denormalize:md},lt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],M=r[a+3];if(h!==M||l!==d||c!==f||u!==m){let g=l*d+c*f+u*m+h*M;g<0&&(d=-d,f=-f,m=-m,M=-M,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);p=Math.sin(p*v)/b,o=Math.sin(o*v)/b,l=l*p+d*o,c=c*p+f*o,u=u*p+m*o,h=h*p+M*o}else{l=l*p+d*o,c=c*p+f*o,u=u*p+m*o,h=h*p+M*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+u*h+l*f-c*d,t[e+1]=l*m+u*d+c*h-o*f,t[e+2]=c*m+u*f+o*d-l*h,t[e+3]=u*m-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ul.copy(this).projectOnVector(t),this.sub(Ul)}reflect(t){return this.sub(Ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new N,nu=new Mn,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],m=i[8],M=s[0],g=s[3],p=s[6],v=s[1],b=s[4],x=s[7],E=s[2],S=s[5],y=s[8];return r[0]=a*M+o*v+l*E,r[3]=a*g+o*b+l*S,r[6]=a*p+o*x+l*y,r[1]=c*M+u*v+h*E,r[4]=c*g+u*b+h*S,r[7]=c*p+u*x+h*y,r[2]=d*M+f*v+m*E,r[5]=d*g+f*b+m*S,r[8]=d*p+f*x+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,m=e*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=h*M,t[1]=(s*c-u*i)*M,t[2]=(o*i-s*a)*M,t[3]=d*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(i*l-c*e)*M,t[8]=(a*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ol.makeScale(t,e)),this}rotate(t){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ol.makeRotation(-t)),this}translate(t,e){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new Jt,iu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce=ip();no=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ms===void 0&&(ms=Ds("canvas")),ms.width=t.width,ms.height=t.height;let s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ms}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ds("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(li(e[i]/255)*255):e[i]=li(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sp=0,Os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fl(s[a].image)):r.push(Fl(s[a]))}else r=Fl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};rp=0,Bl=new N,an=class n extends Bn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wn,s=Wn,r=cn,a=mi,o=kn,l=pn,c=n.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ls(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fn:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fn:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Ac;an.DEFAULT_ANISOTROPY=1;we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+M)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,x=(f+1)/2,E=(p+1)/2,S=(u+d)/4,y=(h+M)/4,_=(m+g)/4;return b>x&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=y/i):x>E?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=S/s,r=_/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=y/r,s=_/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(h-M)*(h-M)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-M)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends Bn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Os(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends io{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},br=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},so=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},me=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,h,d,f,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,d,f,m,M,g)}set(t,e,i,s,r,a,o,l,c,u,h,d,f,m,M,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),a=1/gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,m=o*u,M=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,m=c*u,M=c*h;e[0]=d+M*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=M+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,m=c*u,M=c*h;e[0]=d-M*o,e[4]=-a*h,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=M-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*h,m=o*u,M=o*h;e[0]=l*u,e[4]=m*c-f,e[8]=d*c+M,e[1]=l*h,e[5]=M*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,M=o*c;e[0]=l*u,e[4]=M-d*h,e[8]=m*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+m,e[10]=d-M*h}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,M=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+M,e[5]=a*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=o*u,e[10]=M*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ap,t,op)}lookAt(t,e,i){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ti.crossVectors(i,_n),Ti.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ti.crossVectors(i,_n)),Ti.normalize(),va.crossVectors(_n,Ti),s[0]=Ti.x,s[4]=va.x,s[8]=_n.x,s[1]=Ti.y,s[5]=va.y,s[9]=_n.y,s[2]=Ti.z,s[6]=va.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],m=i[2],M=i[6],g=i[10],p=i[14],v=i[3],b=i[7],x=i[11],E=i[15],S=s[0],y=s[4],_=s[8],R=s[12],A=s[1],C=s[5],L=s[9],O=s[13],P=s[2],F=s[6],k=s[10],G=s[14],K=s[3],H=s[7],q=s[11],V=s[15];return r[0]=a*S+o*A+l*P+c*K,r[4]=a*y+o*C+l*F+c*H,r[8]=a*_+o*L+l*k+c*q,r[12]=a*R+o*O+l*G+c*V,r[1]=u*S+h*A+d*P+f*K,r[5]=u*y+h*C+d*F+f*H,r[9]=u*_+h*L+d*k+f*q,r[13]=u*R+h*O+d*G+f*V,r[2]=m*S+M*A+g*P+p*K,r[6]=m*y+M*C+g*F+p*H,r[10]=m*_+M*L+g*k+p*q,r[14]=m*R+M*O+g*G+p*V,r[3]=v*S+b*A+x*P+E*K,r[7]=v*y+b*C+x*F+E*H,r[11]=v*_+b*L+x*k+E*q,r[15]=v*R+b*O+x*G+E*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],M=t[7],g=t[11],p=t[15],v=l*f-c*d,b=o*f-c*h,x=o*d-l*h,E=a*f-c*u,S=a*d-l*u,y=a*h-o*u;return e*(M*v-g*b+p*x)-i*(m*v-g*E+p*S)+s*(m*b-M*E+p*y)-r*(m*x-M*S+g*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],M=t[13],g=t[14],p=t[15],v=e*o-i*a,b=e*l-s*a,x=e*c-r*a,E=i*l-s*o,S=i*c-r*o,y=s*c-r*l,_=u*M-h*m,R=u*g-d*m,A=u*p-f*m,C=h*g-d*M,L=h*p-f*M,O=d*p-f*g,P=v*O-b*L+x*C+E*A-S*R+y*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return t[0]=(o*O-l*L+c*C)*F,t[1]=(s*L-i*O-r*C)*F,t[2]=(M*y-g*S+p*E)*F,t[3]=(d*S-h*y-f*E)*F,t[4]=(l*A-a*O-c*R)*F,t[5]=(e*O-s*A+r*R)*F,t[6]=(g*x-m*y-p*b)*F,t[7]=(u*y-d*x+f*b)*F,t[8]=(a*L-o*A+c*_)*F,t[9]=(i*A-e*L-r*_)*F,t[10]=(m*S-M*x+p*v)*F,t[11]=(h*x-u*S-f*v)*F,t[12]=(o*R-a*C-l*_)*F,t[13]=(e*C-i*R+s*_)*F,t[14]=(M*b-m*E-g*v)*F,t[15]=(u*E-h*b+d*v)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,m=r*h,M=a*u,g=a*h,p=o*h,v=l*c,b=l*u,x=l*h,E=i.x,S=i.y,y=i.z;return s[0]=(1-(M+p))*E,s[1]=(f+x)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(d+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+b)*y,s[9]=(g-v)*y,s[10]=(1-(d+M))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),l=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let c=1/a,u=1/o,h=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,e.setFromRotationMatrix(Nn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Rn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===Rn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ls)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Rn,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===Rn)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ls)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gs=new N,Nn=new me,ap=new N(0,0,0),op=new N(1,1,1),Ti=new N,va=new N,_n=new N,ru=new me,au=new Mn,Xn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";Er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lp=0,ou=new N,_s=new Mn,ii=new me,Sa=new N,cr=new N,cp=new N,hp=new Mn,lu=new N(1,0,0),cu=new N(0,1,0),hu=new N(0,0,1),uu={type:"added"},up={type:"removed"},xs={type:"childadded",child:null},zl={type:"childremoved",child:null},qe=class n extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Xn,i=new Mn,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Jt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sa.copy(t):Sa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(cr,Sa,this.up):ii.lookAt(Sa,cr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(ii),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),xs.child=t,this.dispatchEvent(xs),xs.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(up),zl.child=t,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qe.DEFAULT_UP=new N(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;rn=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,i),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},_d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},ba={h:0,s:0,l:0};qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=zc(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Hl(a,r,t+1/3),this.g=Hl(a,r,t),this.b=Hl(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=_d[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ce.workingToColorSpace(sn.copy(this),t),Math.round(te(sn.r*255,0,255))*65536+Math.round(te(sn.g*255,0,255))*256+Math.round(te(sn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(sn.copy(this),e);let i=sn.r,s=sn.g,r=sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Xe){ce.workingToColorSpace(sn.copy(this),t);let e=sn.r,i=sn.g,s=sn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(ba);let i=_r(wi.h,ba.h,e),s=_r(wi.s,ba.s,e),r=_r(wi.l,ba.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new qt;qt.NAMES=_d;Ii=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Un=new N,si=new N,kl=new N,ri=new N,ys=new N,Ms=new N,du=new N,Gl=new N,Vl=new N,Wl=new N,Xl=new we,Yl=new we,ql=new we,Pi=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Un.subVectors(s,e),si.subVectors(i,e),kl.subVectors(t,e);let a=Un.dot(Un),o=Un.dot(si),l=Un.dot(kl),c=si.dot(si),u=si.dot(kl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Xl.setScalar(0),Yl.setScalar(0),ql.setScalar(0),Xl.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,i),ql.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xl,r.x),a.addScaledVector(Yl,r.y),a.addScaledVector(ql,r.z),a}static isFrontFacing(t,e,i,s){return Un.subVectors(i,e),si.subVectors(t,e),Un.cross(si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Un.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,i),Ms.subVectors(r,i),Gl.subVectors(t,i);let l=ys.dot(Gl),c=Ms.dot(Gl);if(l<=0&&c<=0)return e.copy(i);Vl.subVectors(t,s);let u=ys.dot(Vl),h=Ms.dot(Vl);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(ys,a);Wl.subVectors(t,r);let f=ys.dot(Wl),m=Ms.dot(Wl);if(m>=0&&f<=m)return e.copy(r);let M=f*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Ms,o);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return du.subVectors(r,s),o=(h-u)/(h-u+(f-m)),e.copy(s).addScaledVector(du,o);let p=1/(g+M+d);return a=M*p,o=d*p,e.copy(i).addScaledVector(ys,a).addScaledVector(Ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ea.copy(i.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),Ta.subVectors(this.max,hr),vs.subVectors(t.a,hr),Ss.subVectors(t.b,hr),bs.subVectors(t.c,hr),Ai.subVectors(Ss,vs),Ri.subVectors(bs,Ss),Ji.subVectors(vs,bs);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Ji.z,Ji.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Ji.z,0,-Ji.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Ji.y,Ji.x,0];return!Zl(e,vs,Ss,bs,Ta)||(e=[1,0,0,0,1,0,0,0,1],!Zl(e,vs,Ss,bs,Ta))?!1:(wa.crossVectors(Ai,Ri),e=[wa.x,wa.y,wa.z],Zl(e,vs,Ss,bs,Ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new N,new N,new N,new N,new N,new N,new N,new N],On=new N,Ea=new fn,vs=new N,Ss=new N,bs=new N,Ai=new N,Ri=new N,Ji=new N,hr=new N,Ta=new N,wa=new N,Ki=new N;Ue=new N,Aa=new lt,fp=0,dn=class extends Bn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hd,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):md(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gd(t,this.array)}},Tr=class extends dn{constructor(t,e,i){super(new Uint16Array(t),e,i)}},wr=class extends dn{constructor(t,e,i){super(new Uint32Array(t),e,i)}},de=class extends dn{constructor(t,e,i){super(new Float32Array(t),e,i)}},pp=new fn,ur=new N,Jl=new N,Li=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):pp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ur,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Jl)),this.expandByPoint(ur.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mp=0,An=new me,Kl=new qe,Es=new N,xn=new fn,dr=new fn,We=new N,Ze=class n extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hf(t)?wr:Tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,i){return An.makeTranslation(t,e,i),this.applyMatrix4(An),this}scale(t,e,i){return An.makeScale(t,e,i),this.applyMatrix4(An),this}lookAt(t){return Kl.lookAt(t),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(xn.min,dr.min),xn.expandByPoint(We),We.addVectors(xn.max,dr.max),xn.expandByPoint(We)):(xn.expandByPoint(dr.min),xn.expandByPoint(dr.max))}xn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)We.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(t,c),We.add(Es)),s=Math.max(s,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new N,l[R]=new N;let u=new N,h=new N,d=new N,f=new lt,m=new lt,M=new lt,g=new N,p=new N;function v(R,A,C){c[R]=c[A]=c[C]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,A),M.fromBufferAttribute(r,C),h.sub(u),d.sub(u),m.sub(f),M.sub(f);let L=1/(m.x*M.y-M.x*m.y);isFinite(L)&&(g.copy(h).multiplyScalar(M.y).addScaledVector(d,-m.y).multiplyScalar(L),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-M.x).multiplyScalar(L),o[R].add(g),o[A].add(g),o[C].add(g),l[R].add(p),l[A].add(p),l[C].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,A=b.length;R<A;++R){let C=b[R],L=C.start,O=C.count;for(let P=L,F=L+O;P<F;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let x=new N,E=new N,S=new N,y=new N;function _(R){S.fromBufferAttribute(s,R),y.copy(S);let A=o[R];x.copy(A),x.sub(S.multiplyScalar(S.dot(A))).normalize(),E.crossVectors(y,A);let L=E.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,L)}for(let R=0,A=i.count;R<A;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,h=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),M=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new dn(d,u,h)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$l=new N,gp=new N,_p=new Jt,yn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$l.subVectors(i,e).cross(gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta($l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_p.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xp=0,Yn=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=qs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Mc,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new yn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new lt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},oi=new N,jl=new N,Ra=new N,Ca=new N,Bs=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){jl.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(jl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ra),o=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*l-o,d=a*o-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let M=1/u;h*=M,d*=M,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(jl).addScaledVector(Ra,d),f}intersectSphere(t,e){if(t.radius<0)return null;oi.subVectors(t.center,this.origin);let i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,M=e.y-a.y,g=e.z-a.z,p=i.x-a.x,v=i.y-a.y,b=i.z-a.z,x=Math.abs(l),E=Math.abs(c),S=Math.abs(u),y,_,R,A,C,L,O,P,F,k,G,K;if(x>=E&&x>=S?(R=l,L=h,F=m,K=p,l>=0?(y=c,_=u,A=d,C=f,O=M,P=g,k=v,G=b):(y=u,_=c,A=f,C=d,O=g,P=M,k=b,G=v)):E>=S?(R=c,L=d,F=M,K=v,c>=0?(y=u,_=l,A=f,C=h,O=g,P=m,k=b,G=p):(y=l,_=u,A=h,C=f,O=m,P=g,k=p,G=b)):(R=u,L=f,F=g,K=b,u>=0?(y=l,_=c,A=h,C=d,O=m,P=M,k=p,G=v):(y=c,_=l,A=d,C=h,O=M,P=m,k=v,G=p)),R===0)return null;let H=y/R,q=_/R,V=1/R,it=A-H*L,at=C-q*L,X=O-H*F,st=P-q*F,bt=k-H*K,At=G-q*K,rt=bt*st-At*X,Pt=it*At-at*bt,ie=X*at-st*it;if(s){if(rt<0||Pt<0||ie<0)return null}else if((rt<0||Pt<0||ie<0)&&(rt>0||Pt>0||ie>0))return null;let It=rt+Pt+ie;if(It===0)return null;let Vt=V*(rt*L+Pt*F+ie*K);return(It>0?Vt<0:Vt>0)?null:this.at(Vt/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ro=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fu=new me,$i=new Bs,Pa=new Li,pu=new N,Ia=new N,La=new N,Da=new N,Ql=new N,Na=new N,mu=new N,Ua=new N,Ft=class extends qe{constructor(t=new Ze,e=new ro){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Ql.fromBufferAttribute(h,t),a?Na.addScaledVector(Ql,u):Na.addScaledVector(Ql.sub(e),u))}e.add(Na)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Pa.containsPoint($i.origin)===!1&&($i.intersectSphere(Pa,pu)===null||$i.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(fu.copy(r).invert(),$i.copy(t.ray).applyMatrix4(fu),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=d.length;m<M;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,E=b;x<E;x+=3){let S=o.getX(x),y=o.getX(x+1),_=o.getX(x+2);s=Oa(this,p,t,i,c,u,h,S,y,_),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let g=m,p=M;g<p;g+=3){let v=o.getX(g),b=o.getX(g+1),x=o.getX(g+2);s=Oa(this,a,t,i,c,u,h,v,b,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=d.length;m<M;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,E=b;x<E;x+=3){let S=x,y=x+1,_=x+2;s=Oa(this,p,t,i,c,u,h,S,y,_),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let g=m,p=M;g<p;g+=3){let v=g,b=g+1,x=g+2;s=Oa(this,a,t,i,c,u,h,v,b,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};Ar=class extends an{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ye,u=Ye,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rr=class extends dn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ts=new me,gu=new me,Fa=[],_u=new fn,Mp=new me,fr=new Ft,pr=new Li,Cr=class extends Ft{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Mp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),_u.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(_u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),pr.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(i),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),gu.multiplyMatrices(i,Ts),fr.matrixWorld=gu,fr.raycast(t,Fa);for(let a=0,o=Fa.length;a<o;a++){let l=Fa[a];l.instanceId=r,l.object=this,e.push(l)}Fa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,Oo,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ji=new Li,vp=new lt(.5,.5),Ba=new N,Di=class{constructor(t=new yn,e=new yn,i=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Rn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],M=r[9],g=r[10],p=r[11],v=r[12],b=r[13],x=r[14],E=r[15];if(s[0].setComponents(c-a,f-u,p-m,E-v).normalize(),s[1].setComponents(c+a,f+u,p+m,E+v).normalize(),s[2].setComponents(c+o,f+h,p+M,E+b).normalize(),s[3].setComponents(c-o,f-h,p-M,E-b).normalize(),i)s[4].setComponents(l,d,g,x).normalize(),s[5].setComponents(c-l,f-d,p-g,E-x).normalize();else if(s[4].setComponents(c-l,f-d,p-g,E-x).normalize(),e===Rn)s[5].setComponents(c+l,f+d,p+g,E+x).normalize();else if(e===Ls)s[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);let e=vp.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xu=new me,ao=class n{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Di),i[s].setFromProjectionMatrix(xu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},Pr=class extends an{constructor(t=[],e=as,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hi=class extends an{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ui=class extends an{constructor(t,e,i=zn,s,r,a,o=Ye,l=Ye,c,u=ci,h=1){if(u!==ci&&u!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ir=class extends ui{constructor(t,e=zn,i=as,s,r,a=Ye,o=Ye,l,c=ci){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lr=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},he=class n extends Ze{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(h,2));function m(M,g,p,v,b,x,E,S,y,_,R){let A=x/y,C=E/_,L=x/2,O=E/2,P=S/2,F=y+1,k=_+1,G=0,K=0,H=new N;for(let q=0;q<k;q++){let V=q*C-O;for(let it=0;it<F;it++){let at=it*A-L;H[M]=at*v,H[g]=V*b,H[p]=P,c.push(H.x,H.y,H.z),H[M]=0,H[g]=0,H[p]=S>0?1:-1,u.push(H.x,H.y,H.z),h.push(it/y),h.push(1-q/_),G+=1}}for(let q=0;q<_;q++)for(let V=0;V<y;V++){let it=d+V+F*q,at=d+V+F*(q+1),X=d+(V+1)+F*(q+1),st=d+(V+1)+F*q;l.push(it,at,st),l.push(at,X,st),K+=6}o.addGroup(f,K,R),f+=K,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Pe=class n extends Ze{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,M=[],g=i/2,p=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function v(){let x=new N,E=new N,S=0,y=(e-t)/i;for(let _=0;_<=r;_++){let R=[],A=_/r,C=A*(e-t)+t;for(let L=0;L<=s;L++){let O=L/s,P=O*l+o,F=Math.sin(P),k=Math.cos(P);E.x=C*F,E.y=-A*i+g,E.z=C*k,h.push(E.x,E.y,E.z),x.set(F,y,k).normalize(),d.push(x.x,x.y,x.z),f.push(O,1-A),R.push(m++)}M.push(R)}for(let _=0;_<s;_++)for(let R=0;R<r;R++){let A=M[R][_],C=M[R+1][_],L=M[R+1][_+1],O=M[R][_+1];(t>0||R!==0)&&(u.push(A,C,O),S+=3),(e>0||R!==r-1)&&(u.push(C,L,O),S+=3)}c.addGroup(p,S,0),p+=S}function b(x){let E=m,S=new lt,y=new N,_=0,R=x===!0?t:e,A=x===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),m++;let C=m;for(let L=0;L<=s;L++){let P=L/s*l+o,F=Math.cos(P),k=Math.sin(P);y.x=R*k,y.y=g*A,y.z=R*F,h.push(y.x,y.y,y.z),d.push(0,A,0),S.x=F*.5+.5,S.y=k*.5*A+.5,f.push(S.x,S.y),m++}for(let L=0;L<s;L++){let O=E+L,P=C+L;x===!0?u.push(P,P+1,O):u.push(P+1,P,O),_+=3}c.addGroup(p,_,x===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oo=class n extends Ze{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new N,x=new N,E=new N;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],x),f(e[S+2],E),l(b,x,E,v)}function l(v,b,x,E){let S=E+1,y=[];for(let _=0;_<=S;_++){y[_]=[];let R=v.clone().lerp(x,_/S),A=b.clone().lerp(x,_/S),C=S-_;for(let L=0;L<=C;L++)L===0&&_===S?y[_][L]=R:y[_][L]=R.clone().lerp(A,L/C)}for(let _=0;_<S;_++)for(let R=0;R<2*(S-_)-1;R++){let A=Math.floor(R/2);R%2===0?(d(y[_][A+1]),d(y[_+1][A]),d(y[_][A])):(d(y[_][A+1]),d(y[_+1][A+1]),d(y[_+1][A]))}}function c(v){let b=new N;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(v),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function u(){let v=new N;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let x=g(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;a.push(x,1-E)}m(),h()}function h(){for(let v=0;v<a.length;v+=6){let b=a[v+0],x=a[v+2],E=a[v+4],S=Math.max(b,x,E),y=Math.min(b,x,E);S>.9&&y<.1&&(b<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,b){let x=v*3;b.x=t[x+0],b.y=t[x+1],b.z=t[x+2]}function m(){let v=new N,b=new N,x=new N,E=new N,S=new lt,y=new lt,_=new lt;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),x.set(r[R+6],r[R+7],r[R+8]),S.set(a[A+0],a[A+1]),y.set(a[A+2],a[A+3]),_.set(a[A+4],a[A+5]),E.copy(v).add(b).add(x).divideScalar(3);let C=g(E);M(S,A+0,v,C),M(y,A+2,b,C),M(_,A+4,x,C)}}function M(v,b,x,E){E<0&&v.x===1&&(a[b]=v.x-1),x.x===0&&x.z===0&&(a[b]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new lt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new me;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(te(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zs=class extends Sn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new lt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lo=class extends zs{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};yu=new N,Mu=new N,tc=new Vc,ec=new Vc,nc=new Vc,di=class extends Sn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Mu.subVectors(s[0],s[1]).add(s[0]),c=Mu);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(yu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=yu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),M=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),tc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,M,g),ec.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,M,g),nc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,M,g)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),ec.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),nc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(tc.calc(l),ec.calc(l),nc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Dr=class extends Sn{constructor(t=new lt,e=new lt,i=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends Sn{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y),yr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nr=class extends Sn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Sn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ur=class extends Sn{constructor(t=new lt,e=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(xr(t,s.x,r.x,a.x),xr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends Sn{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(xr(t,s.x,r.x,a.x),xr(t,s.y,r.y,a.y),xr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fr=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(vu(o,l.x,c.x,u.x,h.x),vu(o,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},uo=Object.freeze({__proto__:null,ArcCurve:lo,CatmullRomCurve3:di,CubicBezierCurve:Dr,CubicBezierCurve3:co,EllipseCurve:zs,LineCurve:Nr,LineCurve3:ho,QuadraticBezierCurve:Ur,QuadraticBezierCurve3:Or,SplineCurve:Fr}),fo=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new uo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ni=class extends fo{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Nr(this.currentPoint.clone(),new lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ur(this.currentPoint.clone(),new lt(t,e),new lt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Dr(this.currentPoint.clone(),new lt(t,e),new lt(i,s),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Fr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new zs(t,e,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qn=class extends Ni{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ni().fromJSON(s))}return this}};hc=class{static triangulate(t,e,i=2){return Cp(t,e,i)}},Qi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];bu(t),Eu(i,t);let a=t.length;e.forEach(bu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Eu(i,e[l]);let o=hc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};fi=class n extends Ze{constructor(t=new qn([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Yp,b,x=!1,E,S,y,_;if(p){b=p.getSpacedPoints(u),x=!0,d=!1;let tt=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(u,tt),S=new N,y=new N,_=new N}d||(g=0,f=0,m=0,M=0);let R=o.extractPoints(c),A=R.shape,C=R.holes;if(!Qi.isClockWise(A)){A=A.reverse();for(let tt=0,ht=C.length;tt<ht;tt++){let ft=C[tt];Qi.isClockWise(ft)&&(C[tt]=ft.reverse())}}function O(tt){let ft=10000000000000001e-36,Ct=tt[0];for(let xt=1;xt<=tt.length;xt++){let jt=xt%tt.length,Bt=tt[jt],re=Bt.x-Ct.x,ae=Bt.y-Ct.y,fe=re*re+ae*ae,z=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Ct.x),Math.abs(Ct.y)),De=ft*z*z;if(fe<=De){tt.splice(jt,1),xt--;continue}Ct=Bt}}O(A),C.forEach(O);let P=C.length,F=A;for(let tt=0;tt<P;tt++){let ht=C[tt];A=A.concat(ht)}function k(tt,ht,ft){return ht||Xt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ht,ft)}let G=A.length;function K(tt,ht,ft){let Ct,xt,jt,Bt=tt.x-ht.x,re=tt.y-ht.y,ae=ft.x-tt.x,fe=ft.y-tt.y,z=Bt*Bt+re*re,De=Bt*fe-re*ae;if(Math.abs(De)>Number.EPSILON){let se=Math.sqrt(z),Me=Math.sqrt(ae*ae+fe*fe),Mt=ht.x-re/se,Le=ht.y+Bt/se,Gt=ft.x-fe/Me,Yt=ft.y+ae/Me,D=((Gt-Mt)*fe-(Yt-Le)*ae)/(Bt*fe-re*ae);Ct=Mt+Bt*D-tt.x,xt=Le+re*D-tt.y;let T=Ct*Ct+xt*xt;if(T<=2)return new lt(Ct,xt);jt=Math.sqrt(T/2)}else{let se=!1;Bt>Number.EPSILON?ae>Number.EPSILON&&(se=!0):Bt<-Number.EPSILON?ae<-Number.EPSILON&&(se=!0):Math.sign(re)===Math.sign(fe)&&(se=!0),se?(Ct=-re,xt=Bt,jt=Math.sqrt(z)):(Ct=Bt,xt=re,jt=Math.sqrt(z/2))}return new lt(Ct/jt,xt/jt)}let H=[];for(let tt=0,ht=F.length,ft=ht-1,Ct=tt+1;tt<ht;tt++,ft++,Ct++)ft===ht&&(ft=0),Ct===ht&&(Ct=0),H[tt]=K(F[tt],F[ft],F[Ct]);let q=[],V,it=H.concat();for(let tt=0,ht=P;tt<ht;tt++){let ft=C[tt];V=[];for(let Ct=0,xt=ft.length,jt=xt-1,Bt=Ct+1;Ct<xt;Ct++,jt++,Bt++)jt===xt&&(jt=0),Bt===xt&&(Bt=0),V[Ct]=K(ft[Ct],ft[jt],ft[Bt]);q.push(V),it=it.concat(V)}let at;if(g===0)at=Qi.triangulateShape(F,C);else{let tt=[],ht=[];for(let ft=0;ft<g;ft++){let Ct=ft/g,xt=f*Math.cos(Ct*Math.PI/2),jt=m*Math.sin(Ct*Math.PI/2)+M;for(let Bt=0,re=F.length;Bt<re;Bt++){let ae=k(F[Bt],H[Bt],jt);Pt(ae.x,ae.y,-xt),Ct===0&&tt.push(ae)}for(let Bt=0,re=P;Bt<re;Bt++){let ae=C[Bt];V=q[Bt];let fe=[];for(let z=0,De=ae.length;z<De;z++){let se=k(ae[z],V[z],jt);Pt(se.x,se.y,-xt),Ct===0&&fe.push(se)}Ct===0&&ht.push(fe)}}at=Qi.triangulateShape(tt,ht)}let X=at.length,st=m+M;for(let tt=0;tt<G;tt++){let ht=d?k(A[tt],it[tt],st):A[tt];x?(y.copy(E.normals[0]).multiplyScalar(ht.x),S.copy(E.binormals[0]).multiplyScalar(ht.y),_.copy(b[0]).add(y).add(S),Pt(_.x,_.y,_.z)):Pt(ht.x,ht.y,0)}for(let tt=1;tt<=u;tt++)for(let ht=0;ht<G;ht++){let ft=d?k(A[ht],it[ht],st):A[ht];x?(y.copy(E.normals[tt]).multiplyScalar(ft.x),S.copy(E.binormals[tt]).multiplyScalar(ft.y),_.copy(b[tt]).add(y).add(S),Pt(_.x,_.y,_.z)):Pt(ft.x,ft.y,h/u*tt)}for(let tt=g-1;tt>=0;tt--){let ht=tt/g,ft=f*Math.cos(ht*Math.PI/2),Ct=m*Math.sin(ht*Math.PI/2)+M;for(let xt=0,jt=F.length;xt<jt;xt++){let Bt=k(F[xt],H[xt],Ct);Pt(Bt.x,Bt.y,h+ft)}for(let xt=0,jt=C.length;xt<jt;xt++){let Bt=C[xt];V=q[xt];for(let re=0,ae=Bt.length;re<ae;re++){let fe=k(Bt[re],V[re],Ct);x?Pt(fe.x,fe.y+b[u-1].y,b[u-1].x+ft):Pt(fe.x,fe.y,h+ft)}}}bt(),At();function bt(){let tt=s.length/3;if(d){let ht=0,ft=G*ht;for(let Ct=0;Ct<X;Ct++){let xt=at[Ct];ie(xt[2]+ft,xt[1]+ft,xt[0]+ft)}ht=u+g*2,ft=G*ht;for(let Ct=0;Ct<X;Ct++){let xt=at[Ct];ie(xt[0]+ft,xt[1]+ft,xt[2]+ft)}}else{for(let ht=0;ht<X;ht++){let ft=at[ht];ie(ft[2],ft[1],ft[0])}for(let ht=0;ht<X;ht++){let ft=at[ht];ie(ft[0]+G*u,ft[1]+G*u,ft[2]+G*u)}}i.addGroup(tt,s.length/3-tt,0)}function At(){let tt=s.length/3,ht=0;rt(F,ht),ht+=F.length;for(let ft=0,Ct=C.length;ft<Ct;ft++){let xt=C[ft];rt(xt,ht),ht+=xt.length}i.addGroup(tt,s.length/3-tt,1)}function rt(tt,ht){let ft=tt.length;for(;--ft>=0;){let Ct=ft,xt=ft-1;xt<0&&(xt=tt.length-1);for(let jt=0,Bt=u+g*2;jt<Bt;jt++){let re=G*jt,ae=G*(jt+1),fe=ht+Ct+re,z=ht+xt+re,De=ht+xt+ae,se=ht+Ct+ae;It(fe,z,De,se)}}}function Pt(tt,ht,ft){l.push(tt),l.push(ht),l.push(ft)}function ie(tt,ht,ft){Vt(tt),Vt(ht),Vt(ft);let Ct=s.length/3,xt=v.generateTopUV(i,s,Ct-3,Ct-2,Ct-1);Kt(xt[0]),Kt(xt[1]),Kt(xt[2])}function It(tt,ht,ft,Ct){Vt(tt),Vt(ht),Vt(Ct),Vt(ht),Vt(ft),Vt(Ct);let xt=s.length/3,jt=v.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);Kt(jt[0]),Kt(jt[1]),Kt(jt[3]),Kt(jt[1]),Kt(jt[2]),Kt(jt[3])}function Vt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function Kt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return qp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new uo[s.type]().fromJSON(s)),new n(i,t.options)}},Yp={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new lt(r,a),new lt(o,l),new lt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],M=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new lt(a,1-l),new lt(c,1-h),new lt(d,1-m),new lt(M,1-p)]:[new lt(o,1-l),new lt(u,1-h),new lt(f,1-m),new lt(g,1-p)]}};kr=class n extends oo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},pi=class n extends Ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],m=[],M=[],g=[];for(let p=0;p<u;p++){let v=p*d-a;for(let b=0;b<c;b++){let x=b*h-r;m.push(x,-v,0),M.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let b=v+c*p,x=v+c*(p+1),E=v+1+c*(p+1),S=v+1+c*p;f.push(b,x,S),f.push(x,E,S)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(M,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ns=class n extends Ze{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new N,d=new N,f=[],m=[],M=[],g=[];for(let p=0;p<=i;p++){let v=[],b=p/i,x=a+b*o,E=t*Math.cos(x),S=Math.sqrt(t*t-E*E),y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){let R=_/e,A=s+R*r;h.x=-S*Math.cos(A),h.y=E,h.z=S*Math.sin(A),m.push(h.x,h.y,h.z),d.copy(h).normalize(),M.push(d.x,d.y,d.z),g.push(R+y,1-b),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let b=u[p][v+1],x=u[p][v],E=u[p+1][v],S=u[p+1][v+1];(p!==0||a>0)&&f.push(b,x,S),(p!==i-1||l<Math.PI)&&f.push(x,E,S)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(M,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ui=class n extends Ze{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new N,f=new N,m=new N;for(let M=0;M<=i;M++){let g=a+M/i*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),m.subVectors(f,d).normalize(),u.push(m.x,m.y,m.z),h.push(p/s),h.push(M/i)}}for(let M=1;M<=i;M++)for(let g=1;g<=s;g++){let p=(s+1)*M+g-1,v=(s+1)*(M-1)+g-1,b=(s+1)*(M-1)+g,x=(s+1)*M+g;l.push(p,v,x),l.push(v,b,x)}this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Oi=class n extends Ze{constructor(t=new Or(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new lt,u=new N,h=[],d=[],f=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function M(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),v(),p()}function g(b){u=t.getPointAt(b/e,u);let x=a.normals[b],E=a.binormals[b];for(let S=0;S<=s;S++){let y=S/s*Math.PI*2,_=Math.sin(y),R=-Math.cos(y);l.x=R*x.x+_*E.x,l.y=R*x.y+_*E.y,l.z=R*x.z+_*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=e;b++)for(let x=1;x<=s;x++){let E=(s+1)*(b-1)+(x-1),S=(s+1)*b+(x-1),y=(s+1)*b+x,_=(s+1)*(b-1)+x;m.push(E,S,_),m.push(S,y,_)}}function v(){for(let b=0;b<=e;b++)for(let x=0;x<=s;x++)c.x=b/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new uo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Gr=class extends Yn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};Sd={clone:cs,merge:on},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},po=class extends Zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zt=class extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bn=class extends zt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Vr=class extends Yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mo=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},go=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Fi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends Fi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ac:r=t,o=2*e-i;break;case oc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ac:a=t,l=2*i-e;break;case oc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),M=m*m,g=M*m,p=-d*g+2*d*M-d*m,v=(1+d)*g+(-1.5-2*d)*M+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*M+.5*m,x=f*g-f*M;for(let E=0;E!==o;++E)r[E]=p*a[u+E]+v*a[c+E]+b*a[l+E]+x*a[h+E];return r}},xo=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},yo=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mo=class extends Fi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-e)/(s-e),M=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*M+a[l+g]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let M=a[c+m],g=a[l+m],p=f*d+m*2,v=h[p],b=h[p+1],x=t*d+m*2,E=u[x],S=u[x+1],y=jp(i,e,v,E,s);r[m]=bd(y,M,b,S,g)}return r}};En=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ka(t.settings)&&(i.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mr:e=this.InterpolantFactoryMethodDiscrete;break;case eo:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break;case sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ka(this.settings)&&(wu(this.settings.inTangents,t),wu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ka(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&kf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,d=h-i,f=h+i;for(let m=0;m!==i;++m){let M=e[h+m];if(M!==e[d+m]||M!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=eo;Bi=class extends En{constructor(t,e,i){super(t,e,i)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Mr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;vo=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};vo.prototype.ValueTypeName="color";So=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};So.prototype.ValueTypeName="number";bo=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wr=class extends En{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;zi=class extends En{constructor(t,e,i){super(t,e,i)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Mr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;Eo=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};Eo.prototype.ValueTypeName="vector";Ya={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Ru(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Ru(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};To=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ed=new To,ks=class{constructor(t){this.manager=t!==void 0?t:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ks.DEFAULT_MATERIAL_NAME="__DEFAULT";As=new WeakMap,wo=class extends ks{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ya.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=As.get(a);h===void 0&&(h=[],As.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=Ds("img");function l(){u(),e&&e(this);let h=As.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}As.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Ya.remove(`image:${t}`);let d=As.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}As.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ya.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Xr=class extends ks{constructor(t){super(t)}load(t,e,i,s){let r=new an,a=new wo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Gs=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vs=class extends Gs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ic=new me,Cu=new N,Pu=new N,Yr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ic,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ls||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ga=new N,Va=new Mn,Vn=new N,qr=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ga,Va,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ga,Va,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ci=new N,Iu=new lt,Lu=new lt,$e=class extends qr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Lu),e.subVectors(Lu,Iu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},uc=class extends Yr{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0}},Zr=class extends Gs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new uc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Jr=class extends qr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dc=class extends Yr{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new dc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Rs=-90,Cs=1,Ws=class extends qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Rs,Cs,t,e);s.layers=this.layers,this.add(s);let r=new $e(Rs,Cs,t,e);r.layers=this.layers,this.add(r);let a=new $e(Rs,Cs,t,e);a.layers=this.layers,this.add(a);let o=new $e(Rs,Cs,t,e);o.layers=this.layers,this.add(o);let l=new $e(Rs,Cs,t,e);l.layers=this.layers,this.add(l);let c=new $e(Rs,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ls)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ao=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Xc="\\[\\]\\.:\\/",Qp=new RegExp("["+Xc+"]","g"),Yc="[^"+Xc+"]",tm="[^"+Xc.replace("\\.","")+"]",em=/((?:WC+[\/:])*)/.source.replace("WC",Yc),nm=/(WCOD+)?/.source.replace("WCOD",tm),im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yc),sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yc),rm=new RegExp("^"+em+nm+im+sm+"$"),am=["material","materials","bones","map"],fc=class{constructor(t,e,i){let s=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(t){let e=rm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);am.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=fc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];cM=new Float32Array(1),Xs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},pc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}},Kr=class extends Bn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Yd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function cm(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],M=h[f];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++d,h[d]=M)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let M=h[f];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function Wg(n,t,e,i,s,r){let a=new qt(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let x=v.backgroundBlurriness>0;b=t.get(b,x)}return b}function m(v){let b=!1,x=f(v);x===null?g(a,o):x&&x.isColor&&(g(x,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(v,b){let x=f(b);x&&x.isCubeTexture?(c===void 0&&(c=new Ft(new he(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:cs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qd),c.material.toneMapped=ce.getTransfer(x.colorSpace)!==_e,(u!==x||h!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ft(new pi(2,2),new Zn({name:"BackgroundMaterial",uniforms:cs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ce.getTransfer(x.colorSpace)!==_e,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,b){v.getRGB(gl,Wc(n)),e.buffers.color.setClear(gl.r,gl.g,gl.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:M,dispose:p}}function Xg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(C,L,O,P,F){let k=!1,G=h(C,P,O,L);r!==G&&(r=G,c(r.object)),k=f(C,P,O,F),k&&m(C,P,O,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(C,L,O,P),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function h(C,L,O,P){let F=P.wireframe===!0,k=i[L.id];k===void 0&&(k={},i[L.id]=k);let G=C.isInstancedMesh===!0?C.id:0,K=k[G];K===void 0&&(K={},k[G]=K);let H=K[O.id];H===void 0&&(H={},K[O.id]=H);let q=H[F];return q===void 0&&(q=d(l()),H[F]=q),q}function d(C){let L=[],O=[],P=[];for(let F=0;F<e;F++)L[F]=0,O[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:P,object:C,attributes:{},index:null}}function f(C,L,O,P){let F=r.attributes,k=L.attributes,G=0,K=O.getAttributes();for(let H in K)if(K[H].location>=0){let V=F[H],it=k[H];if(it===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(it=C.instanceColor)),V===void 0||V.attribute!==it||it&&V.data!==it.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function m(C,L,O,P){let F={},k=L.attributes,G=0,K=O.getAttributes();for(let H in K)if(K[H].location>=0){let V=k[H];V===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(V=C.instanceColor));let it={};it.attribute=V,V&&V.data&&(it.data=V.data),F[H]=it,G++}r.attributes=F,r.attributesNum=G,r.index=P}function M(){let C=r.newAttributes;for(let L=0,O=C.length;L<O;L++)C[L]=0}function g(C){p(C,0)}function p(C,L){let O=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;O[C]=1,P[C]===0&&(n.enableVertexAttribArray(C),P[C]=1),F[C]!==L&&(n.vertexAttribDivisor(C,L),F[C]=L)}function v(){let C=r.newAttributes,L=r.enabledAttributes;for(let O=0,P=L.length;O<P;O++)L[O]!==C[O]&&(n.disableVertexAttribArray(O),L[O]=0)}function b(C,L,O,P,F,k,G){G===!0?n.vertexAttribIPointer(C,L,O,F,k):n.vertexAttribPointer(C,L,O,P,F,k)}function x(C,L,O,P){M();let F=P.attributes,k=O.getAttributes(),G=L.defaultAttributeValues;for(let K in k){let H=k[K];if(H.location>=0){let q=F[K];if(q===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let V=q.normalized,it=q.itemSize,at=t.get(q);if(at===void 0)continue;let X=at.buffer,st=at.type,bt=at.bytesPerElement,At=st===n.INT||st===n.UNSIGNED_INT||q.gpuType===Do;if(q.isInterleavedBufferAttribute){let rt=q.data,Pt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,ie=q.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let It=0;It<H.locationSize;It++)p(H.location+It,rt.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let It=0;It<H.locationSize;It++)g(H.location+It);n.bindBuffer(n.ARRAY_BUFFER,X);for(let It=0;It<H.locationSize;It++)b(H.location+It,it/H.locationSize,st,V,Pt*bt,(ie+it/H.locationSize*It)*bt,At)}else{if(q.isInstancedBufferAttribute){for(let rt=0;rt<H.locationSize;rt++)p(H.location+rt,q.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let rt=0;rt<H.locationSize;rt++)g(H.location+rt);n.bindBuffer(n.ARRAY_BUFFER,X);for(let rt=0;rt<H.locationSize;rt++)b(H.location+rt,it/H.locationSize,st,V,it*bt,it/H.locationSize*rt*bt,At)}}else if(G!==void 0){let V=G[K];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(H.location,V);break;case 3:n.vertexAttrib3fv(H.location,V);break;case 4:n.vertexAttrib4fv(H.location,V);break;default:n.vertexAttrib1fv(H.location,V)}}}}v()}function E(){R();for(let C in i){let L=i[C];for(let O in L){let P=L[O];for(let F in P){let k=P[F];for(let G in k)u(k[G].object),delete k[G];delete P[F]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;let L=i[C.id];for(let O in L){let P=L[O];for(let F in P){let k=P[F];for(let G in k)u(k[G].object),delete k[G];delete P[F]}}delete i[C.id]}function y(C){for(let L in i){let O=i[L];for(let P in O){let F=O[P];if(F[C.id]===void 0)continue;let k=F[C.id];for(let G in k)u(k[G].object),delete k[G];delete F[C.id]}}}function _(C){for(let L in i){let O=i[L],P=C.isInstancedMesh===!0?C.id:0,F=O[P];if(F!==void 0){for(let k in F){let G=F[k];for(let K in G)u(G[K].object),delete G[K];delete F[k]}delete O[P],Object.keys(O).length===0&&delete i[L]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:y,initAttributes:M,enableAttribute:g,disableUnusedAttributes:v}}function Yg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==kn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let _=y===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==pn&&y!==Cn&&!_&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:x,maxSamples:E,samples:S}}function Zg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new yn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,M=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let v=r?0:i,b=v*4,x=p.clippingState||null;l.value=x,x=u(m,d,b,f);for(let E=0;E!==b;++E)x[E]=e[E];p.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,f,m){let M=h!==null?h.length:0,g=null;if(M!==0){if(g=l.value,m!==!0||g===null){let p=f+M*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,x=f;b!==M;++b,x+=4)a.copy(h[b]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function wd(n,t,e){return new ca(n,{minFilter:mi,generateMipmaps:t,type:Hn,colorSpace:vr,depthBuffer:e})}function ua(n,t,e){return new Zn({name:n,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:je,blending:ss,depthTest:!1,depthWrite:!1})}function t_(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zd}u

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
	`)}function e_(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jd}},`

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
	`)}function n_(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kg}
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
	`)}function Ad(){return ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rd(){return ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function i_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Po||f===Io)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let M=new ca(m.height);return M.fromEquirectangularTexture(n,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Po||f===Io,M=f===as||f===Zs;if(m||M){let g=e.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new $s(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||M&&v&&l(v)?(i===null&&(i=new $s(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===Po?d.mapping=as:f===Io&&(d.mapping=Zs),d}function l(d){let f=0,m=6;for(let M=0;M<m;M++)d[M]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function s_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ts("WebGLRenderer: "+i+" extension not supported."),s}}}function r_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function u(m){let M=m.attributes;for(let g in M)t.update(M[g],n.ARRAY_BUFFER)}function h(m){let M=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=M!==null?M.array.length:g.array.length/3-1,b=g.count>=65535?wr:Tr,x=new b(Math.ceil(v/3)*6,1),E=x.array;if(M!==null){let y=M.array;p=M.version;for(let _=0,R=0;_<v;_+=3){let A=y[_+0],C=y[_+1],L=y[_+2];E[R++]=A,E[R++]=C,E[R++]=C,E[R++]=L,E[R++]=L,E[R++]=A}}else{p=g.version;for(let y=0,_=0;y<v;y+=3){let R=y+0,A=y+1,C=y+2;E[_++]=R,E[_++]=A,E[_++]=A,E[_++]=C,E[_++]=C,E[_++]=R}}x.version=p;let S=r.get(m);S&&t.remove(S),r.set(m,x)}function d(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function a_(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),e.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*a,f),e.update(d,i,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let M=0;for(let g=0;g<f;g++)M+=d[g];e.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function o_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function l_(n,t,e){let i=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let R=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),M===!0&&(b=3);let x=o.attributes.position.count*b,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*E*4*h),y=new br(S,x,E,h);y.type=Cn,y.needsUpdate=!0;let _=b*4;for(let A=0;A<h;A++){let C=g[A],L=p[A],O=v[A],P=x*E*4*A;for(let F=0;F<C.count;F++){let k=F*_;f===!0&&(s.fromBufferAttribute(C,F),S[P+k+0]=s.x,S[P+k+1]=s.y,S[P+k+2]=s.z,S[P+k+3]=0),m===!0&&(s.fromBufferAttribute(L,F),S[P+k+4]=s.x,S[P+k+5]=s.y,S[P+k+6]=s.z,S[P+k+7]=0),M===!0&&(s.fromBufferAttribute(O,F),S[P+k+8]=s.x,S[P+k+9]=s.y,S[P+k+10]=s.z,S[P+k+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new lt(x,E)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function c_(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}function u_(n,t,e,i,s,r){let a=new vn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ze;u.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new de([0,2,0,0,2,0],2));let h=new po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ft(u,h),f=new Jr(-1,1,1,-1,0,1),m=null,M=null,g=!1,p,v=null,b=[],x=!1;this.setSize=function(E,S){a.setSize(E,S),o!==null&&o.setSize(E,S),l!==null&&l.setSize(E,S);for(let y=0;y<b.length;y++){let _=b[y];_.setSize&&_.setSize(E,S)}},this.setEffects=function(E){b=E,x=b.length>0&&b[0].isRenderPass===!0;let S=a.width,y=a.height;b.length>0&&o===null&&(o=new vn(S,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(S,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&b.some(R=>R.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new ui(S,y),r===!0&&(c.format=gi,c.type=os)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let R=0;R<b.length;R++){let A=b[R];A.setSize&&A.setSize(S,y),_&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,S){if(g||E.toneMapping===Jn&&b.length===0)return!1;if(v=S,S!==null){let y=S.width,_=S.height;(a.width!==y||a.height!==_)&&this.setSize(y,_)}return x===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Jn,!0},this.hasRenderPass=function(){return x},this.end=function(E,S){E.toneMapping=p,g=!0;let y=a,_=o;for(let R=0;R<b.length;R++){let A=b[R];A.enabled!==!1&&(A.render(E,_,y,S),A.needsSwap!==!1&&(y=_,_=_===o?l:o))}if(m!==E.outputColorSpace||M!==E.toneMapping){m=E.outputColorSpace,M=E.toneMapping,h.defines={},ce.getTransfer(m)===_e&&(h.defines.SRGB_TRANSFER="");let R=h_[M];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(v),E.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}function js(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Cd[s];if(r===void 0&&(r=new Float32Array(s),Cd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xl(n,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function d_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function g_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Dd.set(i),n.uniformMatrix2fv(this.addr,!1,Dd),He(e,i)}}function __(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Ld.set(i),n.uniformMatrix3fv(this.addr,!1,Ld),He(e,i)}}function x_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Id.set(i),n.uniformMatrix4fv(this.addr,!1,Id),He(e,i)}}function y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function S_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function b_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function yl(n){return n.version===0&&(n.compareFunction=Oc,n.needsUpdate=!0),n}function A_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=yl($d):r=Kd,e.setTexture2D(t||r,s)}function R_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||tf,s)}function C_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=yl(jd):r=ef,e.setTextureCube(t||r,s)}function P_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qd,s)}function I_(n){switch(n){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return __;case 35676:return x_;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return v_;case 35669:case 35673:return S_;case 5125:return b_;case 36294:return E_;case 36295:return T_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}function L_(n,t){n.uniform1fv(this.addr,t)}function D_(n,t){let e=js(t,this.size,2);n.uniform2fv(this.addr,e)}function N_(n,t){let e=js(t,this.size,3);n.uniform3fv(this.addr,e)}function U_(n,t){let e=js(t,this.size,4);n.uniform4fv(this.addr,e)}function O_(n,t){let e=js(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function F_(n,t){let e=js(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function B_(n,t){let e=js(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function z_(n,t){n.uniform1iv(this.addr,t)}function H_(n,t){n.uniform2iv(this.addr,t)}function k_(n,t){n.uniform3iv(this.addr,t)}function G_(n,t){n.uniform4iv(this.addr,t)}function V_(n,t){n.uniform1uiv(this.addr,t)}function W_(n,t){n.uniform2uiv(this.addr,t)}function X_(n,t){n.uniform3uiv(this.addr,t)}function Y_(n,t){n.uniform4uiv(this.addr,t)}function q_(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),He(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=yl($d):a=Kd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Z_(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||tf,r[a])}function J_(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),He(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=yl(jd):a=ef;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function K_(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qd,r[a])}function $_(n){switch(n){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return U_;case 35674:return O_;case 35675:return F_;case 35676:return B_;case 5124:case 35670:return z_;case 35667:case 35671:return H_;case 35668:case 35672:return k_;case 35669:case 35673:return G_;case 5125:return V_;case 36294:return W_;case 36295:return X_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return K_}}function Nd(n,t){n.seq.push(t),n.map[t.id]=t}function j_(n,t,e){let i=n.name,s=i.length;for(Jc.lastIndex=0;;){let r=Jc.exec(i),a=Jc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nd(e,c===void 0?new $c(o,n,t):new jc(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Qc(o),Nd(e,h)),e=h}}}function Ud(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function ex(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function nx(n){ce._getMatrix(Od,ce.workingColorSpace,n);let t=`mat3( ${Od.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case Sr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Fd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ex(n.getShaderSource(t),o)}else return r}function ix(n,t){let e=nx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function rx(n,t){let e=sx[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ax(){ce.getLuminanceCoefficients(_l);let n=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function lx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function la(n){return n!==""}function Bd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function th(n){return n.replace(hx,ux)}function ux(n,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return th(e)}function Hd(n){return n.replace(dx,fx)}function fx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function mx(n){return px[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function _x(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function yx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xx[n.combine]||"ENVMAP_BLENDING_NONE"}function Mx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=mx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_x(e),h=yx(e),d=ox(e),f=lx(r),m=s.createProgram(),M,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(la).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(la).join(`
`),g.length>0&&(g+=`
`)):(M=[kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),g=[kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Jn?rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,ix("linearToOutputTexel",e.outputColorSpace),ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),a=th(a),a=Bd(a,e),a=zd(a,e),o=th(o),o=Bd(o,e),o=zd(o,e),a=Hd(a),o=Hd(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+M+a,b=p+g+o,x=Ud(s,s.VERTEX_SHADER,v),E=Ud(s,s.FRAGMENT_SHADER,b);s.attachShader(m,x),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(A){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(x)||"",O=s.getShaderInfoLog(E)||"",P=C.trim(),F=L.trim(),k=O.trim(),G=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,x,E);else{let H=Fd(s,x,"vertex"),q=Fd(s,E,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+H+`
`+q)}else P!==""?Wt("WebGLProgram: Program Info Log:",P):(F===""||k==="")&&(K=!1);K&&(A.diagnostics={runnable:G,programLog:P,vertexShader:{log:F,prefix:M},fragmentShader:{log:k,prefix:g}})}s.deleteShader(x),s.deleteShader(E),y=new Ks(s,m),_=cx(s,m)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,Q_)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=E,this}function Sx(n){return n===Vi||n===sa||n===ra}function bx(n,t,e,i,s,r){let a=new Er,o=new eh,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,_,R,A,C,L){let O=A.fog,P=C.geometry,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||F,k),K=d[y.type],H=i.precision;y.precision!==null&&(H=i.getMaxPrecision(y.precision),H!==y.precision&&Wt("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,V=q!==void 0?q.length:0,it=0;P.morphAttributes.position!==void 0&&(it=1),P.morphAttributes.normal!==void 0&&(it=2),P.morphAttributes.color!==void 0&&(it=3);let at,X,st,bt;if(K){let Tt=$n[K];at=Tt.vertexShader,X=Tt.fragmentShader}else{at=y.vertexShader,X=y.fragmentShader;let Tt=o.getVertexShaderStage(y),xe=o.getFragmentShaderStage(y);o.update(y,Tt,xe),st=Tt.id,bt=xe.id}let At=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),Pt=C.isInstancedMesh===!0,ie=C.isBatchedMesh===!0,It=!!y.map,Vt=!!y.matcap,Kt=!!G,tt=Kt&&G.isPMREMTexture===!0,ht=!!y.aoMap,ft=!!y.lightMap,Ct=!!y.bumpMap&&y.wireframe===!1,xt=!!y.normalMap,jt=!!y.displacementMap,Bt=!!y.emissiveMap,re=!!y.metalnessMap,ae=!!y.roughnessMap,fe=y.anisotropy>0,z=y.clearcoat>0,De=y.diffuseRoughness>0,se=y.dispersion>0,Me=y.retroreflectivity>0,Mt=y.iridescence>0,Le=y.sheen>0,Gt=y.transmission>0,Yt=fe&&!!y.anisotropyMap,D=z&&!!y.clearcoatMap,T=z&&!!y.clearcoatNormalMap,Y=z&&!!y.clearcoatRoughnessMap,ot=De&&!!y.diffuseRoughnessMap,nt=Mt&&!!y.iridescenceMap,pt=Mt&&!!y.iridescenceThicknessMap,vt=Le&&!!y.sheenColorMap,j=Le&&!!y.sheenRoughnessMap,Q=!!y.specularMap,gt=!!y.specularColorMap,U=!!y.specularIntensityMap,et=Gt&&!!y.transmissionMap,$=Gt&&!!y.thicknessMap,_t=!!y.gradientMap,dt=!!y.alphaMap,mt=y.alphaTest>0,Ht=!!y.alphaHash,ee=!!y.extensions,ct=Jn;y.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(ct=n.toneMapping);let kt=tt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Qt={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:at,fragmentShader:X,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:bt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:ie,batchingColor:ie&&C._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&C.instanceColor!==null,instancingMorph:Pt&&C.morphTexture!==null,outputColorSpace:At===null?n.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:It,matcap:Vt,envMap:Kt,envMapMode:Kt&&G.mapping,envMapPMREM:tt,envMapMaxLod:tt?kt.length-1:null,envMapSize:tt?kt[0].width:null,aoMap:ht,lightMap:ft,bumpMap:Ct,normalMap:xt,displacementMap:jt,emissiveMap:Bt,normalMapObjectSpace:xt&&y.normalMapType===id,normalMapTangentSpace:xt&&y.normalMapType===aa,packedNormalMap:xt&&y.normalMapType===aa&&Sx(y.normalMap.format),metalnessMap:re,roughnessMap:ae,anisotropy:fe,anisotropyMap:Yt,clearcoat:z,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:De,diffuseRoughnessMap:ot,dispersion:se,retroreflection:Me,iridescence:Mt,iridescenceMap:nt,iridescenceThicknessMap:pt,sheen:Le,sheenColorMap:vt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:gt,specularIntensityMap:U,transmission:Gt,transmissionMap:et,thicknessMap:$,gradientMap:_t,opaque:y.transparent===!1&&y.blending===qs&&y.alphaToCoverage===!1,alphaMap:dt,alphaTest:mt,alphaHash:Ht,combine:y.combine,mapUv:It&&f(y.map.channel),aoMapUv:ht&&f(y.aoMap.channel),lightMapUv:ft&&f(y.lightMap.channel),bumpMapUv:Ct&&f(y.bumpMap.channel),normalMapUv:xt&&f(y.normalMap.channel),displacementMapUv:jt&&f(y.displacementMap.channel),emissiveMapUv:Bt&&f(y.emissiveMap.channel),metalnessMapUv:re&&f(y.metalnessMap.channel),roughnessMapUv:ae&&f(y.roughnessMap.channel),anisotropyMapUv:Yt&&f(y.anisotropyMap.channel),clearcoatMapUv:D&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(y.sheenRoughnessMap.channel),specularMapUv:Q&&f(y.specularMap.channel),specularColorMapUv:gt&&f(y.specularColorMap.channel),specularIntensityMapUv:U&&f(y.specularIntensityMap.channel),transmissionMapUv:et&&f(y.transmissionMap.channel),thicknessMapUv:$&&f(y.thicknessMap.channel),alphaMapUv:dt&&f(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(xt||fe),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(It||dt),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&xt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:rt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:it,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:L.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:It&&y.map.isVideoTexture===!0&&ce.getTransfer(y.map.colorSpace)===_e,decodeVideoTextureEmissive:Bt&&y.emissiveMap.isVideoTexture===!0&&ce.getTransfer(y.emissiveMap.colorSpace)===_e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Qe,flipSided:y.side===je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ee&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&y.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function M(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)_.push(R),_.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(g(_,y),p(_,y),_.push(n.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function g(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapPMREM),y.push(_.envMapMaxLod),y.push(_.envMapSize),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.diffuseRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.numSunLights),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numSunLightShadows),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.numLightProbeGrids),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function p(y,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let _=d[y.type],R;if(_){let A=$n[_];R=Sd.clone(A.uniforms)}else R=y.uniforms;return R}function b(y,_){let R=u.get(_);return R!==void 0?++R.usedTimes:(R=new Mx(n,_,y,s),c.push(R),u.set(_,R)),R}function x(y){if(--y.usedTimes===0){let _=c.indexOf(y);c[_]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:v,acquireProgram:b,releaseProgram:x,releaseShaderCache:E,programs:c,dispose:S}}function Ex(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Tx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Gd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,M,g,p){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:g,group:p},n[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=a(d),v.groupOrder=M,v.renderOrder=d.renderOrder,v.z=g,v.group=p),t++,v}function l(d,f,m,M,g,p,v){v.reversedDepth===!0&&(g=-g);let b=o(d,f,m,M,g,p);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(d,f,m,M,g,p){let v=o(d,f,m,M,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function u(d,f){e.length>1&&e.sort(d||Tx),i.length>1&&i.sort(f||Gd),s.length>1&&s.sort(f||Gd)}function h(){for(let d=t,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function wx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Vd,n.set(i,[a])):s>=r.length?(a=new Vd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ax(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new qt};break;case"SpotLight":e={position:new N,direction:new N,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function Rx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function Px(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ix(n){let t=new Ax,e=Rx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new me,a=new me;function o(c){let u=0,h=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let f=0,m=0,M=0,g=0,p=0,v=0,b=0,x=0,E=0,S=0,y=0,_=0,R=0,A=0;c.sort(Px);for(let L=0,O=c.length;L<O;L++){let P=c[L],F=P.color,k=P.intensity,G=P.distance,K=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Vi?K=P.shadow.map.texture:K=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=F.r*k,h+=F.g*k,d+=F.b*k;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],k);A++}else if(P.isSunLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,V=e.get(P);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=V,i.sunShadowMap[m]=K;let it=q.getViewportCount();for(let at=0;at<it;at++)i.sunShadowMatrix[M+at]=q.getMatrix(at),i.sunShadowCascade[M+at]=q._cascadeData[at];M+=it,m++}i.sun[f]=H,f++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,V=e.get(P);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=K,i.directionalShadowMatrix[g]=P.shadow.matrix,E++}i.directional[g]=H,g++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(F).multiplyScalar(k),H.distance=G,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[v]=H;let q=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,q.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[v]=q.matrix,P.castShadow){let V=e.get(P);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=K,y++}v++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(F).multiplyScalar(k),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=H,b++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let q=P.shadow,V=e.get(P);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=K,i.pointShadowMatrix[p]=P.shadow.matrix,S++}i.point[p]=H,p++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(k),H.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[x]=H,x++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==b||C.hemiLength!==x||C.numSunShadows!==m||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==y||C.numSpotMaps!==_||C.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=g,i.spot.length=v,i.rectArea.length=b,i.point.length=p,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+_-R,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,C.sunLength=f,C.directionalLength=g,C.pointLength=p,C.spotLength=v,C.rectAreaLength=b,C.hemiLength=x,C.numSunShadows=m,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=y,C.numSpotMaps=_,C.numLightProbes=A,i.version=Cx++)}function l(c,u){let h=0,d=0,f=0,m=0,M=0,g=0,p=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let x=c[v];if(x.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),h++}else if(x.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(x.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(x.isRectAreaLight){let E=i.rectArea[M];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(x.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function Wd(n){let t=new Ix(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wd(n),t.set(s,[o])):r>=a.length?(o=new Wd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function Fx(n,t,e){let i=new Di,s=new lt,r=new lt,a=new we,o=new mo,l=new go,c={},u=e.maxTextureSize,h={[Gi]:je,[je]:Gi,[Qe]:Qe},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Dx,fragmentShader:Nx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ze;m.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ft(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let p=this.type;this.render=function(S,y,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Ro&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ss),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=p!==this.type;O&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=S.length;P<F;P++){let k=S[P],G=k.shadow;if(G===void 0){Wt("WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let K=G.getFrameExtents();s.multiply(K),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,G.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ys){if(k.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new vn(s.x,s.y,{format:Vi,type:Hn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),G.map.texture.name=k.name+".shadowMap",G.map.depthTexture=new ui(s.x,s.y,Cn),G.map.depthTexture.name=k.name+".shadowMapDepth",G.map.depthTexture.format=ci,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye}else k.isPointLight?(G.map=new ca(s.x),G.map.depthTexture=new Ir(s.x,zn)):(G.map=new vn(s.x,s.y),G.map.depthTexture=new ui(s.x,s.y,zn)),G.map.depthTexture.name=k.name+".shadowMap",G.map.depthTexture.format=ci,this.type===$r?(G.map.depthTexture.compareFunction=H?Uc:Nc,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();k.isPointLight!==!0&&G.updateMatrices(k,_);let V=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:_.layers;for(let it=0;it<q;it++){let at=G.getCamera(it);if(k.isPointLight){let X=G.camera,st=G.matrix,bt=k.distance||X.far;bt!==X.far&&(X.far=bt,X.updateProjectionMatrix()),oa.setFromMatrixPosition(k.matrixWorld),X.position.copy(oa),Kc.copy(X.position),Kc.add(Ux[it]),X.up.copy(Ox[it]),X.lookAt(Kc),X.updateMatrixWorld(),st.makeTranslation(-oa.x,-oa.y,-oa.z),Xd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Xd,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,it),n.clear();else{it===0&&(n.setRenderTarget(G.map),n.clear());let X=G.getViewport(it);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),L.viewport(a)}i=G.getFrustum(it),x(y,_,at,k,V,this.type)}G.isPointLightShadow!==!0&&this.type===Ys&&v(G,_),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(R,A,C)};function v(S,y){let _=t.update(M);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new vn(s.x,s.y,{format:Vi,type:Hn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(y,null,_,d,M,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(y,null,_,f,M,null)}function b(S,y,_,R){let A=null,C=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)A=C;else if(A=_.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let L=A.uuid,O=y.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let F=P[O];F===void 0&&(F=A.clone(),P[O]=F,y.addEventListener("dispose",E)),A=F}if(A.visible=y.visible,A.wireframe=y.wireframe,R===Ys?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:h[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=n.properties.get(A);L.light=_}return A}function x(S,y,_,R,A,C){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Ys)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let P=t.update(S),F=S.material;if(Array.isArray(F)){let k=P.groups;for(let G=0,K=k.length;G<K;G++){let H=k[G],q=F[H.materialIndex];if(q&&q.visible){let V=b(S,q,R,C);S.onBeforeShadow(n,S,y,_,P,V,H),n.renderBufferDirect(_,null,P,V,S,H),S.onAfterShadow(n,S,y,_,P,V,H)}}}else if(F.visible){let k=b(S,F,R,C);S.onBeforeShadow(n,S,y,_,P,k,null),n.renderBufferDirect(_,null,P,k,S,null),S.onAfterShadow(n,S,y,_,P,k,null)}}let O=S.children;for(let P=0,F=O.length;P<F;P++)x(O[P],y,_,R,A,C)}function E(S){S.target.removeEventListener("dispose",E);for(let _ in c){let R=c[_],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Bx(n,t){function e(){let U=!1,et=new we,$=null,_t=new we(0,0,0,0);return{setMask:function(dt){$!==dt&&!U&&(n.colorMask(dt,dt,dt,dt),$=dt)},setLocked:function(dt){U=dt},setClear:function(dt,mt,Ht,ee,ct){ct===!0&&(dt*=ee,mt*=ee,Ht*=ee),et.set(dt,mt,Ht,ee),_t.equals(et)===!1&&(n.clearColor(dt,mt,Ht,ee),_t.copy(et))},reset:function(){U=!1,$=null,_t.set(-1,0,0,0)}}}function i(){let U=!1,et=!1,$=null,_t=null,dt=null;return{setReversed:function(mt){if(et!==mt){let Ht=t.get("EXT_clip_control");mt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),et=mt;let ee=dt;dt=null,this.setClear(ee)}},getReversed:function(){return et},setTest:function(mt){mt?rt(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(mt){$!==mt&&!U&&(n.depthMask(mt),$=mt)},setFunc:function(mt){if(et&&(mt=pd[mt]),_t!==mt){switch(mt){case qa:n.depthFunc(n.NEVER);break;case Za:n.depthFunc(n.ALWAYS);break;case Ja:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case Ka:n.depthFunc(n.EQUAL);break;case $a:n.depthFunc(n.GEQUAL);break;case ja:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=mt}},setLocked:function(mt){U=mt},setClear:function(mt){dt!==mt&&(dt=mt,et&&(mt=1-mt),n.clearDepth(mt))},reset:function(){U=!1,$=null,_t=null,dt=null,et=!1}}}function s(){let U=!1,et=null,$=null,_t=null,dt=null,mt=null,Ht=null,ee=null,ct=null;return{setTest:function(kt){U||(kt?rt(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(kt){et!==kt&&!U&&(n.stencilMask(kt),et=kt)},setFunc:function(kt,Qt,Tt){($!==kt||_t!==Qt||dt!==Tt)&&(n.stencilFunc(kt,Qt,Tt),$=kt,_t=Qt,dt=Tt)},setOp:function(kt,Qt,Tt){(mt!==kt||Ht!==Qt||ee!==Tt)&&(n.stencilOp(kt,Qt,Tt),mt=kt,Ht=Qt,ee=Tt)},setLocked:function(kt){U=kt},setClear:function(kt){ct!==kt&&(n.clearStencil(kt),ct=kt)},reset:function(){U=!1,et=null,$=null,_t=null,dt=null,mt=null,Ht=null,ee=null,ct=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],M=null,g=!1,p=null,v=null,b=null,x=null,E=null,S=null,y=null,_=new qt(0,0,0),R=0,A=!1,C=null,L=null,O=null,P=null,F=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=K>=2);let q=null,V={},it=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),X=new we().fromArray(it),st=new we().fromArray(at);function bt(U,et,$,_t){let dt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(U,mt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<$;Ht++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(et+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return mt}let At={};At[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(Is),Ct(!1),xt(mc),rt(n.CULL_FACE),ht(ss);function rt(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Pt(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function ie(U,et){return d[U]!==et?(n.bindFramebuffer(U,et),d[U]=et,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=et),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=et),!0):!1}function It(U,et){let $=m,_t=!1;if(U){$=f.get(et),$===void 0&&($=[],f.set(et,$));let dt=U.textures;if($.length!==dt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Ht=dt.length;mt<Ht;mt++)$[mt]=n.COLOR_ATTACHMENT0+mt;$.length=dt.length,_t=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,_t=!0);_t&&n.drawBuffers($)}function Vt(U){return M!==U?(n.useProgram(U),M=U,!0):!1}let Kt={[rs]:n.FUNC_ADD,[Ou]:n.FUNC_SUBTRACT,[Fu]:n.FUNC_REVERSE_SUBTRACT};Kt[Bu]=n.MIN,Kt[zu]=n.MAX;let tt={[Hu]:n.ZERO,[ku]:n.ONE,[Gu]:n.SRC_COLOR,[yc]:n.SRC_ALPHA,[Zu]:n.SRC_ALPHA_SATURATE,[Yu]:n.DST_COLOR,[Wu]:n.DST_ALPHA,[Vu]:n.ONE_MINUS_SRC_COLOR,[Mc]:n.ONE_MINUS_SRC_ALPHA,[qu]:n.ONE_MINUS_DST_COLOR,[Xu]:n.ONE_MINUS_DST_ALPHA,[Ju]:n.CONSTANT_COLOR,[Ku]:n.ONE_MINUS_CONSTANT_COLOR,[$u]:n.CONSTANT_ALPHA,[ju]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(U,et,$,_t,dt,mt,Ht,ee,ct,kt){if(U===ss){g===!0&&(Pt(n.BLEND),g=!1);return}if(g===!1&&(rt(n.BLEND),g=!0),U!==Uu){if(U!==p||kt!==A){if((v!==rs||E!==rs)&&(n.blendEquation(n.FUNC_ADD),v=rs,E=rs),kt)switch(U){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gc:n.blendFunc(n.ONE,n.ONE);break;case _c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xt("WebGLState: Invalid blending: ",U);break}else switch(U){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _c:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",U);break}b=null,x=null,S=null,y=null,_.set(0,0,0),R=0,p=U,A=kt}return}dt=dt||et,mt=mt||$,Ht=Ht||_t,(et!==v||dt!==E)&&(n.blendEquationSeparate(Kt[et],Kt[dt]),v=et,E=dt),($!==b||_t!==x||mt!==S||Ht!==y)&&(n.blendFuncSeparate(tt[$],tt[_t],tt[mt],tt[Ht]),b=$,x=_t,S=mt,y=Ht),(ee.equals(_)===!1||ct!==R)&&(n.blendColor(ee.r,ee.g,ee.b,ct),_.copy(ee),R=ct),p=U,A=!1}function ft(U,et){U.side===Qe?Pt(n.CULL_FACE):rt(n.CULL_FACE);let $=U.side===je;et&&($=!$),Ct($),U.blending===qs&&U.transparent===!1?ht(ss):ht(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let _t=U.stencilWrite;o.setTest(_t),_t&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Bt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(U){C!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),C=U)}function xt(U){U!==Du?(rt(n.CULL_FACE),U!==L&&(U===mc?n.cullFace(n.BACK):U===Nu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),L=U}function jt(U){U!==O&&(G&&n.lineWidth(U),O=U)}function Bt(U,et,$){U?(rt(n.POLYGON_OFFSET_FILL),(P!==et||F!==$)&&(P=et,F=$,a.getReversed()&&(et=-et,$=-$),n.polygonOffset(et,$))):Pt(n.POLYGON_OFFSET_FILL)}function re(U){U?rt(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function ae(U){U===void 0&&(U=n.TEXTURE0+k-1),q!==U&&(n.activeTexture(U),q=U)}function fe(U,et,$){$===void 0&&(q===null?$=n.TEXTURE0+k-1:$=q);let _t=V[$];_t===void 0&&(_t={type:void 0,texture:void 0},V[$]=_t),(_t.type!==U||_t.texture!==et)&&(q!==$&&(n.activeTexture($),q=$),n.bindTexture(U,et||At[U]),_t.type=U,_t.texture=et)}function z(){let U=V[q];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function De(){try{n.compressedTexImage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function se(){try{n.compressedTexImage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function Me(){try{n.texSubImage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function Mt(){try{n.texSubImage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function Le(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function Gt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function Yt(){try{n.texStorage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function D(){try{n.texStorage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function T(){try{n.texImage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function Y(){try{n.texImage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function ot(U){return h[U]!==void 0?h[U]:n.getParameter(U)}function nt(U,et){h[U]!==et&&(n.pixelStorei(U,et),h[U]=et)}function pt(U){X.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function vt(U){st.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),st.copy(U))}function j(U,et){let $=c.get(et);$===void 0&&($=new WeakMap,c.set(et,$));let _t=$.get(U);_t===void 0&&(_t=n.getUniformBlockIndex(et,U.name),n.uniformBlockBinding(et,_t,_t),$.set(U,_t))}function Q(U,et,$){let dt=c.get(et).get(U);l[dt]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,dt,$),l[dt]=$)}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,V={},d={},l={},f=new WeakMap,m=[],M=null,g=!1,p=null,v=null,b=null,x=null,E=null,S=null,y=null,_=new qt(0,0,0),R=0,A=!1,C=null,L=null,O=null,P=null,F=null,X.set(0,0,n.canvas.width,n.canvas.height),st.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Pt,bindFramebuffer:ie,drawBuffers:It,useProgram:Vt,setBlending:ht,setMaterial:ft,setFlipSided:Ct,setCullFace:xt,setLineWidth:jt,setPolygonOffset:Bt,setScissorTest:re,activeTexture:ae,bindTexture:fe,unbindTexture:z,compressedTexImage2D:De,compressedTexImage3D:se,texImage2D:T,texImage3D:Y,pixelStorei:nt,getParameter:ot,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:Yt,texStorage3D:D,texSubImage2D:Me,texSubImage3D:Mt,compressedTexSubImage2D:Le,compressedTexSubImage3D:Gt,scissor:pt,viewport:vt,reset:gt}}function zx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,M=new FinalizationRegistry(D=>m.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,T){return g?new OffscreenCanvas(D,T):Ds("canvas")}function v(D,T,Y){let ot=1,nt=Yt(D);if((nt.width>Y||nt.height>Y)&&(ot=Y/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let pt=Math.floor(ot*nt.width),vt=Math.floor(ot*nt.height);d===void 0&&(d=p(pt,vt));let j=T?p(pt,vt):d;return j.width=pt,j.height=vt,j.getContext("2d").drawImage(D,0,0,pt,vt),Wt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+pt+"x"+vt+")."),j}else return"data"in D&&Wt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),D;return D}function b(D){return D.generateMipmaps}function x(D){n.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(D,T,Y,ot,nt,pt=!1){if(D!==null){if(n[D]!==void 0)return n[D];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let vt;ot&&(vt=t.get("EXT_texture_norm16"),vt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(Y===n.FLOAT&&(j=n.R32F),Y===n.HALF_FLOAT&&(j=n.R16F),Y===n.UNSIGNED_BYTE&&(j=n.R8),Y===n.UNSIGNED_SHORT&&vt&&(j=vt.R16_EXT),Y===n.SHORT&&vt&&(j=vt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.R8UI),Y===n.UNSIGNED_SHORT&&(j=n.R16UI),Y===n.UNSIGNED_INT&&(j=n.R32UI),Y===n.BYTE&&(j=n.R8I),Y===n.SHORT&&(j=n.R16I),Y===n.INT&&(j=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(j=n.RG32F),Y===n.HALF_FLOAT&&(j=n.RG16F),Y===n.UNSIGNED_BYTE&&(j=n.RG8),Y===n.UNSIGNED_SHORT&&vt&&(j=vt.RG16_EXT),Y===n.SHORT&&vt&&(j=vt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RG8UI),Y===n.UNSIGNED_SHORT&&(j=n.RG16UI),Y===n.UNSIGNED_INT&&(j=n.RG32UI),Y===n.BYTE&&(j=n.RG8I),Y===n.SHORT&&(j=n.RG16I),Y===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(j=n.RGB16UI),Y===n.UNSIGNED_INT&&(j=n.RGB32UI),Y===n.BYTE&&(j=n.RGB8I),Y===n.SHORT&&(j=n.RGB16I),Y===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),Y===n.UNSIGNED_INT&&(j=n.RGBA32UI),Y===n.BYTE&&(j=n.RGBA8I),Y===n.SHORT&&(j=n.RGBA16I),Y===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(Y===n.UNSIGNED_SHORT&&vt&&(j=vt.RGB16_EXT),Y===n.SHORT&&vt&&(j=vt.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let Q=pt?Sr:ce.getTransfer(nt);Y===n.FLOAT&&(j=n.RGBA32F),Y===n.HALF_FLOAT&&(j=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(j=Q===_e?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&vt&&(j=vt.RGBA16_EXT),Y===n.SHORT&&vt&&(j=vt.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(D,T){let Y;return D?T===null||T===zn||T===os?Y=n.DEPTH24_STENCIL8:T===Cn?Y=n.DEPTH32F_STENCIL8:T===Js&&(Y=n.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===zn||T===os?Y=n.DEPTH_COMPONENT24:T===Cn?Y=n.DEPTH_COMPONENT32F:T===Js&&(Y=n.DEPTH_COMPONENT16),Y}function _(D,T){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ye&&D.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function R(D){let T=new WeakRef(D);i.get(D).__ref=T,m.add(T),M.register(D,T,T)}function A(D){let T=i.get(D).__ref;T!==void 0&&(m.delete(T),M.unregister(T))}function C(D){O(D.target)}function L(D){P(D.target)}function O(D){D.removeEventListener("dispose",C),A(D),k(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function P(D){D.removeEventListener("dispose",L),A(D),K(D)}function F(){for(let D of m){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):O(T))}m.clear(),h.clear()}function k(D){let T=i.get(D);if(T.__webglInit===void 0)return;let Y=D.source,ot=f.get(Y);if(ot){let nt=ot[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&G(D),Object.keys(ot).length===0&&f.delete(Y)}i.remove(D)}function G(D){let T=i.get(D);n.deleteTexture(T.__webglTexture);let Y=D.source,ot=f.get(Y);delete ot[T.__cacheKey],a.memory.textures--}function K(D){let T=i.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=D.depthTexture;if(Y&&Y.renderTarget===D&&O(Y),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let pt=0;pt<T.__webglFramebuffer[nt].length;pt++)n.deleteFramebuffer(T.__webglFramebuffer[nt][pt]);else n.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)n.deleteFramebuffer(T.__webglFramebuffer[nt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ot=D.textures;for(let nt=0,pt=ot.length;nt<pt;nt++){let vt=i.get(ot[nt]);vt.__webglTexture&&(n.deleteTexture(vt.__webglTexture),a.memory.textures--),i.remove(ot[nt])}i.remove(D)}let H=0;function q(){H=0}function V(){return H}function it(D){H=D}function at(){let D=H;return D>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,D}function X(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function st(D,T){let Y=i.get(D);if(D.isVideoTexture&&Le(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let ot=D.image;if(ot===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(Y,D,T);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function bt(D,T){let Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){ft(Y,D,T);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function At(D,T){let Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){ft(Y,D,T);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function rt(D,T){let Y=i.get(D);if(D.version>0&&Y.__version!==D.version){Ct(Y,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}let Pt={[Fn]:n.REPEAT,[Wn]:n.CLAMP_TO_EDGE,[to]:n.MIRRORED_REPEAT},ie={[Ye]:n.NEAREST,[ed]:n.NEAREST_MIPMAP_NEAREST,[Qr]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Lo]:n.LINEAR_MIPMAP_NEAREST,[mi]:n.LINEAR_MIPMAP_LINEAR},It={[rd]:n.NEVER,[Oc]:n.ALWAYS,[ad]:n.LESS,[Nc]:n.LEQUAL,[od]:n.EQUAL,[Uc]:n.GEQUAL,[ld]:n.GREATER,[cd]:n.NOTEQUAL};function Vt(D,T){if(T.type===Cn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===cn||T.magFilter===Lo||T.magFilter===Qr||T.magFilter===mi||T.minFilter===cn||T.minFilter===Lo||T.minFilter===Qr||T.minFilter===mi)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Pt[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Pt[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Pt[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ie[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ie[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,It[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ye||T.minFilter!==Qr&&T.minFilter!==mi||T.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Kt(D,T){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",C),R(T));let ot=T.source,nt=f.get(ot);nt===void 0&&(nt={},f.set(ot,nt));let pt=X(T);if(pt!==D.__cacheKey){nt[pt]===void 0&&(nt[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),nt[pt].usedTimes++;let vt=nt[D.__cacheKey];vt!==void 0&&(nt[D.__cacheKey].usedTimes--,vt.usedTimes===0&&G(T)),D.__cacheKey=pt,D.__webglTexture=nt[pt].texture}return Y}function tt(D,T,Y){return Math.floor(Math.floor(D/Y)/T)}function ht(D,T,Y,ot){let pt=D.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Y,ot,T.data);else{pt.sort((U,et)=>U.start-et.start);let vt=0;for(let U=1;U<pt.length;U++){let et=pt[vt],$=pt[U],_t=et.start+et.count,dt=tt($.start,T.width,4),mt=tt(et.start,T.width,4);$.start<=_t+1&&dt===mt&&tt($.start+$.count-1,T.width,4)===dt?et.count=Math.max(et.count,$.start+$.count-et.start):(++vt,pt[vt]=$)}pt.length=vt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let U=0,et=pt.length;U<et;U++){let $=pt[U],_t=Math.floor($.start/4),dt=Math.ceil($.count/4),mt=_t%T.width,Ht=Math.floor(_t/T.width),ee=dt,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(n.TEXTURE_2D,0,mt,Ht,ee,ct,Y,ot,T.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function ft(D,T,Y){let ot=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=n.TEXTURE_3D);let nt=Kt(D,T),pt=T.source;e.bindTexture(ot,D.__webglTexture,n.TEXTURE0+Y);let vt=i.get(pt);if(pt.version!==vt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ct=ce.getPrimaries(ce.workingColorSpace),kt=T.colorSpace===_i?null:ce.getPrimaries(T.colorSpace),Qt=T.colorSpace===_i||ct===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=v(T.image,!1,s.maxTextureSize);Q=Gt(T,Q);let gt=r.convert(T.format,T.colorSpace),U=r.convert(T.type),et=S(T.internalFormat,gt,U,T.normalized,T.colorSpace,T.isVideoTexture);Vt(ot,T);let $,_t=T.mipmaps,dt=T.isVideoTexture!==!0,mt=vt.__version===void 0||nt===!0,Ht=pt.dataReady,ee=_(T,Q);if(T.isDepthTexture)et=y(T.format===gi,T.type),mt&&(dt?e.texStorage2D(n.TEXTURE_2D,1,et,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,gt,U,null));else if(T.isDataTexture)if(_t.length>0){dt&&mt&&e.texStorage2D(n.TEXTURE_2D,ee,et,_t[0].width,_t[0].height);for(let ct=0,kt=_t.length;ct<kt;ct++)$=_t[ct],dt?Ht&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,$.width,$.height,gt,U,$.data):e.texImage2D(n.TEXTURE_2D,ct,et,$.width,$.height,0,gt,U,$.data);T.generateMipmaps=!1}else dt?(mt&&e.texStorage2D(n.TEXTURE_2D,ee,et,Q.width,Q.height),Ht&&ht(T,Q,gt,U)):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,gt,U,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){dt&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,et,_t[0].width,_t[0].height,Q.depth);for(let ct=0,kt=_t.length;ct<kt;ct++)if($=_t[ct],T.format!==kn)if(gt!==null)if(dt){if(Ht)if(T.layerUpdates.size>0){let Qt=qc($.width,$.height,T.format,T.type);for(let Tt of T.layerUpdates){let xe=$.data.subarray(Tt*Qt/$.data.BYTES_PER_ELEMENT,(Tt+1)*Qt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,Tt,$.width,$.height,1,gt,xe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,Q.depth,gt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,et,$.width,$.height,Q.depth,0,$.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Ht&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,Q.depth,gt,U,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,et,$.width,$.height,Q.depth,0,gt,U,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{dt&&mt&&e.texStorage2D(n.TEXTURE_2D,ee,et,_t[0].width,_t[0].height);for(let ct=0,kt=_t.length;ct<kt;ct++)$=_t[ct],T.format!==kn?gt!==null?dt?Ht&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,$.width,$.height,gt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,et,$.width,$.height,0,$.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Ht&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,$.width,$.height,gt,U,$.data):e.texImage2D(n.TEXTURE_2D,ct,et,$.width,$.height,0,gt,U,$.data)}else if(T.isDataArrayTexture)if(dt){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,et,Q.width,Q.height,Q.depth),Ht)if(T.layerUpdates.size>0){let ct=qc(Q.width,Q.height,T.format,T.type);for(let kt of T.layerUpdates){let Qt=Q.data.subarray(kt*ct/Q.data.BYTES_PER_ELEMENT,(kt+1)*ct/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,kt,Q.width,Q.height,1,gt,U,Qt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,U,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,Q.width,Q.height,Q.depth,0,gt,U,Q.data);else if(T.isData3DTexture)dt?(mt&&e.texStorage3D(n.TEXTURE_3D,ee,et,Q.width,Q.height,Q.depth),Ht&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,U,Q.data)):e.texImage3D(n.TEXTURE_3D,0,et,Q.width,Q.height,Q.depth,0,gt,U,Q.data);else if(T.isFramebufferTexture){if(mt)if(dt)e.texStorage2D(n.TEXTURE_2D,ee,et,Q.width,Q.height);else{let ct=Q.width,kt=Q.height;for(let Qt=0;Qt<ee;Qt++)e.texImage2D(n.TEXTURE_2D,Qt,et,ct,kt,0,gt,U,null),ct>>=1,kt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let ct=n.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),Q.parentNode!==ct){ct.appendChild(Q),h.add(T),ct.onpaint=kt=>{let Qt=kt.changedElements;for(let Tt of h)Qt.includes(Tt.image)&&(Tt.needsUpdate=!0)},ct.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let Qt=n.RGBA,Tt=n.RGBA,xe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Qt,Tt,xe,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(dt&&mt){let ct=Yt(_t[0]);e.texStorage2D(n.TEXTURE_2D,ee,et,ct.width,ct.height)}for(let ct=0,kt=_t.length;ct<kt;ct++)$=_t[ct],dt?Ht&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,gt,U,$):e.texImage2D(n.TEXTURE_2D,ct,et,gt,U,$);T.generateMipmaps=!1}else if(dt){if(mt){let ct=Yt(Q);e.texStorage2D(n.TEXTURE_2D,ee,et,ct.width,ct.height)}Ht&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,U,Q)}else e.texImage2D(n.TEXTURE_2D,0,et,gt,U,Q);b(T)&&T.mipmapsAutoUpdate===!0&&x(ot),vt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Ct(D,T,Y){if(T.image.length!==6)return;let ot=Kt(D,T),nt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Y);let pt=i.get(nt);if(nt.version!==pt.__version||ot===!0){e.activeTexture(n.TEXTURE0+Y);let vt=ce.getPrimaries(ce.workingColorSpace),j=T.colorSpace===_i?null:ce.getPrimaries(T.colorSpace),Q=T.colorSpace===_i||vt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let gt=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,et=[];for(let Tt=0;Tt<6;Tt++)!gt&&!U?et[Tt]=v(T.image[Tt],!0,s.maxCubemapSize):et[Tt]=U?T.image[Tt].image:T.image[Tt],et[Tt]=Gt(T,et[Tt]);let $=et[0],_t=r.convert(T.format,T.colorSpace),dt=r.convert(T.type),mt=S(T.internalFormat,_t,dt,T.normalized,T.colorSpace),Ht=T.isVideoTexture!==!0,ee=pt.__version===void 0||ot===!0,ct=nt.dataReady,kt=_(T,$);Vt(n.TEXTURE_CUBE_MAP,T);let Qt;if(T.isDepthTexture){if(mt=y(T.format===gi,T.type),ee)if(Ht)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,$.width,$.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,$.width,$.height,0,_t,dt,null)}else if(gt){Ht&&ee&&e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,mt,$.width,$.height);for(let Tt=0;Tt<6;Tt++){Qt=et[Tt].mipmaps;for(let xe=0;xe<Qt.length;xe++){let Ge=Qt[xe];T.format!==kn?_t!==null?Ht?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe,0,0,Ge.width,Ge.height,_t,Ge.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe,mt,Ge.width,Ge.height,0,Ge.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe,0,0,Ge.width,Ge.height,_t,dt,Ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe,mt,Ge.width,Ge.height,0,_t,dt,Ge.data)}}}else{if(Qt=T.mipmaps,Ht&&ee){Qt.length>0&&kt++;let Tt=Yt(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(U){Ht?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,et[Tt].width,et[Tt].height,_t,dt,et[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,et[Tt].width,et[Tt].height,0,_t,dt,et[Tt].data);for(let xe=0;xe<Qt.length;xe++){let bi=Qt[xe].image[Tt].image;Ht?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe+1,0,0,bi.width,bi.height,_t,dt,bi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe+1,mt,bi.width,bi.height,0,_t,dt,bi.data)}}else{Ht?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,_t,dt,et[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,_t,dt,et[Tt]);for(let xe=0;xe<Qt.length;xe++){let Ge=Qt[xe];Ht?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe+1,0,0,_t,dt,Ge.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe+1,mt,_t,dt,Ge.image[Tt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),pt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function xt(D,T,Y,ot,nt,pt){let vt=r.convert(Y.format,Y.colorSpace),j=r.convert(Y.type),Q=S(Y.internalFormat,vt,j,Y.normalized,Y.colorSpace),gt=i.get(T),U=i.get(Y);if(U.__renderTarget=T,!gt.__hasExternalTextures){let et=Math.max(1,T.width>>pt),$=Math.max(1,T.height>>pt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,pt,Q,et,$,T.depth,0,vt,j,null):e.texImage2D(nt,pt,Q,et,$,0,vt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Mt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,nt,U.__webglTexture,0,Me(T)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,nt,U.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(D,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){let ot=T.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,pt=y(T.stencilBuffer,nt),vt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Mt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(T),pt,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(T),pt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,pt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,D)}else{let ot=T.textures;for(let nt=0;nt<ot.length;nt++){let pt=ot[nt],vt=r.convert(pt.format,pt.colorSpace),j=r.convert(pt.type),Q=S(pt.internalFormat,vt,j,pt.normalized,pt.colorSpace);Mt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(T),Q,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(T),Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(D,T,Y){let ot=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(T.depthTexture);nt.__renderTarget=T;let pt=ot?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||pt.width!==T.width||pt.height!==T.height)&&(pt.width=T.width,pt.height=T.height,T.depthTexture.needsUpdate=!0),ot?rt(T.depthTexture,0):st(T.depthTexture,0);let vt=nt.__webglTexture,j=Me(T),Q=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,gt=T.depthTexture.format===gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ci)Mt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,Q,vt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,gt,Q,vt,0);else if(T.depthTexture.format===gi)Mt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,Q,vt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,gt,Q,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(D){let T=i.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let ot=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=ot}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let ot=0;ot<6;ot++)Bt(T.__webglFramebuffer[ot],D,ot);else D.texture.mipmaps.length>0?Bt(T.__webglFramebuffer[0],D,0):Bt(T.__webglFramebuffer,D,0);else if(Y){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=n.createRenderbuffer(),jt(T.__webglDepthbuffer[ot],D,!1);else{let nt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,pt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),jt(T.__webglDepthbuffer,D,!1);else{let nt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(D,T,Y){let ot=i.get(D);T!==void 0&&xt(ot.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&re(D)}function fe(D){let T=D.texture,Y=i.get(D),ot=i.get(T);D.addEventListener("dispose",L),R(D);let nt=D.textures,pt=D.isWebGLCubeRenderTarget===!0,vt=nt.length>1;if(vt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=T.version,a.memory.textures++),pt){Y.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){Y.__webglFramebuffer[j]=[];for(let Q=0;Q<T.mipmaps.length;Q++)Y.__webglFramebuffer[j][Q]=n.createFramebuffer()}else Y.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)Y.__webglFramebuffer[j]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(vt)for(let j=0,Q=nt.length;j<Q;j++){let gt=i.get(nt[j]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&Mt(D)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let Q=nt[j];Y.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[j]);let gt=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),et=S(Q.internalFormat,gt,U,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),$=Me(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,et,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,Y.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),jt(Y.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)xt(Y.__webglFramebuffer[j][Q],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else xt(Y.__webglFramebuffer[j],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(T)?x(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let j=0,Q=nt.length;j<Q;j++){let gt=nt[j],U=i.get(gt),et=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,U.__webglTexture),Vt(et,gt),xt(Y.__webglFramebuffer,D,gt,n.COLOR_ATTACHMENT0+j,et,0),b(gt)&&x(et)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),Vt(j,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)xt(Y.__webglFramebuffer[Q],D,T,n.COLOR_ATTACHMENT0,j,Q);else xt(Y.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,j,0);b(T)?x(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&re(D)}function z(D){let T=D.textures;for(let Y=0,ot=T.length;Y<ot;Y++){let nt=T[Y];if(b(nt)&&nt.mipmapsAutoUpdate===!0){let pt=E(D),vt=i.get(nt).__webglTexture;e.bindTexture(pt,vt),x(pt),e.unbindTexture()}}}let De=[];function se(D){if(D.samples>0){if(Mt(D)===!1){let T=D.textures,Y=D.width,ot=D.height,nt=n.COLOR_BUFFER_BIT,pt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(D),j=T.length>1;if(j)for(let gt=0;gt<T.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let gt=0;gt<T.length;gt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let U=i.get(T[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,Y,ot,0,0,Y,ot,nt,n.NEAREST),l===!0&&(De.length=0,De.push(n.COLOR_ATTACHMENT0+gt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&De.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let gt=0;gt<T.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let U=i.get(T[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Me(D){return Math.min(s.maxSamples,D.samples)}function Mt(D){let T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Le(D){let T=a.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function Gt(D,T){let Y=D.colorSpace,ot=D.format,nt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==vr&&Y!==_i&&(ce.getTransfer(Y)===_e?(ot!==kn||nt!==pn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",Y)),T}function Yt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=q,this.getTextureUnits=V,this.setTextureUnits=it,this.setTexture2D=st,this.setTexture2DArray=bt,this.setTexture3D=At,this.setTextureCube=rt,this.rebindTextures=ae,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Mt,this.dispose=F}function Hx(n,t){function e(i,s=_i){let r,a=ce.getTransfer(s);if(i===pn)return n.UNSIGNED_BYTE;if(i===No)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ic)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rc)return n.BYTE;if(i===Cc)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===Do)return n.INT;if(i===zn)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===Lc)return n.ALPHA;if(i===Dc)return n.RGB;if(i===kn)return n.RGBA;if(i===ci)return n.DEPTH_COMPONENT;if(i===gi)return n.DEPTH_STENCIL;if(i===Oo)return n.RED;if(i===Fo)return n.RED_INTEGER;if(i===Vi)return n.RG;if(i===Bo)return n.RG_INTEGER;if(i===zo)return n.RGBA_INTEGER;if(i===ta||i===ea||i===na||i===ia)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===ko||i===Go||i===Vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wo||i===Xo||i===Yo||i===qo||i===Zo||i===sa||i===Jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wo||i===Xo)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qo)return r.COMPRESSED_R11_EAC;if(i===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sa)return r.COMPRESSED_RG11_EAC;if(i===Jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ko||i===$o||i===jo||i===Qo||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ko)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$o)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===el)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===al)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ll)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hl||i===ul||i===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hl)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fl||i===pl||i===ra||i===ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function Wx(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Wc(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,b,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),b=v.envMap,x=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xx(n,t,e,i){let s={},r={};function a(v,b){let x=b.program;i.uniformBlockBinding(v,x,s[v.id])}function o(v,b){let x=s[v.id];x===void 0&&(m(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",g));let E=b.program;i.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let b=n.createBuffer(),x=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,x,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],x=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,y=x.length;S<y;S++){let _=x[S];if(Array.isArray(_))for(let R=0,A=_.length;R<A;R++)u(_[R],S,R,E);else u(_,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,b,x,E){if(d(v,b,x,E)===!0){let S=v.__offset,y=v.value;if(Array.isArray(y)){let _=0;for(let R=0;R<y.length;R++){let A=y[R],C=M(A,!0);h(A,v.__data,_),_+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function h(v,b,x){typeof v=="number"||typeof v=="boolean"?b[x]=v:v.isMatrix3?(b[x]=v.elements[0],b[x+1]=v.elements[1],b[x+2]=v.elements[2],b[x+3]=0,b[x+4]=v.elements[3],b[x+5]=v.elements[4],b[x+6]=v.elements[5],b[x+7]=0,b[x+8]=v.elements[6],b[x+9]=v.elements[7],b[x+10]=v.elements[8],b[x+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-x),x):v.toArray(b,x)}function d(v,b,x,E){let S=v.value,y=b+"_"+x;if(Array.isArray(S)){E[y]===void 0&&(E[y]=[]);let _=E[y],R=!1;for(let A=0;A<S.length;A++)f(S[A],_,A)===!0&&(R=!0);return R}return f(S,E,y)}function f(v,b,x){if(b[x]===void 0)return typeof v=="number"||typeof v=="boolean"?b[x]=v:ArrayBuffer.isView(v)?b[x]=v.slice():b[x]=v.clone(),!0;{let E=b[x];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let b=v.uniforms,x=0,E=16;for(let y=0,_=b.length;y<_;y++){let R=Array.isArray(b[y])?b[y]:[b[y]];for(let A=0,C=R.length;A<C;A++){let L=R[A],O=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(b[y])||Array.isArray(L.value),F=x;for(let G=0,K=O.length;G<K;G++){let H=O[G],q=M(H,P),V=x%E,it=V%q.boundary,at=V+it;x+=it,at!==0&&E-at<q.storage&&(x+=E-at),G===0&&(F=x),x+=q.storage}let k=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new k((x-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}let S=x%E;return S>0&&(x+=E-S),v.__size=x,v.__cache={},this}function M(v,b){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(v){let b=v.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}function qx(){return Kn===null&&(Kn=new Ar(Yx,16,16,Vi,Hn),Kn.name="DFG_LUT",Kn.minFilter=cn,Kn.magFilter=cn,Kn.wrapS=Wn,Kn.wrapT=Wn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var hm,um,dm,fm,pm,mm,gm,_m,xm,ym,Mm,vm,Sm,bm,Em,Tm,wm,Am,Rm,Cm,Pm,Im,Lm,Dm,Nm,Um,Om,Fm,Bm,zm,Hm,km,Gm,Vm,Wm,Xm,Ym,qm,Zm,Jm,Km,$m,jm,Qm,t0,e0,n0,i0,s0,r0,a0,o0,l0,c0,h0,u0,d0,f0,p0,m0,g0,_0,x0,y0,M0,v0,S0,b0,E0,T0,w0,A0,R0,C0,P0,I0,L0,D0,N0,U0,O0,F0,B0,z0,H0,k0,G0,V0,W0,X0,Y0,q0,Z0,J0,K0,$0,j0,Q0,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,gg,_g,xg,yg,Mg,vg,Sg,bg,Eg,Tg,wg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Og,Fg,Bg,zg,Hg,kg,Gg,ne,wt,$n,gl,Vg,qd,ca,Td,Jg,Kg,Zd,Jd,$g,jg,Qg,$s,h_,Kd,$d,jd,Qd,tf,ef,Cd,Pd,Id,Ld,Dd,$c,jc,Qc,Jc,Ks,Q_,tx,Od,sx,_l,hx,dx,px,gx,xx,vx,eh,nh,Cx,Dx,Nx,Ux,Ox,Xd,oa,Kc,kx,Gx,ih,sh,Vx,nf,Yx,Kn,ha,da=lr(()=>{Zc();Zc();hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,o0=`uniform sampler2D dfgLUT;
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
}`,l0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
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
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform float backgroundBlurriness;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,wg=`#define LAMBERT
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Og=`#define TOON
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
}`,Fg=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Hg=`uniform vec3 color;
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
}`,kg=`uniform float rotation;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:dm,alphamap_pars_fragment:fm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:_m,batching_pars_vertex:xm,batching_vertex:ym,begin_vertex:Mm,beginnormal_vertex:vm,bsdfs:Sm,iridescence_fragment:bm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Rm,color_fragment:Cm,color_pars_fragment:Pm,color_pars_vertex:Im,color_vertex:Lm,common:Dm,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Um,displacementmap_vertex:Om,emissivemap_fragment:Fm,emissivemap_pars_fragment:Bm,colorspace_fragment:zm,colorspace_pars_fragment:Hm,envmap_fragment:km,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Vm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:e0,envmap_vertex:Xm,fog_vertex:Ym,fog_pars_vertex:qm,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:Km,lightmap_pars_fragment:$m,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Qm,lights_pars_begin:t0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:s0,lights_phong_pars_fragment:r0,lights_physical_fragment:a0,lights_physical_pars_fragment:o0,lights_fragment_begin:l0,lights_fragment_maps:c0,lights_fragment_end:h0,lightprobes_pars_fragment:u0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:_0,map_particle_fragment:x0,map_particle_pars_fragment:y0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:v0,morphinstance_vertex:S0,morphcolor_vertex:b0,morphnormal_vertex:E0,morphtarget_pars_vertex:T0,morphtarget_vertex:w0,normal_fragment_begin:A0,normal_fragment_maps:R0,normal_pars_fragment:C0,normal_pars_vertex:P0,normal_vertex:I0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:O0,opaque_fragment:F0,packing:B0,premultiplied_alpha_fragment:z0,project_vertex:H0,dithering_fragment:k0,dithering_pars_fragment:G0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:Y0,shadowmap_vertex:q0,shadowmask_pars_fragment:Z0,skinbase_vertex:J0,skinning_pars_vertex:K0,skinning_vertex:$0,skinnormal_vertex:j0,specularmap_fragment:Q0,specularmap_pars_fragment:tg,tonemapping_fragment:eg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:ag,uv_vertex:og,worldpos_vertex:lg,background_vert:cg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:dg,cube_vert:fg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distance_vert:_g,distance_frag:xg,equirect_vert:yg,equirect_frag:Mg,linedashed_vert:vg,linedashed_frag:Sg,meshbasic_vert:bg,meshbasic_frag:Eg,meshlambert_vert:Tg,meshlambert_frag:wg,meshmatcap_vert:Ag,meshmatcap_frag:Rg,meshnormal_vert:Cg,meshnormal_frag:Pg,meshphong_vert:Ig,meshphong_frag:Lg,meshphysical_vert:Dg,meshphysical_frag:Ng,meshtoon_vert:Ug,meshtoon_frag:Og,points_vert:Fg,points_frag:Bg,shadow_vert:zg,shadow_frag:Hg,sprite_vert:kg,sprite_frag:Gg},wt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},$n={basic:{uniforms:on([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:on([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:on([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:on([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:on([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new qt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:on([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:on([wt.points,wt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:on([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:on([wt.common,wt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:on([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:on([wt.sprite,wt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:on([wt.common,wt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:on([wt.lights,wt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};$n.physical={uniforms:on([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};gl={r:0,b:0,g:0},Vg=new me,qd=new Jt;qd.set(-1,0,0,0,1,0,0,0,1);ca=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Pr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new he(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:ss});r.uniforms.tEquirect.value=e;let a=new Ft(s,r),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=cn),new Ws(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Td=256,Jg=3,Kg=20,Zd=256,Jd=16,$g=3,jg=new N,Qg=new qt,$s=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new Ft(new he(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=jg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Qg));let g=new Ws(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Td,Hc(t))}_fromTexture(t,e){t.mapping===as||t.mapping===Zs?this._setSize(t.image.length===0?Td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=wd(t,!1,!1),i=Math.log2(t)-Jg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===as||t.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ad()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t_(),this._integrationMaterial=e_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-$g)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Zd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=n_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};h_={[vc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[bc]:"CINEON_TONE_MAPPING",[jr]:"ACES_FILMIC_TONE_MAPPING",[Tc]:"AGX_TONE_MAPPING",[wc]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};Kd=new an,$d=new ui(1,1),jd=new Ir(1),Qd=new br,tf=new so,ef=new Pr,Cd=[],Pd=[],Id=new Float32Array(16),Ld=new Float32Array(9),Dd=new Float32Array(4);$c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=I_(e.type)}},jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$_(e.type)}},Qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Jc=/(\w+)(\])?(\[|\.)?/g;Ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);j_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};Q_=37297,tx=0;Od=new Jt;sx={[vc]:"Linear",[Sc]:"Reinhard",[bc]:"Cineon",[jr]:"ACESFilmic",[Tc]:"AgX",[wc]:"Neutral",[Ec]:"Custom"};_l=new N;hx=/^[ \t]*#include +<([\w\d./]+)>/gm;dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;px={[$r]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};gx={[Zs]:"ENVMAP_MODE_REFRACTION"};xx={[Co]:"ENVMAP_BLENDING_MULTIPLY",[Qu]:"ENVMAP_BLENDING_MIX",[td]:"ENVMAP_BLENDING_ADD"};vx=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nh(t),e.set(t,i)),i}},nh=class{constructor(t){this.id=vx++,this.code=t,this.usedTimes=0}};Cx=0;Dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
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
}`,Ux=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Ox=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Xd=new me,oa=new N,Kc=new N;kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gx=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Zn({vertexShader:kx,fragmentShader:Gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ft(new pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends Bn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,M=typeof XRWebGLBinding<"u",g=new ih,p={},v=e.getContextAttributes(),b=null,x=null,E=[],S=[],y=new lt,_=null,R=null,A=new $e;A.viewport=new we;let C=new $e;C.viewport=new we;let L=[A,C],O=new Ao,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let st=E[X];return st===void 0&&(st=new Fs,E[X]=st),st.getTargetRaySpace()},this.getControllerGrip=function(X){let st=E[X];return st===void 0&&(st=new Fs,E[X]=st),st.getGripSpace()},this.getHand=function(X){let st=E[X];return st===void 0&&(st=new Fs,E[X]=st),st.getHandSpace()};function k(X){let st=S.indexOf(X.inputSource);if(st===-1)return;let bt=E[st];bt!==void 0&&(bt.update(X.inputSource,X.frame,c||a),bt.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let X=0;X<E.length;X++){let st=S[X];st!==null&&(S[X]=null,E[X].disconnect(st))}P=null,F=null,g.reset();for(let X in p)delete p[X];if(t.setRenderTarget(b),f=null,d=null,h=null,s=null,x=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(y.width,y.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(y),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,At=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=v.stencil?gi:ci,At=v.stencil?os:zn);let Pt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new vn(d.textureWidth,d.textureHeight,{format:kn,type:pn,depthTexture:new ui(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new vn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),at.setContext(s),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(X){for(let st=0;st<X.removed.length;st++){let bt=X.removed[st],At=S.indexOf(bt);At>=0&&(S[At]=null,E[At].disconnect(bt))}for(let st=0;st<X.added.length;st++){let bt=X.added[st],At=S.indexOf(bt);if(At===-1){for(let Pt=0;Pt<E.length;Pt++)if(Pt>=S.length){S.push(bt),At=Pt;break}else if(S[Pt]===null){S[Pt]=bt,At=Pt;break}if(At===-1)break}let rt=E[At];rt&&rt.connect(bt)}}function H(X,st){st===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(st.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let st=X.near,bt=X.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),O.near=C.near=A.near=st,O.far=C.far=A.far=bt,(P!==O.near||F!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,F=O.far),O.layers.mask=X.layers.mask|6,A.layers.mask=O.layers.mask&-5,C.layers.mask=O.layers.mask&-3;let At=X.parent,rt=O.cameras;H(O,At);for(let Pt=0;Pt<rt.length;Pt++)H(rt[Pt],At);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),q(X,O,At)};function q(X,st,bt){bt===null?X.matrix.copy(st.matrixWorld):(X.matrix.copy(bt.matrixWorld),X.matrix.invert(),X.matrix.multiply(st.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Us*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(X){return p[X]};let V=null;function it(X,st){if(u=st.getViewerPose(c||a),m=st,u!==null){let bt=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let At=!1;bt.length!==O.cameras.length&&(O.cameras.length=0,At=!0);for(let It=0;It<bt.length;It++){let Vt=bt[It],Kt=null;if(f!==null)Kt=f.getViewport(Vt);else{let ht=h.getViewSubImage(d,Vt);Kt=ht.viewport,It===0&&(t.setRenderTargetTextures(x,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(x))}let tt=L[It];tt===void 0&&(tt=new $e,tt.layers.enable(It),tt.viewport=new we,L[It]=tt),tt.matrix.fromArray(Vt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Vt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),It===0&&(O.matrix.copy(tt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),At===!0&&O.cameras.push(tt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=i.getBinding();let It=h.getDepthInformation(bt[0]);It&&It.isValid&&It.texture&&g.init(It,s.renderState)}if(rt&&rt.includes("camera-access")&&M){t.state.unbindTexture(),h=i.getBinding();for(let It=0;It<bt.length;It++){let Vt=bt[It].camera;if(Vt){let Kt=p[Vt];Kt||(Kt=new Lr,p[Vt]=Kt);let tt=h.getCameraImage(Vt);Kt.sourceTexture=tt}}}}for(let bt=0;bt<E.length;bt++){let At=S[bt],rt=E[bt];At!==null&&rt!==void 0&&rt.update(At,st,c||a)}V&&V(X,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}let at=new Yd;at.setAnimationLoop(it),this.setAnimationLoop=function(X){V=X},this.dispose=function(){}}},Vx=new me,nf=new Jt;nf.set(-1,0,0,0,1,0,0,0,1);Yx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;ha=class{constructor(t={}){let{canvas:e=ud(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let M=f,g=new Set([zo,Bo,Fo]),p=new Set([pn,zn,Js,os,No,Uo]),v=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},E=null,S=null,y=[],_=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,L=null,O=null,P=null,F=null;this._outputColorSpace=Xe;let k=0,G=0,K=null,H=-1,q=null,V=new we,it=new we,at=null,X=new qt(0),st=0,bt=e.width,At=e.height,rt=1,Pt=null,ie=null,It=new we(0,0,bt,At),Vt=new we(0,0,bt,At),Kt=!1,tt=new Di,ht=new ao,ft=!1,Ct=!1,xt=new me,jt=new N,Bt=new we,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function fe(){return K===null?rt:1}let z=i;function De(w,B){return e.getContext(w,B)}let se,Me,Mt,Le,Gt,Yt,D,T,Y,ot,nt,pt,vt,j,Q,gt,U,et,$,_t,dt,mt,Ht;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),z===null){let B="webgl2";if(z=De(B,w),z===null)throw De(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(w){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Xt("WebGLRenderer: "+w.message),w}function ee(){se=new s_(z),se.init(),dt=new Hx(z,se),Me=new qg(z,se,t,dt),Mt=new Bx(z,se),Me.reversedDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),O=z.createFramebuffer(),P=z.createFramebuffer(),F=z.createFramebuffer(),Le=new o_(z),Gt=new Ex,Yt=new zx(z,se,Mt,Gt,Me,dt,Le),D=new i_(A),T=new cm(z),mt=new Xg(z,T),Y=new r_(z,T,Le,mt),ot=new c_(z,Y,T,mt,Le),et=new l_(z,Me,Yt),Q=new Zg(Gt),nt=new bx(A,D,se,Me,mt,Q),pt=new Wx(A,Gt),vt=new wx,j=new Lx(se),U=new Wg(A,D,Mt,ot,m,l),gt=new Fx(A,ot,Me),Ht=new Xx(z,Le,Me,Mt),$=new Yg(z,se,Le),_t=new a_(z,se,Le),Le.programs=nt.programs,A.capabilities=Me,A.extensions=se,A.properties=Gt,A.renderLists=vt,A.shadowMap=gt,A.state=Mt,A.info=Le}M!==pn&&(R=new u_(M,e.width,e.height,o,s,r));let ct=new sh(A,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(w){w!==void 0&&(rt=w,this.setSize(bt,At,!1))},this.getSize=function(w){return w.set(bt,At)},this.setSize=function(w,B,J=!0){if(ct.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=w,At=B,e.width=Math.floor(w*rt),e.height=Math.floor(B*rt),J===!0&&(e.style.width=w+"px",e.style.height=B+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(bt*rt,At*rt).floor()},this.setDrawingBufferSize=function(w,B,J){bt=w,At=B,rt=J,e.width=Math.floor(w*J),e.height=Math.floor(B*J),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(M===pn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(It)},this.setViewport=function(w,B,J,W){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,B,J,W),Mt.viewport(V.copy(It).multiplyScalar(fe()).round())},this.getScissor=function(w){return w.copy(Vt)},this.setScissor=function(w,B,J,W){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,B,J,W),Mt.scissor(it.copy(Vt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(w){Mt.setScissorTest(Kt=w)},this.setOpaqueSort=function(w){Pt=w},this.setTransparentSort=function(w){ie=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,J=!0){let W=0;if(w){let Z=!1;if(K!==null){let St=K.texture.format;Z=g.has(St)}if(Z){let St=K.texture.type,Lt=p.has(St),yt=U.getClearColor(),Rt=U.getClearAlpha(),Ot=yt.r,$t=yt.g,oe=yt.b;Lt?(v[0]=Ot,v[1]=$t,v[2]=oe,v[3]=Rt,z.clearBufferuiv(z.COLOR,0,v)):(b[0]=Ot,b[1]=$t,b[2]=oe,b[3]=Rt,z.clearBufferiv(z.COLOR,0,b))}else W|=z.COLOR_BUFFER_BIT}B&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),U.dispose(),vt.dispose(),j.dispose(),Yt.dispose(),Gt.dispose(),D.dispose(),ot.dispose(),Y.dispose(),mt.dispose(),Ht.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Wh),ct.removeEventListener("sessionend",Xh),Yi.stop()};function kt(w){w.preventDefault(),Bc("WebGLRenderer: Context Lost."),C=!0}function Qt(){Bc("WebGLRenderer: Context Restored."),C=!1;let w=Le.autoReset,B=gt.enabled,J=gt.autoUpdate,W=gt.needsUpdate,Z=gt.type;ee(),Le.autoReset=w,gt.enabled=B,gt.autoUpdate=J,gt.needsUpdate=W,gt.type=Z}function Tt(w){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xe(w){let B=w.target;B.removeEventListener("dispose",xe),Ge(B)}function Ge(w){bi(w),Gt.remove(w)}function bi(w){let B=Gt.get(w).programs;B!==void 0&&(B.forEach(function(J){nt.releaseProgram(J)}),w.isShaderMaterial&&nt.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,J,W,Z,St){B===null&&(B=re);let Lt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,yt=Of(w,B,J,W,Z);Mt.setMaterial(W,Lt);let Rt=J.index,Ot=1;if(W.wireframe===!0){if(Rt=Y.getWireframeAttribute(J),Rt===void 0)return;Ot=2}let $t=J.drawRange,oe=J.attributes.position,Dt=$t.start*Ot,le=($t.start+$t.count)*Ot;St!==null&&(Dt=Math.max(Dt,St.start*Ot),le=Math.min(le,(St.start+St.count)*Ot)),Rt!==null?(Dt=Math.max(Dt,0),le=Math.min(le,Rt.count)):oe!=null&&(Dt=Math.max(Dt,0),le=Math.min(le,oe.count));let Ne=le-Dt;if(Ne<0||Ne===1/0)return;mt.setup(Z,W,yt,J,Rt);let be,ve=$;if(Rt!==null&&(be=T.get(Rt),ve=_t,ve.setIndex(be)),Z.isMesh)W.wireframe===!0?(Mt.setLineWidth(W.wireframeLinewidth*fe()),ve.setMode(z.LINES)):ve.setMode(z.TRIANGLES);else if(Z.isLine){let tn=W.linewidth;tn===void 0&&(tn=1),Mt.setLineWidth(tn*fe()),Z.isLineSegments?ve.setMode(z.LINES):Z.isLineLoop?ve.setMode(z.LINE_LOOP):ve.setMode(z.LINE_STRIP)}else Z.isPoints?ve.setMode(z.POINTS):Z.isSprite&&ve.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(se.get("WEBGL_multi_draw"))ve.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let tn=Z._multiDrawStarts,Nt=Z._multiDrawCounts,ln=Z._multiDrawCount,pe=Rt?T.get(Rt).bytesPerElement:1,qi=Gt.get(W).currentProgram.getUniforms();for(let en=0;en<ln;en++)qi.setValue(z,"_gl_DrawID",en),ve.render(tn[en]/pe,Nt[en])}else if(Z.isInstancedMesh)ve.renderInstances(Dt,Ne,Z.count);else if(J.isInstancedBufferGeometry){let tn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Nt=Math.min(J.instanceCount,tn);ve.renderInstances(Dt,Ne,Nt)}else ve.render(Dt,Ne)};function Vh(w,B,J,W){L!==null&&w.isNodeMaterial&&L.setObject(W,w),ft===!0&&Q.setState(w,J,!1),w.transparent===!0&&w.side===Qe&&w.forceSinglePass===!1?(w.side=je,w.needsUpdate=!0,or(w,B,W),w.side=Gi,w.needsUpdate=!0,or(w,B,W),w.side=Qe):or(w,B,W)}this.compile=function(w,B,J=null){J===null&&(J=w),L!==null&&L.renderStart(w,B,J),S=j.get(J),S.init(B),_.push(S),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),w!==J&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Ct=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,Ct),ft===!0&&Q.setGlobalState(this.clippingPlanes,B),L!==null&&gt.render(S.state.shadowsArray,J,B);let W=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let St=Z.material;if(St)if(Array.isArray(St))for(let Lt=0;Lt<St.length;Lt++){let yt=St[Lt];Vh(yt,J,B,Z),W.add(yt)}else Vh(St,J,B,Z),W.add(St)}),S=_.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(w,B,J=null){let W=this.compile(w,B,J);return new Promise(Z=>{function St(){if(W.forEach(function(Lt){let Rt=Gt.get(Lt).currentProgram;(Rt===void 0||Rt.isReady())&&W.delete(Lt)}),W.size===0){Z(w);return}setTimeout(St,10)}se.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Dl=null;function Nf(w){Dl&&Dl(w)}function Wh(){Yi.stop()}function Xh(){Yi.start()}let Yi=new Yd;Yi.setAnimationLoop(Nf),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(w){Dl=w,ct.setAnimationLoop(w),w===null?Yi.stop():Yi.start()},ct.addEventListener("sessionstart",Wh),ct.addEventListener("sessionend",Xh),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(w,B);let J=ct.enabled===!0&&ct.isPresenting===!0,W=R!==null&&(K===null||J)&&R.begin(A,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(B),B=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,B,K),S=j.get(w,_.length),S.init(B),S.state.textureUnits=Yt.getTextureUnits(),_.push(S),xt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ht.setFromArrayCamera(B):tt.setFromProjectionMatrix(xt,Rn,B.reversedDepth),Ct=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,Ct),E=vt.get(w,y.length),E.init(),y.push(E),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Lt=A.xr.getDepthSensingMesh();Lt!==null&&Nl(Lt,B,-1/0,A.sortObjects)}Nl(w,B,0,A.sortObjects),E.finish(),L!==null&&L.updateLights(S.state.lightsArray),A.sortObjects===!0&&E.sort(Pt,ie),ae=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ae&&U.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ft===!0&&Q.beginShadows();let Z=S.state.shadowsArray;if(gt.render(Z,w,B),ft===!0&&Q.endShadows(),(W&&R.hasRenderPass())===!1){let Lt=E.opaque,yt=E.transmissive;if(S.setupLights(),B.isArrayCamera){let Rt=B.cameras;if(yt.length>0)for(let Ot=0,$t=Rt.length;Ot<$t;Ot++){let oe=Rt[Ot];qh(Lt,yt,w,oe)}ae&&U.render(w);for(let Ot=0,$t=Rt.length;Ot<$t;Ot++){let oe=Rt[Ot];Yh(E,w,oe,oe.viewport)}}else yt.length>0&&qh(Lt,yt,w,B),ae&&U.render(w),Yh(E,w,B)}K!==null&&G===0&&(Yt.updateMultisampleRenderTarget(K),Yt.updateRenderTargetMipmap(K)),W&&R.end(A),w.isScene===!0&&w.onAfterRender(A,w,B),mt.resetDefaultState(),H=-1,q=null,_.pop(),_.length>0?(S=_[_.length-1],Yt.setTextureUnits(S.state.textureUnits),ft===!0&&Q.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,L!==null&&L.renderEnd()};function Nl(w,B,J,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Lt=B.isArrayCamera?ht:tt;if(!w.frustumCulled||w.intersectsFrustum(Lt)){W&&Bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xt);let yt=ot.update(w),Rt=w.material;Rt.visible&&E.push(w,yt,Rt,J,Bt.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Lt=B.isArrayCamera?ht:tt;if(!w.frustumCulled||w.intersectsFrustum(Lt)){let yt=ot.update(w),Rt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Bt.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Bt.copy(yt.boundingSphere.center)),Bt.applyMatrix4(w.matrixWorld).applyMatrix4(xt)),Array.isArray(Rt)){let Ot=yt.groups;for(let $t=0,oe=Ot.length;$t<oe;$t++){let Dt=Ot[$t],le=Rt[Dt.materialIndex];le&&le.visible&&E.push(w,yt,le,J,Bt.z,Dt,B)}}else Rt.visible&&E.push(w,yt,Rt,J,Bt.z,null,B)}}}let St=w.children;for(let Lt=0,yt=St.length;Lt<yt;Lt++)Nl(St[Lt],B,J,W)}function Yh(w,B,J,W){let{opaque:Z,transmissive:St,transparent:Lt}=w;S.setupLightsView(J),ft===!0&&Q.setGlobalState(A.clippingPlanes,J),W&&Mt.viewport(V.copy(W)),Z.length>0&&ya(Z,B,J),St.length>0&&ya(St,B,J),Lt.length>0&&ya(Lt,B,J),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function qh(w,B,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Dt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new vn(1,1,{generateMipmaps:!0,type:Dt?Hn:pn,minFilter:mi,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let St=S.state.transmissionRenderTarget[W.id],Lt=W.viewport||V;St.setSize(Lt.z*A.transmissionResolutionScale,Lt.w*A.transmissionResolutionScale);let yt=A.getRenderTarget(),Rt=A.getActiveCubeFace(),Ot=A.getActiveMipmapLevel();A.setRenderTarget(St),A.getClearColor(X),st=A.getClearAlpha(),st<1&&A.setClearColor(16777215,.5),A.clear(),ae&&U.render(J);let $t=A.toneMapping;A.toneMapping=Jn;let oe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),ft===!0&&Q.setGlobalState(A.clippingPlanes,W),ya(w,J,W),Yt.updateMultisampleRenderTarget(St),Yt.updateRenderTargetMipmap(St),se.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let le=0,Ne=B.length;le<Ne;le++){let be=B[le],{object:ve,geometry:tn,material:Nt,group:ln}=be;if(Nt.side===Qe&&ve.layers.test(W.layers)){let pe=Nt.side;Nt.side=je,Nt.needsUpdate=!0,Zh(ve,J,W,tn,Nt,ln),Nt.side=pe,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Yt.updateMultisampleRenderTarget(St),Yt.updateRenderTargetMipmap(St))}A.setRenderTarget(yt,Rt,Ot),A.setClearColor(X,st),oe!==void 0&&(W.viewport=oe),A.toneMapping=$t}function ya(w,B,J){let W=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,St=w.length;Z<St;Z++){let Lt=w[Z],{object:yt,geometry:Rt,group:Ot}=Lt,$t=Lt.material;$t.allowOverride===!0&&W!==null&&($t=W),yt.layers.test(J.layers)&&Zh(yt,B,J,Rt,$t,Ot)}}function Zh(w,B,J,W,Z,St){L!==null&&Z.isNodeMaterial&&L.setObject(w,Z),w.onBeforeRender(A,B,J,W,Z,St),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(A,B,J,W,w,St),Z.transparent===!0&&Z.side===Qe&&Z.forceSinglePass===!1?(Z.side=je,Z.needsUpdate=!0,A.renderBufferDirect(J,B,W,Z,w,St),Z.side=Gi,Z.needsUpdate=!0,A.renderBufferDirect(J,B,W,Z,w,St),Z.side=Qe):A.renderBufferDirect(J,B,W,Z,w,St),w.onAfterRender(A,B,J,W,Z,St)}function Jh(w){let B=0;for(let J of w)J.texture!==null&&B++;return B}function or(w,B,J){B.isScene!==!0&&(B=re);let W=Gt.get(w),Z=S.state.lights,St=S.state.shadowsArray,Lt=Z.state.version,yt=nt.getParameters(w,Z.state,St,B,J,S.state.lightProbeGridArray),Rt=nt.getProgramCacheKey(yt),Ot=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let $t=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=D.get(w.envMap||W.environment,$t),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ot===void 0&&(w.addEventListener("dispose",xe),Ot=new Map,W.programs=Ot,W.programVariants=new Map);let oe=Ot.get(Rt);if(oe!==void 0){if(W.currentProgram===oe&&W.lightsStateVersion===Lt)return $h(w,yt),oe}else yt.uniforms=nt.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,J,yt),w.onBeforeCompile(yt,A),oe=nt.acquireProgram(yt,Rt),Ot.set(Rt,oe),W.uniforms=yt.uniforms;let Dt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Dt.clippingPlanes=Q.uniform),$h(w,yt),W.needsLights=Bf(w),W.lightsStateVersion=Lt,W.needsLights&&(Dt.ambientLightColor.value=Z.state.ambient,Dt.lightProbe.value=Z.state.probe,Dt.sunLights.value=Z.state.sun,Dt.sunLightShadows.value=Z.state.sunShadow,Dt.directionalLights.value=Z.state.directional,Dt.directionalLightShadows.value=Z.state.directionalShadow,Dt.spotLights.value=Z.state.spot,Dt.spotLightShadows.value=Z.state.spotShadow,Dt.rectAreaLights.value=Z.state.rectArea,Dt.ltc_1.value=Z.state.rectAreaLTC1,Dt.ltc_2.value=Z.state.rectAreaLTC2,Dt.pointLights.value=Z.state.point,Dt.pointLightShadows.value=Z.state.pointShadow,Dt.hemisphereLights.value=Z.state.hemi,Dt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Dt.sunShadowCascade.value=Z.state.sunShadowCascade,Dt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Dt.spotLightMatrix.value=Z.state.spotLightMatrix,Dt.spotLightMap.value=Z.state.spotLightMap,Dt.pointShadowMatrix.value=Z.state.pointShadowMatrix),W.numLightProbeGrids=Jh(S.state.lightProbeGridArray),W.currentProgram=oe,W.uniformsList=null,oe}function Uf(w,B,J,W,Z){let St=Gt.get(w),Lt=St.currentProgram.id+","+W+","+Z,yt=St.programVariants.get(Lt);return yt===void 0?(yt=or(w,B,J),St.programVariants.set(Lt,yt)):(St.currentProgram=yt,St.uniformsList=null,St.outputColorSpace=W,St.toneMapping=Z),yt}function Kh(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Ks.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function $h(w,B){let J=Gt.get(w);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function Of(w,B,J,W,Z){B.isScene!==!0&&(B=re),Yt.resetTextureUnits();let St=B.fog,Lt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,yt=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ce.workingColorSpace,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ot=D.get(W.envMap||Lt,Rt),$t=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,oe=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!J.morphAttributes.position,le=!!J.morphAttributes.normal,Ne=!!J.morphAttributes.color,be=Jn;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(be=A.toneMapping);let ve=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,tn=ve!==void 0?ve.length:0,Nt=Gt.get(W),ln=S.state.lights;if(ft===!0&&(Ct===!0||w!==q)){let Re=w===q&&W.id===H;Q.setState(W,w,Re)}let pe=!1,qi=!1;W.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==ln.state.version||Z.isBatchedMesh&&Nt.batching===!1||!Z.isBatchedMesh&&Nt.batching===!0||Z.isBatchedMesh&&Nt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Nt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Nt.instancing===!1||!Z.isInstancedMesh&&Nt.instancing===!0||Z.isSkinnedMesh&&Nt.skinning===!1||!Z.isSkinnedMesh&&Nt.skinning===!0||Z.isInstancedMesh&&Nt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Nt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Nt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Nt.instancingMorph===!1&&Z.morphTexture!==null||Nt.envMap!==Ot||W.fog===!0&&Nt.fog!==St||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Q.numPlanes||Nt.numIntersection!==Q.numIntersection)||Nt.vertexAlphas!==$t||Nt.vertexTangents!==oe||Nt.morphTargets!==Dt||Nt.morphNormals!==le||Nt.morphColors!==Ne||Nt.morphTargetsCount!==tn||Nt.numLightProbeGrids!==Jh(S.state.lightProbeGridArray)?pe=!0:(Nt.outputColorSpace!==yt||Nt.toneMapping!==be)&&(qi=!0):(pe=!0,Nt.__version=W.version);let en=Nt.currentProgram;(pe===!0||qi===!0)&&(en=qi===!0?Uf(W,B,Z,yt,be):or(W,B,Z),L&&W.isNodeMaterial&&L.onUpdateProgram(W,en,Nt));let Ma=!1,Ei=!1,Zi=!1,ue=en.getUniforms(),Ke=Nt.uniforms;if(Mt.useProgram(en.program)&&(Ma=!0,Ei=!0,Zi=!0),W.id!==H&&(H=W.id,Ei=!0),Ma||q!==w){Mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ue.setValue(z,"projectionMatrix",w.projectionMatrix),ue.setValue(z,"viewMatrix",w.matrixWorldInverse);let Ve=ue.map.cameraPosition;Ve!==void 0&&Ve.setValue(z,jt.setFromMatrixPosition(w.matrixWorld)),Me.logarithmicDepthBuffer&&ue.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ue.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),q!==w&&(q=w,Ei=!0,Zi=!0)}if(Nt.needsLights&&(ln.state.sunShadowMap.length>0&&ue.setValue(z,"sunShadowMap",ln.state.sunShadowMap,Yt),ln.state.directionalShadowMap.length>0&&ue.setValue(z,"directionalShadowMap",ln.state.directionalShadowMap,Yt),ln.state.spotShadowMap.length>0&&ue.setValue(z,"spotShadowMap",ln.state.spotShadowMap,Yt),ln.state.pointShadowMap.length>0&&ue.setValue(z,"pointShadowMap",ln.state.pointShadowMap,Yt)),Z.isSkinnedMesh){ue.setOptional(z,Z,"bindMatrix"),ue.setOptional(z,Z,"bindMatrixInverse");let Re=Z.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ue.setValue(z,"boneTexture",Re.boneTexture,Yt))}Z.isBatchedMesh&&(ue.setOptional(z,Z,"batchingTexture"),ue.setValue(z,"batchingTexture",Z._matricesTexture,Yt),ue.setOptional(z,Z,"batchingIdTexture"),ue.setValue(z,"batchingIdTexture",Z._indirectTexture,Yt),ue.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ue.setValue(z,"batchingColorTexture",Z._colorsTexture,Yt));let Dn=J.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&et.update(Z,J,en),(Ei||Nt.receiveShadow!==Z.receiveShadow)&&(Nt.receiveShadow=Z.receiveShadow,ue.setValue(z,"receiveShadow",Z.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Ke.envMapIntensity.value=B.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=qx()),Ei){if(ue.setValue(z,"toneMappingExposure",A.toneMappingExposure),Nt.needsLights&&Ff(Ke,Zi),St&&W.fog===!0&&pt.refreshFogUniforms(Ke,St),pt.refreshMaterialUniforms(Ke,W,rt,At,S.state.transmissionRenderTarget[w.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Re=x,Ve=0;for(let ni of S.state.lightProbeGridArray)ni.texture!==null&&(Re.textures[Ve]=ni.texture,Re.min[Ve]=ni.boundingBox.min,Re.max[Ve]=ni.boundingBox.max,Re.resolution[Ve]=ni.resolution,Ve++);for(let ni in Re)Re[ni].length=Ve;Ke.probesSH.value=Re.textures,Ke.probesMin.value=Re.min,Ke.probesMax.value=Re.max,Ke.probesResolution.value=Re.resolution}Ks.upload(z,Kh(Nt),Ke,Yt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ks.upload(z,Kh(Nt),Ke,Yt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ue.setValue(z,"center",Z.center),ue.setValue(z,"modelViewMatrix",Z.modelViewMatrix),ue.setValue(z,"normalMatrix",Z.normalMatrix),ue.setValue(z,"modelMatrix",Z.matrixWorld),W.uniformsGroups!==void 0){let Re=W.uniformsGroups;for(let Ve=0,ni=Re.length;Ve<ni;Ve++){let Qh=Re[Ve];Ht.update(Qh,en),Ht.bind(Qh,en)}}return en}function Ff(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Bf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,B,J){let W=Gt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Gt.get(w.texture).__webglTexture=B,Gt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let J=Gt.get(w);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,J=0){K=w,k=B,G=J;let W=null,Z=!1,St=!1;if(w){let yt=Gt.get(w);if(yt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(z.FRAMEBUFFER,yt.__webglFramebuffer),V.copy(w.viewport),it.copy(w.scissor),at=w.scissorTest,Mt.viewport(V),Mt.scissor(it),Mt.setScissorTest(at),H=-1;return}else if(yt.__webglFramebuffer===void 0)Yt.setupRenderTarget(w);else if(yt.__hasExternalTextures)Yt.rebindTextures(w,Gt.get(w.texture).__webglTexture,Gt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let $t=w.depthTexture;if(yt.__boundDepthTexture!==$t){if($t!==null&&Gt.has($t)&&(w.width!==$t.image.width||w.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(w)}}let Rt=w.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(St=!0);let Ot=Gt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ot[B])?W=Ot[B][J]:W=Ot[B],Z=!0):w.samples>0&&Yt.useMultisampledRTT(w)===!1?W=Gt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[J]:W=Ot,V.copy(w.viewport),it.copy(w.scissor),at=w.scissorTest}else V.copy(It).multiplyScalar(rt).floor(),it.copy(Vt).multiplyScalar(rt).floor(),at=Kt;if(J!==0&&(W=O),Mt.bindFramebuffer(z.FRAMEBUFFER,W)&&Mt.drawBuffers(w,W),Mt.viewport(V),Mt.scissor(it),Mt.setScissorTest(at),Z){let yt=Gt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,yt.__webglTexture,J)}else if(St){let yt=B;for(let Rt=0;Rt<w.textures.length;Rt++){let Ot=Gt.get(w.textures[Rt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Rt,Ot.__webglTexture,J,yt)}}else if(w!==null&&J!==0){let yt=Gt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yt.__webglTexture,J)}H=-1};function jh(w){let B=Gt.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Me.textureFormatReadable(w.format),B.__typeReadable=Me.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,J,W,Z,St,Lt,yt=0){if(!(w&&w.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){Mt.bindFramebuffer(z.FRAMEBUFFER,Rt);try{let Ot=w.textures[yt],$t=Ot.format,oe=Ot.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt);let Dt=jh(Ot);if(Dt.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-W&&J>=0&&J<=w.height-Z&&z.readPixels(B,J,W,Z,dt.convert($t),dt.convert(oe),St)}finally{let Ot=K!==null?Gt.get(K).__webglFramebuffer:null;Mt.bindFramebuffer(z.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(w,B,J,W,Z,St,Lt,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(B>=0&&B<=w.width-W&&J>=0&&J<=w.height-Z){Mt.bindFramebuffer(z.FRAMEBUFFER,Rt);let Ot=w.textures[yt],$t=Ot.format,oe=Ot.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt);let Dt=jh(Ot);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,le),z.bufferData(z.PIXEL_PACK_BUFFER,St.byteLength,z.STREAM_READ),z.readPixels(B,J,W,Z,dt.convert($t),dt.convert(oe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ne=K!==null?Gt.get(K).__webglFramebuffer:null;Mt.bindFramebuffer(z.FRAMEBUFFER,Ne);let be=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await fd(z,be,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,le),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,St),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(le),z.deleteSync(be),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,J=0){let W=Math.pow(2,-J),Z=Math.floor(w.image.width*W),St=Math.floor(w.image.height*W),Lt=B!==null?B.x:0,yt=B!==null?B.y:0;Yt.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Lt,yt,Z,St),Mt.unbindTexture()},this.copyTextureToTexture=function(w,B,J=null,W=null,Z=0,St=0){let Lt,yt,Rt,Ot,$t,oe,Dt,le,Ne,be=w.isCompressedTexture?w.mipmaps[St]:w.image;if(J!==null)Lt=J.max.x-J.min.x,yt=J.max.y-J.min.y,Rt=J.isBox3?J.max.z-J.min.z:1,Ot=J.min.x,$t=J.min.y,oe=J.isBox3?J.min.z:0;else{let ue=Math.pow(2,-Z);Lt=Math.floor(be.width*ue),yt=Math.floor(be.height*ue),w.isDataArrayTexture?Rt=be.depth:w.isData3DTexture?Rt=Math.floor(be.depth*ue):Rt=1,Ot=0,$t=0,oe=0}W!==null?(Dt=W.x,le=W.y,Ne=W.z):(Dt=0,le=0,Ne=0);let ve=dt.convert(B.format),tn=dt.convert(B.type),Nt;B.isData3DTexture?(Yt.setTexture3D(B,0),Nt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Yt.setTexture2DArray(B,0),Nt=z.TEXTURE_2D_ARRAY):(Yt.setTexture2D(B,0),Nt=z.TEXTURE_2D),Mt.activeTexture(z.TEXTURE0),Mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),Mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Mt.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let ln=Mt.getParameter(z.UNPACK_ROW_LENGTH),pe=Mt.getParameter(z.UNPACK_IMAGE_HEIGHT),qi=Mt.getParameter(z.UNPACK_SKIP_PIXELS),en=Mt.getParameter(z.UNPACK_SKIP_ROWS),Ma=Mt.getParameter(z.UNPACK_SKIP_IMAGES);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,be.width),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,be.height),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ot),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,$t),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,oe);let Ei=w.isDataArrayTexture||w.isData3DTexture,Zi=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let ue=Gt.get(w),Ke=Gt.get(B),Dn=Gt.get(ue.__renderTarget),Re=Gt.get(Ke.__renderTarget);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ve=0;Ve<Rt;Ve++)Ei&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(w).__webglTexture,Z,oe+Ve),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(B).__webglTexture,St,Ne+Ve)),z.blitFramebuffer(Ot,$t,Ot+Lt,$t+yt,Dt,le,Dt+Lt,le+yt,z.DEPTH_BUFFER_BIT,z.NEAREST);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||Gt.has(w)){let ue=Gt.get(w),Ke=Gt.get(B);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,P),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let Dn=0;Dn<Rt;Dn++)Ei?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ue.__webglTexture,Z,oe+Dn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ue.__webglTexture,Z),Zi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ke.__webglTexture,St,Ne+Dn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ke.__webglTexture,St),Z!==0?z.blitFramebuffer(Ot,$t,Ot+Lt,$t+yt,Dt,le,Dt+Lt,le+yt,z.COLOR_BUFFER_BIT,z.NEAREST):Zi?z.copyTexSubImage3D(Nt,St,Dt,le,Ne+Dn,Ot,$t,Lt,yt):z.copyTexSubImage2D(Nt,St,Dt,le,Ot,$t,Lt,yt);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Zi?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Nt,St,Dt,le,Ne,Lt,yt,Rt,ve,tn,be.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,St,Dt,le,Ne,Lt,yt,Rt,ve,be.data):z.texSubImage3D(Nt,St,Dt,le,Ne,Lt,yt,Rt,ve,tn,be):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,St,Dt,le,Lt,yt,ve,tn,be.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,St,Dt,le,be.width,be.height,ve,be.data):z.texSubImage2D(z.TEXTURE_2D,St,Dt,le,Lt,yt,ve,tn,be);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,ln),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,qi),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,en),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ma),St===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Nt),Mt.unbindTexture()},this.initRenderTarget=function(w){Gt.get(w).__webglFramebuffer===void 0&&Yt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Yt.setTextureCube(w,0):w.isData3DTexture?Yt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Yt.setTexture2DArray(w,0):Yt.setTexture2D(w,0),Mt.unbindTexture()},this.resetState=function(){k=0,G=0,K=null,Mt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}});function Kx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $x(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function jx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(af),this.state=ge.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Qx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ge.DOLLY;break;case Hi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}break;case Hi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(ah)}function ty(n){switch(this.state){case ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function ey(n){this.enabled===!1||this.enableZoom===!1||this.state!==ge.NONE||(n.preventDefault(),this.dispatchEvent(ah),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(af))}function ny(n){this.enabled!==!1&&this._handleKeyDown(n)}function iy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ki.ROTATE:if(this.enableRotate===!1){this.state=ge.NONE;break}this._handleTouchStartRotate(n),this.state=ge.TOUCH_ROTATE;break;case ki.PAN:if(this.enablePan===!1){this.state=ge.NONE;break}this._handleTouchStartPan(n),this.state=ge.TOUCH_PAN;break;default:this.state=ge.NONE}break;case 2:switch(this.touches.TWO){case ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ge.TOUCH_DOLLY_PAN;break;case ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ge.TOUCH_DOLLY_ROTATE;break;default:this.state=ge.NONE}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(ah)}function sy(n){switch(this._trackPointer(n),this.state){case ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ge.NONE}}function ry(n){this.enabled!==!1&&n.preventDefault()}function ay(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function oy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sf,ah,af,Ml,rf,Jx,ke,mn,ge,rh,vl,of=lr(()=>{da();sf={type:"change"},ah={type:"start"},af={type:"end"},Ml=new Bs,rf=new yn,Jx=Math.cos(70*Gc.DEG2RAD),ke=new N,mn=2*Math.PI,ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rh=1e-6,vl=class extends Kr{constructor(t,e=null){super(t,e),this.state=ge.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hi.ROTATE,MIDDLE:Hi.DOLLY,RIGHT:Hi.PAN},this.touches={ONE:ki.ROTATE,TWO:ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Mn,this._lastTargetPosition=new N,this._quat=new Mn().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xs,this._sphericalDelta=new Xs,this._scale=1,this._panOffset=new N,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new N,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$x.bind(this),this._onPointerDown=Kx.bind(this),this._onPointerUp=jx.bind(this),this._onContextMenu=ry.bind(this),this._onMouseWheel=ey.bind(this),this._onKeyDown=ny.bind(this),this._onTouchStart=iy.bind(this),this._onTouchMove=sy.bind(this),this._onMouseDown=Qx.bind(this),this._onMouseMove=ty.bind(this),this._interceptControlDown=ay.bind(this),this._interceptControlUp=oy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ge.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(sf),this.update(),this.state=ge.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ke.copy(e).sub(this.target),ke.applyQuaternion(this._quat),this._spherical.setFromVector3(ke),this.autoRotate&&this.state===ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=mn:i>Math.PI&&(i-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(ke.setFromSpherical(this._spherical),ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=ke.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ml.origin.copy(this.object.position),Ml.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ml.direction))<Jx?this.object.lookAt(this.target):(rf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ml.intersectPlane(rf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>rh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rh||this._lastTargetPosition.distanceToSquared(this.target)>rh?(this.dispatchEvent(sf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mn/60*this.autoRotateSpeed*t:mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ke.setFromMatrixColumn(e,0),ke.multiplyScalar(-t),this._panOffset.add(ke)}_panUp(t,e){this.screenSpacePanning===!0?ke.setFromMatrixColumn(e,1):(ke.setFromMatrixColumn(e,0),ke.crossVectors(this.object.up,ke)),ke.multiplyScalar(t),this._panOffset.add(ke)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ke.copy(s).sub(this.target);let r=ke.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function Qs(n){return new Vr({color:0,emissive:16777215,emissiveIntensity:n})}var Sl,lf=lr(()=>{da();Sl=class extends Ii{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new he;t.deleteAttribute("uv");let e=new zt({side:je}),i=new zt,s=new Zr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ft(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Cr(t,i,6),o=new qe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ft(t,Qs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ft(t,Qs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ft(t,Qs(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ft(t,Qs(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Ft(t,Qs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Ft(t,Qs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function Pn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;fa.copy(t),fa[i]=0,fa.normalize();let c=.5*a/(a+o),u=1-fa.angleTo(n)/l;return Math.sign(fa[e])===1?u*c:o/(a+o)+c+c*(1-u)}var fa,hs,cf=lr(()=>{da();fa=new N;hs=class n extends he{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new N,c=new N,u=new N(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,M=new N,g=.5/a;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:M.set(1,0,0),f[v+0]=Pn(M,c,"z","y",r,i),f[v+1]=1-Pn(M,c,"y","z",r,e);break;case 1:M.set(-1,0,0),f[v+0]=1-Pn(M,c,"z","y",r,i),f[v+1]=1-Pn(M,c,"y","z",r,e);break;case 2:M.set(0,1,0),f[v+0]=1-Pn(M,c,"x","z",r,t),f[v+1]=Pn(M,c,"z","x",r,i);break;case 3:M.set(0,-1,0),f[v+0]=1-Pn(M,c,"x","z",r,t),f[v+1]=1-Pn(M,c,"z","x",r,i);break;case 4:M.set(0,0,1),f[v+0]=1-Pn(M,c,"x","y",r,t),f[v+1]=1-Pn(M,c,"y","x",r,e);break;case 5:M.set(0,0,-1),f[v+0]=Pn(M,c,"x","y",r,t),f[v+1]=1-Pn(M,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}}});var oM=zf(()=>{da();of();lf();cf();function ar(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function Il(n,t,e,i){let s=document.createElement("canvas");s.width=1024,s.height=1024;let r=s.getContext("2d"),a=ar(e);r.fillStyle=n,r.fillRect(0,0,1024,1024);let o=i||1,l=1024/o;for(let c=0;c<o;c++){let u=(a()-.5)*.18;r.fillStyle=u>0?`rgba(255,240,220,${u})`:`rgba(60,35,15,${-u})`,r.fillRect(c*l,0,l,1024);for(let h=0;h<70;h++){let d=c*l+a()*l,f=.6+a()*2.2,m=.04+a()*.12;r.strokeStyle=`rgba(${t},${m})`,r.lineWidth=f,r.beginPath();let M=0,g=d;for(r.moveTo(g,M);M<1024;)M+=30+a()*40,g+=(a()-.5)*3,r.lineTo(g,M);r.stroke()}for(let h=0;h<2;h++){if(a()<.5)continue;let d=c*l+a()*l,f=a()*1024;for(let m=0;m<6;m++)r.strokeStyle=`rgba(${t},0.10)`,r.beginPath(),r.ellipse(d,f,3+m*2.4,10+m*6,0,0,Math.PI*2),r.stroke()}o>1&&(r.fillStyle="rgba(40,25,10,0.35)",r.fillRect(c*l,0,2,1024))}return s}function ma(n,t,e,i){let s=document.createElement("canvas");s.width=1024,s.height=1024;let r=s.getContext("2d"),a=ar(e);r.fillStyle=n,r.fillRect(0,0,1024,1024);for(let o=0;o<26e3;o++)r.fillStyle=`rgba(${t},${a()*.12})`,r.fillRect(a()*1024,a()*1024,1+a()*2,1+a()*2);for(let o=0;o<40;o++)r.fillStyle=`rgba(${t},0.035)`,r.beginPath(),r.arc(a()*1024,a()*1024,40+a()*160,0,7),r.fill();if(i)for(let o=0;o<9;o++){r.strokeStyle=`rgba(${i},${.35+a()*.4})`,r.lineWidth=1.2+a()*3,r.beginPath();let l=a()*1024,c=0;for(r.moveTo(l,c);c<1024;)c+=20,l+=(a()-.5)*40,r.lineTo(l,c);r.stroke()}return s}function Mi(n,t,e,i){let s=new hi(n);return s.colorSpace=Xe,s.wrapS=s.wrapT=Fn,s.repeat.set(t,e),i&&(s.center.set(.5,.5),s.rotation=i),s.anisotropy=8,s}var ly=new Xr,nr={};function ir(n,t){if(nr[n])return nr[n];let e=ly.load("/tex/"+n+".jpg");return e.colorSpace=Xe,e.wrapS=e.wrapT=Fn,e.channel=1,e.anisotropy=8,e.repeat.set(100/t,100/t),nr[n]=e}function ga(n,t){if(nr[n+"_r"])return nr[n+"_r"];let e=ir(n,t).clone();return e.center.set(.5,.5),e.rotation=Math.PI/2,e.needsUpdate=!0,nr[n+"_r"]=e}function ei(n,t,e,i,s){let r=n.attributes.position,a=n.attributes.normal,o=new Float32Array(r.count*2);for(let l=0;l<r.count;l++){let c=r.getX(l)+t,u=r.getY(l)+e,h=r.getZ(l)+i,d,f;s||Math.abs(a.getY(l))>.5?(d=c,f=h):Math.abs(a.getX(l))>.5?(d=h,f=u):(d=c,f=u),o[2*l]=d/100,o[2*l+1]=f/100}n.setAttribute("uv1",new dn(o,2))}var I={},ds={ante:{"Rovere naturale":()=>new zt({map:ir("ante_rovere_naturale",120),roughness:.55}),"Laccato bianco opaco":()=>new zt({color:"#ebe8e2",roughness:.42}),"Grigio antracite":()=>new zt({color:"#3c3d3f",roughness:.5}),"Verde salvia":()=>new zt({color:"#8a9a86",roughness:.5}),"Verde bosco lucido":()=>new bn({color:"#3d5a4c",roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.05})},top:{Cemento:()=>new zt({map:Mi(ma("#9a9690","40,38,35",3),2,1),roughness:.8}),"Marmo bianco":()=>new bn({map:Mi(ma("#eeece8","120,120,125",5,"110,110,118"),1.5,1),roughness:.25,clearcoat:.4}),"Fenix nero":()=>new zt({color:"#1e1e20",roughness:.55}),Rovere:()=>new zt({map:ir("top_rovere",150),roughness:.5})}},wl=Object.keys(ds.ante),bh=Object.keys(ds.top),Eh=0,Al=0;I.ante=ds.ante[wl[0]]();I.top=ds.top[bh[0]]();I.carcassa=new zt({color:"#d9d4cc",roughness:.7});I.nero=new zt({color:"#1a1a1a",roughness:.38,metalness:.6});I.acciaio=new zt({color:"#c8ccd0",roughness:.22,metalness:1});I.vetroNero=new bn({color:"#0a0a0b",roughness:.06,metalness:.1,clearcoat:1});I.legnoMensola=new zt({map:Mi(Il("#a47a4e","60,35,15",21),2,1,Math.PI/2),roughness:.6});I.muro=new zt({color:"#ece4d8",roughness:.95});I.pavimento=new zt({map:Mi(Il("#9c9389","50,45,40",99,6),3,3,Math.PI/2),roughness:.7});I.piastrelle=new zt({color:"#e9e5de",roughness:.35});I.vaso=new zt({color:"#d8cfc2",roughness:.8});I.foglia=new zt({color:"#4f6b3f",roughness:.7});I.tagliere=new zt({map:Mi(Il("#9c6f43","60,35,15",41),1,1),roughness:.55});var Th=[],wh=[],Ah=0,cy=[{c:"#1a1a1a",m:.6,r:.38},{c:"#c9cdd0",m:1,r:.3},{c:"#8c6a3e",m:1,r:.35},null];I.mani=new zt({color:"#1a1a1a",roughness:.38,metalness:.6});I.gola=new zt({color:"#2a2a2a",roughness:.5,metalness:.4});I.mensola=new zt({color:"#3b3d40",roughness:.55});var hf=[{n:"DANDY",cat:"A",pet:0,pelle:!1,vel:!1,c:[["001","dandy_001.jpg","#c7c9d6"],["603","dandy_603.jpg","#7e6b60"],["003","dandy_003.jpg","#7b517c"],["600","dandy_600.jpg","#60615b"],["200","dandy_200.jpg","#393b3e"],["002","dandy_002.jpg","#4c282a"],["400","dandy_400.jpg","#e8e1d1"],["711","dandy_711.jpg","#5bc8d6"]]},{n:"TEQUILA",cat:"B",pet:0,pelle:!1,vel:!1,c:[["102","tequila_102.jpg","#e9e1de"],["413","tequila_413.jpg","#b79e8b"],["415","tequila_415.jpg","#9b8270"],["430","tequila_430.jpg","#846953"],["405","tequila_405.jpg","#523a31"],["401","tequila_401.jpg","#e0cfc3"],["004","tequila_004.jpg","#622a47"],["700","tequila_700.jpg","#3fb4cf"]]},{n:"ZOYA",cat:"C",pet:1,pelle:!1,vel:!1,c:[["01","zoya_01.jpg","#b7adab"],["03","zoya_03.jpg","#a27f81"],["08","zoya_08.jpg","#4c5157"],["14","zoya_14.jpg","#322c23"],["15","zoya_15.jpg","#0c2230"],["13","zoya_13.jpg","#82643d"],["12","zoya_12.jpg","#aba7a8"],["02","zoya_02.jpg","#a99491"]]},{n:"LEO",cat:"D",pet:1,pelle:!1,vel:!1,c:[["02","leo_02.jpg","#e2e2dd"],["13","leo_13.jpg","#8f949a"],["15","leo_15.jpg","#6d6f72"],["17","leo_17.jpg","#544c46"],["16","leo_16.jpg","#16181c"],["11","leo_11.jpg","#2b3d51"],["08","leo_08.jpg","#6d5b34"],["03","leo_03.jpg","#d8d4d0"]]},{n:"VELVET",cat:"E",pet:0,pelle:!1,vel:!0,c:[["111","velvet_111.jpg","#f3efeb"],["401","velvet_401.jpg","#af9687"],["600","velvet_600.jpg","#776559"],["604","velvet_604.jpg","#504644"],["704","velvet_704.jpg","#06213c"],["400","velvet_400.jpg","#cab19d"],["700","velvet_700.jpg","#5392b9"],["900","velvet_900.jpg","#9a0c3d"]]},{n:"PELLE SUPER",cat:"1",pet:0,pelle:!0,vel:!1,c:[["300","pelle_300.jpg","#fdfdfd"],["313","pelle_313.jpg","#8c8885"],["314","pelle_314.jpg","#83847e"],["304","pelle_304.jpg","#7e614b"],["317","pelle_317.jpg","#1f1f1f"],["301","pelle_301.jpg","#ebe5d8"],["308","pelle_308.jpg","#6e2d32"],["312","pelle_312.jpg","#b5bab4"]]},{n:"SIRIO",cat:"C",pet:0,pelle:!0,vel:!1,eco:!0,c:[["01","sirio_01.jpg","#fffffb"],["09","sirio_09.jpg","#efdec7"],["12","sirio_12.jpg","#cfb091"],["14","sirio_14.jpg","#a89687"],["16","sirio_16.jpg","#685e5d"],["04","sirio_04.jpg","#d1c9c7"],["08","sirio_08.jpg","#534f50"],["30","sirio_30.jpg","#c08b61"]]}],Rh={ATENA:"RPf-","ATENA SPECIAL":"RPL-",CLASS:"RPf-",DIVA:"RPf-",ELITE:"RPs-","ELITE SPECIAL":"RPf-",GRACE:"RPp-",MEDEA:"RPf-","MEDEA SPECIAL":"RPL-","MISS / MISS SPECIAL":"RFf-",PETRA:"BPf-","PETRA SPECIAL":"BPL-",ROYAL:"RPf-","ROYAL SPECIAL":"RPL-",ASTOR:"BPpH",AVALON:"CPp-",BOSS:"BPp-",DALTON:"BPpH",PULL:"BPpH","SOUND FLY":"SPpH","SOUND TIDY":"SPpH",CRISP:"CPL-","CRISP FLY":"CPL-",DRESS:"BPs-",LOVE:"RPs-",QUICK:"BPp-","QUICK SPECIAL":"BPL-",SMILE:"BFp-",STILL:"SPL-",SUN:"RPf-",YOUNG:"CPp-","YOUNG SPECIAL":"CPL-",CHERRY:"SPL-",GLAMMY:"BPp-",LOFT:"BPpH","LOFT SPECIAL":"BPLH",NEWPORT:"SPp-","NEWPORT SPECIAL":"SPL-",SHEER:"BPp-","SHEER SPECIAL":"BPL-",SKILL:"CPp-","SKILL SPECIAL":"CPL-",SPIN:"BFp-",STAR:"BPp-",WISE:"SPL-",ARES:"LPf-","BLANK MINIMAL / OPEN":"SFL-",DAFNE:"SPL-",GINNY:"BFp-","JACK TIDY-JACK TOP":"BPpH","LIVING BRIGHT":"SPL-","LIVING CHIC":"SPL-","LIVING MINIMAL":"SPL-",MADISON:"SPL-",NIXON:"SPL-",SASSY:"BFp-",BEST:"BFpH",COMFORT:"BFpH",DOUBLE:"BFpH",GLIDE:"BFpH",MONO:"BFpH",CAMBER:"RPL-",CLIFF:"BPp-",FLORES:"RPp-",SAX:"BPp-",TARGET:"SPLH",TITAN:"BPL-",URBAN:"CPp-",WONDER:"BPp-",ZOOM:"BPL-",ANOUK:"BPp-",BART:"BFp-",BEAUTY:"SPp-",GROUND:"BPpH",HILL:"BPp-",LOGAN:"CPp-",PLACE:"BPpH",ROCK:"CPf-",TOTAL:"BFp-",AXEL:"BPp-",CLIMB:"CPp-",DOMUS:"BPf-",GLOBE:"SPp-",MAX:"BPp-",PLANET:"SPp-",SHAPE:"BPp-",SOFTY:"CPp-","8J. BELOW":"SPp-","8J. CITY":"BPp-","8J. CLOCK":"BPp-","8J. DANCE":"SPp-","8J. GHOST":"CPL-","8J. NICE":"BFp-","8J. RACE":"SPL-","8J. SWIFT":"BPf-",ALTER:"BPfH","ALTER SPECIAL":"BPLH",PEPPY:"BPp-","PEPPY SPECIAL":"BPL-",STEP:"BPfH","STEP SPECIAL":"BPLH",WAY:"CPfH","WAY SPECIAL":"CPLH",ZIPPY:"CPfH","ZIPPY SPECIAL":"CPLH","DEEP REAL / REAL HIT":"BPp-","DEEP VIBE / VIBE HIT":"BPp-","SPACE ACTION":"SPLH","SPACE EXPRESS":"SPLH","SPACE FLY":"SPLH","SPACE LOOK":"SPL-","SPACE SPARK":"SPf-","SPACE SPEED":"SPLH","SPACE TIME":"SPLH","SPACE VISION":"SPLH","SWING BENT":"BPf-","SWING SLICK":"BPf-","SWING TENDER":"BPf-",TOUCH:"BPp-",ARIEL:"BPp-",AMBER:"BPp-"},Ch=2,Rl=0,Wi=null,yi="b",_a=0,Ph=2,Ih=2,Lh=1,Dh=2,xa=0,Ll=[],uf=[null,()=>new zt({map:ga("boi_rovere_vintage",120),roughness:.5}),()=>new zt({map:ga("boi_noce_canaletto",120),roughness:.5}),()=>new zt({map:ga("boi_rovere_nero",120),roughness:.5}),()=>new zt({color:"#ebe9e4",roughness:.45}),()=>new zt({color:"#1d1d1e",roughness:.5})],df=[["boi_rovere_bianco"],["boi_rovere_vintage"],["boi_noce_canaletto"],["boi_rovere_nero"],"#8f9d89","#cdc1aa"],ph=["#efefec","#5b5e61","#1c1c1c"],mh=["#f1f0ec","#a7998a","#e0b23a","#c8c9ca","#4b4d50","#202020"];I.sgS=new zt({color:ph[2],roughness:.45,metalness:.35});I.sgD=new zt({color:mh[1],roughness:.7});I.tav=new zt({map:Mi(Il("#a8743f","70,40,18",91),1,1),roughness:.55});function bl(n,t,e,i,s){let r=new rn;r.position.set(t,0,e),r.rotation.y=i,n.add(r),[[-19,-19],[17,-19],[-19,17],[17,17]].forEach(([a,o])=>ut(r,2,s,2,I.sgS,a,0,o)),s>55&&(ut(r,38,1.5,1.5,I.sgS,-19,24,17),ut(r,1.5,1.5,38,I.sgS,17,24,-19)),ut(r,44,4,44,I.sgD,-22,s,-22),ut(r,42,22,2.5,I.sgD,-21,s+14,-24),ut(r,2,16,2,I.sgS,-12,s+2,-23),ut(r,2,16,2,I.sgS,10,s+2,-23)}I.ante2=new zt({color:"#2a2a2b",roughness:.55,metalness:.05});I.nera=new zt({color:"#161616",roughness:.6});I.boi=new zt({map:ir("boi_noce_canaletto",120),roughness:.55});var Tn,Qn,fs,ti,El,jn,Gn,Nh=[],Uh=[],Be,gh,Ee,vi,Oh,Fh=!1,Et=.3,Se=58,hn=14;function wn(n,t,e,i,s,r,a){let o=ut(n,t,e,i,I.mani,s,r,a,!0);return Th.push(o),o}function Tl(n,t,e,i,s,r,a){let o=ut(n,t,e,i,I.gola,s,r,a,!0);return wh.push(o),o}function ut(n,t,e,i,s,r,a,o,l){if(Wi&&s===I.ante)return ut(n,t,e,i,Wi==="black"?I.nera:I.ante2,r,a,o,l);let c=new Ft(new he(Math.max(t,.1),Math.max(e,.1),Math.max(i,.1)),s);return c.position.set(r+t/2,a+e/2,o+i/2),ei(c.geometry,r+t/2,a+e/2,o+i/2),l||(c.castShadow=!0,c.receiveShadow=!0),n.add(c),s===I.tav&&Ll.push(c),s===I.ante&&(c.userData.g=yi,Nh.push(c)),s===I.top&&Uh.push(c),c}var Ef=!1;function Fe(n,t,e,i,s,r,a,o){if(Ef&&!o)return ut(n,i,s,2.2,I.ante,t,e,r),hy(n,t,e,i,s,r,a);let l=Math.min(6.5,i/5,s/5),c=2.2;ut(n,i,l,c,I.ante,t,e,r),ut(n,i,l,c,I.ante,t,e+s-l,r),ut(n,l,s-2*l,c,I.ante,t,e+l,r),ut(n,l,s-2*l,c,I.ante,t+i-l,e+l,r),ut(n,i-2*l,s-2*l,1.2,o?I.vetro:I.ante,t+l,e+l,r);let u=Math.min(i>=58?34:18,i-12),h=Math.min(22,s*.3);if(a==="top")wn(n,u,1.2,1.6,t+i/2-u/2,e+s-4.5,r+c);else if(a==="side")wn(n,1.2,h,1.6,t+i-l-4,e+s-l-h-6,r+c);else if(a==="sideL")wn(n,1.2,h,1.6,t+l+3,e+s-l-h-6,r+c);else if(a==="low")wn(n,1.2,h,1.6,t+i-l-4,e+l+6,r+c);else if(a==="bot")wn(n,u,1.2,1.6,t+i/2-u/2,e+3.3,r+c);else if(a==="hand"||a==="handL"){let d=Math.max(e+l+4,Math.min(95,e+s-l-34)),f=a==="hand"?t+i-l-4:t+l+3;wn(n,1.2,u>=34?34:30,1.6,f,d,r+c)}}function hy(n,t,e,i,s,r,a){let o=Math.min(6.5,i/5,s/5),l=2.2,c=Math.min(i>=58?34:18,i-12),u=Math.min(22,s*.3);if(a==="top")wn(n,c,1.2,1.6,t+i/2-c/2,e+s-4.5,r+l);else if(a==="side")wn(n,1.2,u,1.6,t+i-o-4,e+s-o-u-6,r+l);else if(a==="sideL")wn(n,1.2,u,1.6,t+o+3,e+s-o-u-6,r+l);else if(a==="low")wn(n,1.2,u,1.6,t+i-o-4,e+o+6,r+l);else if(a==="bot")wn(n,c,1.2,1.6,t+i/2-c/2,e+3.3,r+l);else if(a==="hand"||a==="handL"){let h=Math.max(e+o+4,Math.min(95,e+s-o-34)),d=a==="hand"?t+i-o-4:t+o+3;wn(n,1.2,c>=34?34:30,1.6,d,h,r+l)}}function Tf(n,t,e,i,s,r){let a={side:"sideL",hand:"handL",low:"low"};if(i>62){let o=i/2-1.5*Et;Fe(n,t+Et,e,o,s,Se,r),Fe(n,t+i/2+Et/2,e,o,s,Se,a[r]||r)}else Fe(n,t+Et,e,i-2*Et,s,Se,r)}function ff(n,t,e,i,s){let r=t.t,a=t.w;if(r==="spazio")return;ut(n,a,hn,52,I.nero,e,0,3),ut(n,a,Be.b,Se,I.ante,e,hn,0),s&&ut(n,a,Be.b+hn,2,I.ante,e,0,-2);let o=hn+Et,l=Be.b-2*Et;if(Tl(n,a,3,1,e,hn+Be.b-3,Se+2.3),r==="cassettiera"&&Tl(n,a,2,1,e,hn+Be.b*.52,Se+2.3),(r==="piano_cottura"||r==="cestoni")&&Tl(n,a,2,1,e,hn+Be.b*.62,Se+2.3),r!=="raccordo")if(r==="cassettiera"){let u=l/4;for(let h=0;h<4;h++)Fe(n,e+Et,o+h*u+Et/2,a-2*Et,u-Et,Se,"top")}else if(r==="piano_cottura"||r==="cestoni")Fe(n,e+Et,o,a-2*Et,l*.62,Se,"top"),Fe(n,e+Et,o+l*.62+Et,a-2*Et,l*.38-Et,Se,"top");else if(r==="forno_sotto")Fe(n,e+Et,o,a-2*Et,12,Se,"top"),ut(n,Math.min(a,60)-2*Et,l-14,2.4,I.vetroNero,e+(a-Math.min(a,60))/2+Et,o+14,Se),ut(n,Math.min(a,60)-14,1.6,2.4,I.acciaio,e+(a-Math.min(a,60))/2+7,o+l-6,Se+2.4,!0);else if(r==="angolo"){let c=a-63;i?Fe(n,e+63,o,c-Et,l,Se,"top"):Fe(n,e+Et,o,c-Et,l,Se,"top")}else r==="lavastoviglie"?Fe(n,e+Et,o,a-2*Et,l,Se,"top"):Tf(n,e,o,a,l,"top")}function uy(n,t,e){let i=t.t,s=t.w;if(i==="boiserie_alta"){ut(n,s,vi,2,I.ante,e,0,0);let o=Be.c>=216?6:5;for(let l=1;l<=o;l++){let c=vi*l/(o+1);ut(n,s-2,1.2,13,I.mensola,e+1,c,2),us(n,e,e+s,c+1.2,Math.round(e*5+l*17))}return}ut(n,s,hn,52,I.nero,e,0,3),ut(n,s,Be.c,Se,I.ante,e,hn,0);let r=hn+Et,a=vi-Et;if(i!=="raccordo"&&Tl(n,2.5,Be.c-4,1,e+s-2.5,hn+2,Se+2.3),i!=="raccordo")if(i==="colonna_frigo")Fe(n,e+Et,r,s-2*Et,128,Se,"hand"),Fe(n,e+Et,r+128+Et,s-2*Et,a-r-128-Et,Se,"low");else if(i==="colonna_forno"){Fe(n,e+Et,r,s-2*Et,74,Se,"top"),ut(n,s-2*Et,59,2.4,I.vetroNero,e+Et,r+74+Et,Se),ut(n,s-14,1.6,2.4,I.acciaio,e+7,r+74+Et+52,Se+2.4,!0);let o=r+134+Et;t.micro&&(ut(n,s-2*Et,38,2.4,I.vetroNero,e+Et,o,Se),ut(n,s-14,1.4,2.4,I.acciaio,e+7,o+32,Se+2.4,!0),o+=38+Et),Fe(n,e+Et,o,s-2*Et,a-o,Se,"low")}else Tf(n,e,r,s,a-r,"hand")}function dy(n,t,e,i,s,r,a){let o=Math.min(6.5,s/5,r/5),l=2.2,c=a>0?t:t-l;ut(n,l,o,s,I.ante,c,e,i),ut(n,l,o,s,I.ante,c,e+r-o,i),ut(n,l,r-2*o,o,I.ante,c,e+o,i),ut(n,l,r-2*o,o,I.ante,c,e+o,i+s-o),ut(n,1.2,r-2*o,s-2*o,I.ante,a>0?t:t-1.2,e+o,i+o);let u=Math.min(18,s-12);wn(n,1.6,1.2,u,a>0?t+l:t-l-1.6,e+3.3,i+s/2-u/2)}var Je=35;function us(n,t,e,i,s,r=3){let a=ar(s),o=t+5;for(;o<e-12;){let l=a();if(l<.33){let c=10+a()*8,u=3+a()*2.5,h=new Ft(new Pe(u,u*.9,c,24),I.vaso);h.position.set(o+u,i+c/2,r+5),h.castShadow=!0,n.add(h),o+=u*2+6}else if(l<.55){for(let c=0;c<4;c++)ut(n,2.6,14+a()*5,11,c%2?I.tagliere:I.mensola,o+c*2.8,i,r);o+=18}else l<.7?(Bh(n,o+6,i-Ee,r+5),o+=18):o+=10+a()*10}}function fy(n,t,e){let i=t.t==="mensole"&&t.y==null,s=t.s,r=t.w,a=i?80:t.h||Be.p,o=i?Ee+60:t.y!=null?t.y:vi-a,l=Wi;Wi=t.black?"black":t.dark?"dark":null,yi="p";try{py(n,t,e,s,r,a,o)}finally{Wi=l,yi="b"}}function py(n,t,e,i,s,r,a){if(t.t==="raccordo"){ut(n,s,r,Je-2,I.ante,i,a,0);return}if(t.t==="boipan"){t.y!=null?ut(n,s,t.h,1.5,I.boi,i,t.y,0):ut(n,s,vi-Ee-54,1.5,I.boi,i,Ee+54,0);return}if(t.t==="retro"){ut(n,s,t.h?t.h:Oh-Ee,1.2,I.top,i,Ee,0);return}if(t.t==="sopracol"){ut(n,s,r,58,I.ante,i,a,0),Fe(n,i+Et,a+Et,s-2*Et,r-2*Et,58,null);return}if(t.t==="oriz24"){let u=Wi;Wi="black",ut(n,s,r,1,I.ante,i,a,0),ut(n,s,1.8,37,I.ante,i,a,0),ut(n,s,1.8,37,I.ante,i,a+r-1.8,0),ut(n,1.8,r,37,I.ante,i,a,0),ut(n,1.8,r,37,I.ante,i+s-1.8,a,0),Wi=u,us(n,i+1.8,i+s-1.8,a+1.8,Math.round(i*11+5),8);return}if(t.t==="boiserie138"){ut(n,s,vi-Ee,2.2,I.boi,i,Ee,0),[36,60,96,120].forEach((c,u)=>{let h=Ee+c;h>vi-4||(ut(n,s-2,1.2,13,I.mensola,i+1,h,2.2),us(n,i,i+s,h+1.2,Math.round(i*3+u*29),3.2))});return}if(t.t==="mensole"){[0,.5].forEach((c,u)=>{let h=a+r*c;ut(n,s,4,37.5,I.mensola,i,h,1.5),us(n,i,i+s,h+4,Math.round(i*5+u*17+1),4)});return}if(t.t==="pensile_giorno"){ut(n,s,r,1,I.ante,i,a,0),ut(n,1.8,r,Je,I.ante,i,a,0),ut(n,1.8,r,Je,I.ante,i+s-1.8,a,0),ut(n,s,1.8,Je,I.ante,i,a,0),ut(n,s,1.8,Je,I.ante,i,a+r-1.8,0),ut(n,s-2*1.8,1.8,Je-2,I.ante,i+1.8,a+r/2-1.8/2,0),us(n,i+1.8,i+s-1.8,a+1.8,Math.round(i*7+3),6),us(n,i+1.8,i+s-1.8,a+r/2+1.8/2,Math.round(i*7+9),6);return}if(t.t==="boiserie_top"){let c=Ee+4;ut(n,s,60,2,I.ante,i,c,0),ut(n,s-2,1.2,13,I.mensola,i+1,c+36,2),us(n,i,i+s,c+37.2,Math.round(i*3+11));return}if(t.t==="boiserie"){ut(n,s,r,2,I.ante,i,a,0);let c=r>=72?2:1;for(let u=1;u<=c;u++){let h=a+r*u/(c+1)-.6;ut(n,s-2,1.2,13,I.mensola,i+1,h,2);let d=ar(Math.round(i*7+u*13)),f=i+6;for(;f<i+s-12;){let m=d();if(m<.33){let M=10+d()*8,g=3+d()*2.5,p=new Ft(new Pe(g,g*.9,M,24),I.vaso);p.position.set(f+g,h+1.2+M/2,8),p.castShadow=!0,n.add(p),f+=g*2+6}else if(m<.55){for(let M=0;M<4;M++){let g=14+d()*5;ut(n,2.6,g,11,M%2?I.tagliere:I.mensola,f+M*2.8,h+1.2,3)}f+=18}else m<.7?(Bh(n,f+6,h+1.2-Ee,8),f+=18):f+=10+d()*10}}return}if(t.t==="pensile_angolo"){let c=i===0,u=!c&&i+s>=e-1,h=s-Je;if(ut(n,s,r,Je,I.ante,i,a,0),c||u){let d=c?0:e-Je;ut(n,Je,r,h,I.ante,d,a,Je),Fe(n,(c?Je:i)+Et,a+Et,h-2*Et,r-2*Et,Je,"bot"),dy(n,c?Je:e-Je,a+Et,Je+Et,h-2*Et,r-2*Et,c?1:-1);return}}ut(n,s,r,Je,I.ante,i,a,0);let o=s>62?2:1,l=(s-(o+1)*Et)/o;for(let c=0;c<o;c++)Fe(n,i+Et+c*(l+Et),a+Et,l,r-2*Et,Je,t.t==="pensile_cappa"?null:"bot",t.t==="pensile_vetrina");t.t==="pensile_cappa"&&ut(n,s-2*Et,4,30,I.acciaio,i+Et,a-4,2)}function my(n,t,e,i=0){let s=Math.min(58,e-4);t+=i*Math.max(0,(e-s)/2-3),ut(n,s,.6,50,I.vetroNero,t+(e-s)/2,Ee,6),[[.28,.3,9],[.72,.3,7],[.28,.72,6.5],[.72,.72,8.5]].forEach(([r,a,o])=>{let l=new Ft(new Ui(o,.35,8,40),I.nero);l.rotation.x=Math.PI/2,l.position.set(t+(e-s)/2+s*r,Ee+.7,6+50*a),n.add(l)})}function gy(n,t,e,i=0,s=!1){let r=s?Math.min(72,e-18):Math.min(40,e-6),a=t+(e-r)/2+i*Math.max(0,(e-r)/2-4);ut(n,r+3,.5,44,I.acciaio,a-1.5,Ee,7,!0);let o=new Ft(new he(r-2,.3,38),I.vasca);o.position.set(a+r/2+.5,Ee+.55,29),n.add(o);let l=a+r/2+.5,c=new Ft(new Pe(1.2,1.4,30,20),I.nero);c.position.set(l,Ee+15,4),c.castShadow=!0,n.add(c);let u=new Ft(new Ui(9,1.1,12,30,Math.PI),I.nero);u.position.set(l,Ee+30,13),u.rotation.y=Math.PI/2,u.castShadow=!0,n.add(u)}function Bh(n,t,e=0,i=22){let s=new Ft(new Pe(7,5.5,14,28),I.vaso);s.position.set(t,Ee+e+7,i),s.castShadow=!0,n.add(s);let r=ar(5);for(let a=0;a<14;a++){let o=new Ft(new kr(3.2+r()*2.2,1),I.foglia),l=r()*Math.PI*2,c=r()*6;o.position.set(t+Math.cos(l)*c,Ee+e+17+r()*12,i+Math.sin(l)*c),o.scale.y=.75,o.castShadow=!0,n.add(o)}}function wf(n,t){let e=t.terra?0:105,i=t.door?210:t.terra?225:215;ut(n,t.w,i-e,1,t.door?I.ante:I.cielo,t.da,e,-.6,!0),[[t.da-4,e,4,i-e+4],[t.da+t.w,e,4,i-e+4],[t.da-4,i,t.w+8,4]].forEach(([s,r,a,o])=>ut(n,a,o,3,I.telaio,s,r,-.6,!0)),t.terra||ut(n,t.w+10,2.5,8,I.telaio,t.da-5,e-2.5,-.6,!0),t.door||ut(n,3,i-e,2,I.telaio,t.da+t.w/2-1.5,e,-.4,!0)}I.divano=new zt({color:"#b9b1a6",roughness:.95});I.piedeLegno=new zt({color:"#6b4a2f",roughness:.6});I.divanoP=new zt({color:"#2b2a29",roughness:.6});function _y(){let n=hf[Ch]||hf[2],t=n.c[Rl]||n.c[0],e=ir("divano/"+t[1].replace(".jpg",""),9);return n.vel?new bn({map:e,roughness:.9,sheen:1,sheenRoughness:.45,sheenColor:new qt(t[2]).lerp(new qt("#ffffff"),.35)}):n.pelle?new bn({map:e,roughness:.42,clearcoat:.25,clearcoatRoughness:.5}):new zt({map:e,roughness:.97})}var Si=[];function Oe(n,t,e,i,s,r,a,o,l){let c=e-t,u=s-i,h=a-r;if(c<1||u<1||h<1)return null;let d=new hs(c,u,h,3,Math.max(.2,Math.min(o,c/2-.1,u/2-.1,h/2-.1)));ei(d,t+c/2,i+u/2,r+h/2);let f=new Ft(d,I.divano);return f.position.set(t+c/2,i+u/2,r+h/2),l&&(l.x&&(f.rotation.x=l.x),l.z&&(f.rotation.z=l.z)),f.castShadow=!0,f.receiveShadow=!0,n.add(f),Si.push(f),f}var _h={"SPACE ACTION":{a:"W",bh:86,hr:1,rb:6},"SPACE EXPRESS":{a:"E",bh:90,hr:1,rb:10},"SPACE FLY":{a:"Q",bh:86,hr:1,rb:5},"SPACE LOOK":{a:"X",bh:94,hr:0,rb:11},"SPACE SPARK":{a:"O",bh:86,hr:0,rb:8},"SPACE SPEED":{a:"N",bh:86,hr:1,rb:4},"SPACE TIME":{a:"T",bh:86,hr:1,rb:5},"SPACE VISION":{a:"K",bh:80,hr:1,rb:9}},pf={"8J. BELOW":["box",58,"cush",82,"legs","split"],"8J. CITY":["thin",62,"pillow",80,"quilt","split"],"8J. CLOCK":["none",0,"cush",72,"plinth","thick"],"8J. DANCE":["none",0,"pillow",82,"plinth","bench"],"8J. GHOST":["round",56,"cush",80,"legs","split"],"8J. NICE":["none",0,"fix",84,"skirt","thick"],"8J. RACE":["thin",70,"cush",70,"plinth","bench"],"8J. SWIFT":["box",62,"fix",88,"short","split"],ALTER:["low",52,"cush",80,"legs","split"],"ALTER SPECIAL":["low",52,"cush",80,"legs","split"],AMBER:["box",64,"cush",88,"short","split"],ANOUK:["round",64,"fix",86,"wood","split"],ARES:["tray",44,"pillow",76,"legs","thick"],ARIEL:["thin",64,"cush",84,"short","split"],ASTOR:["wing",54,"cush",84,"legs","split"],ATENA:["roll",64,"cush",86,"wood","split"],"ATENA SPECIAL":["roll",64,"cush",86,"wood","split"],AVALON:["bolster",50,"stack",84,"blade","thick"],AXEL:["box",62,"cush",84,"short","split"],BART:["round",66,"fix",88,"skirt","thick"],BEAUTY:["box",64,"cush",84,"short","split"],BEST:["box",62,"cush",84,"short","split"],"BLANK MINIMAL / OPEN":["none",0,"cush",72,"plinth","split"],BOSS:["wing",50,"cush",76,"blade","bench"],CAMBER:["round",58,"cush",84,"short","split"],CHERRY:["thin",62,"cush",82,"legs","split"],CLASS:["roll",64,"cush",86,"skirt","split"],CLIFF:["round",62,"cush",82,"short","split"],CLIMB:["thin",60,"fix",85,"plinth","bench"],COMFORT:["box",64,"cush",86,"short","split"],CRISP:["thin",58,"cush",80,"legs","split"],"CRISP FLY":["thin",58,"cush",80,"legs","split"],DAFNE:["thin",66,"cush",84,"legs","split"],DALTON:["wing",56,"cush",86,"short","split"],"DEEP REAL / REAL HIT":["box",60,"cush",84,"short","thick"],"DEEP VIBE / VIBE HIT":["box",64,"cush",86,"short","thick"],DIVA:["roll",64,"cush",84,"skirt","split"],DOMUS:["round",62,"cush",84,"short","split"],DOUBLE:["box",62,"cush",84,"plinth","split"],DRESS:["round",62,"cush",82,"skirt","split"],ELITE:["roll",60,"pillow",84,"skirt","split"],"ELITE SPECIAL":["roll",60,"pillow",84,"skirt","split"],FLORES:["roll",64,"fix",84,"short","split"],GINNY:["box",56,"cush",80,"legs","split"],GLAMMY:["box",64,"pillow",84,"plinth","thick"],GLIDE:["box",60,"cush",82,"plinth","split"],GLOBE:["wing",64,"cush",84,"short","split"],GRACE:["roll",66,"fix",92,"wood","split"],GROUND:["box",62,"cush",84,"short","split"],HILL:["round",64,"cush",84,"short","split"],"JACK TIDY-JACK TOP":["thin",60,"cush",80,"legs","split"],LOFT:["wing",58,"cush",80,"legs","split"],"LOFT SPECIAL":["wing",58,"cush",80,"legs","split"],LOGAN:["thin",64,"cush",88,"short","split"],LOVE:["roll",62,"cush",84,"short","split"],MADISON:["frame",64,"cush",82,"legs","split"],MAX:["round",62,"cush",84,"short","split"],MEDEA:["roll",64,"cush",86,"skirt","split"],"MEDEA SPECIAL":["roll",64,"cush",86,"skirt","split"],MONO:["box",60,"cush",82,"plinth","split"],NEWPORT:["flare",60,"cush",84,"legs","split"],"NEWPORT SPECIAL":["flare",60,"cush",84,"legs","split"],NIXON:["thin",60,"fix",80,"legs","bench"],PEPPY:["wing",52,"cush",80,"short","split"],"PEPPY SPECIAL":["wing",52,"cush",80,"short","split"],PETRA:["round",62,"cush",84,"skirt","split"],"PETRA SPECIAL":["round",62,"cush",84,"skirt","split"],PLACE:["round",64,"cush",86,"short","split"],PLANET:["box",64,"cush",86,"short","split"],PULL:["wing",52,"cush",84,"legs","split"],QUICK:["flare",66,"fix",84,"legs","split"],"QUICK SPECIAL":["flare",66,"fix",84,"legs","split"],ROCK:["box",58,"pillow",82,"plinth","thick"],ROYAL:["roll",64,"cush",90,"skirt","split"],"ROYAL SPECIAL":["roll",64,"cush",90,"skirt","split"],SASSY:["round",56,"pillow",78,"plinth","thick"],SAX:["box",62,"fix",84,"short","split"],SHAPE:["box",62,"cush",84,"short","split"],SHEER:["box",62,"cush",84,"plinth","split"],"SHEER SPECIAL":["box",62,"cush",84,"plinth","split"],SKILL:["flare",62,"cush",86,"legs","split"],"SKILL SPECIAL":["flare",62,"cush",86,"legs","split"],SMILE:["round",58,"cush",84,"plinth","split"],SOFTY:["flare",60,"pillow",84,"short","split"],"SOUND FLY":["low",48,"pillow",78,"blade","bench"],"SOUND TIDY":["low",48,"pillow",78,"blade","bench"],SPIN:["low",46,"cush",76,"blade","bench"],STAR:["round",62,"cush",84,"plinth","split"],STEP:["flare",60,"fix",84,"short","split"],"STEP SPECIAL":["flare",60,"fix",84,"short","split"],STILL:["thin",66,"pillow",80,"plinth","split"],SUN:["round",60,"cush",84,"short","split"],"SWING BENT":["box",64,"cush",90,"plinth","split"],"SWING SLICK":["box",64,"pillow",92,"short","split"],"SWING TENDER":["round",64,"cush",92,"plinth","split"],TARGET:["box",62,"cush",84,"short","split"],TITAN:["box",62,"cush",84,"short","split"],TOTAL:["round",62,"cush",86,"plinth","split"],TOUCH:["wing",62,"cush",86,"short","split"],URBAN:["thin",62,"cush",88,"short","split"],WAY:["flare",58,"cush",84,"legs","split"],"WAY SPECIAL":["flare",58,"cush",84,"legs","split"],WISE:["thin",58,"cush",76,"legs","bench"],WONDER:["round",62,"cush",86,"short","split"],YOUNG:["thin",64,"cush",84,"short","split"],"YOUNG SPECIAL":["thin",64,"cush",84,"short","split"],ZIPPY:["box",60,"cush",84,"blade","split"],"ZIPPY SPECIAL":["box",60,"cush",84,"blade","split"],ZOOM:["round",60,"cush",84,"short","split"],"LIVING BRIGHT":["frame",62,"cush",84,"legs","split"],"LIVING CHIC":["round",60,"cush",84,"legs","split"],"LIVING MINIMAL":["thin",58,"cush",82,"legs","split"]};function xy(n,t,e){let i=t.sofa||[],s=t.opt||{},[r,a,o,l,c,u]=e,h=(Rh[t.model]||"")[3]==="H",d=h||!!s.head,f=h&&!!s.head,m=s.piede||"",M=c;m==="sosp"&&/legs|short|wood|blade/.test(M)&&(M="plinth");let g=s.ph||0,p=M==="legs"?g?Math.min(18,Math.max(9,g)):14:M==="short"?g&&g<=9?Math.max(3,g):5:M==="wood"||M==="blade"?12:M==="plinth"?6:1,v=m==="cromo"?I.acciaio:m==="legno"?I.piedeLegno:m==="scuro"?I.divanoP:M==="wood"?I.piedeLegno:I.divanoP,b=i.filter(_=>_.t==="seat"),x=i.filter(_=>_.t==="back");function E(_){let R=(_.x0+_.x1)/2,A=(_.z0+_.z1)/2,C=null,L=1e9;return b.forEach(O=>{let P=(O.x0+O.x1)/2,F=(O.z0+O.z1)/2,k=Math.hypot(P-R,F-A);k<L&&(L=k,C=[P-R,F-A])}),C?_.x1-_.x0>=_.z1-_.z0?[0,Math.sign(C[1])||-1]:[Math.sign(C[0])||1,0]:[0,-1]}let S=(_,R,A,C,L,O)=>{let P=new Ft(new Pe(_,_,R,28),I.divano);return ei(P.geometry,C,L,O),A?P.rotation.z=Math.PI/2:P.rotation.x=Math.PI/2,P.position.set(C,L,O),P.castShadow=!0,n.add(P),Si.push(P),P},y=[];i.forEach(_=>{let R=_.x1-_.x0,A=_.z1-_.z0,C=R>=A;if(_.t==="seat")if(u==="thick")Oe(n,_.x0,_.x1,p,44,_.z0,_.z1,7);else{Oe(n,_.x0,_.x1,p,30,_.z0,_.z1,2.5);let L=C?R:A,O=u==="bench"?1:Math.max(1,Math.round(L/78)),P=L/O;for(let F=0;F<O;F++)C?Oe(n,_.x0+F*P+.4,_.x0+(F+1)*P-.4,29,44,_.z0+.5,_.z1-.5,6):Oe(n,_.x0+.5,_.x1-.5,29,44,_.z0+F*P+.4,_.z0+(F+1)*P-.4,6)}else if(_.t==="back"){let[L,O]=E(_),P=C?R:A,F=C?A:R,k=(K,H,q,V,it,at,X,st)=>C?Oe(n,_.x0+q,_.x0+V,it,at,O<0?_.z1-H:_.z0+K,O<0?_.z1-K:_.z0+H,X,st?{x:(O<0?1:-1)*st}:null):Oe(n,L<0?_.x1-H:_.x0+K,L<0?_.x1-K:_.x0+H,it,at,_.z0+q,_.z0+V,X,st?{z:(L<0?-1:1)*st}:null),G=l;if(o==="fix")k(0,F,0,P,p,l,8);else if(o==="cush"){let H=Math.max(1,Math.round(P/80)),q=P/H;k(0,11,0,P,p,l-16,4);for(let V=0;V<H;V++)k(7,24,V*q+.6,(V+1)*q-.6,40,l,7,.12)}else if(o==="pillow"){let H=Math.max(1,Math.round(P/72)),q=P/H;k(0,10,0,P,p,60,3);for(let V=0;V<H;V++)k(7,29,V*q+3,(V+1)*q-3,42,l,10,.22)}else{let H=Math.max(1,Math.round(P/80)),q=P/H;k(0,8,0,P,p,50,3);for(let V=0;V<H;V++)k(8,25,V*q+2,(V+1)*q-2,44,63,8.4),k(6,23,V*q+2,(V+1)*q-2,63,l,8.4)}if(d){let K=Math.max(1,Math.round(P/80)),H=P/K,q=G-4+(f?8:0),V=o==="fix"?F/2-5:6;for(let it=0;it<K;it++)k(V,V+11,it*H+3,(it+1)*H-3,q,q+15,4,f?.2:0)}}else{let L=R>A,O=b.filter(rt=>L?Math.abs(rt.z1-_.z0)<1||Math.abs(rt.z0-_.z1)<1:Math.abs(rt.x1-_.x0)<1||Math.abs(rt.x0-_.x1)<1)[0],P=O?L?O.z0>=_.z1-1?1:-1:O.x0>=_.x1-1?1:-1:1,F=L?A:R,k=L?_.x0:_.z0,G=L?_.x1:_.z1,K=G-k,H=1,q=1e9,V=(k+G)/2,it=L?(_.z0+_.z1)/2:(_.x0+_.x1)/2;x.forEach(rt=>{let Pt=L?(rt.x0+rt.x1)/2:(rt.z0+rt.z1)/2,ie=L?(rt.z0+rt.z1)/2:(rt.x0+rt.x1)/2,It=Math.hypot(Pt-V,ie-it);It<q&&(q=It,H=Math.sign(V-Pt)||1)});let at=P>0?L?_.z0:_.x0:L?_.z1:_.x1,X=P>0?1:-1,st=(rt,Pt,ie,It,Vt,Kt,tt)=>{let ht=H>0?k+ie*K:G-It*K,ft=H>0?k+It*K:G-ie*K,Ct=Math.min(at+X*rt,at+X*Pt),xt=Math.max(at+X*rt,at+X*Pt);return L?Oe(n,ht,ft,Vt,Kt,Ct,xt,tt):Oe(n,Ct,xt,Vt,Kt,ht,ft,tt)},bt=(rt,Pt,ie,It,Vt)=>{let Kt=K*(Vt-It),tt=H>0?k+(It+Vt)/2*K:G-(It+Vt)/2*K,ht=at+X*Pt;return S(rt,Kt,L,L?tt:ht,ie,L?ht:tt)},At=p;if(r==="box")st(0,F,0,1,At,a,3);else if(r==="thin"||r==="low")st(Math.max(0,F-12),F,0,1,At,a,1.6);else if(r==="round")st(0,F,0,1,At,a,Math.min(F/2-.3,11));else if(r==="roll"){let rt=Math.min(11,F/2+3);st(2,F,0,1,At,a-rt,2.5),bt(rt,F/2-1.5,a-rt,0,1.03)}else if(r==="flare")st(4,F,0,1,At,a-11,3),st(-6,F,0,1,a-13,a,5.5);else if(r==="wing")st(3,F,0,.96,At,a-6,2),st(-9,F+1,0,1.05,a-6,a,2.6);else if(r==="tray"){st(0,F,0,1,At,a-3,2);let rt=H>0?k:G-K,Pt=Math.min(at,at+X*F),ie=new Ft(new he(L?K:F,3,L?F:K),I.piedeLegno);ie.position.set(L?rt+K/2:Pt+F/2,a-1.5,L?Pt+F/2:rt+K/2),ie.castShadow=!0,n.add(ie)}else r==="bolster"?(st(0,F,0,1,At,40,4),bt(Math.min(9,F/2),F/2,49,.08,.92)):r==="frame"?(st(0,3.5,0,1,At,a,1.2),st(3,F,.03,.97,30,a-3,5)):st(0,F,0,1,At,44,6)}if(M==="legs"||M==="short"||M==="wood"){let L=M==="legs"?1.3:M==="wood"?2.3:2.4,O=M==="short"?5:7;[[_.x0+O,_.z0+O],[_.x1-O,_.z0+O],[_.x0+O,_.z1-O],[_.x1-O,_.z1-O]].forEach(([P,F])=>{if(y.some(G=>Math.hypot(G[0]-P,G[1]-F)<14))return;y.push([P,F]);let k=new Ft(new Pe(M==="wood"?L*.6:L,L,p,14),v);k.position.set(P,p/2,F),k.castShadow=!0,n.add(k)})}else if(M==="blade"){let L=R>=A;[.12,.88].forEach(O=>{if(_.t==="arm"&&O>.5)return;let P=new Ft(new he(L?1.6:Math.max(1,R-14),p,L?Math.max(1,A-14):1.6),v);P.position.set(L?_.x0+R*O:(_.x0+_.x1)/2,p/2,L?(_.z0+_.z1)/2:_.z0+A*O),P.castShadow=!0,n.add(P)})}else if(M==="plinth")ut(n,Math.max(1,R-10),p,Math.max(1,A-10),I.nero,_.x0+5,0,_.z0+5,!0);else if(M==="quilt"&&_.t==="seat"){let L=R>=A,O=L?R:A,P=Math.floor(O/9);for(let F=1;F<P;F++){let k=new Ft(new he(L?.5:.6,24,L?.6:.5),I.divanoP);k.position.set(L?_.x0+F*O/P:_.x1+.1,15,L?_.z1+.1:_.z0+F*O/P),n.add(k)}}})}function yy(n,t){let e=t.sofa||[];if(!e.length)return;let i=t.opt||{},s=_h[t.model];if(!s&&pf[t.model])return xy(n,t,pf[t.model]);let r=Rh[t.model]||"BPp-",a=s?s.a:r[0],o=r[1]==="P",l=r[2],c=s?!!s.hr:r[3]==="H",u=c||!!i.head,h=c&&!!i.head,d=i.piede||"",f=d==="sosp"?"s":d?"L":l,m=d==="sosp"?4:i.ph?Math.min(18,Math.max(3,i.ph)):f==="L"?14:f==="f"?7:f==="p"?4:0,M=d==="cromo"?I.acciaio:d==="legno"||!d&&l==="f"?I.piedeLegno:I.divanoP,g=e.filter(x=>x.t==="seat"),p=e.filter(x=>x.t==="back");function v(x){let E=(x.x0+x.x1)/2,S=(x.z0+x.z1)/2,y=null,_=1e9;return g.forEach(R=>{let A=(R.x0+R.x1)/2,C=(R.z0+R.z1)/2,L=Math.hypot(A-E,C-S);L<_&&(_=L,y=[A-E,C-S])}),y?x.x1-x.x0>=x.z1-x.z0?[0,Math.sign(y[1])||-1]:[Math.sign(y[0])||1,0]:[0,-1]}let b=[];e.forEach(x=>{let E=x.x1-x.x0,S=x.z1-x.z0,y=E>=S;if(x.t==="seat"){Oe(n,x.x0,x.x1,m,30,x.z0,x.z1,2.5);let _=y?E:S,R=Math.max(1,Math.round(_/78)),A=_/R;for(let C=0;C<R;C++)y?Oe(n,x.x0+C*A+.4,x.x0+(C+1)*A-.4,29,44,x.z0+.5,x.z1-.5,6):Oe(n,x.x0+.5,x.x1-.5,29,44,x.z0+C*A+.4,x.z0+(C+1)*A-.4,6)}else if(x.t==="back"){let[_,R]=v(x),A=y?E:S,C=0,L=(O,P,F,k,G,K,H,q)=>y?Oe(n,x.x0+F,x.x0+k,G,K,R<0?x.z1-P:x.z0+O,R<0?x.z1-O:x.z0+P,H,q?{x:(R<0?1:-1)*q}:null):Oe(n,_<0?x.x1-P:x.x0+O,_<0?x.x1-O:x.x0+P,G,K,x.z0+F,x.z0+k,H,q?{z:(_<0?-1:1)*q}:null);if(s){let P=s.bh+C,F=Math.max(1,Math.round(A/75)),k=A/F,G=s.hr?P-17:P;L(0,12,0,A,m,62,3);for(let K=0;K<F;K++){let H=K*k+.6,q=(K+1)*k-.6;L(8,26,H,q,40,G,s.rb,.1),s.hr&&L(h?13:9,h?24:20,H+2,q-2,G+.8+(h?5:0),P+(h?7:0),4,h?.3:.1),s.hr&&h&&[.25,.75].forEach(V=>{let it=H+(q-H)*V,at=16;y?ut(n,1.2,8,1.2,I.acciaio,x.x0+it-.6,G-2,(R<0?x.z1-at:x.z0+at)-.6,!0):ut(n,1.2,8,1.2,I.acciaio,(_<0?x.x1-at:x.x0+at)-.6,G-2,x.z0+it-.6,!0)})}}else{if(!o)L(0,x.z1-x.z0<x.x1-x.x0?S:E,0,A,m,82+C,6);else{L(0,11,0,A,m,66+C,4);let P=Math.max(1,Math.round(A/80)),F=A/P;for(let k=0;k<P;k++)L(7,24,k*F+.6,(k+1)*F-.6,40+C,86+C,7,.12)}if(u){let O=Math.max(1,Math.round(A/80)),P=A/O,F=(o?86:82)+C+(h?8:0);for(let k=0;k<O;k++)L(o?6:(y?S:E)/2-5,o?16:(y?S:E)/2+5,k*P+3,(k+1)*P-3,F,F+14,4,h?.2:0)}}}else{let _=E>S,R=g.filter(it=>_?Math.abs(it.z1-x.z0)<1||Math.abs(it.z0-x.z1)<1:Math.abs(it.x1-x.x0)<1||Math.abs(it.x0-x.x1)<1)[0],A=R?_?R.z0>=x.z1-1?1:-1:R.x0>=x.x1-1?1:-1:1,C=_?S:E,L=_?x.x0:x.z0,O=_?x.x1:x.z1,P=O-L,F=1,k=1e9,G=(L+O)/2,K=_?(x.z0+x.z1)/2:(x.x0+x.x1)/2;p.forEach(it=>{let at=_?(it.x0+it.x1)/2:(it.z0+it.z1)/2,X=_?(it.z0+it.z1)/2:(it.x0+it.x1)/2,st=Math.hypot(at-G,X-K);st<k&&(k=st,F=Math.sign(G-at)||1)});let H=(it,at,X,st,bt,At,rt)=>{let Pt=F>0?L+X*P:O-st*P,ie=F>0?L+st*P:O-X*P,It=A>0?_?x.z0:x.x0:_?x.z1:x.x1,Vt=A>0?1:-1,Kt=Math.min(It+Vt*it,It+Vt*at),tt=Math.max(It+Vt*it,It+Vt*at);return _?Oe(n,Pt,ie,bt,At,Kt,tt,rt):Oe(n,Kt,tt,bt,At,Pt,ie,rt)},q=m,V=0;if(a==="R"){Oe(n,x.x0+(_?0:2),x.x1-(_?0:2),m,56+V,x.z0+(_?2:0),x.z1-(_?2:0),3);let it=_?E:S,at=new Ft(new Pe(9,9,it,24),I.divano),X=(x.x0+x.x1)/2-(_?0:A*2),st=(x.z0+x.z1)/2-(_?A*2:0);ei(at.geometry,X,57+V,st),_?at.rotation.z=Math.PI/2:at.rotation.x=Math.PI/2,at.position.set(X,57+V,st),at.castShadow=!0,n.add(at),Si.push(at)}else if(a==="S"||a==="N"){let it=Math.min(C,a==="N"?9:11);H(C-it,C,0,1,q,58+V,a==="N"?.8:1.5)}else if(a==="W")H(3,C,0,1,q,50+V,2),H(-2,C,0,1,49+V,58+V,3);else if(a==="X")H(4,C,0,1,q,46+V,3),H(-6,C,0,1.02,45+V,57+V,5.5);else if(a==="E")H(0,C,0,1,q,61+V,6.5);else if(a==="Q")H(.8,C,0,1,q,58+V,2),H(0,1.4,.08,.92,q+6,52+V,.6);else if(a==="O"){H(3,C,0,1,q,48+V,2);let it=P,at=new Ft(new Pe(7.5,7.5,it,24),I.divano),X=3.5+(C-3.5)/2-2,st=A>0?_?x.z0:x.x0:_?x.z1:x.x1,bt=st+(A>0?1:-1)*X,At=(L+O)/2,rt=_?At:bt,Pt=_?bt:At;ei(at.geometry,rt,52+V,Pt),_?at.rotation.z=Math.PI/2:at.rotation.x=Math.PI/2,at.position.set(rt,52+V,Pt),at.castShadow=!0,n.add(at),Si.push(at)}else a==="T"?(H(0,C,0,1,q,54+V,1.5),H(-1.2,C+.6,-.01,1.01,53+V,58+V,1)):a==="K"?(H(0,C,0,.55,q,58+V,6),H(0,C,.4,1,q,47+V,6)):a==="C"?Oe(n,x.x0,x.x1,m,60+V,x.z0,x.z1,8):a==="L"?Oe(n,x.x0,x.x1,m,50+V,x.z0,x.z1,4):Oe(n,x.x0,x.x1,m,62+V,x.z0,x.z1,3)}if(f==="L"||f==="f"){let _=m,R=f==="L"?1.4:2.2;[[x.x0+5,x.z0+5],[x.x1-5,x.z0+5],[x.x0+5,x.z1-5],[x.x1-5,x.z1-5]].forEach(([A,C])=>{if(b.some(O=>Math.hypot(O[0]-A,O[1]-C)<14))return;b.push([A,C]);let L=new Ft(new Pe(R,R*.8,_,12),M);L.position.set(A,_/2,C),n.add(L)})}else f==="p"?ut(n,Math.max(1,E-8),m,Math.max(1,S-8),I.nero,x.x0+4,0,x.z0+4,!0):f==="s"&&ut(n,Math.max(1,E-24),m,Math.max(1,S-24),I.nero,x.x0+12,0,x.z0+12,!0)})}var xh=[["Rovere naturale",()=>new zt({map:ga("ante_rovere_naturale",120),roughness:.5})],["Noce canaletto",()=>new zt({map:ga("boi_noce_canaletto",120),roughness:.5})],["Ceramica calacatta oro",()=>new bn({map:Mi(ma("#f1efea","120,115,110",11,"176,140,70"),1,1),roughness:.18,clearcoat:.6})],["Ceramica noir desir",()=>new bn({map:Mi(ma("#1c1b1b","90,85,80",12,"200,195,185"),1,1),roughness:.15,clearcoat:.7})],["Cemento scuro",()=>new zt({map:Mi(ma("#5f5d5a","30,28,26",13),1.5,1),roughness:.8})],["Bianco assoluto opaco",()=>new zt({color:"#efede8",roughness:.55})],["Vetro dekor fum\xE9",()=>new bn({color:"#2c2b2a",roughness:.06,metalness:.1,clearcoat:1,transparent:!0,opacity:.88})]],mf=[["Nero industry","#1d1d1d",.4],["Bronzo","#6a563f",.75],["Champagne","#b7a585",.7],["Titanio","#6d6b67",.75],["Corten","#7d4226",.2],["Antracite","#3b3c3e",.35],["Bianco","#ecebe7",.1]],yh=["#a89a88","#4a4c4f","#2f4a3c","#c99a3a","#6e2430","#1f2b3d","#d9d2c4","#1b1b1b"],zh=1,Hh=0,kh=0;I.zPiano=xh[1][1]();I.zBase=new zt({color:"#1d1d1d",roughness:.45,metalness:.4});I.zSed=new zt({color:yh[0],roughness:.85,side:Qe});I.zLegno=new zt({color:"#4a3324",roughness:.6});var sr=[],rr=[],My={Coast:"lama",Slide:"lama",Gateway:"porta",Jet:"piega",Post:"x",XL:"xl",Ship:"xc",Twist:"ragno",Circle:"g4",Discovery:"g4",Zenith:"g4",Diamond:"g4t",Freccia:"g4t",Diapason:"g4t",Al\u00EC:"g4t",Win:"tel",Apple:"fil",Flight:"v",Leo:"v",Fusion:"v",Igor:"v"};function Ie(n,t,e,i,s,r,a){let o=new Ft(t,e);return o.position.set(i,s,r),a&&(o.rotation.y=a),o.castShadow=!0,o.receiveShadow=!0,n.add(o),o}function Ae(n,t,e,i,s,r){let a=new N(...t),o=new N(...e),l=a.distanceTo(o),c=r?new Pe(i/2,i/2,l,10):new he(i,l,i),u=new Ft(c,s);return u.position.copy(a.clone().add(o).multiplyScalar(.5)),u.quaternion.setFromUnitVectors(new N(0,1,0),o.clone().sub(a).normalize()),u.castShadow=!0,n.add(u),u}function pa(n,t,e,i,s,r,a){let o=new qn;o.moveTo(t[0][0],t[0][1]),t.slice(1).forEach(c=>o.lineTo(c[0],c[1]));let l=new fi(o,{depth:e,bevelEnabled:!1});return l.translate(0,0,-e/2),Ie(n,l,i,s,0,r,a)}var vy={Circle:"circle",Discovery:"disc",Zenith:"zen",Al\u00EC:"ali",Diapason:"diap",Diamond:"diam",Freccia:"frec",Win:"win",Coast:"coast",Slide:"slide",Gateway:"porta",Post:"x",XL:"xl",Ship:"xc",Twist:"ragno",Flight:"v",Leo:"v",Fusion:"v",Jet:"piega",Apple:"fil",Elia:"elia",Ettore:"ettore",Downtown:"down",Igor:"igor",Margot:"margot",Francis:"francis",Otello:"otello",Otis:"otis",Diego:"diego"},Sy={circle:1,disc:1,zen:1,ali:1,diap:1,diam:1,frec:1,win:1,margot:1};function ye(n,t,e,i,s,r,a){let o=new N(...t),l=new N(...e),c=o.distanceTo(l),u=a?new Pe(i/2,s/2,c,16):new Pe(i*.7071,s*.7071,c,4);a||u.rotateY(Math.PI/4);let h=new Ft(u,r);return h.position.copy(o.clone().add(l).multiplyScalar(.5)),h.quaternion.setFromUnitVectors(new N(0,1,0),o.clone().sub(l).normalize()),h.castShadow=!0,n.add(h),h}function oh(n,t,e,i,s,r){let a=new N(...t),o=new N(...e),l=a.distanceTo(o),c=new Ft(new he(i,l,s),r);return c.position.copy(a.clone().add(o).multiplyScalar(.5)),c.quaternion.setFromUnitVectors(new N(0,1,0),o.clone().sub(a).normalize()),c.castShadow=!0,n.add(c),c}function lh(n,t,e,i){let s=t.reduce((l,c)=>[l[0]+c[0]/t.length,l[1]+c[1]/t.length,l[2]+c[2]/t.length],[0,0,0]),r=[];e.forEach(l=>{for(let c=1;c<l.length-1;c++){let u=[t[l[0]],t[l[c]],t[l[c+1]]],h=new N(...u[1]).sub(new N(...u[0])),d=new N(...u[2]).sub(new N(...u[0]));h.cross(d).dot(new N(...u[0]).sub(new N(...s)))<0&&(u=[u[0],u[2],u[1]]),u.forEach(m=>r.push(...m))}});let a=new Ze;a.setAttribute("position",new de(r,3)),a.computeVertexNormals();let o=new Ft(a,i);return o.castShadow=!0,n.add(o),o}function by(){if(I._eliaA)return I._eliaA;let n=document.createElement("canvas");n.width=512,n.height=128;let t=n.getContext("2d"),e=ar(77);t.fillStyle="#fff",t.fillRect(0,0,512,128),t.fillStyle="#000";for(let s=0;s<9;s++){let r=s*57+e()*10,a=30+e()*14;t.beginPath(),t.moveTo(r,14),t.bezierCurveTo(r+a*1.4,30,r-a*.2,80,r+a*.9,114),t.bezierCurveTo(r+a*.4,118,r+a*.1,90,r-a*.2,60),t.bezierCurveTo(r-a*.4,40,r-6,20,r,14),t.fill()}let i=new hi(n);return i.wrapS=Fn,I._eliaA=i}function Ey(n,t,e,i,s,r,a,o){let l=I.zBase,c=a-o-3,u=e/2,h=i/2,d=[[-1,-1],[1,-1],[-1,1],[1,1]],f=(m,M,g)=>Ie(n,new he(e-2*m,g,i-2*M),l,s,a-o-g/2,r);if(t==="circle")f(4,4,7),d.forEach(([m,M])=>Ie(n,new hs(7.5,c,4.6,2,2.2),l,s+m*(u-10),c/2,r+M*(h-6)));else if(t==="disc")f(3,3,6),d.forEach(([m,M])=>Ie(n,new he(5,c,5),l,s+m*(u-7),c/2,r+M*(h-5.5)));else if(t==="zen")f(2,2,4),d.forEach(([m,M])=>Ie(n,new he(4.5,c,4.5),l,s+m*(u-3),c/2,r+M*(h-3)));else if(t==="ali")f(3,3,4),d.forEach(([m,M])=>ye(n,[s+m*(u-4),c,r+M*(h-4)],[s+m*(u-4),0,r+M*(h-4)],4,4,l,!0));else if(t==="diap")f(5,5,5),d.forEach(([m,M])=>ye(n,[s+m*(u-8),c,r+M*(h-6)],[s+m*(u-6.5),0,r+M*(h-5)],5,3,l));else if(t==="diam")f(5,5,5),d.forEach(([m,M])=>{ye(n,[s+m*(u-5),c-10,r+M*(h-4.5)],[s+m*(u-8),0,r+M*(h-7)],6,3.4,l),lh(n,[[s+m*(u-.5),c,r+M*(h-.5)],[s+m*(u-14),c,r+M*(h-2)],[s+m*(u-2),c,r+M*(h-12)],[s+m*(u-5),c-13,r+M*(h-4.5)]],[[0,1,2],[0,1,3],[1,2,3],[2,0,3]],l)});else if(t==="frec")f(5,5,5),d.forEach(([m,M])=>{ye(n,[s+m*(u-7),c-9,r+M*(h-6)],[s+m*(u-12),0,r+M*(h-9)],5,2.8,l),ye(n,[s+m*(u-.5),c,r+M*(h-1)],[s+m*(u-7),c-9,r+M*(h-6)],2,5,l)});else if(t==="win")f(4,4,5),d.forEach(([m,M])=>{let g=s+m*(u-9),p=r+M*(h-5),v=c-24;Ae(n,[g,0,p],[g,v,p],3.4,l),Ae(n,[g,v,p],[s+m*(u-2.5),c,p],3,l),Ae(n,[g,v,p],[s+m*(u-21),c,p],3,l)});else if(t==="coast")[-1,1].forEach(m=>{let M=s+m*e*.2;lh(n,[[M-m*20,c,r],[M+m*12,c,r-i*.3],[M+m*12,c,r+i*.3],[M+m*9,0,r-2],[M+m*12,0,r+2]],[[0,1,2],[0,1,3],[1,2,4,3],[2,0,3,4]],l)});else if(t==="slide")[-1,1].forEach(m=>{let M=s+m*e*.19,g=Math.min(14,i*.15);lh(n,[[M-17,c,r-g/2],[M+17,c,r-g/2],[M-17,c,r+g/2],[M+17,c,r+g/2],[M+m*17-3,0,r-2],[M+m*17+3,0,r-2],[M+m*17-3,0,r+2],[M+m*17+3,0,r+2]],[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]],l),Ie(n,new he(7,1.2,i*.5),l,M+m*17,.6,r)});else if(t==="lama")[-1,1].forEach(m=>{let M=s+m*e*.27;pa(n,[[-30,c],[30,c],[m*6,0],[m*1,0]],3,l,M,r,0),pa(n,[[-h+14,c],[h-14,c],[3,0],[-3,0]],3,l,M+m*3,r,Math.PI/2)});else if(t==="elia"){I.zBaseA||(I.zBaseA=new zt({color:l.color,metalness:l.metalness,roughness:l.roughness,alphaMap:by(),alphaTest:.5,side:Qe}));let m=new Pe(1,1.3,c,64,1,!0);m.scale(e*.2,1,i*.27),Ie(n,m,I.zBaseA,s,c/2,r);let M=(g,p,v)=>{let b=new qn;b.absellipse(0,0,g,p,0,Math.PI*2),b.holes.push(new Ni().absellipse(0,0,g-3,p-3,0,Math.PI*2,!0));let x=new fi(b,{depth:1.2,bevelEnabled:!1,curveSegments:48});x.rotateX(Math.PI/2),Ie(n,x,l,s,v,r)};M(e*.26,i*.351,1.2),M(e*.2,i*.27,c)}else if(t==="ettore")[-1,1].forEach(m=>{let M=s+m*e*.24,g=i*.27,p=13,v=[];for(let b=0;b<=p;b++){let x=-Math.PI/2+b/p*Math.PI;v.push([M+m*Math.cos(x)*g*.75,r+Math.sin(x)*g])}v.forEach(b=>Ae(n,[b[0],1.5,b[1]],[b[0],c,b[1]],1.3,l,!0)),[1,c].forEach(b=>{for(let x=0;x<p;x++)Ae(n,[v[x][0],b,v[x][1]],[v[x+1][0],b,v[x+1][1]],2.2,l)})});else if(t==="down")[-1,1].forEach(m=>{let M=s+m*e*.22,g=Math.min(30,i*.32);Ie(n,new he(2,c,g-6),l,M-8,c/2,r-3),Ie(n,new he(12,c,2),l,M-3,c/2,r-g/2+1),Ie(n,new he(2,c,g-6),l,M+8,c/2,r+3),Ie(n,new he(12,c,2),l,M+3,c/2,r+g/2-1)});else if(t==="otello")[-1,1].forEach(m=>Ie(n,new hs(15,c,i*.55,4,7.4),l,s+m*e*.17,c/2,r));else if(t==="otis"){let m=Math.min(20,i*.17);[-1,1].forEach(M=>Ie(n,new Pe(m,m,c,40),l,s+M*m*.85,c/2,r))}else if(t==="diego"){let m=Math.min(24,i*.2);[-1,1].forEach(M=>{Ie(n,new Pe(m,m,c,32,1,!1,M>0?0:Math.PI,Math.PI),l,s+M*3.5,c/2,r),Ie(n,new he(1,c,2*m),l,s+M*4,c/2,r)})}else if(t==="francis")[-1,1].forEach(m=>{let M=s+m*e*.25,g=i*.45,p=c*.5;[-1,1].forEach(v=>{oh(n,[M+v*17,c,r],[M+v*3,p,r],4.5,g,l),oh(n,[M+v*3,p,r],[M+v*18,0,r],4.5,g,l)})});else if(t==="igor")ye(n,[s-e*.22,c,r-6],[s+e*.27,0,r-9],7,5,l,!0),ye(n,[s+e*.22,c,r+6],[s-e*.27,0,r+9],7,5,l,!0),ye(n,[s-e*.08,c,r+i*.2],[s+e*.11,0,r-i*.34],7,5,l,!0),ye(n,[s+e*.08,c,r-i*.2],[s-e*.11,0,r+i*.34],7,5,l,!0);else if(t==="margot")d.forEach(([m,M])=>ye(n,[s+m*(u-30),c,r+M*(h-16)],[s+m*(u-4),0,r+M*(h-3)],6,1.2,l,!0));else if(t==="g4"||t==="g4t"||t==="tel")d.forEach(([m,M])=>{let g=s+m*(u-6),p=r+M*(h-6);t==="g4"?Ie(n,new he(5,c,5),l,g,c/2,p):t==="g4t"?Ae(n,[g,c,p],[g+m*3,0,p+M*2],4.5,l):(Ae(n,[g-m*4,c,p],[g+m*2,0,p],2.2,l),Ae(n,[g+m*3,c,p],[g+m*3,0,p],2.2,l),Ae(n,[g+m*2,.6,p],[g+m*3,.6,p],2.2,l))});else if(t==="pann")[-1,1].forEach(m=>Ie(n,new he(9,c,i*.5),l,s+m*e*.24,c/2,r));else if(t==="porta")I.zRete||(I.zRete=new zt({color:l.color,metalness:l.metalness,roughness:.6,transparent:!0,opacity:.55,side:Qe})),[-1,1].forEach(m=>{let M=s+m*e*.3,g=i*.42,p=[[M-19,c],[M-10,7],[M-6,.6],[M+9,.6],[M+13,7],[M+19,c]];for(let v=0;v<p.length-1;v++)oh(n,[p[v][0],p[v][1],r],[p[v+1][0],p[v+1][1],r],1.2,g,v===2?l:I.zRete);[-1,1].forEach(v=>{for(let b=0;b<p.length-1;b++)Ae(n,[p[b][0],p[b][1],r+v*g/2],[p[b+1][0],p[b+1][1],r+v*g/2],1.6,l)})});else if(t==="x"||t==="xl"){let m=t==="xl"?I.zPiano:l,M=t==="xl"?7:5;[-1,1].forEach(g=>{let p=s+g*(u-20);Ae(n,[p,c,r-h+12],[p,0,r+h-14],M,m),Ae(n,[p,c,r+h-12],[p,0,r-h+14],M,m)})}else if(t==="xc")[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([m,M])=>{let g=m*e*.3,p=M*i*.32,v=Math.hypot(g,p);pa(n,[[0,c],[v*.45,c],[v,0],[v-8,0],[0,c-34]],3,l,s,r,-Math.atan2(p,g))});else if(t==="ragno")for(let m=0;m<6;m++){let M=m/6*Math.PI*2,g=Math.min(e,i)*.42;Ae(n,[s-Math.cos(M)*12,c,r-Math.sin(M)*12],[s+Math.cos(M)*g*(e/i>1.3?1.4:1),0,r+Math.sin(M)*g],2.6,l,!0)}else if(t==="piega")[0,1,2,3].forEach(m=>{let M=Math.PI/4+m*Math.PI/2,g=s+Math.cos(M)*e*.34,p=r+Math.sin(M)*i*.34;Ie(n,new he(12,c,1.6),l,g,c/2,p,-M+Math.PI/2+.35),Ie(n,new he(12,c,1.6),l,g,c/2,p,-M+Math.PI/2-.35)});else if(t==="fil")for(let m=0;m<6;m++){let M=m/6*Math.PI*2,g=M+Math.PI*.75;Ae(n,[s+Math.cos(M)*26,c,r+Math.sin(M)*26],[s+Math.cos(g)*32,.5,r+Math.sin(g)*32],1.3,l,!0)}else pa(n,[[-e*.3,c],[-e*.3+10,c],[4,3],[-4,3]],8,l,s,r,0),pa(n,[[e*.3-10,c],[e*.3,c],[4,3],[-4,3]],8,l,s,r,0),Ie(n,new he(e*.28,3,i*.5),l,s,1.5,r)}function Af(n,t){let e=vy[String(t.m||"").split(" ")[0]]||t.tipo||My[t.m]||"g4t",i=t.a,s=t.b||90,r=t.c,a=(t.z0+t.z1)/2,o=75,l=2.4,c=I.zBase,u=t.forma||(t.tondo?"tondo":"rett"),h=u==="tondo",d=u==="ovale",f=e==="v"&&u==="rett"||!!t.bt&&!h,m;if(h)m=new Pe(i/2,i/2,l,64);else if(f){let g=new qn,p=s/2-9;g.moveTo(-i/2,-p),g.quadraticCurveTo(0,-s/2-9,i/2,-p),g.lineTo(i/2,p),g.quadraticCurveTo(0,s/2+9,-i/2,p),g.lineTo(-i/2,-p),m=new fi(g,{depth:l,bevelEnabled:!1,curveSegments:24}),m.rotateX(Math.PI/2),m.translate(0,l/2,0)}else if(d){let g=new qn;g.absellipse(0,0,i/2,s/2,0,Math.PI*2,!1,0),m=new fi(g,{depth:l,bevelEnabled:!1,curveSegments:64}),m.rotateX(Math.PI/2),m.translate(0,l/2,0)}else m=new he(i,l,s);ei(m,r,o-l/2,a,!0);let M=Ie(n,m,I.zPiano,r,o-l/2,a);sr.push(M),!h&&!d&&!f&&!Sy[e]&&Ie(n,new he(i-24,4,s-24),c,r,o-l-2,a),Ey(n,e,i,s,r,a,o,l)}var Ty={"Bianca con braccioli":["Bianca",0,1],"Bianca senza braccioli":["Bianca"]},wy=(()=>{let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=e.createImageData(256,256),s=11,r=()=>(s=s*16807%2147483647)/2147483647,a=c=>{let u=new Float32Array((c+1)*(c+1));for(let h=0;h<u.length;h++)u[h]=r();for(let h=0;h<=c;h++)u[h*(c+1)+c]=u[h*(c+1)],u[c*(c+1)+h]=u[h];return u},o=[[8,.35,a(8)],[32,.35,a(32)],[128,.3,a(128)]];for(let c=0;c<256;c++)for(let u=0;u<256;u++){let h=0;o.forEach(([f,m,M])=>{let g=u/256*f,p=c/256*f,v=Math.floor(g),b=Math.floor(p),x=g-v,E=p-b,S=(y,_)=>M[(b+_)*(f+1)+v+y];h+=m*((S(0,0)*(1-x)+S(1,0)*x)*(1-E)+(S(0,1)*(1-x)+S(1,1)*x)*E)}),h+=(u+c)%4<2?.08:-.08;let d=(c*256+u)*4;i.data[d]=i.data[d+1]=i.data[d+2]=Math.max(0,Math.min(255,h*255)),i.data[d+3]=255}e.putImageData(i,0,0);let l=new hi(t);return l.wrapS=l.wrapT=Fn,l.channel=1,l.repeat.set(12,12),l.anisotropy=8,l})();I.zSed=new zt({color:I.zSed.color.clone(),roughness:.95,bumpMap:wy,bumpScale:1.2,side:Qe});var Ay=(()=>{let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,256,256);let i=e.createRadialGradient(256/2,256/2,0,256/2,256/2,256*.7);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(1,"rgba(120,120,120,0.35)"),e.strokeStyle="#7d7d7d",e.lineWidth=3;for(let r=-2;r<=2;r++)e.beginPath(),e.moveTo(r*256/2-256,0),e.lineTo(r*256/2+256,2*256),e.stroke(),e.beginPath(),e.moveTo(r*256/2+256,0),e.lineTo(r*256/2-256,2*256),e.stroke();let s=new hi(t);return s.wrapS=s.wrapT=Fn,s.repeat.set(7,7),s.anisotropy=8,s})();I.zPelle=new zt({color:"#f1efe9",roughness:.55,bumpMap:Ay,bumpScale:2.5,side:Qe});var Ut={},Zt=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n));function Rf(n,t,e,i){let s=n.length,r=[n[0]],a=[n[0]],o=[n[0]];for(let l=1;l<s-1;l++){let c=n[l],u=n[l-1],h=n[l+1],d=Math.hypot(u[0]-c[0],u[1]-c[1]),f=Math.hypot(h[0]-c[0],h[1]-c[1]);if(!t[l]||d<1e-6||f<1e-6){r.push(c),a.push(c);continue}let m=[(u[0]-c[0])/d,(u[1]-c[1])/d],M=[(h[0]-c[0])/f,(h[1]-c[1])/f],g=Math.acos(Math.max(-1,Math.min(1,m[0]*M[0]+m[1]*M[1]))),p=g>Math.PI-.001?0:t[l]/Math.tan(g/2);p=Math.min(p,d*.5,f*.5),r.push([c[0]+m[0]*p,c[1]+m[1]*p]),a.push([c[0]+M[0]*p,c[1]+M[1]*p])}r.push(n[s-1]),a.push(n[s-1]);for(let l=0;l<s-1;l++){let c=a[l],u=r[l+1],h=e[l];for(let d=1;d<=h;d++)o.push([c[0]+(u[0]-c[0])*d/(h+1),c[1]+(u[1]-c[1])*d/(h+1)]);if(l+1<s-1){let d=r[l+1],f=n[l+1],m=a[l+1];for(let M=0;M<i;M++){let g=M/(i-1),p=1-g;o.push([p*p*d[0]+2*p*g*f[0]+g*g*m[0],p*p*d[1]+2*p*g*f[1]+g*g*m[1]])}}}return o.push(n[s-1]),o}function Xi(n,t){let e=(n.zf+n.zb)/2,i=(n.zf-n.zb)/2,s=[],r=[0];for(let h=0;h<=1440;h++){let d=h/1440*Math.PI*2,f=Math.sin(d),m=Math.cos(d),M=m>0?n.nf:n.nb,g=Math.sign(m)*Math.pow(Math.abs(m),2/M),p=n.xb+(n.xf-n.xb)*(g+1)/2;s.push([p*Math.sign(f)*Math.pow(Math.abs(f),2/M),e+i*g])}let a=(n.xf+n.xb)/4+(n.zf-n.zb)/4,o=h=>{let d=s[Math.max(0,h-1)],f=s[Math.min(1440,h+1)];return Math.atan2(f[1]-d[1],f[0]-d[0])};for(let h=1;h<=1440;h++){let d=Math.abs(o(h)-o(h-1));d>Math.PI&&(d=2*Math.PI-d),r.push(r[h-1]+Math.hypot(s[h][0]-s[h-1][0],s[h][1]-s[h-1][1])+.9*a*d)}let l=r[r.length-1],c=[],u=0;for(let h=0;h<t;h++){let d=l*h/t;for(;r[u+1]<d;)u++;let f=(d-r[u])/(r[u+1]-r[u]||1);c.push([s[u][0]+(s[u+1][0]-s[u][0])*f,s[u][1]+(s[u+1][1]-s[u][1])*f])}return c}function un(n){let t=n.nt||144,e=n.pl,i=Xi(e,t),s=[0,n.zc!=null?n.zc:(e.zf+e.zb)/2],r=n.ys,a=r-n.ts,o=n.t,l=n.rf||5,c=n.rb||2,u=[],h=[],d=0,f=0,m=i.map((S,y)=>{let _=Math.max(0,n.h(S[0],S[1],y/t));return f=Math.max(f,_),_}),M=i.map((S,y)=>{let _=i[(y+t-1)%t],R=i[(y+1)%t],A=R[1]-_[1],C=-(R[0]-_[0]),L=Math.hypot(A,C)||1;return A/=L,C/=L,A*(S[0]-s[0])+C*(S[1]-s[1])<0&&(A=-A,C=-C),[A,C]}),g=[0];for(let S=1;S<=t;S++)g.push(g[S-1]+Math.hypot(i[S%t][0]-i[S-1][0],i[S%t][1]-i[S-1][1]));let p=g[t],v=1.3*(o+l)*Math.PI/2,b=i.map((S,y)=>{let _=0,R=0;for(let C=0;C<t;C++){let L=Math.abs(g[C]-g[y]);if(L=Math.min(L,p-L),L<v/2){let O=1-L/(v/2);_+=M[C][0]*O,R+=M[C][1]*O}}let A=Math.hypot(_,R)||1;return[_/A,R/A]});i.forEach((S,y)=>{let _=b[y][0],R=b[y][1],A=Math.hypot(s[0]-S[0],s[1]-S[1]),C=m[y],L=Math.max(C,.02),O=Math.min(l,L*.5),P=Rf([[-A,r],[-o,r],[-o,r+L],[0,r+L],[0,a],[-A,a]],[0,O,Math.min(o*.5,L*.5),n.rt!=null?Math.max(.05,Math.min(n.rt,o-Math.min(o*.5,L*.5)-.01,n.ts+L-c-.01)):o*.5,c,0],[7,n.mi||6,6,n.mo||3,5],6);d=P.length,P.forEach(([F,k])=>{let G=-F,K,H,q=k;if(G>o+l){let it=Math.min(1,(G-o-l)/Math.max(1e-6,A-o-l)),at=S[0]-_*(o+l),X=S[1]-R*(o+l);K=at+(s[0]-at)*it,H=X+(s[1]-X)*it}else K=S[0]-_*G,H=S[1]-R*G;let V=k-r;if(V>0&&G<=o+.01){let it=V/Math.max(1,f),at=Math.pow(it,n.flp||2);if(K+=_*(n.fl||0)*at,H+=R*(n.fl||0)*at,H-=(n.rec||0)*V,n.solco&&G>o*.5){let X=n.solco(y/t,V,C,S[0],S[1]);K+=_*X,H+=R*X}if(n.gonfio&&G<o*.5){let X=n.gonfio(y/t,V,C);K+=_*X,H+=R*X}}else if(n.gonfio&&n.gsotto&&G<o*.5){let it=n.gonfio(y/t,V,C);K+=_*it,H+=R*it}if(G>o+l&&n.cr&&k>r-n.ts*.5){let it=(e.zf+e.zb)/2,at=(e.zf-e.zb)/2,X=Math.max(-1,Math.min(1,(H-it)/at)),st=e.xb+(e.xf-e.xb)*(X+1)/2-o-l,bt=Math.min(1,Math.abs(K)/st),At=Math.min(1,Math.abs(H-it)/(at-o-l));q+=n.cr*(1-bt*bt)*(1-At*At)}u.push(K,q,H)})});for(let S=0;S<t;S++){let y=(S+1)%t;for(let _=0;_<d-1;_++){let R=S*d+_,A=y*d+_,C=y*d+_+1,L=S*d+_+1;h.push(R,C,A,R,L,C)}}let x=new Ze;x.setAttribute("position",new de(u,3)),x.setIndex(h);{let S=new N(...u.slice(6,9)),y=new N(...u.slice(3*(d+3),3*(d+3)+3)),_=new N(...u.slice(3*(d+2),3*(d+2)+3));if(y.clone().sub(S).cross(_.clone().sub(S)).y<0){for(let R=0;R<h.length;R+=3){let A=h[R+1];h[R+1]=h[R+2],h[R+2]=A}x.setIndex(h)}}if(n.post){let S=x.attributes.position,y=new N;for(let _=0;_<S.count;_++)y.set(S.getX(_),S.getY(_),S.getZ(_)),n.post(y),S.setXYZ(_,y.x,y.y,y.z)}x.computeVertexNormals();let E=x.attributes.normal;for(let S=0;S<t;S++)for(let y=0;y<d;y++){let _=S*d+y;if(!(Math.hypot(E.getX(_),E.getY(_),E.getZ(_))>.5))for(let R=1;R<d;R++){let A=[y-R,y+R].find(C=>C>=0&&C<d&&Math.hypot(E.getX(S*d+C),E.getY(S*d+C),E.getZ(S*d+C))>.5);if(A!=null){E.setXYZ(_,E.getX(S*d+A),E.getY(S*d+A),E.getZ(S*d+A));break}}}for(let S=0;S<t;S++)[[0,1],[d-1,d-2]].forEach(([y,_])=>E.setXYZ(S*d+y,E.getX(S*d+_),E.getY(S*d+_),E.getZ(S*d+_)));if(ei(x,0,0,0),n.fuori){let S=new Float32Array(t*d*2),y=x.attributes.position,_=[];for(let C=0;C<t;C++){let L=0;for(let O=0;O<d;O++){let P=C*d+O;S[2*P]=g[C]/100,S[2*P+1]=y.getY(P)/100,y.getY(P)>y.getY(C*d+L)&&(L=O)}_.push(L)}x.setAttribute("uv",new dn(S,2));let R=[],A=[];for(let C=0;C<t;C++)for(let L=0;L<d-1;L++){let O=(C*(d-1)+L)*6,P=h.slice(O,O+6);(Math.min(m[C],m[(C+1)%t])>n.fuori&&L>=_[C]&&(n.fuoriZ==null||Math.max(b[C][1],b[(C+1)%t][1])<n.fuoriZ)&&(n.fuoriN==null||E.getY(C*d+L+1)>n.fuoriN)?A:R).push(...P)}x.setIndex(R.concat(A)),x.clearGroups(),x.addGroup(0,R.length,0),x.addGroup(R.length,A.length,1)}return x}function ps(n){return un({pl:{xf:n.xf,xb:n.xb!=null?n.xb:n.xf,zf:n.zf,zb:n.zb,nf:n.nf||5,nb:n.nb||6},ys:n.y,ts:n.d,t:n.e||n.d*.8,rb:n.r||n.d*.4,rf:1,h:()=>0,cr:n.cr||0,nt:n.seg||160})}function Cl(n){let t=Math.cos(n.inc||0),e=Math.sin(n.inc||0);return un({pl:{xf:n.wb/2,xb:n.wt/2,zf:0,zb:-n.hp,nf:n.nb||5,nb:n.nt||3},ys:n.d/2,ts:n.d,t:n.d*(n.e||.8),rb:n.d*(n.e||.8)/2,rf:1,h:()=>0,cr:n.cr||0,nt:n.seg||180,post:i=>{let s=i.x,r=-i.z,a=i.y;n.R&&(a+=s*s/(2*n.R)),n.R2&&(a+=r*r/(2*n.R2)),i.set(s,n.y0+r*t+a*e,n.z0+a*t-r*e)}})}var tr=(n,t,e,i)=>(s,r,a)=>s<=e||s>=i||a<2?0:t*Zt((a-2)/10)*Math.sqrt(Math.abs(Math.sin(Math.PI*(s-e)/(i-e)*n)))*Math.min(1,r/3,(a-r)/2),ch=(n,t)=>(e,i,s)=>s<4?0:t*Zt((s-4)/10)*Math.sqrt(Math.abs(Math.sin(Math.PI*i/s*n)))*Math.min(1,(s-i)/2),gf=(n,t,e,i,s)=>e*(1-.04*Math.pow(Math.abs(n)/24,6))*Math.pow(Zt((i-t)/s),.9),hh=(n,t,e)=>(3+(t-3)*(1-Math.pow(Math.min(1,Math.max(0,(n+e-1)/(2*e-4))),2.2)))*Zt((e-.5-n)/5);function _f(n){let e=Xi(n.pl,360),i=[0,(n.pl.zf+n.pl.zb)/2],s=n.t,r=[],a=[],o=[];for(let _=0;_<360;_++){let R=_/360;R>=n.u0&&R<=n.u1&&r.push(_)}let l=_=>{let R=_/360,A=n.yb(R),C=Math.max(A+.5,n.yt(R)),L=Math.min(s*.5,(C-A)*.5)*.98;return Rf([[-s/2,A],[-s,A],[-s,C],[0,C],[0,A],[-s/2,A]],[0,L,L,L,L,0],[2,8,2,8,2],5)},c=_=>{let R=e[(_+360-1)%360],A=e[(_+1)%360],C=A[1]-R[1],L=-(A[0]-R[0]),O=Math.hypot(C,L)||1;return C/=O,L/=O,C*(e[_][0]-i[0])+L*(e[_][1]-i[1])<0&&(C=-C,L=-L),[C,L]},u=[],h=0,d=(_,R,A)=>{let[C,L]=c(_),O=l(_),P=(O[0][1]+O[Math.floor(O.length/2)][1])/2,F=e[_],k=-L,G=C;h=O.length,O.forEach(([K,H])=>{let q=Math.sqrt(Math.max(0,1-R*R)),V=-s/2+(K+s/2)*q,it=P+(H-P)*(R>0?Math.max(q,0):1),at=Math.max(0,it-(n.y0||0)),X=(n.fl||0)*Math.pow(at/30,2);a.push(F[0]+C*(V+X)+k*A,it,F[1]+L*(V+X)+G*A-(n.rec||0)*at)}),u.push(1)},f=[[.7,.35*s],[.95,.48*s]],m=r[0],M=r[r.length-1],g=(e[(m+1)%360][0]-e[m][0])*0+1;[...f].reverse().forEach(([_,R])=>d(m,_,-R*g)),r.forEach(_=>d(_,0,0)),f.forEach(([_,R])=>d(M,_,R*g));let p=u.length;for(let _=0;_<p-1;_++)for(let R=0;R<h-1;R++){let A=_*h+R,C=(_+1)*h+R,L=(_+1)*h+R+1,O=_*h+R+1;o.push(A,C,L,A,L,O)}let v=new Ze;v.setAttribute("position",new de(a,3)),v.setIndex(o),v.computeVertexNormals();let b=Math.floor(p/2)*h+Math.floor(h*.62),x=v.attributes.normal,E=r[Math.floor(r.length/2)-0],[S,y]=c(E);if(x.getX(b)*S+x.getZ(b)*y<0){for(let _=0;_<o.length;_+=3){let R=o[_+1];o[_+1]=o[_+2],o[_+2]=R}v.setIndex(o),v.computeVertexNormals()}return ei(v,0,0,0),v}function xi(n,t){if([[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([e,i])=>ye(n,[e*t.x,t.y,i>0?t.zf:t.zb],[e*t.fx,0,i>0?t.ffz:t.fbz],t.d0||1.8,t.d1||1.2,t.mat||I.zBase,!0)),t.anello){let e=t.anello;Mh(n,e.x,e.z,e.y,e.zc||0,e.r||.45,t.mat)}}function Mh(n,t,e,i,s,r,a,o){let l=o||Math.PI*2,c=new Ft(new Ui(t,r,8,96,l),a||I.zBase);return c.rotation.x=Math.PI/2,c.rotation.z=-Math.PI/2-l/2,c.scale.set(1,e/t,1),c.position.set(0,i,s),c.castShadow=!0,n.add(c),c}function xf(n,t){let e="cg"+JSON.stringify(t),i=Ut[e]||(Ut[e]=(()=>{let r=Math.PI*t.f1,a=t.zc-t.rz,o=t.zc-t.rz*Math.cos(r),l=g=>{let p=t.zc-t.rz*Math.cos(g);return new N(t.rx*Math.sin(g),t.yb+(t.yf-t.yb)*(p-a)/(o-a),p)},c=[],u=l(r),h=new N(t.piede[0]-u.x,-u.y,t.piede[1]-u.z).normalize(),d=g=>{let p=l(r);return p.x*=g,p},f=g=>new N(g*t.piede[0],0,t.piede[1]),m=g=>{let p=d(g);return new N(p.x+g*h.x*4,p.y+h.y*4,p.z+h.z*4)};c.push(f(-1),new N(-t.piede[0]+(u.x-t.piede[0])*-.5*0,u.y*.5,t.piede[1]+(u.z-t.piede[1])*.5).setX(-(t.piede[0]+(u.x-t.piede[0])*.5)),m(-1));for(let g=0;g<=48;g++){let p=-r+2*r*g/48;c.push(l(p))}c.push(m(1),new N(t.piede[0]+(u.x-t.piede[0])*.5,u.y*.5,t.piede[1]+(u.z-t.piede[1])*.5),f(1));let M=new di(c,!1,"centripetal");return new Oi(M,260,t.r,8,!1)})()),s=new Ft(i,t.mat||I.zBase);s.castShadow=!0,n.add(s)}function er(n,t){let e="tl"+[t.w,t.d,t.r,t.th,t.h].join(","),i=Ut[e]||(Ut[e]=(()=>{let r=(c,u,h,d)=>(c.moveTo(-u/2+d,-h/2),c.lineTo(u/2-d,-h/2),c.quadraticCurveTo(u/2,-h/2,u/2,-h/2+d),c.lineTo(u/2,h/2-d),c.quadraticCurveTo(u/2,h/2,u/2-d,h/2),c.lineTo(-u/2+d,h/2),c.quadraticCurveTo(-u/2,h/2,-u/2,h/2-d),c.lineTo(-u/2,-h/2+d),c.quadraticCurveTo(-u/2,-h/2,-u/2+d,-h/2),c),a=r(new qn,t.w,t.d,t.r),o=r(new Ni,t.w-2*t.th,t.d-2*t.th,Math.max(.5,t.r-t.th));a.holes.push(o);let l=new fi(a,{depth:t.h-.6,bevelEnabled:!0,bevelThickness:.3,bevelSize:.3,bevelSegments:2,curveSegments:16});return l.rotateX(-Math.PI/2),l})()),s=new Ft(i,t.mat||I.zLegno);s.position.set(0,t.y+.3,t.zc||0),s.castShadow=!0,n.add(s),[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([r,a])=>ye(n,[r*t.lx,t.y+t.h,a>0?t.lzf:t.lzb],[r*t.fx,0,a>0?t.ffz:t.fbz],t.l0||3.6,t.l1||2.2,t.mat||I.zLegno))}var Ry={"Lisa A":{pl:{xf:24,xb:23.5,zf:24,zb:-22,nf:2.4,nb:2.4},ys:47,ts:5,t:3.6,rf:6,rb:2,rec:.05,fl:4.5,flp:1,zc:2,nt:220,h:(n,t)=>gf(n,t,39,5,17),gonfio:tr(7,2.2,.19,.81),mo:8},"Terry A":{pl:{xf:24,xb:23.5,zf:24,zb:-22,nf:2.4,nb:2.4},ys:47,ts:5,t:3.6,rf:6,rb:2,rec:.05,fl:4.5,flp:1,zc:2,nt:200,h:(n,t)=>gf(n,t,39,5,17),gonfio:ch(4,1.5),mo:32},"Bloom A":{pl:{xf:23.5,xb:23,zf:24,zb:-21,nf:2.4,nb:2.3},ys:47,ts:5,t:3.6,rf:6,rb:2,rec:.06,fl:3.5,flp:1,zc:2,h:(n,t)=>41*(1-.2*Math.pow(Math.abs(n)/23,3))*Math.pow(Zt((12-t)/26),.8)},"Lisa B":{pl:{xf:28,xb:27,zf:25,zb:-24,nf:2.3,nb:2.2},ys:47,ts:5,t:4,rf:7,rb:2,rec:.05,fl:2.5,flp:1,zc:2,nt:240,h:(n,t)=>hh(t,38,25),gonfio:tr(11,2.2,.1,.9),mo:8},"Terry B":{pl:{xf:28,xb:27,zf:25,zb:-24,nf:2.3,nb:2.2},ys:47,ts:5,t:4,rf:7,rb:2,rec:.05,fl:2.5,flp:1,zc:2,nt:220,h:(n,t)=>hh(t,38,25),gonfio:ch(4,1.4),mo:32},"Bloom B":{pl:{xf:29,xb:28,zf:26,zb:-25,nf:2.3,nb:2.2},ys:47,ts:5,t:4,rf:7,rb:2,rec:.06,fl:3,flp:1,zc:2,h:(n,t)=>hh(t,37,26)},"Fleur A":{pl:{xf:25,xb:26,zf:23,zb:-22,nf:2.4,nb:2.4},ys:47,ts:5,t:5,rf:6,rb:2,rec:.12,fl:6,flp:1.4,zc:2,nt:240,h:(n,t,e)=>33*Math.pow(Zt((3-t)/21),1.1)*(e>.17&&e<.83?.76+.24*Math.sqrt(Math.abs(Math.sin(Math.PI*(e-.17)/.66*5))):.76),gonfio:tr(5,2.2,.17,.83),solco:(n,t,e)=>-tr(5,2,.17,.83)(n,t,e)},"Fleur B":{pl:{xf:25,xb:26,zf:23,zb:-22,nf:2.4,nb:2.4},ys:47,ts:5,t:5,rf:6,rb:2,rec:.12,fl:6,flp:1.4,zc:2,nt:240,h:(n,t,e)=>31*Math.pow(Zt((3-t)/21),1.1)*(e>.17&&e<.83?.82+.18*Math.sqrt(Math.abs(Math.sin(Math.PI*(e-.17)/.66*5))):.82),gonfio:tr(5,1.8,.17,.83),solco:(n,t,e)=>-tr(5,1.6,.17,.83)(n,t,e)},Dune:{pl:{xf:24,xb:23,zf:25,zb:-21,nf:3.2,nb:3.4},ys:47,ts:7,t:5,rf:7,rb:2.5,rec:.12,fl:2,zc:3,cr:.6,h:(n,t)=>43*(1-.04*Math.pow(Math.abs(n)/23,8))*Math.pow(Zt((2-t)/19),1.1),gonfio:ch(5,1.7),mo:28},Roberta:{pl:{xf:27,xb:26,zf:25,zb:-22,nf:3,nb:3.2},ys:47,ts:8,t:6,rf:7,rb:3,rec:.1,fl:3,zc:3,cr:.8,h:(n,t)=>38*(1-.04*Math.pow(Math.abs(n)/26,8))*Math.pow(Math.min(1,Math.max(0,(-1-t)/19)),1.7)}},gn=n=>Ut[n]||(Ut[n]=un(Ry[n])),uh={x:16,y:42,zf:13,zb:-14,fx:21.5,ffz:22,fbz:-25,d0:1.8,d1:1.2,anello:{x:23.4,z:22.4,y:41.7,zc:1,r:.6}},dh={x:19,y:42,zf:14,zb:-15,fx:25,ffz:24,fbz:-27,d0:1.9,d1:1.3,anello:{x:27.3,z:24.4,y:41.7,zc:.5,r:.6}},yf={w:44,d:43,r:13,th:3,h:4.5,y:37.5,zc:1,lx:17.5,lzf:15,lzb:-14.5,fx:19,ffz:18,fbz:-19,l0:3.6,l1:2.2},Mf={w:52,d:48,r:15,th:3.2,h:4.5,y:37.5,zc:1,lx:21,lzf:17,lzb:-17,fx:23,ffz:20.5,fbz:-22,l0:3.8,l1:2.3},Ln={Kids:(n,t)=>{let e={xf:22.2,zf:24,zb:-20,y:48,d:5,cr:1.1,nf:16,nb:16,rt:1.3,rb:1.6},i={wb:43.5,wt:43,hp:54.5,d:4.2,e:.7,D:5.5,L:32,ti:.012,y0:42.5,z0:-20,cr:1.1,nt:12,nb:12},s=r=>-i.D*Zt(r/i.L)-r*i.ti;if(t.mesh(Ut["Kids s4"]||(Ut["Kids s4"]=un({pl:{xf:e.xf,xb:e.xf,zf:e.zf,zb:e.zb,nf:e.nf,nb:e.nb},ys:e.y,ts:e.d,t:e.d*.8,rb:e.rb,rt:e.rt,rf:1,h:()=>0,cr:e.cr,nt:160})),I.zSed),t.mesh(Ut["Kids b6"]||(Ut["Kids b6"]=un({pl:{xf:i.wb/2,xb:i.wt/2,zf:0,zb:-i.hp,nf:i.nb,nb:i.nt},ys:i.d/2,ts:i.d,t:i.d*i.e,rb:i.d*i.e/2,rf:1,h:()=>0,cr:i.cr,nt:180,post:r=>{let a=-r.z;r.set(r.x,i.y0+a,i.z0+r.y+s(a))}})),I.zSed),!Ut["Kids bordi6"]){let r=c=>(c=c.filter((u,h)=>u.distanceTo(c[(h+1)%c.length])>.05),new Oi(new di(c,!0),160,.35,6,!0)),a=.29*e.rt,o=Xi({xf:e.xf-a,xb:e.xf-a,zf:e.zf-a,zb:e.zb+a,nf:e.nf,nb:e.nb},120).map(c=>new N(c[0],e.y-a,c[1])),l=Xi({xf:i.wb/2-.2,xb:i.wt/2-.2,zf:-.2,zb:-i.hp+.2,nf:i.nb,nb:i.nt},160).map(c=>{let u=-c[1];return new N(c[0],i.y0+u,i.z0+i.d/2-.2+s(u))});Ut["Kids bordi6"]=[r(o),r(l)]}Ut["Kids bordi6"].forEach(r=>t.mesh(r,I.zSed)),[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([r,a])=>ye(n,[r*20.75,43,a>0?22.55:-18.55],[r*21.05,0,a>0?23.05:-19.55],2.9,2.7,I.zSed))},Flexa:(n,t)=>{t.mesh(Ut.Flexa||(Ut.Flexa=un({pl:{xf:22.5,xb:21,zf:23,zb:-20,nf:3.2,nb:5},ys:45,ts:1.6,t:1.2,rf:9,rb:.6,rec:.12,fl:3.5,flp:1.2,cr:0,zc:2,h:(e,i)=>34*(1-.08*Math.pow(Math.abs(e)/21,10))*Math.pow(Zt((-11-i)/6),1.1),post:e=>{let i=e.y-45;i>0&&(e.z+=.009*e.x*e.x*Zt(i/14))}})),I.zSed),t.box(-17,17,41.5,43.4,-14,16,.5,I.zSed),[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([e,i])=>ye(n,[e*16,42.5,i>0?14:-12],[e*23,0,i>0?22:-25],2.2,1.9,I.zSed,!0))},Ring:(n,t)=>{t.mesh(Ut.Ring||(Ut.Ring=un({pl:{xf:24,xb:24,zf:25,zb:-19,nf:2.8,nb:4},ys:47,ts:6,t:4.5,rf:9,rb:2.4,rec:.2,fl:2,cr:.6,zc:3,h:(i,s)=>37*(1-.06*Math.pow(Math.abs(i)/24,8))*Math.pow(Zt((-6-s)/8),1.3)})),I.zSed);let e=2;Ae(n,[-22.5,56,-22.5],[22.5,56,-22.5],e,I.zBase,!0),[-1,1].forEach(i=>{let s=[];for(let r=0;r<=8;r++){let a=Math.PI/2*r/8;s.push([i*(22.5+Math.sin(a)*3),53+Math.cos(a)*3,-22.5-Math.sin(a)*.4])}for(let r=0;r<8;r++)Ae(n,s[r],s[r+1],e,I.zBase,!0);ye(n,[i*25.5,53,-22.9],[i*25.5,0,-28],e,1.8,I.zBase,!0),ye(n,[i*17,41,15],[i*22,0,23],2.2,1.7,I.zBase,!0)})},"Lisa A metallo":(n,t)=>{t.mesh(gn("Lisa A"),I.zSed),xi(n,uh)},"Lisa A legno":(n,t)=>{t.mesh(gn("Lisa A"),I.zSed),er(n,yf)},"Lisa B metallo":(n,t)=>{t.mesh(gn("Lisa B"),I.zSed),xi(n,dh)},"Lisa B legno":(n,t)=>{t.mesh(gn("Lisa B"),I.zSed),er(n,Mf)},"Bloom A":(n,t)=>{t.mesh(gn("Bloom A"),I.zSed),xi(n,uh)},"Bloom B":(n,t)=>{t.mesh(gn("Bloom B"),I.zSed),xi(n,dh)},"Terry A metallo":(n,t)=>{t.mesh(gn("Terry A"),I.zSed),xi(n,uh)},"Terry A legno":(n,t)=>{t.mesh(gn("Terry A"),I.zSed),er(n,yf)},"Terry B metallo":(n,t)=>{t.mesh(gn("Terry B"),I.zSed),xi(n,dh)},"Terry B legno":(n,t)=>{t.mesh(gn("Terry B"),I.zSed),er(n,Mf)},"Fleur A":(n,t)=>{t.mesh(gn("Fleur A"),I.zSed),xi(n,{x:16,y:42,zf:13,zb:-13,fx:22,ffz:23,fbz:-25,d0:2,d1:1.3})},"Fleur B":(n,t)=>{t.mesh(gn("Fleur B"),I.zSed),xi(n,{x:16,y:42,zf:13,zb:-13,fx:22,ffz:23,fbz:-25,d0:2,d1:1.3})},Violetta:(n,t)=>{t.mesh(Ut["Violetta s"]||(Ut["Violetta s"]=ps({xf:23,xb:22,zf:23,zb:-19,y:47,d:6,nf:2.3,nb:2.3,cr:.6,e:4.5,r:2.2})),I.zSed),t.mesh(Ut["Violetta b"]||(Ut["Violetta b"]=_f({pl:{xf:25.5,xb:25,zf:23,zb:-22,nf:2.2,nb:2.2},u0:.17,u1:.83,t:3.6,y0:47,fl:3,rec:.1,yb:e=>43+15*Math.pow(Zt((-Math.cos(2*Math.PI*e)+.3)/1.3),1.2),yt:e=>47+32*Math.pow(Zt((-Math.cos(2*Math.PI*e)+.55)/1.55),.75)})),I.zSed),xf(n,{rx:26.6,rz:24.4,zc:-.5,yb:52,yf:46.5,f1:.66,piede:[21.5,21],r:.55}),[-1,1].forEach(e=>ye(n,[e*15,42,-13],[e*20.5,0,-24],1.6,1.1,I.zBase,!0)),Mh(n,22.6,21,41.6,2,.5,I.zBase)},Viola:(n,t)=>{t.mesh(Ut["Viola s"]||(Ut["Viola s"]=ps({xf:24,xb:23,zf:24,zb:-20,y:47,d:6.5,nf:2.2,nb:2.2,cr:.6,e:5,r:2.4})),I.zSed),t.mesh(Ut["Viola b"]||(Ut["Viola b"]=_f({pl:{xf:29,xb:28.5,zf:24,zb:-25,nf:2.1,nb:2.1},u0:.12,u1:.88,t:5,y0:47,fl:2.5,rec:.12,yb:e=>55-8*Math.cos(2*Math.PI*e),yt:e=>66.5-15*Math.cos(2*Math.PI*e)})),I.zSed),xf(n,{rx:30.4,rz:26.6,zc:-.8,yb:61.5,yf:49.5,f1:.73,piede:[25,21],r:.6}),[-1,1].forEach(e=>ye(n,[e*16,42,-13],[e*21,0,-25],1.7,1.2,I.zBase,!0)),Mh(n,24.2,22.2,41.8,2,.55,I.zBase)},Dune:(n,t)=>{t.mesh(gn("Dune"),I.zSed),er(n,{w:47,d:47,r:5,th:3,h:3.5,y:36.5,zc:2,lx:20.5,lzf:22,lzb:-18,fx:22.5,ffz:24.5,fbz:-21.5,l0:4,l1:2.4})},Roberta:(n,t)=>{t.mesh(gn("Roberta"),I.zSed),t.box(-3,3,74,78,-25.5,-23.5,.4,I.zBase),er(n,{w:53,d:49,r:6,th:3.4,h:5.5,y:34.5,zc:2,lx:23,lzf:23,lzb:-19,fx:25.5,ffz:26.5,fbz:-22.5,l0:4.2,l1:2.6})},Bianca:(n,t)=>{t.mesh(Ut["Bianca s"]||(Ut["Bianca s"]=ps({xf:22,xb:21,zf:22,zb:-19,y:47,d:4.5,nf:2.4,nb:2.4,cr:.5,e:3.6,r:1.8})),I.zSed);let e=.12,i=53,s=-20;t.mesh(Ut["Bianca b"]||(Ut["Bianca b"]=Cl({wb:38,wt:38,hp:50,d:4,nb:2,nt:2,inc:e,y0:i,z0:s,cr:.7,e:.9})),I.zSed);let r=new Ft(new Ui(25.9,.5,8,96),I.zBase);r.scale.set(19.9/25.9,1,1);let a=new rn;a.add(r),a.position.set(0,i+25*Math.cos(e),s-25*Math.sin(e)),a.rotation.x=-e,n.add(a),xi(n,{x:16,y:44,zf:15,zb:-15,fx:19,ffz:22,fbz:-23,d0:1.5,d1:1.2,anello:{x:20,z:19,y:44.3,zc:1.5,r:.45}}),[-1,1].forEach(o=>Ae(n,[o*7,44.5,-17.5],[o*7,i+1,s-.5],1.2,I.zBase,!0)),t.al&&t.al[2]&&[-1,1].forEach(o=>{let l=[[o*18.5,63,s-1.8],[o*22,65.5,-10],[o*23.5,65,2],[o*23,61,11],[o*21.5,52,15],[o*20.5,45,15.5]];for(let c=0;c<l.length-1;c++)Ae(n,l[c],l[c+1],1.2,I.zBase,!0);l.forEach(c=>{let u=new Ft(new ns(.6,8,6),I.zBase);u.position.set(...c),n.add(u)})})}},Cy={ys:49.261,ts:4.317,t:3.335,rf:1.4,rb:3.94,cr:-.6,xf:27.162,xb:20.992,zf:26.361,zb:-21.284,nf:2.166,nb:3.925,zc:2,fl:4.497,flp:.952,rec:-.022,q1:.238,h1:27.877,q2:.281,h2:16.781,q3:.437,h3:8.435,qw:.52,pw:1.229,sag:1.76,fuori:1.2,tilt:2.676,gA:[19.7,44,15.8,23.9,20.9],gD:[14.4,44,-15.8,22.1,-26.8],g0:2.6,g1:1.2},vf=null,Sf=()=>vf||(vf=(()=>{let e=document.createElement("canvas"),i=document.createElement("canvas");e.width=e.height=i.width=i.height=256;let s=e.getContext("2d"),r=i.getContext("2d"),a=s.createImageData(256,256),o=r.createImageData(256,256);for(let u=0;u<256;u++)for(let h=0;h<256;h++){let d=((h+u)/128%1+1)%1,f=((h-u)/128%1+1)%1,m=Math.min(d,1-d,f,1-f),M=Math.pow(Math.sin(Math.PI*d)*Math.sin(Math.PI*f),.45),g=1-Math.min(1,m/.025),p=255*Math.max(0,M-.35*g),v=255-42*g-14*(1-M),b=4*(u*256+h);o.data[b]=o.data[b+1]=o.data[b+2]=p,o.data[b+3]=255,a.data[b]=a.data[b+1]=a.data[b+2]=v,a.data[b+3]=255}s.putImageData(a,0,0),r.putImageData(o,0,0);let l=u=>{let h=new hi(u);return h.wrapS=h.wrapT=Fn,h.repeat.set(1/(2*.06),1/(2*.063)),h.anisotropy=8,h},c=l(e);return c.colorSpace=Xe,{map:c,bump:l(i)}})()),Cf=()=>I.zPelleA||(I.zPelleA=new zt({color:"#f4f2ed",roughness:.5,map:Sf().map,bumpMap:Sf().bump,bumpScale:3,side:Qe}));function Pf(n){let t=81.5-n.ys,e=[[0,t],[n.q1,Math.min(t,n.h1)],[n.q2,Math.min(n.h1,n.h2)],[n.q3,Math.min(n.h2,n.h3)],[n.qw,0]],i=e.length,s=[],r=[];for(let o=0;o<i-1;o++)s.push((e[o+1][1]-e[o][1])/Math.max(1e-6,e[o+1][0]-e[o][0]));r.push(0);for(let o=1;o<i-1;o++)r.push(s[o-1]*s[o]<=0?0:2/(1/s[o-1]+1/s[o]));return r.push(s[i-2]*n.pw),o=>{if(o>=n.qw)return 0;for(let l=1;l<i;l++)if(o<=e[l][0]){let c=e[l-1],u=e[l],h=u[0]-c[0],d=(o-c[0])/h,f=d*d,m=f*d;return Math.max(0,(2*m-3*f+1)*c[1]+(m-2*f+d)*h*r[l-1]+(-2*m+3*f)*u[1]+(m-f)*h*r[l])}return 0}}function Py(n){let t=Pf(n);return un({pl:{xf:n.xf,xb:n.xb,zf:n.zf,zb:n.zb,nf:n.nf,nb:n.nb},ys:n.ys,ts:n.ts,t:n.t,rf:n.rf,rb:n.rb,rec:n.rec,fl:n.fl,flp:n.flp,zc:n.zc,cr:n.cr,nt:180,mo:6,fuori:n.fuori,fuoriN:-.8,h:(e,i,s)=>t(Math.abs(s-.5)*2),post:e=>vh(n,e)})}function vh(n,t){if(n.tilt){let e=1-Zt((t.y-n.ys-1)/10);t.y-=n.tilt*e*Math.min(1,Math.max(0,(n.zf-t.z)/(n.zf-n.zb)))}if(t.y>n.ys-n.ts-.1&&t.y<n.ys+3){let e=Math.max(0,1-Math.pow(t.x/n.xf,2)),i=Zt((t.z-5)/(n.zf-5));t.y-=n.sag*e*i}}function Iy(n){let t=Pf(n),e=480,i={xf:n.xf,xb:n.xb,zf:n.zf,zb:n.zb,nf:n.nf,nb:n.nb},s=Xi(i,e),r=[0,n.zc],a=s.map((g,p)=>{let v=s[(p+e-1)%e],b=s[(p+1)%e],x=b[1]-v[1],E=-(b[0]-v[0]),S=Math.hypot(x,E)||1;return x/=S,E/=S,x*(g[0]-r[0])+E*(g[1]-r[1])<0&&(x=-x,E=-E),[x,E]}),o=s.map((g,p)=>t(Math.abs(p/e-.5)*2)),l=Math.max(...o),c=[],u=[];for(let g=0;g<e;g++){let p=(g+e/2)%e,v=s[p],b=a[p],x=o[p];if(x>.6){let E=n.t+n.rf*.6,S=new N(v[0]-b[0]*E,n.ys+.15,v[1]-b[1]*E);vh(n,S),c.push([g,S]);let y=Math.pow(x/l,n.flp),_=new N(v[0]-b[0]*n.t/2+b[0]*n.fl*y,n.ys+x-.15,v[1]-b[1]*n.t/2+b[1]*n.fl*y-n.rec*x);vh(n,_),u.push([g,_])}}let h=g=>{let p=g.filter(b=>b[0]<=e/2).map(b=>b[1]);return g.filter(b=>b[0]>e/2).map(b=>b[1]).concat(p)},d=g=>{let p=Math.min(8,Math.floor(g.length/4));for(let v=0;v<p;v++){let b=1-v/p,x=1.6*b*b;g[v].y-=x,g[g.length-1-v].y-=x}return g},f=(g,p)=>new Oi(new di(d(g)),160,p,5,!1),m=f(h(c),n.rc||.45),M=f(h(u),n.rt||.4);return[m,M]}Ln["Duke A"]=(n,t)=>{let e=Cy,i="Duke A",s=Ut[i]||(Ut[i]=Py(e));t.mesh(s,e.fuori!=null?[I.zSed,Cf()]:I.zSed),Ut[i+" c1"]||([Ut[i+" c1"],Ut[i+" c2"]]=Iy(e)),t.mesh(Ut[i+" c1"],I.zSed),t.mesh(Ut[i+" c2"],I.zSed);let r=e.ys-e.ts+1;[[e.gA,1],[e.gD,-1]].forEach(([a,o])=>[-1,1].forEach(l=>{let c=r/44,u=[l*(a[3]+(a[0]-a[3])*c),r,a[4]+(a[2]-a[4])*c];ye(n,u,[l*a[3],0,a[4]],e.g0,e.g1,I.zBase,!0)}))};var Ly={ys:51,ts:5.237,t:5,rf:4,rb:5.49,cr:-.6,xf:31,xb:23.102,zf:26.723,zb:-26.327,nf:2.804,nb:2.165,zc:2,fl:2.112,flp:1.927,rec:.026,q1:.213,h1:28.998,q2:.353,h2:16.14,q3:.5,h3:15.754,qw:.84,pw:1.253,sag:.757,tilt:2.161,bw:.925,ya:56,fuori:1.2,gA:[21.9,44,16.6,27.6,17.7],gD:[13.7,44,-16.6,19.1,-36.4],g0:2.6,g1:1.2,pe:1.8,fz:1.01};function If(n){let t=81.5-n.ys,e=[[0,t],[n.q1,Math.min(t,n.h1)],[n.q2,Math.min(n.h1,n.h2)],[n.q3,Math.min(n.h2,n.h3)]],i=e.length,s=[],r=[];for(let o=0;o<i-1;o++)s.push((e[o+1][1]-e[o][1])/Math.max(1e-6,e[o+1][0]-e[o][0]));r.push(0);for(let o=1;o<i-1;o++)r.push(s[o-1]*s[o]<=0?0:2/(1/s[o-1]+1/s[o]));r.push(0);let a=e[i-1][1];return o=>{if(o>=n.qw)return 0;if(o>=n.q3){let l=(o-n.q3)/(n.qw-n.q3);return a*Math.pow(Math.max(0,1-Math.pow(l,n.pe)),1/n.pe)}for(let l=1;l<i;l++)if(o<=e[l][0]){let c=e[l-1],u=e[l],h=u[0]-c[0],d=(o-c[0])/h,f=d*d,m=f*d;return Math.max(0,(2*m-3*f+1)*c[1]+(m-2*f+d)*h*r[l-1]+(-2*m+3*f)*u[1]+(m-f)*h*r[l])}return 0}}function Sh(n,t){if(n.tilt){let e=1-Zt((t.y-n.ys-1)/10);t.y-=n.tilt*e*Math.min(1,Math.max(0,(n.zf-t.z)/(n.zf-n.zb)))}if(t.y>n.ys-n.ts-.1&&t.y<n.ys+3){let e=Math.max(0,1-Math.pow(t.x/n.xf,2)),i=Zt((t.z-5)/(n.zf-5)),s=Zt((t.y-n.ys+n.ts)/n.ts);t.y-=n.sag*e*i*s}if(n.bw<1){let e=n.ys-n.ts;t.x*=t.y<n.ya?n.bw+(1-n.bw)*Zt((t.y-e)/(n.ya-e)):1}}function Dy(n){let t=If(n);return un({pl:{xf:n.xf,xb:n.xb,zf:n.zf,zb:n.zb,nf:n.nf,nb:n.nb},ys:n.ys,ts:n.ts,t:n.t,rf:n.rf,rb:n.rb,rec:n.rec,fl:n.fl,flp:n.flp,zc:n.zc,cr:n.cr,nt:200,mo:6,fuori:n.fuori,fuoriN:-.95,fuoriZ:n.fz,h:(e,i,s)=>t(Math.abs(s-.5)*2),post:e=>Sh(n,e)})}function Ny(n){let t=If(n),e=480,i={xf:n.xf,xb:n.xb,zf:n.zf,zb:n.zb,nf:n.nf,nb:n.nb},s=Xi(i,e),r=[0,n.zc],a=s.map((v,b)=>{let x=s[(b+e-1)%e],E=s[(b+1)%e],S=E[1]-x[1],y=-(E[0]-x[0]),_=Math.hypot(S,y)||1;return S/=_,y/=_,S*(v[0]-r[0])+y*(v[1]-r[1])<0&&(S=-S,y=-y),[S,y]}),o=[0];for(let v=1;v<=e;v++)o.push(o[v-1]+Math.hypot(s[v%e][0]-s[v-1][0],s[v%e][1]-s[v-1][1]));let l=o[e],c=1.3*(n.t+n.rf)*Math.PI/2,u=s.map((v,b)=>{let x=0,E=0;for(let y=0;y<e;y++){let _=Math.abs(o[y]-o[b]);if(_=Math.min(_,l-_),_<c/2){let R=1-_/(c/2);x+=a[y][0]*R,E+=a[y][1]*R}}let S=Math.hypot(x,E)||1;return[x/S,E/S]}),h=s.map((v,b)=>t(Math.abs(b/e-.5)*2)),d=Math.max(...h),f=[],m=[];for(let v=0;v<e;v++){let b=(v+e/2)%e,x=s[b],E=u[b],S=h[b];if(S>.6){let y=n.t+n.rf*.6,_=new N(x[0]-E[0]*y,n.ys+.15,x[1]-E[1]*y);Sh(n,_),f.push([v,_]);let R=Math.pow(S/d,n.flp),A=new N(x[0]-E[0]*n.t/2+E[0]*n.fl*R,n.ys+S-.15,x[1]-E[1]*n.t/2+E[1]*n.fl*R-n.rec*S);Sh(n,A),m.push([v,A])}}let M=v=>{let b=v.filter(E=>E[0]<=e/2).map(E=>E[1]);return v.filter(E=>E[0]>e/2).map(E=>E[1]).concat(b)},g=v=>{let b=Math.min(8,Math.floor(v.length/4));for(let x=0;x<b;x++){let E=1-x/b,S=1.6*E*E;v[x].y-=S,v[v.length-1-x].y-=S}return v},p=(v,b)=>new Oi(new di(g(v),!1,"centripetal"),240,b,5,!1);return[p(M(f),.3),p(M(m),.4)]}Ln["Duke B"]=(n,t)=>{let e=Ly,i="Duke B",s=Ut[i]||(Ut[i]=Dy(e));t.mesh(s,e.fuori!=null?[I.zSed,Cf()]:I.zSed),Ut[i+" c1"]||([Ut[i+" c1"],Ut[i+" c2"]]=Ny(e)),t.mesh(Ut[i+" c1"],I.zSed),t.mesh(Ut[i+" c2"],I.zSed);let r=e.ys-e.ts+1;[e.gA,e.gD].forEach(a=>[-1,1].forEach(o=>{let l=r/44,c=[o*(a[3]+(a[0]-a[3])*l),r,a[4]+(a[2]-a[4])*l];ye(n,c,[o*a[3],0,a[4]],e.g0,e.g1,I.zBase,!0)}))};var Uy={ys:47.301,ts:5,t:5,rf:6.102,rb:2.484,rec:.391,fl:3.55,flp:3.5,cr:-1.5,zc:4,xf:23.889,xb:22.627,zf:22.244,zb:-22.975,nf:6,nb:5.62,HB:39.699,hx:0,hp:3.186,zw:-14.997,Lw:7.169,pw:1.5,cv:-.129,pq:0,pp:1.36,pa:5,pn:7,ph:24,bx:14.8,by:32,bd:4,gn:1.956,gA:[20.92,40,18.54,23.52,18.97],gD:[19.39,40,-18.54,24.02,-28.29],l0:3.4,l1:1.8,rh:5,rw:2.2,bs:5,wv:.032,wh:12,pd:14,pt:1.4,rt:3.5,pc:1.6,sg:.5,ds:3,pk:4.652,pk1:8,pk2:20,gh:2.155,hh:3.267,hs:7.412};function Oy(n){let t=n.HB,e=n.zw;return un({pl:{xf:n.xf,xb:n.xb,zf:n.zf,zb:n.zb,nf:n.nf,nb:n.nb},ys:n.ys,ts:n.ts,t:n.t,rf:n.rf,rb:n.rb,rec:n.rec,fl:n.fl,flp:n.flp,cr:n.cr,zc:n.zc,rt:n.rt,nt:200,mi:16,mo:16,gsotto:!0,h:(i,s)=>t*(1-n.hx*Math.pow(Math.min(1.3,Math.abs(i)/n.xb),n.hp))*Math.pow(Zt((e-s)/n.Lw),n.pw),post:i=>{let s=i.y-n.ys;if(s>0){let r=Math.min(1.1,s/t);i.z-=n.cv*t*r*r,i.x*=1-n.wv*(s/n.wh)*Math.exp(1-s/n.wh)}},solco:(i,s,r,a,o)=>{if(o>e-1||s<=0)return 0;let l=0,c=a/(n.xb-2.2);l-=n.pq*Math.pow(Math.sin(Math.PI*Math.pow(Math.min(1,s/Math.max(1,r)),n.pp)),.8)*Math.max(0,1-Math.pow(Math.abs(a)/(n.xb-1.1),4));let u=(1-Zt((s-2)/n.ph))*Zt(s/2.5)*(1-Zt((Math.abs(c)-.8)/.2));if(u>0){let h=Math.atan2(a,s+n.pd)/Math.atan2(n.xb,n.pd);l-=n.pa*u*(1-.5*c*c)*Math.pow(.5+.5*Math.cos(Math.PI*n.pn*h),.6)}l-=n.pk*Zt((s-n.rf)/n.pk1)*(1-Zt((s-n.rf-n.pk1)/n.pk2))*Math.max(0,1-Math.pow(Math.abs(a)/(n.xb-1),4));{let h=n.xb-1,d=Math.min(1,Math.abs(a)/h);l+=n.pc*(1-d*d)*Zt(s/4)*(1-Zt((s-r+4)/3)),l+=n.sg*Math.exp(-Math.pow(Math.abs(a)-(h-n.ds),2)/.6)*Zt(s/3)*(1-Zt((s-r+2)/2))}return l-=n.pt*Zt((s-n.by+5)/9)*Math.max(0,1-Math.pow(Math.abs(a)/(n.xb-1),6)),[-n.bx,n.bx].forEach(h=>{l+=n.bd*Math.exp(-(Math.pow(a-h,2)+Math.pow(s-n.by,2))/n.bs)}),l},gonfio:(i,s,r)=>{let a=(s+n.ts)/Math.max(1,r+n.ts);return a<=0||a>=1||r<1?0:(n.gn*Math.pow(Math.sin(Math.PI*a),.7)+n.gh*Math.exp(-Math.pow((s-n.hh)/n.hs,2))*Zt((s+n.ts)/3))*Zt(r/12)}})}function Fy(n,t){let e=n.attributes.position,i=[];return[-t.bx,t.bx].forEach(s=>{let r=null;for(let a=0;a<e.count;a++){let o=e.getX(a),l=e.getY(a),c=e.getZ(a);Math.abs(o-s)>1.6||Math.abs(l-t.ys-t.by)>1.6||(!r||c>r[2])&&(r=[o,l,c])}r&&i.push(r)}),i}var fh={};Ln["Grace A"]=(n,t)=>{let e=Uy,i="Grace A v2",s=Ut[i]||(Ut[i]=Oy(e));t.mesh(s,I.zSed),fh[i]||(fh[i]=Fy(s,e)),fh[i].forEach(u=>{let h=new Ft(Ut["Grace bott"]||(Ut["Grace bott"]=new ns(.9,10,8)),I.zSed);h.position.set(u[0],u[1],u[2]-.9),n.add(h)});let r=e.ys-e.ts+.5,a=r/40,o=(u,h)=>[h*(u[3]+(u[0]-u[3])*a),r,u[4]+(u[2]-u[4])*a],l=o(e.gA,1),c=o(e.gD,1);t.box(-l[0],l[0],r-e.rh,r,l[2]-e.rw/2,l[2]+e.rw/2,.6,I.zLegno),t.box(-c[0],c[0],r-e.rh,r,c[2]-e.rw/2,c[2]+e.rw/2,.6,I.zLegno),[-1,1].forEach(u=>{let h=new N(u*c[0],r-e.rh/2,c[2]),d=new N(u*l[0],r-e.rh/2,l[2]),f=h.distanceTo(d),m=new Ft(new he(e.rw,e.rh,f),I.zLegno);m.position.copy(h.clone().add(d).multiplyScalar(.5)),m.rotation.y=Math.atan2(d.x-h.x,d.z-h.z),m.castShadow=!0,n.add(m)}),[e.gA,e.gD].forEach(u=>[-1,1].forEach(h=>ye(n,o(u,h),[h*u[3],0,u[4]],e.l0,e.l1,I.zLegno)))};var By={ys:46.48,ts:5.038,t:5.24,rf:4.835,rb:1.2,rt:2.494,rec:.183,fl:1.356,flp:1.936,cr:.6,zc:2,xf:26.231,xb:22.003,zf:24.504,zb:-25.681,nf:6.205,nb:3.834,HB:53.52,hx:.031,hp:3.254,zw:-19.55,Lw:3.776,pw:1.481,cv:-.004,tp:.034,gn:.145,gA:[21.31,40,22.35,21.59,21.5],gD:[17.4,40,-22.35,18.32,-30.88],l0:2,l1:1.3,kc:.012,kh:15.247,tq:.446};function zy(n){let t=n.HB,e=n.zw;return un({pl:{xf:n.xf,xb:n.xb,zf:n.zf,zb:n.zb,nf:n.nf,nb:n.nb},ys:n.ys,ts:n.ts,t:n.t,rf:n.rf,rb:n.rb,rec:n.rec,fl:n.fl,flp:n.flp,cr:n.cr,zc:n.zc,rt:n.rt,nt:200,mi:12,mo:12,h:(i,s)=>t*(1-n.hx*Math.pow(Math.min(1.2,Math.abs(i)/n.xb),n.hp))*Math.pow(Zt((e-s)/n.Lw),n.pw),post:i=>{let s=i.y-n.ys;if(s>0){let r=Math.min(1.1,s/t);i.z-=n.cv*t*r*r,i.z+=n.kc*i.x*i.x*Zt(s/n.kh),i.x*=1-n.tp*Math.pow(r,n.tq)}},gonfio:(i,s,r)=>{let a=(s+n.ts)/Math.max(1,r+n.ts);return a<=0||a>=1||r<1?0:n.gn*Math.pow(Math.sin(Math.PI*a),.7)*Zt(r/12)}})}Ln.Bond=(n,t)=>{let e=By,i="Bond v2",s=Ut[i]||(Ut[i]=zy(e));t.mesh(s,I.zSed);let r=e.ys-e.ts+.6,a=(l,c)=>[c*(l[3]+(l[0]-l[3])*r/40),r,l[4]+(l[2]-l[4])*r/40];if(s.zDie==null){let l=s.attributes.position,c=a(e.gD,1)[0],u=1e9;for(let h=0;h<l.count;h++)l.getY(h)<e.ys-e.ts+.8&&Math.abs(Math.abs(l.getX(h))-c)<1.2&&(u=Math.min(u,l.getZ(h)));s.zDie=u<1e8?u+1.5:-1e9}let o=l=>{let c=a(e.gD,l);return c[2]<s.zDie&&(c[2]=s.zDie),c};[-1,1].forEach(l=>{ye(n,a(e.gA,l),[l*e.gA[3],0,e.gA[4]],e.l0,e.l1,I.zBase,!0),ye(n,o(l),[l*e.gD[3],0,e.gD[4]],e.l0,e.l1,I.zBase,!0)})};var Hy={ys:45.72,ts:5.533,t:3,rf:1.5,rb:2.161,rt:1.006,rec:.075,fl:-1.588,flp:3.5,cr:.5,zc:2,xf:21.741,xb:19.096,zf:23.19,zb:-22.94,nf:7.799,nb:7.202,HB:45.78,hx:.03,hp:3.207,zw:-7.738,Lw:15.925,pw:1.5,cv:.214,tp:0,gn:.02,gA:[20.13,40,20.69,23.07,23.08],gD:[14.39,40,-20.69,21.81,-28.29],l0:2.4,l1:1.3,kc:0,tq:.331,kh:10.017,ws:.469,gh:1.152,hh:3.381,hs:7.326};function ky(n){let t=n.HB,e=n.zw;return un({pl:{xf:n.xf,xb:n.xb,zf:n.zf,zb:n.zb,nf:n.nf,nb:n.nb},ys:n.ys,ts:n.ts,t:n.t,rf:n.rf,rb:n.rb,rec:n.rec,fl:n.fl,flp:n.flp,cr:n.cr,zc:n.zc,rt:n.rt,nt:200,mi:12,mo:16,gsotto:!0,h:(i,s)=>t*(1-n.hx*Math.pow(Math.min(1.2,Math.abs(i)/n.xb),n.hp))*Math.pow(n.ws*Math.max(0,Math.min(1,(e-s)/n.Lw))+(1-n.ws)*Zt((e-s)/n.Lw),n.pw),post:i=>{let s=i.y-n.ys;if(s>0){let r=Math.min(1.1,s/t);i.z-=n.cv*t*r*r,i.z+=n.kc*i.x*i.x*Zt(s/n.kh),i.x*=1-n.tp*Math.pow(r,n.tq)}},gonfio:(i,s,r)=>{let a=(s+n.ts)/Math.max(1,r+n.ts);return a<=0||a>=1||r<1?0:(n.gn*Math.pow(Math.sin(Math.PI*a),.7)+n.gh*Math.exp(-Math.pow((s-n.hh)/n.hs,2))*Zt((s+n.ts)/3))*Zt(r/12)}})}Ln.Branch=(n,t)=>{let e=Hy,i="Branch v2",s=Ut[i]||(Ut[i]=ky(e));t.mesh(s,I.zSed);let r=e.ys-e.ts+.6,a=(l,c)=>[c*(l[3]+(l[0]-l[3])*r/40),r,l[4]+(l[2]-l[4])*r/40];if(s.zDie==null){let l=s.attributes.position,c=a(e.gD,1)[0],u=1e9;for(let h=0;h<l.count;h++)l.getY(h)<e.ys-e.ts+.8&&Math.abs(Math.abs(l.getX(h))-c)<1.2&&(u=Math.min(u,l.getZ(h)));s.zDie=u<1e8?u+1.5:-1e9}let o=l=>{let c=a(e.gD,l);return c[2]<s.zDie&&(c[2]=s.zDie),c};[-1,1].forEach(l=>{ye(n,a(e.gA,l),[l*e.gA[3],0,e.gA[4]],e.l0,e.l1,I.zBase,!0),ye(n,o(l),[l*e.gD[3],0,e.gD[4]],e.l0,e.l1,I.zBase,!0)})};var Gy={ys:46.816,ts:4.437,t:3.483,rf:1.5,rb:2.486,rt:1.828,rec:.055,fl:-2.618,flp:2.737,cr:.5,zc:2,xf:21.159,xb:19.556,zf:22.208,zb:-23.54,nf:7.76,nb:6.334,HB:44.684,hx:0,hp:3.207,zw:-7.738,Lw:15.925,pw:1.5,cv:.194,tp:0,gn:0,gA:[20.52,40,20.95,22.46,21.39],gD:[13.75,40,-20.95,18.89,-30.01],l0:2.6,l1:1.5,kc:.001,tq:.331,kh:6.443,ws:.43,gh:0,hh:6.246,hs:6.486};function Vy(n){let t=n.HB,e=n.zw;return un({pl:{xf:n.xf,xb:n.xb,zf:n.zf,zb:n.zb,nf:n.nf,nb:n.nb},ys:n.ys,ts:n.ts,t:n.t,rf:n.rf,rb:n.rb,rec:n.rec,fl:n.fl,flp:n.flp,cr:n.cr,zc:n.zc,rt:n.rt,nt:200,mi:12,mo:16,gsotto:!0,h:(i,s)=>t*(1-n.hx*Math.pow(Math.min(1.2,Math.abs(i)/n.xb),n.hp))*Math.pow(n.ws*Math.max(0,Math.min(1,(e-s)/n.Lw))+(1-n.ws)*Zt((e-s)/n.Lw),n.pw),post:i=>{let s=i.y-n.ys;if(s>0){let r=Math.min(1.1,s/t);i.z-=n.cv*t*r*r,i.z+=n.kc*i.x*i.x*Zt(s/n.kh),i.x*=1-n.tp*Math.pow(r,n.tq)}},gonfio:(i,s,r)=>{let a=(s+n.ts)/Math.max(1,r+n.ts);return a<=0||a>=1||r<1?0:(n.gn*Math.pow(Math.sin(Math.PI*a),.7)+n.gh*Math.exp(-Math.pow((s-n.hh)/n.hs,2))*Zt((s+n.ts)/3))*Zt(r/12)}})}Ln.Pence=(n,t)=>{let e=Gy,i="Pence v2",s=Ut[i]||(Ut[i]=Vy(e));t.mesh(s,I.zSed);let r=e.ys-e.ts+.6,a=(l,c)=>[c*(l[3]+(l[0]-l[3])*r/40),r,l[4]+(l[2]-l[4])*r/40];if(s.zDie==null){let l=s.attributes.position,c=a(e.gD,1)[0],u=1e9;for(let h=0;h<l.count;h++)l.getY(h)<e.ys-e.ts+.8&&Math.abs(Math.abs(l.getX(h))-c)<1.2&&(u=Math.min(u,l.getZ(h)));s.zDie=u<1e8?u+1.5:-1e9}let o=l=>{let c=a(e.gD,l);return c[2]<s.zDie&&(c[2]=s.zDie),c};[-1,1].forEach(l=>{ye(n,a(e.gA,l),[l*e.gA[3],0,e.gA[4]],e.l0,e.l1,I.zSed,!0),ye(n,o(l),[l*e.gD[3],0,e.gD[4]],e.l0,e.l1,I.zSed,!0)})};var Wy={ys:46.835,dc:1.8,cr:.4,cnf:9.829,cnb:6.988,db:3.024,wt:35.815,d:4.108,R:0,inc:.094,bcr:.5,bnt:14.44,bnb2:8.448,hf:14.283,df:1.8,gA:[20.35,40,24.09,20.3,24.14],gD:[18.96,40,-24.09,19.56,-25.8],l0:2.8,l1:2.5,co:-.5,cof:3.492,crr:1,bnf:11.492,bnb:8.7,brr:1.227,bwx:-.996,wf:0};function Xy(n){let t=n.ys-n.dc,e=t-n.db,i=(d,f)=>[d[3]+(d[0]-d[3])*f/40,d[4]+(d[2]-d[4])*f/40],s=i(n.gA,e),r=i(n.gD,e),a=n.l0/2,o=Math.cos(n.inc),l=Math.sin(n.inc),c=r[1]-a+n.d/2,u=(98-e-n.d/2*l)/o,h=-(n.d+n.df)/2;return{c:ps({xf:s[0]+a+n.co,zf:s[1]+a+n.cof,zb:c+n.d/2-.3,y:n.ys,d:n.dc,cr:n.cr,nf:n.cnf,nb:n.cnb,e:1.6,r:n.crr,seg:96}),s:ps({xf:s[0]+a,xb:r[0]+a,zf:s[1]+a,zb:r[1]-a,y:t,d:n.db,nf:n.bnf,nb:n.bnb,r:n.brr,seg:80}),b:Cl({wb:2*(r[0]+a+n.bwx),wt:n.wt,hp:u,d:n.d,R:n.R?1/n.R:0,inc:n.inc,y0:e,z0:c,cr:n.bcr,nt:n.bnt,nb:n.bnb2,seg:120}),f:Cl({wb:n.wt+2*n.wf,wt:n.wt+2*n.wf,hp:n.hf+.4,d:n.df,inc:n.inc,y0:e+(u-n.hf)*o+h*l,z0:c+h*o-(u-n.hf)*l,cr:.1,nt:12,nb:12,seg:64})}}Ln.Kilt=(n,t)=>{let e=Wy,i="Kilt v2",s=Ut[i]||(Ut[i]=Xy(e));["c","s","b","f"].forEach(o=>t.mesh(s[o],I.zSed));let r=e.ys-e.dc-e.db+.4,a=(o,l)=>[l*(o[3]+(o[0]-o[3])*r/40),r,o[4]+(o[2]-o[4])*r/40];[e.gA,e.gD].forEach(o=>[-1,1].forEach(l=>ye(n,a(o,l),[l*o[3],0,o[4]],e.l0,e.l1,I.zSed)))};var Yy={ys:50,sd:4.866,sco:1.2,scf:-.355,snf:12,snb:3.853,scr:.4,sr:2.421,bwx:1.6,wt:32.728,d:3.062,R:277.109,R2:-300,inc:.072,bcr:.4,bnt:11.676,bnb2:25.218,gA:[20.96,40,22.29,21.2,22.37],gD:[17.27,40,-22.29,19.82,-26.37],l0:1.9,l1:1.6,lb:.396,hl:16.479,hw:9.048,be:.472,kb:.012,hb:15.872};function qy(n){let t=n.ys-n.sd,e=(h,d)=>[h[3]+(h[0]-h[3])*d/40,h[4]+(h[2]-h[4])*d/40],i=e(n.gA,t),s=e(n.gD,t),r=n.l0/2,a=Math.cos(n.inc),o=Math.sin(n.inc),l=s[1]-r+n.d/2,c=(97-t-n.d/2*o)/a,u=s[0]+r+n.bwx;return{s:ps({xf:i[0]+r+n.sco,xb:s[0]+r+n.sco,zf:i[1]+r+n.scf,zb:l+n.d/2-.3-.85*n.kb*u*u,y:n.ys,d:n.sd,cr:n.scr,nf:n.snf,nb:n.snb,r:n.sr,seg:96}),b:(()=>{let h=Cl({wb:2*(s[0]+r+n.bwx),wt:n.wt,hp:c,d:n.d,R:n.R,R2:n.R2,inc:n.inc,y0:t,z0:l,cr:n.bcr,nt:n.bnt,nb:n.bnb2,e:n.be,seg:140}),d=h.attributes.position;for(let f=0;f<d.count;f++){let m=Math.max(0,d.getY(f)-t),M=d.getX(f);d.setZ(f,d.getZ(f)+n.lb*Math.exp(-Math.pow((m-n.hl)/n.hw,2))+n.kb*(M*M-u*u)*Math.exp(-m/n.hb))}return h.computeVertexNormals(),h})()}}Ln.Game=(n,t)=>{let e=Yy,i="Game v2",s=Ut[i]||(Ut[i]=qy(e));t.mesh(s.s,I.zSed),t.mesh(s.b,I.zSed);let r=e.ys-e.sd+.4,a=(o,l)=>[l*(o[3]+(o[0]-o[3])*r/40),r,o[4]+(o[2]-o[4])*r/40];[e.gA,e.gD].forEach(o=>[-1,1].forEach(l=>ye(n,a(o,l),[l*o[3],0,o[4]],e.l0,e.l1,I.zBase)))};var Zy={ys:48.324,ts:3.926,t:2.843,rf:3,rb:2.011,rt:1.403,rec:.34,fl:1.636,flp:.8,cr:.4,zc:3,xf:22.757,xb:23.941,zf:22.046,zb:-22.368,nf:6.211,nb:7.981,HB:37.176,hx:.163,hp:11.505,zw:-19.833,Lw:.926,pw:1.5,cv:.013,kc:0,kh:10,tp:.007,tq:1,gn:1.506,fA:[24.07,19.17,23.79,14.56],fD:[23.96,-26.77],br:[24.12,65.83,-6.68],rr:1.1};function Jy(n){let t=n.HB,e=n.zw;return un({pl:{xf:n.xf,xb:n.xb,zf:n.zf,zb:n.zb,nf:n.nf,nb:n.nb},ys:n.ys,ts:n.ts,t:n.t,rf:n.rf,rb:n.rb,rec:n.rec,fl:n.fl,flp:n.flp,cr:n.cr,zc:n.zc,rt:n.rt,nt:180,mi:10,mo:8,h:(i,s)=>t*(1-n.hx*Math.pow(Math.min(1.2,Math.abs(i)/n.xb),n.hp))*Math.pow(Zt((e-s)/n.Lw),n.pw),post:i=>{let s=i.y-n.ys;if(s>0){let r=Math.min(1.1,s/t);i.z-=n.cv*t*r*r,i.z+=n.kc*i.x*i.x*Zt(s/n.kh),i.x*=1-n.tp*Math.pow(r,n.tq)}},gonfio:(i,s,r)=>{let a=(s+n.ts)/Math.max(1,r+n.ts);return a<=0||a>=1||r<1?0:n.gn*Math.pow(Math.sin(Math.PI*a),.7)*Zt(r/12)}})}Ln["Fluid A"]=(n,t)=>{let e=Zy,i="Fluid A v2",s=Ut[i]||(Ut[i]=Jy(e));if(t.mesh(s,I.zSed),s.zBr==null){let E=s.attributes.position,S=1e9;for(let y=0;y<E.count;y++)Math.abs(E.getY(y)-e.br[1])<4&&Math.abs(E.getX(y))<8&&(S=Math.min(S,E.getZ(y)));s.zBr=S<1e8?S:-22}let r=e.rr,a=E=>{for(let S=0;S<E.length-1;S++)Ae(n,E[S],E[S+1],r,I.zBase,!0);E.forEach(S=>{let y=new Ft(Ut["Fluid nodo"]||(Ut["Fluid nodo"]=new ns(r/2,10,8)),I.zBase);y.position.set(...S),n.add(y)})},o=e.ys-e.ts+.6,l=r/2,[c,u,h,d]=e.fA,[f,m]=e.fD,[M,g,p]=e.br,v=s.zBr,b=E=>[E*(c+(h-c)*o/40),o,u+(d-u)*o/40],x=E=>[E*(f+(M-f)*o/g),o,m+(p-m)*o/g];[-1,1].forEach(E=>{a([b(E),[E*c,l,u],[E*f,l,m],[E*M,g,p],[E*M,g,v-1.4]])}),a([[-M,g,v-1.4],[M,g,v-1.4]]),Ae(n,b(-1),b(1),r,I.zBase,!0),Ae(n,x(-1),x(1),r,I.zBase,!0)};var Ky={ys:44.178,sd:3.697,sxf:23.768,sxb:21.317,szf:21.868,szb:-25.492,snf:6,snb:3.49,scr:.7,se:4.5,sr:3.175,wb:56.758,wt:56.878,hp:23.172,d:5.8,R:24.024,bcr:.7,be:.98,gA:[19.89,40,17.36,21.13,19.95],gD:[19.99,40,-17.36,22.9,-24.49],l0:1.9,l1:1.7,ux:14.333,yb:30,rr:1.6,ut:4,rc:5,ri:2,ui:.224,ka:1.849,rtf:.547,rb2:7.097,sm:2.266};function $y(n){let t=n.ys-n.sd-n.rr/2-.1,i=Xi({xf:n.sxf-n.ri,xb:n.sxb-n.ri,zf:n.szf-n.ri,zb:n.szb+n.ri,nf:n.snf,nb:n.snb},56).filter(g=>g[1]<0).reduce((g,p)=>Math.abs(p[0]-n.ux)<Math.abs(g[0]-n.ux)?p:g)[1],s=Math.tan(n.ui),r=g=>i-(g-t)*s,a=n.ui,o=Math.cos(a),l=Math.sin(a),c=77-n.hp*o-n.d/2*l,u=r(c)+n.rr/2+.2+n.d/2-n.ux*n.ux/(2*n.R),h=n.be,d=n.hp,f=n.rtf*d,m=n.rb2,M=un({pl:{xf:n.wb/2,xb:n.wt/2,zf:0,zb:-d,nf:14,nb:14},ys:n.d/2,ts:n.d,t:n.d*h,rb:n.d*h/2,rf:1,h:()=>0,cr:n.bcr,nt:220,post:g=>{let p=g.x,v=-g.z,b=g.y,x=Math.max(0,Math.min(d,v)),E=(n.wb+(n.wt-n.wb)*x/d)/2,S=E;x>d-f?S=E-f+Math.sqrt(Math.max(.03*f*f,f*f-Math.pow(x-(d-f),2))):x<m&&(S=E-m+Math.sqrt(Math.max(.03*m*m,m*m-Math.pow(m-x,2)))),p*=S/E;let y=Math.min(1,Math.abs(p)/E);v-=n.ka*y*y*Math.max(0,v)/d,v-=n.sm*y*y*Math.max(0,1-v/d),b+=p*p/(2*n.R),g.set(p,c+v*o+b*l,u+b*o-v*l)}});return{s:ps({xf:n.sxf,xb:n.sxb,zf:n.szf,zb:n.szb,y:n.ys,d:n.sd,nf:n.snf,nb:n.snb,cr:n.scr,e:n.se,r:n.sr,seg:120}),b:M,y0:c,zb:i,yt:t,rod:r}}Ln.Futura=(n,t)=>{let e=Ky,i="Futura v2",s=Ut[i]||(Ut[i]=$y(e));t.mesh(s.s,I.zSed),t.mesh(s.b,I.zSed);let r=e.ys-e.sd-e.rr/2-.1,a=(p,v,b)=>[b*(p[3]+(p[0]-p[3])*v/40),v,p[4]+(p[2]-p[4])*v/40],o=e.rc,l=p=>a(e.gA,r,p),c=p=>a(e.gD,r,p),u=p=>{for(let v=0;v<p.length-1;v++)Ae(n,p[v],p[v+1],e.rr,I.zBase,!0)},h=(p,v,b,x)=>{let E=[];for(let S=0;S<=x;S++){let y=S/x,_=1-y;E.push([0,1,2].map(R=>_*_*p[R]+2*_*y*v[R]+y*y*b[R]))}return E},d=e.ri,f=Xi({xf:e.sxf-d,xb:e.sxb-d,zf:e.szf-d,zb:e.szb+d,nf:e.snf,nb:e.snb},56).map(p=>[p[0],r,p[1]]);u([...f,f[0]]);let m=(p,v)=>f.reduce((b,x)=>Math.hypot(x[0]-p,x[2]-v)<Math.hypot(b[0]-p,b[2]-v)?x:b,f[0]);[e.gA,e.gD].forEach(p=>[-1,1].forEach(v=>{let b=a(p,r,v),x=a(p,r-o,v),E=m(b[0],b[2]);u([a(p,0,v),x,...h(x,[b[0],r,b[2]],E,5).slice(1)])}));let M=p=>f.filter(b=>b[2]<0).reduce((b,x)=>Math.abs(x[0]-p)<Math.abs(b[0]-p)?x:b)[2],g=77-e.ut;[-1,1].forEach(p=>{let v=[p*e.ux,s.yt,s.zb];Ae(n,v,[p*e.ux,g,s.rod(g)],e.rr,I.zBase,!0),Ae(n,v,a(e.gD,e.yb,p),e.rr,I.zBase,!0)})};function Gh(n,t,e){let i=e,s=Ty[e]||null;s&&(e=s[0]);let r=Ln[i]||Ln[e];if(!r)return Gh(n,t,"Duke A");let a=new rn;a.position.set(t.x,0,t.z),a.rotation.y=Math.atan2(t.dx,t.dz),n.add(a),rr.push(a),r(a,{mesh:(l,c)=>{let u=new Ft(l,c);return u.castShadow=!0,u.receiveShadow=!0,a.add(u),u},al:s,box:(l,c,u,h,d,f,m,M)=>{let g=c-l,p=h-u,v=f-d,b=new Ft(new hs(g,p,v,2,Math.max(.1,Math.min(m,g/2-.05,p/2-.05,v/2-.05))),M);return b.position.set(l+g/2,u+p/2,d+v/2),b.castShadow=!0,a.add(b),b}})}function jy(n,t){let s=new ha({antialias:!0,preserveDrawingBuffer:!0});s.setSize(420,300),s.setClearColor("#f3efe9"),s.shadowMap.enabled=!0;let r=new Ii,a=new rn;r.add(a),r.add(new Vs("#ffffff","#c9c2b8",1.1));let o=new is("#ffffff",1.6);o.position.set(120,300,200),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-200,right:200,top:200,bottom:-200,near:10,far:900}),r.add(o);let l=new Ft(new pi(2e3,2e3),new Gr({opacity:.18}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,r.add(l);let c=sr.length,u=rr.length,h,d,f;n==="tav"?(Af(a,{m:t.m,tipo:t.tipo,bt:t.bt,forma:t.forma,a:t.a,b:t.b,c:0,z0:-t.b/2,z1:t.b/2}),h=[0,38,0],d=Math.hypot(t.a,t.b)*1.22+75,f=t.dir||[.55,.5,.67]):(Gh(a,{x:0,z:0,dx:0,dz:1},t.m),h=[0,45,0],d=175,f=t.dir||[.6,.32,.73]),sr.length=c,rr.length=u;let m=new $e(30,420/300,1,3e3),M=new N(...f).normalize();m.position.set(h[0]+M.x*d,h[1]+M.y*d,h[2]+M.z*d),m.lookAt(...h),s.render(r,m);let g=s.domElement.toDataURL("image/jpeg",.86);return s.dispose(),g}function Qy(n,t){t&&(Af(n,t),(t.chairs||[]).forEach(e=>Gh(n,e,t.sm||"Duke A")))}function tM(){let n=(xh[zh]||xh[1])[1]();sr.forEach(e=>{e.material=n}),I.zPiano=n;let t=mf[Hh]||mf[0];I.zBase.color.set(t[1]),I.zBase.metalness=t[2],I.zBase.roughness=t[2]>.5?.32:.5,I.zSed.color.set(yh[kh]||yh[0]),I.zRete&&(I.zRete.color.copy(I.zBase.color),I.zRete.metalness=I.zBase.metalness),I.zBaseA&&(I.zBaseA.color.copy(I.zBase.color),I.zBaseA.metalness=I.zBase.metalness,I.zBaseA.roughness=I.zBase.roughness)}function eM(n){let t=new rn,e=n.lv||{},i=35,s=30,r=168,a=0;if(n.mods.forEach(h=>{let d=h.w;h.t==="colonna_giorno"?(yi="c",ut(t,d,204,i,I.ante,a,0,0),Fe(t,a+Et,Et,d-2*Et,204-2*Et,i,"hand"),yi="b"):h.t==="base_sospesa"&&(ut(t,d,36,i,I.ante,a,s,0),Fe(t,a+Et,s+Et,d-2*Et,36-2*Et,i,"top")),a+=d}),e.pan&&ut(t,e.pan.s1-e.pan.s0,e.pan.y1-66,1.8,I.boi,e.pan.s0,66,0),yi="p",(e.pens||[]).forEach(h=>{ut(t,h.w,36,i,I.ante,h.s,r,0),Fe(t,h.s+Et,r+Et,h.w-2*Et,36-2*Et,i,"bot")}),yi="b",e.tv){let h=e.tv.s1-e.tv.s0,d=e.pan?1.8:0;ut(t,h,70,3.5,I.nera,e.tv.s0,85,d+1.5),ut(t,h-2,68,.3,I.vetroNero,e.tv.s0+1,86,d+5)}if((n.fins||[]).forEach(h=>wf(t,h)),yy(t,e),e.pouf){let h=e.pouf,d=h.x1-h.x0,f=h.z1-h.z0;if(h.round){let m=new Ft(new Pe(d/2,d/2,h.h-3,40),I.divano);ei(m.geometry,(h.x0+h.x1)/2,h.h/2,(h.z0+h.z1)/2),m.position.set((h.x0+h.x1)/2,3+(h.h-3)/2,(h.z0+h.z1)/2),m.castShadow=!0,t.add(m),Si.push(m)}else Oe(t,h.x0,h.x1,3,h.h,h.z0,h.z1,5);ut(t,Math.max(1,d*.6),3,Math.max(1,f*.6),I.divanoP,h.x0+d*.2,0,h.z0+f*.2,!0)}Qy(t,e.table);let o=new N(...n.u),l=new N(...n.n),c=new N(0,1,0),u=new me().makeBasis(o,c,l);return t.quaternion.setFromRotationMatrix(u),t.position.set(...n.O),t}function nM(n,t){let e=new rn,i=n.kind==="wall",s=!i,r=0,a=null,o=[];n.mods.forEach((E,S)=>{if(/^colonna_/.test(E.t)||E.alto)a!==null&&(o.push([a,r]),a=null),yi="c",uy(e,E,r),yi="b";else if(E.t==="spazio")a!==null&&(o.push([a,r]),a=null);else{a===null&&(a=r),ff(e,E,r,S===0,s);let _=n.mods[S+1],R=n.mods[S-1],A=L=>L&&L.t==="lavastoviglie",C=s?A(_)?1:A(R)?-1:0:0;(E.t==="piano_cottura"||E.t==="forno_sotto")&&my(e,r,E.w,C),E.t==="lavello"&&gy(e,r,E.w,C,s&&E.w>=90),!t.v&&i&&(E.t==="cassettiera"||E.t==="base")&&E.w>=45&&(Bh(e,r+E.w/2),t.v=!0)}r+=E.w}),a!==null&&o.push([a,r]);let l=i?"":n.snack===!0?"sovra":n.snack||"",c=l==="sovra",u=c||l==="basso"||l==="tondo",h=!i&&(n.back||[]).length>0;if(h){let E=new rn;E.rotation.y=Math.PI,E.position.set(r,0,-2),E.scale.z=35/Se,e.add(E);let S=0;n.back.forEach(y=>{ff(E,y,S,!1,!1),S+=y.w})}let d=i?0:h?-40:u?-4:-30,f=i?62:62-d;o.forEach(([E,S])=>ut(e,S-E,Be.top,f,I.top,E,gh,d)),i||(ut(e,2,Be.b+hn+Be.top,f,I.ante,-2,0,d),ut(e,2,Be.b+hn+Be.top,f,I.ante,r,0,d));let m=Math.max(2,Math.min(4,Math.floor(r/60)));if(l==="filo"||c)for(let E=0;E<m;E++)bl(e,r*(E+.5)/m,c?-62:-52,0,64);if(l==="basso"){ut(e,r,4,60,I.tav,0,71,-64),[[r*.12,-58],[r*.88,-58]].forEach(([S,y])=>{let _=new Ft(new Pe(4,4,71,20),I.mani);_.position.set(S,71/2,y),_.castShadow=!0,e.add(_)});for(let S=0;S<m;S++)bl(e,r*(S+.5)/m,-92,0,46)}if(l==="tondo"){let E=n.tEnd==="s"?-1:1,S=E>0?r+8:-8,y=d-9,_=62,R=new Ft(new Pe(_,_,4,72),I.tav);ei(R.geometry,S,Ee+2,y,!0),Ll.push(R),R.position.set(S,Ee+2,y),R.castShadow=!0,R.receiveShadow=!0,e.add(R),ut(e,4,Ee,46,I.ante,S+E*30-(E<0?4:0),0,y-23),bl(e,S+E*(_+14),y,-E*Math.PI/2,64),bl(e,S-E*6,y-_-14,0,64)}if(c){let E=Ee+18;ut(e,r+4,E,4,I.ante,-2,0,-8),ut(e,r+4,4,34,I.top,-2,E,-38)}if((n.pens||[]).forEach(E=>fy(e,E,n.L)),i){let E=[],S=null,y=0;n.mods.forEach(_=>{let R=!/^colonna_|^spazio$/.test(_.t)&&!_.alto;R&&S===null&&(S=y),!R&&S!==null&&(E.push([S,y]),S=null),y+=_.w}),S!==null&&E.push([S,y]),(n.pens||[]).some(_=>_.t==="retro")||E.forEach(([_,R])=>ut(e,R-_,Oh-Ee,1,I.piastrelle,_,Ee,0)),(n.fins||[]).forEach(_=>wf(e,_))}let M=new N(...n.u),g=new N(...n.n),p=new N(0,1,0),v=new N().crossVectors(M,p).dot(g)<0,b=new N(...n.O);v&&(b.add(M.clone().multiplyScalar(n.L)),M.negate(),e.children.forEach(E=>{E.position.x=n.L-E.position.x,E.isGroup&&(E.rotation.y=-E.rotation.y,E.scale.x=-E.scale.x)}));let x=new me().makeBasis(M,p,g);return e.quaternion.setFromRotationMatrix(x),e.position.copy(b),e}function iM(n){El=n,Tn=new ha({antialias:!0}),Tn.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),Tn.shadowMap.enabled=!0,Tn.shadowMap.type=Ro,Tn.toneMapping=jr,Tn.toneMappingExposure=1.05,Tn.outputColorSpace=Xe,n.appendChild(Tn.domElement),Qn=new Ii,Qn.background=new qt("#f3efe9");let t=new $s(Tn);Qn.environment=t.fromScene(new Sl,.04).texture,Qn.environmentIntensity=.55,fs=new $e(38,1,5,6e3),ti=new vl(fs,Tn.domElement),ti.enableDamping=!0,ti.dampingFactor=.08,ti.maxPolarAngle=Math.PI*.49,ti.minPolarAngle=Math.PI*.12,Qn.add(new Vs("#fffaf2","#a89a88",.45)),Gn=new is("#fff1dc",2.7),Gn.castShadow=!0,Gn.shadow.mapSize.set(2048,2048),Gn.shadow.bias=-4e-4,Gn.shadow.normalBias=.6,Qn.add(Gn,Gn.target);let e=new is("#e8efff",.35);e.position.set(900,300,700),Qn.add(e),I.vetro=new bn({color:"#cfd8d6",roughness:.1,transmission:.2,transparent:!0,opacity:.55}),I.vasca=new zt({color:"#7d8186",metalness:1,roughness:.35}),I.cielo=new zt({color:"#dfeef5",emissive:"#cfe6f2",emissiveIntensity:.6,roughness:.2}),I.telaio=new zt({color:"#f6f4f0",roughness:.5}),new ResizeObserver(bf).observe(n),bf(),Tn.setAnimationLoop(()=>{n.offsetParent&&(ti.update(),Tn.render(Qn,fs))}),Fh=!0}var In=null;function bf(){if(!El)return;let n=El.clientWidth,t=El.clientHeight;!n||!t||(Tn.setSize(n,t),fs.aspect=n/t,fs.updateProjectionMatrix(),In&&Pl())}function Pl(){let n=Math.max(1,1.45/fs.aspect);fs.position.copy(In.target).add(In.dir.clone().multiplyScalar(In.dist*n)),ti.target.copy(In.target),ti.minDistance=In.dist*.35,ti.maxDistance=In.dist*2.2*n,ti.update()}function sM(n){if(!Fh)return;jn&&(Qn.remove(jn),jn.traverse(h=>{h.geometry&&h.geometry.dispose()})),Nh=[],Uh=[],Th=[],wh=[],Ll=[],Si=[],sr=[],rr=[],Ef=n.runs.some(h=>h.style||h.kind==="living"),n.fin&&(Eh=n.fin.ante||0,Al=n.fin.top||0,Ah=n.fin.man||0,_a=n.fin.two||0,Ph=n.fin.ante2!=null?n.fin.ante2:2,Ih=n.fin.ss!=null?n.fin.ss:2,Lh=n.fin.sd!=null?n.fin.sd:1,Dh=n.fin.boi!=null?n.fin.boi:2,xa=n.fin.tav||0,Ch=n.fin.sof!=null?n.fin.sof:2,Rl=n.fin.soc||0,zh=n.fin.tp!=null?n.fin.tp:1,Hh=n.fin.tb||0,kh=n.fin.sc||0),Be={b:n.h.b||72,c:n.h.c||216,p:n.h.p||72,top:4},gh=hn+Be.b,Ee=gh+Be.top,vi=hn+Be.c,Oh=vi-Be.p,jn=new rn,Qn.add(jn);let t={v:!1};n.runs.forEach(h=>jn.add(h.kind==="living"||h.kind==="dining"?eM(h):nM(h,t)));let e=new fn().setFromObject(jn),i=e.getCenter(new N),s=e.getSize(new N);(n.walls||[]).forEach(h=>{let d=new N(...h[0]),f=new N(...h[1]),m=d.distanceTo(f);if(m<1)return;let M=new Ft(new pi(m,270),I.muro);M.receiveShadow=!0;let g=d.clone().add(f).multiplyScalar(.5);M.position.set(g.x,135,g.z);let p=f.clone().sub(d).normalize();M.rotation.y=Math.atan2(-p.z,p.x);let v=new N(-p.z,0,p.x);v.dot(i.clone().sub(g))<0&&(M.rotation.y+=Math.PI),M.position.add(v.multiplyScalar(v.dot(i.clone().sub(g))<0?.2:-.2)),jn.add(M)});let r=new Ft(new pi(3e3,3e3),I.pavimento);r.rotation.x=-Math.PI/2,r.position.set(i.x,0,i.z),r.receiveShadow=!0,jn.add(r);let a=Math.max(s.x,s.z,200);Gn.position.set(i.x-a*.35,520,i.z+a*.9),Gn.target.position.set(i.x,60,i.z),Object.assign(Gn.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:50,far:3e3}),Gn.shadow.camera.updateProjectionMatrix();let o=new N;n.runs.forEach(h=>{h.kind==="wall"&&o.add(new N(h.n[0],0,h.n[2]))}),o.lengthSq()<.01&&o.set(0,0,1),o.normalize();let l=n.runs.length&&n.runs.every(h=>h.kind==="living");l&&o.set(.95,0,.75).normalize();let c=n.runs.filter(h=>h.kind==="wall").length,u=new N(o.z,0,-o.x);c===1&&o.add(u.multiplyScalar(-.3)),o.y=l?.26:c>=3?.62:.42,o.normalize(),In={target:new N(i.x,95,i.z),dir:o,dist:Math.max(s.x,s.z*.9,260)*1.55},Pl(),Lf(),Df()}function Lf(){tM();let n=ds.ante[wl[Eh]](),t=_a?ds.ante[wl[Ph]]():n,e=ds.top[bh[Al]](),i=_a===1?"b":_a===2?"c":null;Nh.forEach(r=>{r.material=i&&r.userData.g===i?t:n}),I.sgS.color.set(ph[Ih]||ph[2]),I.sgD.color.set(mh[Lh]||mh[1]),rM(),Uh.forEach(r=>{r.material=e});let s=xa&&uf[xa]?uf[xa]():e;if(Ll.forEach(r=>{r.material=s}),Si.length){let r=_y();Si.forEach(a=>{a.material=r})}I.ante=n,I.top=e}function rM(){let n=df[Dh]||df[2];Array.isArray(n)?(I.boi.map=ir(n[0],120),I.boi.color.set("#ffffff"),I.boi.roughness=.55):(I.boi.map=null,I.boi.color.set(n),I.boi.roughness=.55),I.boi.needsUpdate=!0}function Df(){let n=cy[Ah];n&&(I.mani.color.set(n.c),I.mani.metalness=n.m,I.mani.roughness=n.r),Th.forEach(t=>{t.visible=!!n}),wh.forEach(t=>{t.visible=!n})}function aM(n,t){n==="ante"?Eh=t:n==="man"?Ah=t:n==="two"?_a=t:n==="ante2"?Ph=t:n==="ss"?Ih=t:n==="sd"?Lh=t:n==="boi"?Dh=t:n==="tav"?xa=t:n==="sof"?(Ch=t,Rl=0):n==="soc"?Rl=t:n==="tp"?zh=t:n==="tb"?Hh=t:n==="sc"?kh=t:(n==="top"||n!=="tm"&&n!=="sm")&&(Al=t),Fh&&jn&&(Lf(),Df())}window.CH3D={init:iM,show:sM,setFin:aM,ante:wl,top:bh,_cam:n=>{In.dir=new N(...n).normalize(),Pl()},_look:(n,t,e)=>{In.target=new N(...n),In.dir=new N(...t).normalize(),In.dist=e,Pl()},_sedie:n=>rr.forEach(t=>{t.visible=n}),_trait:n=>_h[n]?"S"+(_h[n].hr?"H":"-"):Rh[n]||"",_prev:jy,_tavC:()=>{let n=new fn;sr.concat(rr).forEach(i=>n.expandByObject(i));let t=n.getCenter(new N),e=n.getSize(new N);return[t.x,t.y,t.z,e.x,e.y,e.z]},_sofaC:()=>{let n=new fn;Si.forEach(i=>n.expandByObject(i));let t=n.getCenter(new N),e=n.getSize(new N);return[t.x,t.y,t.z,e.x,e.y,e.z]}}});oM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
