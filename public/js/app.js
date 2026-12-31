var kp=Object.create;var Xa=Object.defineProperty;var Hp=Object.getOwnPropertyDescriptor;var zp=Object.getOwnPropertyNames;var Vp=Object.getPrototypeOf,Gp=Object.prototype.hasOwnProperty;var Wp=(n,e,t)=>e in n?Xa(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var wt=(n,e)=>()=>(n&&(e=n(n=0)),e);var su=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var Xp=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of zp(e))!Gp.call(n,s)&&s!==t&&Xa(n,s,{get:()=>e[s],enumerable:!(i=Hp(e,s))||i.enumerable});return n};var qp=(n,e,t)=>(t=n!=null?kp(Vp(n)):{},Xp(e||!n||!n.__esModule?Xa(t,"default",{value:n,enumerable:!0}):t,n));var qa=(n,e,t)=>Wp(n,typeof e!="symbol"?e+"":e,t);function Gn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function ch(n,e){return(n%e+e)%e}function Am(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Cm(n,e,t){return n!==e?(t-n)/(e-n):0}function vr(n,e,t){return(1-t)*n+t*e}function Rm(n,e,t,i){return vr(n,e,1-Math.exp(-t*i))}function Pm(n,e=1){return e-Math.abs(ch(n,e*2)-e)}function Im(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Lm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Dm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Um(n,e){return n+Math.random()*(e-n)}function Nm(n){return n*(.5-Math.random())}function Fm(n){n!==void 0&&(fu=n);let e=fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Om(n){return n*_r}function Bm(n){return n*Er}function km(n){return(n&n-1)===0&&n!==0}function Hm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function lt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Nd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gm(){let n=Oo("canvas");return n.style.display="block",n}function mr(n){n in pu||(pu[n]=!0,console.warn(n))}function Wm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Xm(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qm(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function As(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Ka(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ja(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hi.fromArray(n,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=e.dot(Hi),c=t.dot(Hi),h=i.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function ul(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function s0(n,e,t,i,s,r,o,a){let l;if(e.side===kt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ln,a),l===null)return null;fo.copy(a),fo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(fo);return c<t.near||c>t.far?null:{distance:c,point:fo.clone(),object:n}}function po(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,lo),n.getVertexPosition(l,co),n.getVertexPosition(c,ho);let h=s0(n,e,t,i,lo,co,ho,Iu);if(h){let u=new L;wi.getBarycoord(Iu,lo,co,ho,u),s&&(h.uv=wi.getInterpolatedAttribute(s,a,l,c,u,new se)),r&&(h.uv1=wi.getInterpolatedAttribute(r,a,l,c,u,new se)),o&&(h.normal=wi.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};wi.getNormal(lo,co,ho,d.normal),h.face=d,h.barycoord=u}return h}function Us(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function $t(n){let e={};for(let t=0;t<n.length;t++){let i=Us(n[t]);for(let s in i)e[s]=i[s]}return e}function r0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Od(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}function Bd(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function h0(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function X_(n,e,t,i,s,r,o){let a=new Oe(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function _(b){let x=!1,v=m(b);v===null?p(a,l):v&&v.isColor&&(p(v,1),x=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,x){let v=m(x);v&&(v.isCubeTexture||v.mapping===da)?(h===void 0&&(h=new Ie(new _n(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:Us(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gi.copy(x.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W_.makeRotationFromEuler(Gi)),h.material.toneMapped=je.getTransfer(v.colorSpace)!==rt,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ie(new di(2,2),new dt({name:"BackgroundMaterial",uniforms:Us(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=je.getTransfer(v.colorSpace)!==rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,x){b.getRGB(go,Od(n)),i.buffers.color.setClear(go.r,go.g,go.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:g}}function q_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,T,P,U,N){let O=!1,z=u(U,P,T);r!==z&&(r=z,c(r.object)),O=f(M,U,P,N),O&&m(M,U,P,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(M,T,P,U),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,T,P){let U=P.wireframe===!0,N=i[M.id];N===void 0&&(N={},i[M.id]=N);let O=N[T.id];O===void 0&&(O={},N[T.id]=O);let z=O[U];return z===void 0&&(z=d(l()),O[U]=z),z}function d(M){let T=[],P=[],U=[];for(let N=0;N<t;N++)T[N]=0,P[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:U,object:M,attributes:{},index:null}}function f(M,T,P,U){let N=r.attributes,O=T.attributes,z=0,ee=P.getAttributes();for(let k in ee)if(ee[k].location>=0){let re=N[k],de=O[k];if(de===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),re===void 0||re.attribute!==de||de&&re.data!==de.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function m(M,T,P,U){let N={},O=T.attributes,z=0,ee=P.getAttributes();for(let k in ee)if(ee[k].location>=0){let re=O[k];re===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(re=M.instanceColor));let de={};de.attribute=re,re&&re.data&&(de.data=re.data),N[k]=de,z++}r.attributes=N,r.attributesNum=z,r.index=U}function _(){let M=r.newAttributes;for(let T=0,P=M.length;T<P;T++)M[T]=0}function g(M){p(M,0)}function p(M,T){let P=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;P[M]=1,U[M]===0&&(n.enableVertexAttribArray(M),U[M]=1),N[M]!==T&&(n.vertexAttribDivisor(M,T),N[M]=T)}function b(){let M=r.newAttributes,T=r.enabledAttributes;for(let P=0,U=T.length;P<U;P++)T[P]!==M[P]&&(n.disableVertexAttribArray(P),T[P]=0)}function x(M,T,P,U,N,O,z){z===!0?n.vertexAttribIPointer(M,T,P,N,O):n.vertexAttribPointer(M,T,P,U,N,O)}function v(M,T,P,U){_();let N=U.attributes,O=P.getAttributes(),z=T.defaultAttributeValues;for(let ee in O){let k=O[ee];if(k.location>=0){let K=N[ee];if(K===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){let re=K.normalized,de=K.itemSize,Se=e.get(K);if(Se===void 0)continue;let Ae=Se.buffer,te=Se.type,B=Se.bytesPerElement,V=te===n.INT||te===n.UNSIGNED_INT||K.gpuType===nh;if(K.isInterleavedBufferAttribute){let F=K.data,q=F.stride,Z=K.offset;if(F.isInstancedInterleavedBuffer){for(let ne=0;ne<k.locationSize;ne++)p(k.location+ne,F.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ne=0;ne<k.locationSize;ne++)g(k.location+ne);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let ne=0;ne<k.locationSize;ne++)x(k.location+ne,de/k.locationSize,te,re,q*B,(Z+de/k.locationSize*ne)*B,V)}else{if(K.isInstancedBufferAttribute){for(let F=0;F<k.locationSize;F++)p(k.location+F,K.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let F=0;F<k.locationSize;F++)g(k.location+F);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let F=0;F<k.locationSize;F++)x(k.location+F,de/k.locationSize,te,re,de*B,de/k.locationSize*F*B,V)}}else if(z!==void 0){let re=z[ee];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(k.location,re);break;case 3:n.vertexAttrib3fv(k.location,re);break;case 4:n.vertexAttrib4fv(k.location,re);break;default:n.vertexAttrib1fv(k.location,re)}}}}b()}function C(){E();for(let M in i){let T=i[M];for(let P in T){let U=T[P];for(let N in U)h(U[N].object),delete U[N];delete T[P]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let T=i[M.id];for(let P in T){let U=T[P];for(let N in U)h(U[N].object),delete U[N];delete T[P]}delete i[M.id]}function w(M){for(let T in i){let P=i[T];if(P[M.id]===void 0)continue;let U=P[M.id];for(let N in U)h(U[N].object),delete U[N];delete P[M.id]}}function E(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function Y_(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Z_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Ln&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==li&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==zn&&!E)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:C,maxSamples:S}}function $_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Pn,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,x=b*4,v=p.clippingState||null;l.value=v,v=h(m,d,x,f);for(let C=0;C!==x;++C)v[C]=t[C];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function K_(n){let e=new WeakMap;function t(o,a){return a===Sr?o.mapping=Ps:a===Fl&&(o.mapping=Is),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sr||a===Fl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new gc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}function J_(n){let e=[],t=[],i=[],s=n,r=n-Es+1+Uu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Es?l=Uu[o-n+Es-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,b=new Float32Array(_*m*f),x=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let S=0;S<f;S++){let w=S%3*2/3-1,E=S>2?0:-1,y=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];b.set(y,_*m*S),x.set(d,g*m*S);let M=[S,S,S,S,S,S];v.set(M,p*m*S)}let C=new ct;C.setAttribute("position",new tt(b,_)),C.setAttribute("uv",new tt(x,g)),C.setAttribute("faceIndex",new tt(v,p)),e.push(C),s>Es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ou(n,e,t){let i=new zt(n,e,t);return i.texture.mapping=da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _o(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function j_(n,e,t){let i=new Float32Array(Yi),s=new L(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hh(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Bu(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function ku(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function hh(){return`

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
	`}function Q_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Sr||l===Fl,h=l===Ps||l===Is;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Fs(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Fs(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ev(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&mr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function tv(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let _=d.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)e.remove(_[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let _=f[m];for(let g=0,p=_.length;g<p;g++)e.update(_[g],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let x=0,v=b.length;x<v;x+=3){let C=b[x+0],S=b[x+1],w=b[x+2];d.push(C,S,S,w,w,C)}}else if(m!==void 0){let b=m.array;_=m.version;for(let x=0,v=b.length/3-1;x<v;x+=3){let C=x+0,S=x+1,w=x+2;d.push(C,S,S,w,w,C)}}else return;let g=new(Nd(d)?zo:Ho)(d,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function nv(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),t.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function u(d,f,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*_[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function iv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function sv(n,e,t){let i=new WeakMap,s=new ut;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let y=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],x=0;f===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*C*4*u),w=new ko(S,v,C,u);w.type=zn,w.needsUpdate=!0;let E=x*4;for(let M=0;M<u;M++){let T=g[M],P=p[M],U=b[M],N=v*C*4*M;for(let O=0;O<T.count;O++){let z=O*E;f===!0&&(s.fromBufferAttribute(T,O),S[N+z+0]=s.x,S[N+z+1]=s.y,S[N+z+2]=s.z,S[N+z+3]=0),m===!0&&(s.fromBufferAttribute(P,O),S[N+z+4]=s.x,S[N+z+5]=s.y,S[N+z+6]=s.z,S[N+z+7]=0),_===!0&&(s.fromBufferAttribute(U,O),S[N+z+8]=s.x,S[N+z+9]=s.y,S[N+z+10]=s.z,S[N+z+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new se(v,C)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function rv(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function Vs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=zu[s];if(r===void 0&&(r=new Float32Array(s),zu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pa(n,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ov(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function hv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Xu.set(i),n.uniformMatrix2fv(this.addr,!1,Xu),Ut(t,i)}}function uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Wu.set(i),n.uniformMatrix3fv(this.addr,!1,Wu),Ut(t,i)}}function dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Gu.set(i),n.uniformMatrix4fv(this.addr,!1,Gu),Ut(t,i)}}function fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function _v(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hu.compareFunction=Dd,r=Hu):r=kd,t.setTexture2D(e||r,s)}function Sv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||zd,s)}function bv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Vd,s)}function Ev(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Hd,s)}function Tv(n){switch(n){case 5126:return ov;case 35664:return av;case 35665:return lv;case 35666:return cv;case 35674:return hv;case 35675:return uv;case 35676:return dv;case 5124:case 35670:return fv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return _v;case 36294:return vv;case 36295:return yv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Ev}}function wv(n,e){n.uniform1fv(this.addr,e)}function Av(n,e){let t=Vs(e,this.size,2);n.uniform2fv(this.addr,t)}function Cv(n,e){let t=Vs(e,this.size,3);n.uniform3fv(this.addr,t)}function Rv(n,e){let t=Vs(e,this.size,4);n.uniform4fv(this.addr,t)}function Pv(n,e){let t=Vs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Iv(n,e){let t=Vs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Lv(n,e){let t=Vs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Dv(n,e){n.uniform1iv(this.addr,e)}function Uv(n,e){n.uniform2iv(this.addr,e)}function Nv(n,e){n.uniform3iv(this.addr,e)}function Fv(n,e){n.uniform4iv(this.addr,e)}function Ov(n,e){n.uniform1uiv(this.addr,e)}function Bv(n,e){n.uniform2uiv(this.addr,e)}function kv(n,e){n.uniform3uiv(this.addr,e)}function Hv(n,e){n.uniform4uiv(this.addr,e)}function zv(n,e,t){let i=this.cache,s=e.length,r=pa(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||kd,r[o])}function Vv(n,e,t){let i=this.cache,s=e.length,r=pa(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zd,r[o])}function Gv(n,e,t){let i=this.cache,s=e.length,r=pa(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Vd,r[o])}function Wv(n,e,t){let i=this.cache,s=e.length,r=pa(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hd,r[o])}function Xv(n){switch(n){case 5126:return wv;case 35664:return Av;case 35665:return Cv;case 35666:return Rv;case 35674:return Pv;case 35675:return Iv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Uv;case 35668:case 35672:return Nv;case 35669:case 35673:return Fv;case 5125:return Ov;case 36294:return Bv;case 36295:return kv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Wv}}function qu(n,e){n.seq.push(e),n.map[e.id]=e}function qv(n,e,t){let i=n.name,s=i.length;for(Ml.lastIndex=0;;){let r=Ml.exec(i),o=Ml.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qu(t,c===void 0?new _c(a,n,e):new vc(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new yc(a),qu(t,u)),t=u}}}function Yu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function $v(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Kv(n){je._getMatrix(Zu,je.workingColorSpace,n);let e=`mat3( ${Zu.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(n)){case fa:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $u(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+$v(n.getShaderSource(e),o)}else return s}function Jv(n,e){let t=Kv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jv(n,e){let t;switch(e){case jc:t="Linear";break;case Qc:t="Reinhard";break;case eh:t="Cineon";break;case Or:t="ACESFilmic";break;case Br:t="AgX";break;case th:t="Neutral";break;case mm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Qv(){je.getLuminanceCoefficients(vo);let n=vo.x.toFixed(4),e=vo.y.toFixed(4),t=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ey(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function ty(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ny(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function gr(n){return n!==""}function Ku(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ju(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Mc(n){return n.replace(iy,ry)}function ry(n,e){let t=Je[e];if(t===void 0){let i=sy.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Mc(t)}function ju(n){return n.replace(oy,ay)}function ay(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ly(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Md?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Jc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function cy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ps:case Is:e="ENVMAP_TYPE_CUBE";break;case da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Is:e="ENVMAP_MODE_REFRACTION";break}return e}function uy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xd:e="ENVMAP_BLENDING_MULTIPLY";break;case fm:e="ENVMAP_BLENDING_MIX";break;case pm:e="ENVMAP_BLENDING_ADD";break}return e}function dy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function fy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ly(t),c=cy(t),h=hy(t),u=uy(t),d=dy(t),f=ey(t),m=ty(r),_=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(gr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(gr).join(`
`),p.length>0&&(p+=`
`)):(g=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),p=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ci?jv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Jv("linearToOutputTexel",t.outputColorSpace),Qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gr).join(`
`)),o=Mc(o),o=Ku(o,t),o=Ju(o,t),a=Mc(a),a=Ku(a,t),a=Ju(a,t),o=ju(o),a=ju(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+g+o,v=b+p+a,C=Yu(s,s.VERTEX_SHADER,x),S=Yu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,C),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(T){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(C).trim(),N=s.getShaderInfoLog(S).trim(),O=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,S);else{let ee=$u(s,C,"vertex"),k=$u(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+ee+`
`+k)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||N==="")&&(z=!1);z&&(T.diagnostics={runnable:O,programLog:P,vertexShader:{log:U,prefix:g},fragmentShader:{log:N,prefix:p}})}s.deleteShader(C),s.deleteShader(S),E=new Cs(s,_),y=ny(s,_)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Yv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=S,this}function my(n,e,t,i,s,r,o){let a=new Tr,l=new xc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,M,T,P,U){let N=P.fog,O=U.geometry,z=y.isMeshStandardMaterial?P.environment:null,ee=(y.isMeshStandardMaterial?t:e).get(y.envMap||z),k=ee&&ee.mapping===da?ee.image.height:null,K=m[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let re=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,de=re!==void 0?re.length:0,Se=0;O.morphAttributes.position!==void 0&&(Se=1),O.morphAttributes.normal!==void 0&&(Se=2),O.morphAttributes.color!==void 0&&(Se=3);let Ae,te,B,V;if(K){let at=Hn[K];Ae=at.vertexShader,te=at.fragmentShader}else Ae=y.vertexShader,te=y.fragmentShader,l.update(y),B=l.getVertexShaderID(y),V=l.getFragmentShaderID(y);let F=n.getRenderTarget(),q=n.state.buffers.depth.getReversed(),Z=U.isInstancedMesh===!0,ne=U.isBatchedMesh===!0,ge=!!y.map,X=!!y.matcap,ie=!!ee,D=!!y.aoMap,ue=!!y.lightMap,ce=!!y.bumpMap,ye=!!y.normalMap,_e=!!y.displacementMap,ke=!!y.emissiveMap,Ee=!!y.metalnessMap,I=!!y.roughnessMap,A=y.anisotropy>0,$=y.clearcoat>0,oe=y.dispersion>0,pe=y.iridescence>0,ae=y.sheen>0,De=y.transmission>0,Me=A&&!!y.anisotropyMap,Re=$&&!!y.clearcoatMap,$e=$&&!!y.clearcoatNormalMap,me=$&&!!y.clearcoatRoughnessMap,Le=pe&&!!y.iridescenceMap,ze=pe&&!!y.iridescenceThicknessMap,J=ae&&!!y.sheenColorMap,le=ae&&!!y.sheenRoughnessMap,Pe=!!y.specularMap,Te=!!y.specularColorMap,Ve=!!y.specularIntensityMap,H=De&&!!y.transmissionMap,fe=De&&!!y.thicknessMap,Y=!!y.gradientMap,he=!!y.alphaMap,be=y.alphaTest>0,we=!!y.alphaHash,qe=!!y.extensions,bt=Ci;y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(bt=n.toneMapping);let Gt={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:Ae,fragmentShader:te,defines:y.defines,customVertexShaderID:B,customFragmentShaderID:V,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ne,batchingColor:ne&&U._colorsTexture!==null,instancing:Z,instancingColor:Z&&U.instanceColor!==null,instancingMorph:Z&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:F===null?n.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:zs,alphaToCoverage:!!y.alphaToCoverage,map:ge,matcap:X,envMap:ie,envMapMode:ie&&ee.mapping,envMapCubeUVHeight:k,aoMap:D,lightMap:ue,bumpMap:ce,normalMap:ye,displacementMap:d&&_e,emissiveMap:ke,normalMapObjectSpace:ye&&y.normalMapType===ym,normalMapTangentSpace:ye&&y.normalMapType===Ld,metalnessMap:Ee,roughnessMap:I,anisotropy:A,anisotropyMap:Me,clearcoat:$,clearcoatMap:Re,clearcoatNormalMap:$e,clearcoatRoughnessMap:me,dispersion:oe,iridescence:pe,iridescenceMap:Le,iridescenceThicknessMap:ze,sheen:ae,sheenColorMap:J,sheenRoughnessMap:le,specularMap:Pe,specularColorMap:Te,specularIntensityMap:Ve,transmission:De,transmissionMap:H,thicknessMap:fe,gradientMap:Y,opaque:y.transparent===!1&&y.blending===Ai&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:be,alphaHash:we,combine:y.combine,mapUv:ge&&_(y.map.channel),aoMapUv:D&&_(y.aoMap.channel),lightMapUv:ue&&_(y.lightMap.channel),bumpMapUv:ce&&_(y.bumpMap.channel),normalMapUv:ye&&_(y.normalMap.channel),displacementMapUv:_e&&_(y.displacementMap.channel),emissiveMapUv:ke&&_(y.emissiveMap.channel),metalnessMapUv:Ee&&_(y.metalnessMap.channel),roughnessMapUv:I&&_(y.roughnessMap.channel),anisotropyMapUv:Me&&_(y.anisotropyMap.channel),clearcoatMapUv:Re&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:$e&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:J&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:le&&_(y.sheenRoughnessMap.channel),specularMapUv:Pe&&_(y.specularMap.channel),specularColorMapUv:Te&&_(y.specularColorMap.channel),specularIntensityMapUv:Ve&&_(y.specularIntensityMap.channel),transmissionMapUv:H&&_(y.transmissionMap.channel),thicknessMapUv:fe&&_(y.thicknessMap.channel),alphaMapUv:he&&_(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ye||A),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(ge||he),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:q,skinning:U.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Se,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:ge&&y.map.isVideoTexture===!0&&je.getTransfer(y.map.colorSpace)===rt,decodeVideoTextureEmissive:ke&&y.emissiveMap.isVideoTexture===!0&&je.getTransfer(y.emissiveMap.colorSpace)===rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===mn,flipSided:y.side===kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:qe&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&y.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)M.push(T),M.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(b(M,y),x(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function b(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let M=m[y.type],T;if(M){let P=Hn[M];T=Ui.clone(P.uniforms)}else T=y.uniforms;return T}function C(y,M){let T;for(let P=0,U=h.length;P<U;P++){let N=h[P];if(N.cacheKey===M){T=N,++T.usedTimes;break}}return T===void 0&&(T=new fy(n,M,y,r),h.push(T)),T}function S(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function w(y){l.remove(y)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:E}}function gy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function _y(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ed(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function td(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,m,_,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function a(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||_y),i.length>1&&i.sort(d||ed),s.length>1&&s.sort(d||ed)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function vy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new td,n.set(i,[o])):s>=r.length?(o=new td,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function yy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Oe};break;case"SpotLight":t={position:new L,direction:new L,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function My(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Sy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function by(n){let e=new yy,t=My(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new et,o=new et;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,b=0,x=0,v=0,C=0,S=0,w=0;c.sort(Sy);for(let y=0,M=c.length;y<M;y++){let T=c[y],P=T.color,U=T.intensity,N=T.distance,O=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=P.r*U,u+=P.g*U,d+=P.b*U;else if(T.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(T.sh.coefficients[z],U);w++}else if(T.isDirectionalLight){let z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ee=T.shadow,k=t.get(T);k.shadowIntensity=ee.intensity,k.shadowBias=ee.bias,k.shadowNormalBias=ee.normalBias,k.shadowRadius=ee.radius,k.shadowMapSize=ee.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=T.shadow.matrix,b++}i.directional[f]=z,f++}else if(T.isSpotLight){let z=e.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(P).multiplyScalar(U),z.distance=N,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,i.spot[_]=z;let ee=T.shadow;if(T.map&&(i.spotLightMap[C]=T.map,C++,ee.updateMatrices(T),T.castShadow&&S++),i.spotLightMatrix[_]=ee.matrix,T.castShadow){let k=t.get(T);k.shadowIntensity=ee.intensity,k.shadowBias=ee.bias,k.shadowNormalBias=ee.normalBias,k.shadowRadius=ee.radius,k.shadowMapSize=ee.mapSize,i.spotShadow[_]=k,i.spotShadowMap[_]=O,v++}_++}else if(T.isRectAreaLight){let z=e.get(T);z.color.copy(P).multiplyScalar(U),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),i.rectArea[g]=z,g++}else if(T.isPointLight){let z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){let ee=T.shadow,k=t.get(T);k.shadowIntensity=ee.intensity,k.shadowBias=ee.bias,k.shadowNormalBias=ee.normalBias,k.shadowRadius=ee.radius,k.shadowMapSize=ee.mapSize,k.shadowCameraNear=ee.camera.near,k.shadowCameraFar=ee.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=T.shadow.matrix,x++}i.point[m]=z,m++}else if(T.isHemisphereLight){let z=e.get(T);z.skyColor.copy(T.color).multiplyScalar(U),z.groundColor.copy(T.groundColor).multiplyScalar(U),i.hemi[p]=z,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let E=i.hash;(E.directionalLength!==f||E.pointLength!==m||E.spotLength!==_||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==b||E.numPointShadows!==x||E.numSpotShadows!==v||E.numSpotMaps!==C||E.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+C-S,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,E.directionalLength=f,E.pointLength=m,E.spotLength=_,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=b,E.numPointShadows=x,E.numSpotShadows=v,E.numSpotMaps=C,E.numLightProbes=w,i.version=xy++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let x=c[p];if(x.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(x.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function nd(n){let e=new by(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ey(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new nd(n),e.set(s,[a])):r>=o.length?(a=new nd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Ay(n,e,t){let i=new wr,s=new se,r=new se,o=new ut,a=new bc({depthPacking:vm}),l=new Ec,c={},h=t.maxTextureSize,u={[ln]:kt,[kt]:ln,[mn]:mn},d=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Ty,fragmentShader:wy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ie(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Md;let p=this.type;this.render=function(S,w,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let y=n.getRenderTarget(),M=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Vn),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=p!==ii&&this.type===ii,N=p===ii&&this.type!==ii;for(let O=0,z=S.length;O<z;O++){let ee=S[O],k=ee.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let K=k.getFrameExtents();if(s.multiply(K),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,k.mapSize.y=r.y)),k.map===null||U===!0||N===!0){let de=this.type!==ii?{minFilter:an,magFilter:an}:{};k.map!==null&&k.map.dispose(),k.map=new zt(s.x,s.y,de),k.map.texture.name=ee.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let re=k.getViewportCount();for(let de=0;de<re;de++){let Se=k.getViewport(de);o.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),P.viewport(o),k.updateMatrices(ee,de),i=k.getFrustum(),v(w,E,k.camera,ee,this.type)}k.isPointLightShadow!==!0&&this.type===ii&&b(k,E),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,M,T)};function b(S,w){let E=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new zt(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,E,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,E,f,_,null)}function x(S,w,E,y){let M=null,T=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)M=T;else if(M=E.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let P=M.uuid,U=w.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let O=N[U];O===void 0&&(O=M.clone(),N[U]=O,w.addEventListener("dispose",C)),M=O}if(M.visible=w.visible,M.wireframe=w.wireframe,y===ii?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=n.properties.get(M);P.light=E}return M}function v(S,w,E,y,M){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ii)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let U=e.update(S),N=S.material;if(Array.isArray(N)){let O=U.groups;for(let z=0,ee=O.length;z<ee;z++){let k=O[z],K=N[k.materialIndex];if(K&&K.visible){let re=x(S,K,y,M);S.onBeforeShadow(n,S,w,E,U,re,k),n.renderBufferDirect(E,null,U,re,S,k),S.onAfterShadow(n,S,w,E,U,re,k)}}}else if(N.visible){let O=x(S,N,y,M);S.onBeforeShadow(n,S,w,E,U,O,null),n.renderBufferDirect(E,null,U,O,S,null),S.onAfterShadow(n,S,w,E,U,O,null)}}let P=S.children;for(let U=0,N=P.length;U<N;U++)v(P[U],w,E,y,M)}function C(S){S.target.removeEventListener("dispose",C);for(let E in c){let y=c[E],M=S.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}function Ry(n,e){function t(){let H=!1,fe=new ut,Y=null,he=new ut(0,0,0,0);return{setMask:function(be){Y!==be&&!H&&(n.colorMask(be,be,be,be),Y=be)},setLocked:function(be){H=be},setClear:function(be,we,qe,bt,Gt){Gt===!0&&(be*=bt,we*=bt,qe*=bt),fe.set(be,we,qe,bt),he.equals(fe)===!1&&(n.clearColor(be,we,qe,bt),he.copy(fe))},reset:function(){H=!1,Y=null,he.set(-1,0,0,0)}}}function i(){let H=!1,fe=!1,Y=null,he=null,be=null;return{setReversed:function(we){if(fe!==we){let qe=e.get("EXT_clip_control");fe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let bt=be;be=null,this.setClear(bt)}fe=we},getReversed:function(){return fe},setTest:function(we){we?F(n.DEPTH_TEST):q(n.DEPTH_TEST)},setMask:function(we){Y!==we&&!H&&(n.depthMask(we),Y=we)},setFunc:function(we){if(fe&&(we=Cy[we]),he!==we){switch(we){case Rl:n.depthFunc(n.NEVER);break;case Pl:n.depthFunc(n.ALWAYS);break;case Il:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case Ll:n.depthFunc(n.EQUAL);break;case Dl:n.depthFunc(n.GEQUAL);break;case Ul:n.depthFunc(n.GREATER);break;case Nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=we}},setLocked:function(we){H=we},setClear:function(we){be!==we&&(fe&&(we=1-we),n.clearDepth(we),be=we)},reset:function(){H=!1,Y=null,he=null,be=null,fe=!1}}}function s(){let H=!1,fe=null,Y=null,he=null,be=null,we=null,qe=null,bt=null,Gt=null;return{setTest:function(at){H||(at?F(n.STENCIL_TEST):q(n.STENCIL_TEST))},setMask:function(at){fe!==at&&!H&&(n.stencilMask(at),fe=at)},setFunc:function(at,Tn,Kn){(Y!==at||he!==Tn||be!==Kn)&&(n.stencilFunc(at,Tn,Kn),Y=at,he=Tn,be=Kn)},setOp:function(at,Tn,Kn){(we!==at||qe!==Tn||bt!==Kn)&&(n.stencilOp(at,Tn,Kn),we=at,qe=Tn,bt=Kn)},setLocked:function(at){H=at},setClear:function(at){Gt!==at&&(n.clearStencil(at),Gt=at)},reset:function(){H=!1,fe=null,Y=null,he=null,be=null,we=null,qe=null,bt=null,Gt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,x=null,v=null,C=null,S=null,w=new Oe(0,0,0),E=0,y=!1,M=null,T=null,P=null,U=null,N=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=ee>=1):k.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=ee>=2);let K=null,re={},de=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),Ae=new ut().fromArray(de),te=new ut().fromArray(Se);function B(H,fe,Y,he){let be=new Uint8Array(4),we=n.createTexture();n.bindTexture(H,we),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<Y;qe++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(fe+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return we}let V={};V[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(n.DEPTH_TEST),o.setFunc(Rs),ce(!1),ye(ru),F(n.CULL_FACE),D(Vn);function F(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function q(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function Z(H,fe){return u[H]!==fe?(n.bindFramebuffer(H,fe),u[H]=fe,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=fe),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function ne(H,fe){let Y=f,he=!1;if(H){Y=d.get(fe),Y===void 0&&(Y=[],d.set(fe,Y));let be=H.textures;if(Y.length!==be.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let we=0,qe=be.length;we<qe;we++)Y[we]=n.COLOR_ATTACHMENT0+we;Y.length=be.length,he=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,he=!0);he&&n.drawBuffers(Y)}function ge(H){return m!==H?(n.useProgram(H),m=H,!0):!1}let X={[qi]:n.FUNC_ADD,[Kp]:n.FUNC_SUBTRACT,[Jp]:n.FUNC_REVERSE_SUBTRACT};X[jp]=n.MIN,X[Qp]=n.MAX;let ie={[em]:n.ZERO,[tm]:n.ONE,[nm]:n.SRC_COLOR,[Al]:n.SRC_ALPHA,[lm]:n.SRC_ALPHA_SATURATE,[om]:n.DST_COLOR,[sm]:n.DST_ALPHA,[im]:n.ONE_MINUS_SRC_COLOR,[Cl]:n.ONE_MINUS_SRC_ALPHA,[am]:n.ONE_MINUS_DST_COLOR,[rm]:n.ONE_MINUS_DST_ALPHA,[cm]:n.CONSTANT_COLOR,[hm]:n.ONE_MINUS_CONSTANT_COLOR,[um]:n.CONSTANT_ALPHA,[dm]:n.ONE_MINUS_CONSTANT_ALPHA};function D(H,fe,Y,he,be,we,qe,bt,Gt,at){if(H===Vn){_===!0&&(q(n.BLEND),_=!1);return}if(_===!1&&(F(n.BLEND),_=!0),H!==$p){if(H!==g||at!==y){if((p!==qi||v!==qi)&&(n.blendEquation(n.FUNC_ADD),p=qi,v=qi),at)switch(H){case Ai:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kt:n.blendFunc(n.ONE,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ai:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}b=null,x=null,C=null,S=null,w.set(0,0,0),E=0,g=H,y=at}return}be=be||fe,we=we||Y,qe=qe||he,(fe!==p||be!==v)&&(n.blendEquationSeparate(X[fe],X[be]),p=fe,v=be),(Y!==b||he!==x||we!==C||qe!==S)&&(n.blendFuncSeparate(ie[Y],ie[he],ie[we],ie[qe]),b=Y,x=he,C=we,S=qe),(bt.equals(w)===!1||Gt!==E)&&(n.blendColor(bt.r,bt.g,bt.b,Gt),w.copy(bt),E=Gt),g=H,y=!1}function ue(H,fe){H.side===mn?q(n.CULL_FACE):F(n.CULL_FACE);let Y=H.side===kt;fe&&(Y=!Y),ce(Y),H.blending===Ai&&H.transparent===!1?D(Vn):D(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let he=H.stencilWrite;a.setTest(he),he&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ke(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?F(n.SAMPLE_ALPHA_TO_COVERAGE):q(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(H){M!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),M=H)}function ye(H){H!==Yp?(F(n.CULL_FACE),H!==T&&(H===ru?n.cullFace(n.BACK):H===Zp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):q(n.CULL_FACE),T=H}function _e(H){H!==P&&(z&&n.lineWidth(H),P=H)}function ke(H,fe,Y){H?(F(n.POLYGON_OFFSET_FILL),(U!==fe||N!==Y)&&(n.polygonOffset(fe,Y),U=fe,N=Y)):q(n.POLYGON_OFFSET_FILL)}function Ee(H){H?F(n.SCISSOR_TEST):q(n.SCISSOR_TEST)}function I(H){H===void 0&&(H=n.TEXTURE0+O-1),K!==H&&(n.activeTexture(H),K=H)}function A(H,fe,Y){Y===void 0&&(K===null?Y=n.TEXTURE0+O-1:Y=K);let he=re[Y];he===void 0&&(he={type:void 0,texture:void 0},re[Y]=he),(he.type!==H||he.texture!==fe)&&(K!==Y&&(n.activeTexture(Y),K=Y),n.bindTexture(H,fe||V[H]),he.type=H,he.texture=fe)}function $(){let H=re[K];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function oe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $e(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ze(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(H){Ae.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Ae.copy(H))}function le(H){te.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),te.copy(H))}function Pe(H,fe){let Y=c.get(fe);Y===void 0&&(Y=new WeakMap,c.set(fe,Y));let he=Y.get(H);he===void 0&&(he=n.getUniformBlockIndex(fe,H.name),Y.set(H,he))}function Te(H,fe){let he=c.get(fe).get(H);l.get(fe)!==he&&(n.uniformBlockBinding(fe,he,H.__bindingPointIndex),l.set(fe,he))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,re={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,x=null,v=null,C=null,S=null,w=new Oe(0,0,0),E=0,y=!1,M=null,T=null,P=null,U=null,N=null,Ae.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:q,bindFramebuffer:Z,drawBuffers:ne,useProgram:ge,setBlending:D,setMaterial:ue,setFlipSided:ce,setCullFace:ye,setLineWidth:_e,setPolygonOffset:ke,setScissorTest:Ee,activeTexture:I,bindTexture:A,unbindTexture:$,compressedTexImage2D:oe,compressedTexImage3D:pe,texImage2D:Le,texImage3D:ze,updateUBOMapping:Pe,uniformBlockBinding:Te,texStorage2D:$e,texStorage3D:me,texSubImage2D:ae,texSubImage3D:De,compressedTexSubImage2D:Me,compressedTexSubImage3D:Re,scissor:J,viewport:le,reset:Ve}}function id(n,e,t,i){let s=Py(i);switch(t){case wd:return n*e;case Cd:return n*e;case Rd:return n*e*2;case rh:return n*e/s.components*s.byteLength;case oh:return n*e/s.components*s.byteLength;case Pd:return n*e*2/s.components*s.byteLength;case ah:return n*e*2/s.components*s.byteLength;case Ad:return n*e*3/s.components*s.byteLength;case Ln:return n*e*4/s.components*s.byteLength;case lh:return n*e*4/s.components*s.byteLength;case Ro:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Io:case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kl:case zl:return Math.max(n,16)*Math.max(e,8)/4;case Bl:case Hl:return Math.max(n,8)*Math.max(e,8)/2;case Vl:case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Do:case rc:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Id:case ac:return Math.ceil(n/4)*Math.ceil(e/4)*8;case lc:case cc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Py(n){switch(n){case li:case bd:return{byteLength:1,components:1};case br:case Ed:case hn:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case Zi:case nh:case zn:return{byteLength:4,components:1};case Td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Iy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return f?new OffscreenCanvas(I,A):Oo("canvas")}function _(I,A,$){let oe=1,pe=Ee(I);if((pe.width>$||pe.height>$)&&(oe=$/Math.max(pe.width,pe.height)),oe<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let ae=Math.floor(oe*pe.width),De=Math.floor(oe*pe.height);u===void 0&&(u=m(ae,De));let Me=A?m(ae,De):u;return Me.width=ae,Me.height=De,Me.getContext("2d").drawImage(I,0,0,ae,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ae+"x"+De+")."),Me}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(I,A,$,oe,pe=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ae=A;if(A===n.RED&&($===n.FLOAT&&(ae=n.R32F),$===n.HALF_FLOAT&&(ae=n.R16F),$===n.UNSIGNED_BYTE&&(ae=n.R8)),A===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ae=n.R8UI),$===n.UNSIGNED_SHORT&&(ae=n.R16UI),$===n.UNSIGNED_INT&&(ae=n.R32UI),$===n.BYTE&&(ae=n.R8I),$===n.SHORT&&(ae=n.R16I),$===n.INT&&(ae=n.R32I)),A===n.RG&&($===n.FLOAT&&(ae=n.RG32F),$===n.HALF_FLOAT&&(ae=n.RG16F),$===n.UNSIGNED_BYTE&&(ae=n.RG8)),A===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ae=n.RG8UI),$===n.UNSIGNED_SHORT&&(ae=n.RG16UI),$===n.UNSIGNED_INT&&(ae=n.RG32UI),$===n.BYTE&&(ae=n.RG8I),$===n.SHORT&&(ae=n.RG16I),$===n.INT&&(ae=n.RG32I)),A===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),$===n.UNSIGNED_INT&&(ae=n.RGB32UI),$===n.BYTE&&(ae=n.RGB8I),$===n.SHORT&&(ae=n.RGB16I),$===n.INT&&(ae=n.RGB32I)),A===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),$===n.UNSIGNED_INT&&(ae=n.RGBA32UI),$===n.BYTE&&(ae=n.RGBA8I),$===n.SHORT&&(ae=n.RGBA16I),$===n.INT&&(ae=n.RGBA32I)),A===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),A===n.RGBA){let De=pe?fa:je.getTransfer(oe);$===n.FLOAT&&(ae=n.RGBA32F),$===n.HALF_FLOAT&&(ae=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ae=De===rt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function v(I,A){let $;return I?A===null||A===Zi||A===Ls?$=n.DEPTH24_STENCIL8:A===zn?$=n.DEPTH32F_STENCIL8:A===br&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Zi||A===Ls?$=n.DEPTH_COMPONENT24:A===zn?$=n.DEPTH_COMPONENT32F:A===br&&($=n.DEPTH_COMPONENT16),$}function C(I,A){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==an&&I.minFilter!==gn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function S(I){let A=I.target;A.removeEventListener("dispose",S),E(A),A.isVideoTexture&&h.delete(A)}function w(I){let A=I.target;A.removeEventListener("dispose",w),M(A)}function E(I){let A=i.get(I);if(A.__webglInit===void 0)return;let $=I.source,oe=d.get($);if(oe){let pe=oe[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&y(I),Object.keys(oe).length===0&&d.delete($)}i.remove(I)}function y(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let $=I.source,oe=d.get($);delete oe[A.__cacheKey],o.memory.textures--}function M(I){let A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(A.__webglFramebuffer[oe]))for(let pe=0;pe<A.__webglFramebuffer[oe].length;pe++)n.deleteFramebuffer(A.__webglFramebuffer[oe][pe]);else n.deleteFramebuffer(A.__webglFramebuffer[oe]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[oe])}else{if(Array.isArray(A.__webglFramebuffer))for(let oe=0;oe<A.__webglFramebuffer.length;oe++)n.deleteFramebuffer(A.__webglFramebuffer[oe]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let oe=0;oe<A.__webglColorRenderbuffer.length;oe++)A.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[oe]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let $=I.textures;for(let oe=0,pe=$.length;oe<pe;oe++){let ae=i.get($[oe]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),o.memory.textures--),i.remove($[oe])}i.remove(I)}let T=0;function P(){T=0}function U(){let I=T;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),T+=1,I}function N(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function O(I,A){let $=i.get(I);if(I.isVideoTexture&&_e(I),I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){let oe=I.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te($,I,A);return}}t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+A)}function z(I,A){let $=i.get(I);if(I.version>0&&$.__version!==I.version){te($,I,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+A)}function ee(I,A){let $=i.get(I);if(I.version>0&&$.__version!==I.version){te($,I,A);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+A)}function k(I,A){let $=i.get(I);if(I.version>0&&$.__version!==I.version){B($,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+A)}let K={[Uo]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[Ol]:n.MIRRORED_REPEAT},re={[an]:n.NEAREST,[gm]:n.NEAREST_MIPMAP_NEAREST,[Jr]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[Ya]:n.LINEAR_MIPMAP_NEAREST,[ri]:n.LINEAR_MIPMAP_LINEAR},de={[Mm]:n.NEVER,[wm]:n.ALWAYS,[xm]:n.LESS,[Dd]:n.LEQUAL,[Sm]:n.EQUAL,[Tm]:n.GEQUAL,[bm]:n.GREATER,[Em]:n.NOTEQUAL};function Se(I,A){if(A.type===zn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===gn||A.magFilter===Ya||A.magFilter===Jr||A.magFilter===ri||A.minFilter===gn||A.minFilter===Ya||A.minFilter===Jr||A.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,K[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,K[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,K[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,re[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,re[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,de[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===an||A.minFilter!==Jr&&A.minFilter!==ri||A.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ae(I,A){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",S));let oe=A.source,pe=d.get(oe);pe===void 0&&(pe={},d.set(oe,pe));let ae=N(A);if(ae!==I.__cacheKey){pe[ae]===void 0&&(pe[ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),pe[ae].usedTimes++;let De=pe[I.__cacheKey];De!==void 0&&(pe[I.__cacheKey].usedTimes--,De.usedTimes===0&&y(A)),I.__cacheKey=ae,I.__webglTexture=pe[ae].texture}return $}function te(I,A,$){let oe=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(oe=n.TEXTURE_3D);let pe=Ae(I,A),ae=A.source;t.bindTexture(oe,I.__webglTexture,n.TEXTURE0+$);let De=i.get(ae);if(ae.version!==De.__version||pe===!0){t.activeTexture(n.TEXTURE0+$);let Me=je.getPrimaries(je.workingColorSpace),Re=A.colorSpace===Ti?null:je.getPrimaries(A.colorSpace),$e=A.colorSpace===Ti||Me===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let me=_(A.image,!1,s.maxTextureSize);me=ke(A,me);let Le=r.convert(A.format,A.colorSpace),ze=r.convert(A.type),J=x(A.internalFormat,Le,ze,A.colorSpace,A.isVideoTexture);Se(oe,A);let le,Pe=A.mipmaps,Te=A.isVideoTexture!==!0,Ve=De.__version===void 0||pe===!0,H=ae.dataReady,fe=C(A,me);if(A.isDepthTexture)J=v(A.format===Ds,A.type),Ve&&(Te?t.texStorage2D(n.TEXTURE_2D,1,J,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,J,me.width,me.height,0,Le,ze,null));else if(A.isDataTexture)if(Pe.length>0){Te&&Ve&&t.texStorage2D(n.TEXTURE_2D,fe,J,Pe[0].width,Pe[0].height);for(let Y=0,he=Pe.length;Y<he;Y++)le=Pe[Y],Te?H&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,le.width,le.height,Le,ze,le.data):t.texImage2D(n.TEXTURE_2D,Y,J,le.width,le.height,0,Le,ze,le.data);A.generateMipmaps=!1}else Te?(Ve&&t.texStorage2D(n.TEXTURE_2D,fe,J,me.width,me.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me.width,me.height,Le,ze,me.data)):t.texImage2D(n.TEXTURE_2D,0,J,me.width,me.height,0,Le,ze,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Te&&Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,J,Pe[0].width,Pe[0].height,me.depth);for(let Y=0,he=Pe.length;Y<he;Y++)if(le=Pe[Y],A.format!==Ln)if(Le!==null)if(Te){if(H)if(A.layerUpdates.size>0){let be=id(le.width,le.height,A.format,A.type);for(let we of A.layerUpdates){let qe=le.data.subarray(we*be/le.data.BYTES_PER_ELEMENT,(we+1)*be/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,we,le.width,le.height,1,Le,qe)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,le.width,le.height,me.depth,Le,le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,J,le.width,le.height,me.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,le.width,le.height,me.depth,Le,ze,le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,J,le.width,le.height,me.depth,0,Le,ze,le.data)}else{Te&&Ve&&t.texStorage2D(n.TEXTURE_2D,fe,J,Pe[0].width,Pe[0].height);for(let Y=0,he=Pe.length;Y<he;Y++)le=Pe[Y],A.format!==Ln?Le!==null?Te?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,le.width,le.height,Le,le.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,J,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?H&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,le.width,le.height,Le,ze,le.data):t.texImage2D(n.TEXTURE_2D,Y,J,le.width,le.height,0,Le,ze,le.data)}else if(A.isDataArrayTexture)if(Te){if(Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,J,me.width,me.height,me.depth),H)if(A.layerUpdates.size>0){let Y=id(me.width,me.height,A.format,A.type);for(let he of A.layerUpdates){let be=me.data.subarray(he*Y/me.data.BYTES_PER_ELEMENT,(he+1)*Y/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,me.width,me.height,1,Le,ze,be)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Le,ze,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,J,me.width,me.height,me.depth,0,Le,ze,me.data);else if(A.isData3DTexture)Te?(Ve&&t.texStorage3D(n.TEXTURE_3D,fe,J,me.width,me.height,me.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Le,ze,me.data)):t.texImage3D(n.TEXTURE_3D,0,J,me.width,me.height,me.depth,0,Le,ze,me.data);else if(A.isFramebufferTexture){if(Ve)if(Te)t.texStorage2D(n.TEXTURE_2D,fe,J,me.width,me.height);else{let Y=me.width,he=me.height;for(let be=0;be<fe;be++)t.texImage2D(n.TEXTURE_2D,be,J,Y,he,0,Le,ze,null),Y>>=1,he>>=1}}else if(Pe.length>0){if(Te&&Ve){let Y=Ee(Pe[0]);t.texStorage2D(n.TEXTURE_2D,fe,J,Y.width,Y.height)}for(let Y=0,he=Pe.length;Y<he;Y++)le=Pe[Y],Te?H&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Le,ze,le):t.texImage2D(n.TEXTURE_2D,Y,J,Le,ze,le);A.generateMipmaps=!1}else if(Te){if(Ve){let Y=Ee(me);t.texStorage2D(n.TEXTURE_2D,fe,J,Y.width,Y.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Le,ze,me)}else t.texImage2D(n.TEXTURE_2D,0,J,Le,ze,me);g(A)&&p(oe),De.__version=ae.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function B(I,A,$){if(A.image.length!==6)return;let oe=Ae(I,A),pe=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+$);let ae=i.get(pe);if(pe.version!==ae.__version||oe===!0){t.activeTexture(n.TEXTURE0+$);let De=je.getPrimaries(je.workingColorSpace),Me=A.colorSpace===Ti?null:je.getPrimaries(A.colorSpace),Re=A.colorSpace===Ti||De===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let $e=A.isCompressedTexture||A.image[0].isCompressedTexture,me=A.image[0]&&A.image[0].isDataTexture,Le=[];for(let he=0;he<6;he++)!$e&&!me?Le[he]=_(A.image[he],!0,s.maxCubemapSize):Le[he]=me?A.image[he].image:A.image[he],Le[he]=ke(A,Le[he]);let ze=Le[0],J=r.convert(A.format,A.colorSpace),le=r.convert(A.type),Pe=x(A.internalFormat,J,le,A.colorSpace),Te=A.isVideoTexture!==!0,Ve=ae.__version===void 0||oe===!0,H=pe.dataReady,fe=C(A,ze);Se(n.TEXTURE_CUBE_MAP,A);let Y;if($e){Te&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Pe,ze.width,ze.height);for(let he=0;he<6;he++){Y=Le[he].mipmaps;for(let be=0;be<Y.length;be++){let we=Y[be];A.format!==Ln?J!==null?Te?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,be,0,0,we.width,we.height,J,we.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,be,Pe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,be,0,0,we.width,we.height,J,le,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,be,Pe,we.width,we.height,0,J,le,we.data)}}}else{if(Y=A.mipmaps,Te&&Ve){Y.length>0&&fe++;let he=Ee(Le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Pe,he.width,he.height)}for(let he=0;he<6;he++)if(me){Te?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Le[he].width,Le[he].height,J,le,Le[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Pe,Le[he].width,Le[he].height,0,J,le,Le[he].data);for(let be=0;be<Y.length;be++){let qe=Y[be].image[he].image;Te?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,be+1,0,0,qe.width,qe.height,J,le,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,be+1,Pe,qe.width,qe.height,0,J,le,qe.data)}}else{Te?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,J,le,Le[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Pe,J,le,Le[he]);for(let be=0;be<Y.length;be++){let we=Y[be];Te?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,be+1,0,0,J,le,we.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,be+1,Pe,J,le,we.image[he])}}}g(A)&&p(n.TEXTURE_CUBE_MAP),ae.__version=pe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function V(I,A,$,oe,pe,ae){let De=r.convert($.format,$.colorSpace),Me=r.convert($.type),Re=x($.internalFormat,De,Me,$.colorSpace),$e=i.get(A),me=i.get($);if(me.__renderTarget=A,!$e.__hasExternalTextures){let Le=Math.max(1,A.width>>ae),ze=Math.max(1,A.height>>ae);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,ae,Re,Le,ze,A.depth,0,De,Me,null):t.texImage2D(pe,ae,Re,Le,ze,0,De,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,pe,me.__webglTexture,0,ce(A)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,pe,me.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function F(I,A,$){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let oe=A.depthTexture,pe=oe&&oe.isDepthTexture?oe.type:null,ae=v(A.stencilBuffer,pe),De=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=ce(A);ye(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,ae,A.width,A.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ae,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ae,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,I)}else{let oe=A.textures;for(let pe=0;pe<oe.length;pe++){let ae=oe[pe],De=r.convert(ae.format,ae.colorSpace),Me=r.convert(ae.type),Re=x(ae.internalFormat,De,Me,ae.colorSpace),$e=ce(A);$&&ye(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,Re,A.width,A.height):ye(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e,Re,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Re,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function q(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=i.get(A.depthTexture);oe.__renderTarget=A,(!oe.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),O(A.depthTexture,0);let pe=oe.__webglTexture,ae=ce(A);if(A.depthTexture.format===ws)ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0);else if(A.depthTexture.format===Ds)ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function Z(I){let A=i.get(I),$=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let oe=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),oe){let pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,oe.removeEventListener("dispose",pe)};oe.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=oe}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");q(A.__webglFramebuffer,I)}else if($){A.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[oe]),A.__webglDepthbuffer[oe]===void 0)A.__webglDepthbuffer[oe]=n.createRenderbuffer(),F(A.__webglDepthbuffer[oe],I,!1);else{let pe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),F(A.__webglDepthbuffer,I,!1);else{let oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(I,A,$){let oe=i.get(I);A!==void 0&&V(oe.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Z(I)}function ge(I){let A=I.texture,$=i.get(I),oe=i.get(A);I.addEventListener("dispose",w);let pe=I.textures,ae=I.isWebGLCubeRenderTarget===!0,De=pe.length>1;if(De||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=A.version,o.memory.textures++),ae){$.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[Me]=[];for(let Re=0;Re<A.mipmaps.length;Re++)$.__webglFramebuffer[Me][Re]=n.createFramebuffer()}else $.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let Me=0;Me<A.mipmaps.length;Me++)$.__webglFramebuffer[Me]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(De)for(let Me=0,Re=pe.length;Me<Re;Me++){let $e=i.get(pe[Me]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&ye(I)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Me=0;Me<pe.length;Me++){let Re=pe[Me];$.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Me]);let $e=r.convert(Re.format,Re.colorSpace),me=r.convert(Re.type),Le=x(Re.internalFormat,$e,me,Re.colorSpace,I.isXRRenderTarget===!0),ze=ce(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Le,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,$.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),F($.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),Se(n.TEXTURE_CUBE_MAP,A);for(let Me=0;Me<6;Me++)if(A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)V($.__webglFramebuffer[Me][Re],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Re);else V($.__webglFramebuffer[Me],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);g(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Me=0,Re=pe.length;Me<Re;Me++){let $e=pe[Me],me=i.get($e);t.bindTexture(n.TEXTURE_2D,me.__webglTexture),Se(n.TEXTURE_2D,$e),V($.__webglFramebuffer,I,$e,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,0),g($e)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Me=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,oe.__webglTexture),Se(Me,A),A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)V($.__webglFramebuffer[Re],I,A,n.COLOR_ATTACHMENT0,Me,Re);else V($.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,Me,0);g(A)&&p(Me),t.unbindTexture()}I.depthBuffer&&Z(I)}function X(I){let A=I.textures;for(let $=0,oe=A.length;$<oe;$++){let pe=A[$];if(g(pe)){let ae=b(I),De=i.get(pe).__webglTexture;t.bindTexture(ae,De),p(ae),t.unbindTexture()}}}let ie=[],D=[];function ue(I){if(I.samples>0){if(ye(I)===!1){let A=I.textures,$=I.width,oe=I.height,pe=n.COLOR_BUFFER_BIT,ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(I),Me=A.length>1;if(Me)for(let Re=0;Re<A.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Re=0;Re<A.length;Re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);let $e=i.get(A[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$e,0)}n.blitFramebuffer(0,0,$,oe,0,0,$,oe,pe,n.NEAREST),l===!0&&(ie.length=0,D.length=0,ie.push(n.COLOR_ATTACHMENT0+Re),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ie.push(ae),D.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let Re=0;Re<A.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);let $e=i.get(A[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ce(I){return Math.min(s.maxSamples,I.samples)}function ye(I){let A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _e(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function ke(I,A){let $=I.colorSpace,oe=I.format,pe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==zs&&$!==Ti&&(je.getTransfer($)===rt?(oe!==Ln||pe!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}function Ee(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=O,this.setTexture2DArray=z,this.setTexture3D=ee,this.setTextureCube=k,this.rebindTextures=ne,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=V,this.useMultisampledRTT=ye}function Ly(n,e){function t(i,s=Ti){let r,o=je.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===ih)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Td)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bd)return n.BYTE;if(i===Ed)return n.SHORT;if(i===br)return n.UNSIGNED_SHORT;if(i===nh)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===hn)return n.HALF_FLOAT;if(i===wd)return n.ALPHA;if(i===Ad)return n.RGB;if(i===Ln)return n.RGBA;if(i===Cd)return n.LUMINANCE;if(i===Rd)return n.LUMINANCE_ALPHA;if(i===ws)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===rh)return n.RED;if(i===oh)return n.RED_INTEGER;if(i===Pd)return n.RG;if(i===ah)return n.RG_INTEGER;if(i===lh)return n.RGBA_INTEGER;if(i===Ro||i===Po||i===Io||i===Lo)if(o===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bl||i===kl||i===Hl||i===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vl||i===Gl||i===Wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vl||i===Gl)return o===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xl||i===ql||i===Yl||i===Zl||i===$l||i===Kl||i===Jl||i===jl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ql)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$l)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ql)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ic)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Do||i===rc||i===oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Do)return o===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Id||i===ac||i===lc||i===cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function Oy(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Od(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===kt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===kt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),x=b.envMap,v=b.envMapRotation;x&&(g.envMap.value=x,Wi.copy(v),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),g.envMapRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(Wi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function By(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let v=x.program;i.uniformBlockBinding(b,v)}function c(b,x){let v=s[b.id];v===void 0&&(m(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",g));let C=x.program;i.updateUBOMapping(b,C);let S=e.render.frame;r[b.id]!==S&&(d(b),r[b.id]=S)}function h(b){let x=u();b.__bindingPointIndex=x;let v=n.createBuffer(),C=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,C,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let x=s[b.id],v=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,w=v.length;S<w;S++){let E=Array.isArray(v[S])?v[S]:[v[S]];for(let y=0,M=E.length;y<M;y++){let T=E[y];if(f(T,S,y,C)===!0){let P=T.__offset,U=Array.isArray(T.value)?T.value:[T.value],N=0;for(let O=0;O<U.length;O++){let z=U[O],ee=_(z);typeof z=="number"||typeof z=="boolean"?(T.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,P+N,T.__data)):z.isMatrix3?(T.__data[0]=z.elements[0],T.__data[1]=z.elements[1],T.__data[2]=z.elements[2],T.__data[3]=0,T.__data[4]=z.elements[3],T.__data[5]=z.elements[4],T.__data[6]=z.elements[5],T.__data[7]=0,T.__data[8]=z.elements[6],T.__data[9]=z.elements[7],T.__data[10]=z.elements[8],T.__data[11]=0):(z.toArray(T.__data,N),N+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,x,v,C){let S=b.value,w=x+"_"+v;if(C[w]===void 0)return typeof S=="number"||typeof S=="boolean"?C[w]=S:C[w]=S.clone(),!0;{let E=C[w];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return C[w]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function m(b){let x=b.uniforms,v=0,C=16;for(let w=0,E=x.length;w<E;w++){let y=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,T=y.length;M<T;M++){let P=y[M],U=Array.isArray(P.value)?P.value:[P.value];for(let N=0,O=U.length;N<O;N++){let z=U[N],ee=_(z),k=v%C,K=k%ee.boundary,re=k+K;v+=K,re!==0&&C-re<ee.storage&&(v+=C-re),P.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=ee.storage}}}let S=v%C;return S>0&&(v+=C-S),b.__size=v,b.__cache={},this}function _(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function g(b){let x=b.target;x.removeEventListener("dispose",g);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}function xo(n,e,t,i,s,r){Ss.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(hr.x=r*Ss.x-s*Ss.y,hr.y=s*Ss.x+r*Ss.y):hr.copy(Ss),n.copy(e),n.x+=hr.x,n.y+=hr.y,n.applyMatrix4(Gd)}function cd(n,e,t,i,s,r,o){let a=Ic.distanceSqToPoint(n);if(a<t){let l=new L;Ic.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function uh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}function hd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Hy(n,e){let t=1-n;return t*t*e}function zy(n,e){return 2*(1-n)*n*e}function Vy(n,e){return n*n*e}function Mr(n,e,t,i){return Hy(n,e)+zy(n,t)+Vy(n,i)}function Gy(n,e){let t=1-n;return t*t*t*e}function Wy(n,e){let t=1-n;return 3*t*t*n*e}function Xy(n,e){return 3*(1-n)*n*n*e}function qy(n,e){return n*n*n*e}function xr(n,e,t,i,s){return Gy(n,e)+Wy(n,t)+Xy(n,i)+qy(n,s)}function Wd(n,e,t,i,s){let r,o;if(s===c1(n,e,t,i)>0)for(r=e;r<t;r+=i)o=ud(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=ud(r,n[r],n[r+1],o);return o&&ma(o,o.next)&&(Lr(o),o=o.next),o}function Ki(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ma(t,t.next)||St(t.prev,t,t.next)===0)){if(Lr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Pr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&i1(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?$y(n,i,s,r):Zy(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Lr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Ky(Ki(n),e,t),Pr(n,e,t,i,s,r,2)):o===2&&Jy(n,e,t,i,s,r):Pr(Ki(n),e,t,i,s,r,1);break}}}function Zy(n){let e=n.prev,t=n,i=n.next;if(St(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ts(s,a,r,l,o,c,m.x,m.y)&&St(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $y(n,e,t,i){let s=n.prev,r=n,o=n.next;if(St(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=Nc(f,m,e,t,i),b=Nc(_,g,e,t,i),x=n.prevZ,v=n.nextZ;for(;x&&x.z>=p&&v&&v.z<=b;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ts(a,h,l,u,c,d,x.x,x.y)&&St(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Ts(a,h,l,u,c,d,v.x,v.y)&&St(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ts(a,h,l,u,c,d,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Ts(a,h,l,u,c,d,v.x,v.y)&&St(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ky(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!ma(s,r)&&Xd(s,i,i.next,r)&&Ir(s,r)&&Ir(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Lr(i),Lr(i.next),i=n=r),i=i.next}while(i!==n);return Ki(i)}function Jy(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&o1(o,a)){let l=qd(o,a);o=Ki(o,o.next),l=Ki(l,l.next),Pr(o,e,t,i,s,r,0),Pr(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function jy(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Wd(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(r1(c));for(s.sort(Qy),r=0;r<s.length;r++)t=e1(s[r],t);return t}function Qy(n,e){return n.x-e.x}function e1(n,e){let t=t1(n,e);if(!t)return e;let i=qd(t,n);return Ki(i,i.next),Ki(t,t.next)}function t1(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ts(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ir(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&n1(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function n1(n,e){return St(n.prev,n,e.prev)<0&&St(e.next,n,n.next)<0}function i1(n,e,t,i){let s=n;do s.z===0&&(s.z=Nc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,s1(s)}function s1(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function Nc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function r1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ts(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function o1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!a1(n,e)&&(Ir(n,e)&&Ir(e,n)&&l1(n,e)&&(St(n.prev,n,e.prev)||St(n,e.prev,e))||ma(n,e)&&St(n.prev,n,n.next)>0&&St(e.prev,e,e.next)>0)}function St(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ma(n,e){return n.x===e.x&&n.y===e.y}function Xd(n,e,t,i){let s=Ao(St(n,e,t)),r=Ao(St(n,e,i)),o=Ao(St(t,i,n)),a=Ao(St(t,i,e));return!!(s!==r&&o!==a||s===0&&wo(n,t,e)||r===0&&wo(n,i,e)||o===0&&wo(t,n,i)||a===0&&wo(t,e,i))}function wo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ao(n){return n>0?1:n<0?-1:0}function a1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Xd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ir(n,e){return St(n.prev,n,n.next)<0?St(n,e,n.next)>=0&&St(n,n.prev,e)>=0:St(n,e,n.prev)<0||St(n,n.next,e)<0}function l1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function qd(n,e){let t=new Fc(n.i,n.x,n.y),i=new Fc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ud(n,e,t,i){let s=new Fc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Lr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function c1(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function dd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function fd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function u1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function d1(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function Co(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function f1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _d(){return performance.now()}function yd(n,e){return n.distance-e.distance}function $c(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)$c(r[o],e,t,!0)}}var Kc,Qi,es,Yp,ru,Zp,Md,Jc,ii,ln,kt,mn,Vn,Ai,Kt,ou,au,$p,qi,Kp,Jp,jp,Qp,em,tm,nm,im,Al,Cl,sm,rm,om,am,lm,cm,hm,um,dm,Rl,Pl,Il,Rs,Ll,Dl,Ul,Nl,xd,fm,pm,Ci,jc,Qc,eh,Or,mm,Br,th,Sd,Ps,Is,Sr,Fl,da,Uo,si,Ol,an,gm,Jr,gn,Ya,ri,li,bd,Ed,br,nh,Zi,zn,hn,ih,sh,Ls,Td,wd,Ad,Ln,Cd,Rd,ws,Ds,rh,oh,Pd,ah,lh,Ro,Po,Io,Lo,Bl,kl,Hl,zl,Vl,Gl,Wl,Xl,ql,Yl,Zl,$l,Kl,Jl,jl,Ql,ec,tc,nc,ic,sc,Do,rc,oc,Id,ac,lc,cc,No,hc,Za,lu,cu,hu,_m,vm,Ld,ym,Ti,Et,zs,fa,rt,rs,uu,Mm,xm,Sm,Dd,bm,Em,Tm,wm,uc,Ud,du,oi,Fo,ci,Wt,fu,_r,Er,Nn,se,Ye,$a,pu,je,mu,gu,_u,vu,yu,os,dc,Ym,Bo,Zm,en,ut,fc,zt,ko,pc,cn,L,Ja,Mu,hi,jn,An,jr,as,ls,cs,yi,Mi,ki,rr,Qr,eo,Hi,$m,or,Qa,Pi,Qn,el,to,xi,tl,no,nl,$i,et,hs,Cn,Km,Jm,Si,io,rn,xu,Su,Wn,Tr,jm,bu,us,ei,so,ar,Qm,e0,Eu,Tu,wu,Au,t0,ds,il,Tt,Rn,ti,sl,ni,fs,ps,Cu,rl,ol,al,ll,cl,hl,wi,Fd,bi,ro,Oe,Xt,n0,ui,Jt,At,oo,tt,Ho,zo,Ge,i0,pn,dl,ms,on,lr,Bt,ct,Ru,zi,ao,Pu,lo,co,ho,fl,uo,Iu,fo,Ie,_n,Ui,o0,a0,dt,Vo,Ei,Lu,Du,qt,gs,_s,mc,Go,gc,pl,l0,c0,Pn,Vi,mo,wr,di,u0,d0,f0,p0,m0,g0,_0,v0,y0,M0,x0,S0,b0,E0,T0,w0,A0,C0,R0,P0,I0,L0,D0,U0,N0,F0,O0,B0,k0,H0,z0,V0,G0,W0,X0,q0,Y0,Z0,$0,K0,J0,j0,Q0,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,_g,vg,yg,Mg,xg,Sg,bg,Eg,Tg,wg,Ag,Cg,Rg,Pg,Ig,Lg,Dg,Ug,Ng,Fg,Og,Bg,kg,Hg,zg,Vg,Gg,Wg,Xg,qg,Yg,Zg,$g,Kg,Jg,jg,Qg,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,d_,f_,p_,m_,g_,__,v_,y_,M_,x_,S_,b_,E_,T_,w_,A_,C_,R_,P_,I_,L_,D_,U_,N_,F_,O_,B_,k_,H_,z_,V_,G_,Je,xe,Hn,go,Gi,W_,Ns,Es,Uu,Yi,ml,Nu,gl,_l,vl,yl,Xi,vs,Fu,Fs,Wo,kd,Hu,Hd,zd,Vd,zu,Vu,Gu,Wu,Xu,_c,vc,yc,Ml,Cs,Yv,Zv,Zu,vo,iy,sy,oy,py,xc,Sc,xy,bc,Ec,Ty,wy,Cy,Tc,Lt,Dy,yr,Uy,Ny,wc,Ac,Wi,Fy,Xo,qo,Yo,Cc,Zt,Zo,fi,ys,cr,Ms,xs,Ss,hr,Gd,yo,ur,Mo,sd,xl,rd,Ii,Rc,$o,bs,od,So,ad,ky,dr,fr,Os,Pc,ld,Ic,bo,Eo,Xn,Dn,vn,Ar,Lc,To,Sl,bl,El,yn,Ko,Dc,Jo,Cr,jo,Qo,ea,ta,Uc,na,Rr,pi,Nt,Li,Di,Yy,Ri,Bs,h1,ia,Rt,Vt,sa,ra,Ze,oa,ks,Oc,Bc,kc,Un,Ji,Hc,zc,Vc,aa,ji,Gc,Wc,p1,Xc,Dr,la,Tl,pd,md,ca,gd,pr,wl,qc,Ur,Yc,Nr,Hs,dh,m1,fh,g1,_1,v1,y1,M1,x1,S1,Zc,yt,Fx,vd,ha,Fr,ua,un=wt(()=>{Kc="170",Qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yp=0,ru=1,Zp=2,Md=1,Jc=2,ii=3,ln=0,kt=1,mn=2,Vn=0,Ai=1,Kt=2,ou=3,au=4,$p=5,qi=100,Kp=101,Jp=102,jp=103,Qp=104,em=200,tm=201,nm=202,im=203,Al=204,Cl=205,sm=206,rm=207,om=208,am=209,lm=210,cm=211,hm=212,um=213,dm=214,Rl=0,Pl=1,Il=2,Rs=3,Ll=4,Dl=5,Ul=6,Nl=7,xd=0,fm=1,pm=2,Ci=0,jc=1,Qc=2,eh=3,Or=4,mm=5,Br=6,th=7,Sd=300,Ps=301,Is=302,Sr=303,Fl=304,da=306,Uo=1e3,si=1001,Ol=1002,an=1003,gm=1004,Jr=1005,gn=1006,Ya=1007,ri=1008,li=1009,bd=1010,Ed=1011,br=1012,nh=1013,Zi=1014,zn=1015,hn=1016,ih=1017,sh=1018,Ls=1020,Td=35902,wd=1021,Ad=1022,Ln=1023,Cd=1024,Rd=1025,ws=1026,Ds=1027,rh=1028,oh=1029,Pd=1030,ah=1031,lh=1033,Ro=33776,Po=33777,Io=33778,Lo=33779,Bl=35840,kl=35841,Hl=35842,zl=35843,Vl=36196,Gl=37492,Wl=37496,Xl=37808,ql=37809,Yl=37810,Zl=37811,$l=37812,Kl=37813,Jl=37814,jl=37815,Ql=37816,ec=37817,tc=37818,nc=37819,ic=37820,sc=37821,Do=36492,rc=36494,oc=36495,Id=36283,ac=36284,lc=36285,cc=36286,No=2300,hc=2301,Za=2302,lu=2400,cu=2401,hu=2402,_m=3200,vm=3201,Ld=0,ym=1,Ti="",Et="srgb",zs="srgb-linear",fa="linear",rt="srgb",rs=7680,uu=519,Mm=512,xm=513,Sm=514,Dd=515,bm=516,Em=517,Tm=518,wm=519,uc=35044,Ud=35048,du="300 es",oi=2e3,Fo=2001,ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,_r=Math.PI/180,Er=180/Math.PI;Nn={DEG2RAD:_r,RAD2DEG:Er,generateUUID:Gn,clamp:Ct,euclideanModulo:ch,mapLinear:Am,inverseLerp:Cm,lerp:vr,damp:Rm,pingpong:Pm,smoothstep:Im,smootherstep:Lm,randInt:Dm,randFloat:Um,randFloatSpread:Nm,seededRandom:Fm,degToRad:Om,radToDeg:Bm,isPowerOfTwo:km,ceilPowerOfTwo:Hm,floorPowerOfTwo:zm,setQuaternionFromProperEuler:Vm,normalize:lt,denormalize:In},se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],b=s[1],x=s[4],v=s[7],C=s[2],S=s[5],w=s[8];return r[0]=o*_+a*b+l*C,r[3]=o*g+a*x+l*S,r[6]=o*p+a*v+l*w,r[1]=c*_+h*b+u*C,r[4]=c*g+h*x+u*S,r[7]=c*p+h*v+u*w,r[2]=d*_+f*b+m*C,r[5]=d*g+f*x+m*S,r[8]=d*p+f*v+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($a.makeScale(e,t)),this}rotate(e){return this.premultiply($a.makeRotation(-e)),this}translate(e,t){return this.premultiply($a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$a=new Ye;pu={};je={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===rt&&(n.r=ai(n.r),n.g=ai(n.g),n.b=ai(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===rt&&(n.r=As(n.r),n.g=As(n.g),n.b=As(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ti?fa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};mu=[.64,.33,.3,.6,.15,.06],gu=[.2126,.7152,.0722],_u=[.3127,.329],vu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);je.define({[zs]:{primaries:mu,whitePoint:_u,transfer:fa,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:gu,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:mu,whitePoint:_u,transfer:rt,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:gu,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}});dc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{os===void 0&&(os=Oo("canvas")),os.width=e.width,os.height=e.height;let i=os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=os}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Oo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ai(t[i]/255)*255):t[i]=ai(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ym=0,Bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ka(s[o].image)):r.push(Ka(s[o]))}else r=Ka(s);i.url=r}return t||(e.images[this.uuid]=i),i}};Zm=0,en=class n extends ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=si,s=si,r=gn,o=ri,a=Ln,l=li,c=n.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Gn(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uo:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uo:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Sd;en.DEFAULT_ANISOTROPY=1;ut=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,v=(f+1)/2,C=(p+1)/2,S=(h+d)/4,w=(u+_)/4,E=(m+g)/4;return x>v&&x>C?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=S/i,r=w/i):v>C?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=E/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=w/r,s=E/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends ci{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new en(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Bo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends fc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ko=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pc=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*_,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let C=Math.sqrt(x),S=Math.atan2(C,p*b);g=Math.sin(g*S)/C,a=Math.sin(a*S)/C}let v=a*b;if(l=l*g+d*v,c=c*g+f*v,h=h*g+m*v,u=u*g+_*v,g===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ja.copy(this).projectOnVector(e),this.sub(Ja)}reflect(e){return this.sub(Ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new L,Mu=new cn,hi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),Qr.subVectors(this.max,rr),as.subVectors(e.a,rr),ls.subVectors(e.b,rr),cs.subVectors(e.c,rr),yi.subVectors(ls,as),Mi.subVectors(cs,ls),ki.subVectors(as,cs);let t=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-ki.z,ki.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,ki.z,0,-ki.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-ki.y,ki.x,0];return!ja(t,as,ls,cs,Qr)||(t=[1,0,0,0,1,0,0,0,1],!ja(t,as,ls,cs,Qr))?!1:(eo.crossVectors(yi,Mi),t=[eo.x,eo.y,eo.z],ja(t,as,ls,cs,Qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},jn=[new L,new L,new L,new L,new L,new L,new L,new L],An=new L,jr=new hi,as=new L,ls=new L,cs=new L,yi=new L,Mi=new L,ki=new L,rr=new L,Qr=new L,eo=new L,Hi=new L;$m=new hi,or=new L,Qa=new L,Pi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$m.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(or,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(Qa)),this.expandByPoint(or.copy(e.center).sub(Qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new L,el=new L,to=new L,xi=new L,tl=new L,no=new L,nl=new L,$i=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){el.copy(e).add(t).multiplyScalar(.5),to.copy(t).sub(e).normalize(),xi.copy(this.origin).sub(el);let r=e.distanceTo(t)*.5,o=-this.direction.dot(to),a=xi.dot(this.direction),l=-xi.dot(to),c=xi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(el).addScaledVector(to,d),f}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let i=Qn.dot(this.direction),s=Qn.dot(Qn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,i,s,r){tl.subVectors(t,e),no.subVectors(i,e),nl.crossVectors(tl,no);let o=this.direction.dot(nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xi.subVectors(this.origin,e);let l=a*this.direction.dot(no.crossVectors(xi,no));if(l<0)return null;let c=a*this.direction.dot(tl.cross(xi));if(c<0||l+c>o)return null;let h=-a*xi.dot(nl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,m,_,g)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),o=1/hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Km,e,Jm)}lookAt(e,t,i){let s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Si.crossVectors(i,rn),Si.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Si.crossVectors(i,rn)),Si.normalize(),io.crossVectors(rn,Si),s[0]=Si.x,s[4]=io.x,s[8]=rn.x,s[1]=Si.y,s[5]=io.y,s[9]=rn.y,s[2]=Si.z,s[6]=io.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],b=i[3],x=i[7],v=i[11],C=i[15],S=s[0],w=s[4],E=s[8],y=s[12],M=s[1],T=s[5],P=s[9],U=s[13],N=s[2],O=s[6],z=s[10],ee=s[14],k=s[3],K=s[7],re=s[11],de=s[15];return r[0]=o*S+a*M+l*N+c*k,r[4]=o*w+a*T+l*O+c*K,r[8]=o*E+a*P+l*z+c*re,r[12]=o*y+a*U+l*ee+c*de,r[1]=h*S+u*M+d*N+f*k,r[5]=h*w+u*T+d*O+f*K,r[9]=h*E+u*P+d*z+f*re,r[13]=h*y+u*U+d*ee+f*de,r[2]=m*S+_*M+g*N+p*k,r[6]=m*w+_*T+g*O+p*K,r[10]=m*E+_*P+g*z+p*re,r[14]=m*y+_*U+g*ee+p*de,r[3]=b*S+x*M+v*N+C*k,r[7]=b*w+x*T+v*O+C*K,r[11]=b*E+x*P+v*z+C*re,r[15]=b*y+x*U+v*ee+C*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],b=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,x=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,v=h*_*c-m*u*c+m*a*f-o*_*f-h*a*p+o*u*p,C=m*u*l-h*_*l-m*a*d+o*_*d+h*a*g-o*u*g,S=t*b+i*x+s*v+r*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=b*w,e[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*p-i*d*p)*w,e[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*p+i*l*p)*w,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*w,e[4]=x*w,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*w,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*w,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*w,e[8]=v*w,e[9]=(m*u*r-h*_*r-m*i*f+t*_*f+h*i*p-t*u*p)*w,e[10]=(o*_*r-m*a*r+m*i*c-t*_*c-o*i*p+t*a*p)*w,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*w,e[12]=C*w,e[13]=(h*_*s-m*u*s+m*i*d-t*_*d-h*i*g+t*u*g)*w,e[14]=(m*a*s-o*_*s-m*i*l+t*_*l+o*i*g-t*a*g)*w,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,b=l*c,x=l*h,v=l*u,C=i.x,S=i.y,w=i.z;return s[0]=(1-(_+p))*C,s[1]=(f+v)*C,s[2]=(m-x)*C,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+p))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(m+x)*w,s[9]=(g-b)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),a=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let c=1/r,h=1/o,u=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=oi){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,m;if(a===oi)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Fo)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=oi){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*c,f=(i+s)*h,m,_;if(a===oi)m=(o+r)*u,_=-2*u;else if(a===Fo)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},hs=new L,Cn=new et,Km=new L(0,0,0),Jm=new L(1,1,1),Si=new L,io=new L,rn=new L,xu=new et,Su=new cn,Wn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Su.setFromEuler(this),this.setFromQuaternion(Su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jm=0,bu=new L,us=new cn,ei=new et,so=new L,ar=new L,Qm=new L,e0=new cn,Eu=new L(1,0,0),Tu=new L(0,1,0),wu=new L(0,0,1),Au={type:"added"},t0={type:"removed"},ds={type:"childadded",child:null},il={type:"childremoved",child:null},Tt=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Wn,i=new cn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new Ye}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Tu,e)}rotateZ(e){return this.rotateOnAxis(wu,e)}translateOnAxis(e,t){return bu.copy(e).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Tu,e)}translateZ(e){return this.translateOnAxis(wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?so.copy(e):so.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ar,so,this.up):ei.lookAt(so,ar,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ei),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Au),ds.child=e,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(t0),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Au),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,Qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new L(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Rn=new L,ti=new L,sl=new L,ni=new L,fs=new L,ps=new L,Cu=new L,rl=new L,ol=new L,al=new L,ll=new ut,cl=new ut,hl=new ut,wi=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Rn.subVectors(s,t),ti.subVectors(i,t),sl.subVectors(e,t);let o=Rn.dot(Rn),a=Rn.dot(ti),l=Rn.dot(sl),c=ti.dot(ti),h=ti.dot(sl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ll.setScalar(0),cl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,i),hl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ll,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(hl,r.z),o}static isFrontFacing(e,t,i,s){return Rn.subVectors(i,t),ti.subVectors(e,t),Rn.cross(ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Rn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;fs.subVectors(s,i),ps.subVectors(r,i),rl.subVectors(e,i);let l=fs.dot(rl),c=ps.dot(rl);if(l<=0&&c<=0)return t.copy(i);ol.subVectors(e,s);let h=fs.dot(ol),u=ps.dot(ol);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(fs,o);al.subVectors(e,r);let f=fs.dot(al),m=ps.dot(al);if(m>=0&&f<=m)return t.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(ps,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Cu.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Cu,a);let p=1/(g+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(fs,o).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},ro={h:0,s:0,l:0};Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=je.workingColorSpace){if(e=ch(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ul(o,r,e+1/3),this.g=ul(o,r,e),this.b=ul(o,r,e-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(e,t=Et){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let i=Fd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return je.fromWorkingColorSpace(Xt.copy(this),e),Math.round(Ct(Xt.r*255,0,255))*65536+Math.round(Ct(Xt.g*255,0,255))*256+Math.round(Ct(Xt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(Xt.copy(this),t);let i=Xt.r,s=Xt.g,r=Xt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Et){je.fromWorkingColorSpace(Xt.copy(this),e);let t=Xt.r,i=Xt.g,s=Xt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(ro);let i=vr(bi.h,ro.h,t),s=vr(bi.s,ro.s,t),r=vr(bi.l,ro.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Oe;Oe.NAMES=Fd;n0=0,ui=class extends ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Gn(),this.name="",this.blending=Ai,this.side=ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=Cl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(i.blending=this.blending),this.side!==ln&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Al&&(i.blendSrc=this.blendSrc),this.blendDst!==Cl&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Jt=class extends ui{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},At=new L,oo=new se,tt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uc,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=In(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=lt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uc&&(e.usage=this.usage),e}},Ho=class extends tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},zo=class extends tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ge=class extends tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},i0=0,pn=new et,dl=new Tt,ms=new L,on=new hi,lr=new hi,Bt=new L,ct=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nd(e)?zo:Ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,i){return pn.makeTranslation(e,t,i),this.applyMatrix4(pn),this}scale(e,t,i){return pn.makeScale(e,t,i),this.applyMatrix4(pn),this}lookAt(e){return dl.lookAt(e),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(on.min,lr.min),on.expandByPoint(Bt),Bt.addVectors(on.max,lr.max),on.expandByPoint(Bt)):(on.expandByPoint(lr.min),on.expandByPoint(lr.max))}on.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bt.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(e,c),Bt.add(ms)),s=Math.max(s,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new L,l[E]=new L;let c=new L,h=new L,u=new L,d=new se,f=new se,m=new se,_=new L,g=new L;function p(E,y,M){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,y),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(T),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(T),a[E].add(_),a[y].add(_),a[M].add(_),l[E].add(g),l[y].add(g),l[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,y=b.length;E<y;++E){let M=b[E],T=M.start,P=M.count;for(let U=T,N=T+P;U<N;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let x=new L,v=new L,C=new L,S=new L;function w(E){C.fromBufferAttribute(s,E),S.copy(C);let y=a[E];x.copy(y),x.sub(C.multiplyScalar(C.dot(y))).normalize(),v.crossVectors(S,y);let T=v.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,T)}for(let E=0,y=b.length;E<y;++E){let M=b[E],T=M.start,P=M.count;for(let U=T,N=T+P;U<N;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new et,zi=new $i,ao=new Pi,Pu=new L,lo=new L,co=new L,ho=new L,fl=new L,uo=new L,Iu=new L,fo=new L,Ie=class extends Tt{constructor(e=new ct,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(fl.fromBufferAttribute(u,e),o?uo.addScaledVector(fl,h):uo.addScaledVector(fl.sub(t),h))}t.add(uo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ao.copy(i.boundingSphere),ao.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(ao.containsPoint(zi.origin)===!1&&(zi.intersectSphere(ao,Pu)===null||zi.origin.distanceToSquared(Pu)>(e.far-e.near)**2))&&(Ru.copy(r).invert(),zi.copy(e.ray).applyMatrix4(Ru),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,C=x;v<C;v+=3){let S=a.getX(v),w=a.getX(v+1),E=a.getX(v+2);s=po(this,p,e,i,c,h,u,S,w,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);s=po(this,o,e,i,c,h,u,b,x,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,C=x;v<C;v+=3){let S=v,w=v+1,E=v+2;s=po(this,p,e,i,c,h,u,S,w,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=g,x=g+1,v=g+2;s=po(this,o,e,i,c,h,u,b,x,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};_n=class n extends ct{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2));function m(_,g,p,b,x,v,C,S,w,E,y){let M=v/w,T=C/E,P=v/2,U=C/2,N=S/2,O=w+1,z=E+1,ee=0,k=0,K=new L;for(let re=0;re<z;re++){let de=re*T-U;for(let Se=0;Se<O;Se++){let Ae=Se*M-P;K[_]=Ae*b,K[g]=de*x,K[p]=N,c.push(K.x,K.y,K.z),K[_]=0,K[g]=0,K[p]=S>0?1:-1,h.push(K.x,K.y,K.z),u.push(Se/w),u.push(1-re/E),ee+=1}}for(let re=0;re<E;re++)for(let de=0;de<w;de++){let Se=d+de+O*re,Ae=d+de+O*(re+1),te=d+(de+1)+O*(re+1),B=d+(de+1)+O*re;l.push(Se,Ae,B),l.push(Ae,te,B),k+=6}a.addGroup(f,k,y),f+=k,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Ui={clone:Us,merge:$t},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends ui{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=r0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Vo=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new L,Lu=new se,Du=new se,qt=class extends Vo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,Lu,Du),t.subVectors(Du,Lu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_r*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=-90,_s=1,mc=class extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(gs,_s,e,t);s.layers=this.layers,this.add(s);let r=new qt(gs,_s,e,t);r.layers=this.layers,this.add(r);let o=new qt(gs,_s,e,t);o.layers=this.layers,this.add(o);let a=new qt(gs,_s,e,t);a.layers=this.layers,this.add(a);let l=new qt(gs,_s,e,t);l.layers=this.layers,this.add(l);let c=new qt(gs,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Go=class extends en{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ps,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gc=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Go(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kt,blending:Vn});r.uniforms.tEquirect.value=t;let o=new Ie(s,r),a=t.minFilter;return t.minFilter===ri&&(t.minFilter=gn),new mc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},pl=new L,l0=new L,c0=new Ye,Pn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=pl.subVectors(i,t).cross(l0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(pl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||c0.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new Pi,mo=new L,wr=class{constructor(e=new Pn,t=new Pn,i=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],b=s[13],x=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,g-f,v-p).normalize(),i[1].setComponents(l+r,d+c,g+f,v+p).normalize(),i[2].setComponents(l+o,d+h,g+m,v+b).normalize(),i[3].setComponents(l-o,d-h,g-m,v-b).normalize(),i[4].setComponents(l-a,d-u,g-_,v-x).normalize(),t===oi)i[5].setComponents(l+a,d+u,g+_,v+x).normalize();else if(t===Fo)i[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(mo.x=s.normal.x>0?e.max.x:e.min.x,mo.y=s.normal.y>0?e.max.y:e.min.y,mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};di=class n extends ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let b=p*d-o;for(let x=0;x<c;x++){let v=x*u-r;m.push(v,-b,0),_.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let x=b+c*p,v=b+c*(p+1),C=b+1+c*(p+1),S=b+1+c*p;f.push(x,v,S),f.push(v,C,S)}this.setIndex(f),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(_,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d0=`#ifdef USE_ALPHAHASH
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
#endif`,f0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_0=`#ifdef USE_AOMAP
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
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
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
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,T0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,U0=`#define PI 3.141592653589793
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
} // validated`,N0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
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
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lg=`PhysicalMaterial material;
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
#endif`,cg=`struct PhysicalMaterial {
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
}`,hg=`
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dg=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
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
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`float getShadowMask() {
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
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,e_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u_=`uniform sampler2D t2D;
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`#include <common>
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
}`,__=`#if DEPTH_PACKING == 3200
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
}`,v_=`#define DISTANCE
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
}`,y_=`#define DISTANCE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,T_=`uniform vec3 diffuse;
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
}`,w_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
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
}`,C_=`#define MATCAP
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
}`,R_=`#define MATCAP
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
}`,P_=`#define NORMAL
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
}`,I_=`#define NORMAL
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
}`,L_=`#define PHONG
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
}`,D_=`#define PHONG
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
}`,U_=`#define STANDARD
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
}`,N_=`#define STANDARD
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
}`,F_=`#define TOON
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
}`,O_=`#define TOON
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
}`,B_=`uniform float size;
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
}`,k_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,z_=`uniform vec3 color;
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
}`,V_=`uniform float rotation;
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
}`,G_=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:u0,alphahash_pars_fragment:d0,alphamap_fragment:f0,alphamap_pars_fragment:p0,alphatest_fragment:m0,alphatest_pars_fragment:g0,aomap_fragment:_0,aomap_pars_fragment:v0,batching_pars_vertex:y0,batching_vertex:M0,begin_vertex:x0,beginnormal_vertex:S0,bsdfs:b0,iridescence_fragment:E0,bumpmap_pars_fragment:T0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:R0,color_fragment:P0,color_pars_fragment:I0,color_pars_vertex:L0,color_vertex:D0,common:U0,cube_uv_reflection_fragment:N0,defaultnormal_vertex:F0,displacementmap_pars_vertex:O0,displacementmap_vertex:B0,emissivemap_fragment:k0,emissivemap_pars_fragment:H0,colorspace_fragment:z0,colorspace_pars_fragment:V0,envmap_fragment:G0,envmap_common_pars_fragment:W0,envmap_pars_fragment:X0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:ig,envmap_vertex:Y0,fog_vertex:Z0,fog_pars_vertex:$0,fog_fragment:K0,fog_pars_fragment:J0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:Q0,lights_lambert_fragment:eg,lights_lambert_pars_fragment:tg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:og,lights_phong_pars_fragment:ag,lights_physical_fragment:lg,lights_physical_pars_fragment:cg,lights_fragment_begin:hg,lights_fragment_maps:ug,lights_fragment_end:dg,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:mg,logdepthbuf_vertex:gg,map_fragment:_g,map_pars_fragment:vg,map_particle_fragment:yg,map_particle_pars_fragment:Mg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:bg,morphcolor_vertex:Eg,morphnormal_vertex:Tg,morphtarget_pars_vertex:wg,morphtarget_vertex:Ag,normal_fragment_begin:Cg,normal_fragment_maps:Rg,normal_pars_fragment:Pg,normal_pars_vertex:Ig,normal_vertex:Lg,normalmap_pars_fragment:Dg,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:Og,opaque_fragment:Bg,packing:kg,premultiplied_alpha_fragment:Hg,project_vertex:zg,dithering_fragment:Vg,dithering_pars_fragment:Gg,roughnessmap_fragment:Wg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Yg,shadowmap_vertex:Zg,shadowmask_pars_fragment:$g,skinbase_vertex:Kg,skinning_pars_vertex:Jg,skinning_vertex:jg,skinnormal_vertex:Qg,specularmap_fragment:e_,specularmap_pars_fragment:t_,tonemapping_fragment:n_,tonemapping_pars_fragment:i_,transmission_fragment:s_,transmission_pars_fragment:r_,uv_pars_fragment:o_,uv_pars_vertex:a_,uv_vertex:l_,worldpos_vertex:c_,background_vert:h_,background_frag:u_,backgroundCube_vert:d_,backgroundCube_frag:f_,cube_vert:p_,cube_frag:m_,depth_vert:g_,depth_frag:__,distanceRGBA_vert:v_,distanceRGBA_frag:y_,equirect_vert:M_,equirect_frag:x_,linedashed_vert:S_,linedashed_frag:b_,meshbasic_vert:E_,meshbasic_frag:T_,meshlambert_vert:w_,meshlambert_frag:A_,meshmatcap_vert:C_,meshmatcap_frag:R_,meshnormal_vert:P_,meshnormal_frag:I_,meshphong_vert:L_,meshphong_frag:D_,meshphysical_vert:U_,meshphysical_frag:N_,meshtoon_vert:F_,meshtoon_frag:O_,points_vert:B_,points_frag:k_,shadow_vert:H_,shadow_frag:z_,sprite_vert:V_,sprite_frag:G_},xe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Hn={basic:{uniforms:$t([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:$t([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:$t([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:$t([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:$t([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:$t([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:$t([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:$t([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:$t([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:$t([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:$t([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:$t([xe.common,xe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:$t([xe.lights,xe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Hn.physical={uniforms:$t([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};go={r:0,b:0,g:0},Gi=new Wn,W_=new et;Ns=class extends Vo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Es=4,Uu=[.125,.215,.35,.446,.526,.582],Yi=20,ml=new Ns,Nu=new Oe,gl=null,_l=0,vl=0,yl=!1,Xi=(1+Math.sqrt(5))/2,vs=1/Xi,Fu=[new L(-Xi,vs,0),new L(Xi,vs,0),new L(-vs,0,Xi),new L(vs,0,Xi),new L(0,Xi,-vs),new L(0,Xi,vs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Fs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gl,_l,vl),this._renderer.xr.enabled=yl,e.scissorTest=!1,_o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:hn,format:Ln,colorSpace:zs,depthBuffer:!1},s=Ou(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J_(r)),this._blurMaterial=j_(r,e,t)}return s}_compileMaterial(e){let t=new Ie(this._lodPlanes[0],e);this._renderer.compile(t,ml)}_sceneToCubeUV(e,t,i,s){let a=new qt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Nu),h.toneMapping=Ci,h.autoClear=!1;let f=new Jt({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),m=new Ie(new _n,f),_=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(Nu),_=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;_o(s,b*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ps||e.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;_o(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ml)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fu[(s-r-1)%Fu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ie(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Yi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Yi;g>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Yi}`);let p=[],b=0;for(let w=0;w<Yi;++w){let E=w/_,y=Math.exp(-E*E/2);p.push(y),w===0?b+=y:w<g&&(b+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-i;let v=this._sizeLods[s],C=3*v*(s>x-Es?s-x+Es:0),S=4*(this._cubeSize-v);_o(t,C,S,3*v,2*v),l.setRenderTarget(t),l.render(u,ml)}};Wo=class extends en{constructor(e,t,i,s,r,o,a,l,c,h=ws){if(h!==ws&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ws&&(i=Zi),i===void 0&&h===Ds&&(i=Ls),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kd=new en,Hu=new Wo(1,1),Hd=new ko,zd=new pc,Vd=new Go,zu=[],Vu=[],Gu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);_c=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Tv(t.type)}},vc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xv(t.type)}},yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ml=/(\w+)(\])?(\[|\.)?/g;Cs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);qv(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};Yv=37297,Zv=0;Zu=new Ye;vo=new L;iy=/^[ \t]*#include +<([\w\d./]+)>/gm;sy=new Map;oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;py=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sc(e),t.set(e,i)),i}},Sc=class{constructor(e){this.id=py++,this.code=e,this.usedTimes=0}};xy=0;bc=class extends ui{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ec=class extends ui{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`;Cy={[Rl]:Pl,[Il]:Ul,[Ll]:Nl,[Rs]:Dl,[Pl]:Rl,[Ul]:Il,[Nl]:Ll,[Dl]:Rs};Tc=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Lt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dy={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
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

}`,wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new en,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dt({vertexShader:Uy,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends ci{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=new wc,g=t.getContextAttributes(),p=null,b=null,x=[],v=[],C=new se,S=null,w=new qt;w.viewport=new ut;let E=new qt;E.viewport=new ut;let y=[w,E],M=new Tc,T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let B=x[te];return B===void 0&&(B=new yr,x[te]=B),B.getTargetRaySpace()},this.getControllerGrip=function(te){let B=x[te];return B===void 0&&(B=new yr,x[te]=B),B.getGripSpace()},this.getHand=function(te){let B=x[te];return B===void 0&&(B=new yr,x[te]=B),B.getHandSpace()};function U(te){let B=v.indexOf(te.inputSource);if(B===-1)return;let V=x[B];V!==void 0&&(V.update(te.inputSource,te.frame,c||o),V.dispatchEvent({type:te.type,data:te.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",O);for(let te=0;te<x.length;te++){let B=v[te];B!==null&&(v[te]=null,x[te].disconnect(B))}T=null,P=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let B={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new zt(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:li,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let B=null,V=null,F=null;g.depth&&(F=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=g.stencil?Ds:ws,V=g.stencil?Ls:Zi);let q={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(q),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new zt(d.textureWidth,d.textureHeight,{format:Ln,type:li,depthTexture:new Wo(d.textureWidth,d.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(te){for(let B=0;B<te.removed.length;B++){let V=te.removed[B],F=v.indexOf(V);F>=0&&(v[F]=null,x[F].disconnect(V))}for(let B=0;B<te.added.length;B++){let V=te.added[B],F=v.indexOf(V);if(F===-1){for(let Z=0;Z<x.length;Z++)if(Z>=v.length){v.push(V),F=Z;break}else if(v[Z]===null){v[Z]=V,F=Z;break}if(F===-1)break}let q=x[F];q&&q.connect(V)}}let z=new L,ee=new L;function k(te,B,V){z.setFromMatrixPosition(B.matrixWorld),ee.setFromMatrixPosition(V.matrixWorld);let F=z.distanceTo(ee),q=B.projectionMatrix.elements,Z=V.projectionMatrix.elements,ne=q[14]/(q[10]-1),ge=q[14]/(q[10]+1),X=(q[9]+1)/q[5],ie=(q[9]-1)/q[5],D=(q[8]-1)/q[0],ue=(Z[8]+1)/Z[0],ce=ne*D,ye=ne*ue,_e=F/(-D+ue),ke=_e*-D;if(B.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(ke),te.translateZ(_e),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),q[10]===-1)te.projectionMatrix.copy(B.projectionMatrix),te.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let Ee=ne+_e,I=ge+_e,A=ce-ke,$=ye+(F-ke),oe=X*ge/I*Ee,pe=ie*ge/I*Ee;te.projectionMatrix.makePerspective(A,$,oe,pe,Ee,I),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function K(te,B){B===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(B.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let B=te.near,V=te.far;_.texture!==null&&(_.depthNear>0&&(B=_.depthNear),_.depthFar>0&&(V=_.depthFar)),M.near=E.near=w.near=B,M.far=E.far=w.far=V,(T!==M.near||P!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,P=M.far),w.layers.mask=te.layers.mask|2,E.layers.mask=te.layers.mask|4,M.layers.mask=w.layers.mask|E.layers.mask;let F=te.parent,q=M.cameras;K(M,F);for(let Z=0;Z<q.length;Z++)K(q[Z],F);q.length===2?k(M,w,E):M.projectionMatrix.copy(w.projectionMatrix),re(te,M,F)};function re(te,B,V){V===null?te.matrix.copy(B.matrixWorld):(te.matrix.copy(V.matrixWorld),te.matrix.invert(),te.matrix.multiply(B.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(B.projectionMatrix),te.projectionMatrixInverse.copy(B.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Er*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let de=null;function Se(te,B){if(h=B.getViewerPose(c||o),m=B,h!==null){let V=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let F=!1;V.length!==M.cameras.length&&(M.cameras.length=0,F=!0);for(let Z=0;Z<V.length;Z++){let ne=V[Z],ge=null;if(f!==null)ge=f.getViewport(ne);else{let ie=u.getViewSubImage(d,ne);ge=ie.viewport,Z===0&&(e.setRenderTargetTextures(b,ie.colorTexture,d.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(b))}let X=y[Z];X===void 0&&(X=new qt,X.layers.enable(Z),X.viewport=new ut,y[Z]=X),X.matrix.fromArray(ne.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(ne.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(ge.x,ge.y,ge.width,ge.height),Z===0&&(M.matrix.copy(X.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),F===!0&&M.cameras.push(X)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")){let Z=u.getDepthInformation(V[0]);Z&&Z.isValid&&Z.texture&&_.init(e,Z,s.renderState)}}for(let V=0;V<x.length;V++){let F=v[V],q=x[V];F!==null&&q!==void 0&&q.update(F,B,c||o)}de&&de(te,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),m=null}let Ae=new Bd;Ae.setAnimationLoop(Se),this.setAnimationLoop=function(te){de=te},this.dispose=function(){}}},Wi=new Wn,Fy=new et;Xo=class{constructor(e={}){let{canvas:t=Gm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Et,this.toneMapping=Ci,this.toneMappingExposure=1;let v=this,C=!1,S=0,w=0,E=null,y=-1,M=null,T=new ut,P=new ut,U=null,N=new Oe(0),O=0,z=t.width,ee=t.height,k=1,K=null,re=null,de=new ut(0,0,z,ee),Se=new ut(0,0,z,ee),Ae=!1,te=new wr,B=!1,V=!1,F=new et,q=new et,Z=new L,ne=new ut,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},X=!1;function ie(){return E===null?k:1}let D=i;function ue(R,G){return t.getContext(R,G)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kc}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",we,!1),D===null){let G="webgl2";if(D=ue(G,R),D===null)throw ue(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ce,ye,_e,ke,Ee,I,A,$,oe,pe,ae,De,Me,Re,$e,me,Le,ze,J,le,Pe,Te,Ve,H;function fe(){ce=new ev(D),ce.init(),Te=new Ly(D,ce),ye=new Z_(D,ce,e,Te),_e=new Ry(D,ce),ye.reverseDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),ke=new iv(D),Ee=new gy,I=new Iy(D,ce,_e,Ee,ye,Te,ke),A=new K_(v),$=new Q_(v),oe=new h0(D),Ve=new q_(D,oe),pe=new tv(D,oe,ke,Ve),ae=new rv(D,pe,oe,ke),J=new sv(D,ye,I),me=new $_(Ee),De=new my(v,A,$,ce,ye,Ve,me),Me=new Oy(v,Ee),Re=new vy,$e=new Ey(ce),ze=new X_(v,A,$,_e,ae,f,l),Le=new Ay(v,ae,ye),H=new By(D,ke,ye,_e),le=new Y_(D,ce,ke),Pe=new nv(D,ce,ke),ke.programs=De.programs,v.capabilities=ye,v.extensions=ce,v.properties=Ee,v.renderLists=Re,v.shadowMap=Le,v.state=_e,v.info=ke}fe();let Y=new Ac(v,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=ce.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ce.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(z,ee,!1))},this.getSize=function(R){return R.set(z,ee)},this.setSize=function(R,G,j=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,ee=G,t.width=Math.floor(R*k),t.height=Math.floor(G*k),j===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(z*k,ee*k).floor()},this.setDrawingBufferSize=function(R,G,j){z=R,ee=G,k=j,t.width=Math.floor(R*j),t.height=Math.floor(G*j),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(de)},this.setViewport=function(R,G,j,Q){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,G,j,Q),_e.viewport(T.copy(de).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(Se)},this.setScissor=function(R,G,j,Q){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,G,j,Q),_e.scissor(P.copy(Se).multiplyScalar(k).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(R){_e.setScissorTest(Ae=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(R=!0,G=!0,j=!0){let Q=0;if(R){let W=!1;if(E!==null){let ve=E.texture.format;W=ve===lh||ve===ah||ve===oh}if(W){let ve=E.texture.type,Ce=ve===li||ve===Zi||ve===br||ve===Ls||ve===ih||ve===sh,Ue=ze.getClearColor(),Ne=ze.getClearAlpha(),Xe=Ue.r,Ke=Ue.g,Fe=Ue.b;Ce?(m[0]=Xe,m[1]=Ke,m[2]=Fe,m[3]=Ne,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Xe,_[1]=Ke,_[2]=Fe,_[3]=Ne,D.clearBufferiv(D.COLOR,0,_))}else Q|=D.COLOR_BUFFER_BIT}G&&(Q|=D.DEPTH_BUFFER_BIT),j&&(Q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Re.dispose(),$e.dispose(),Ee.dispose(),A.dispose(),$.dispose(),ae.dispose(),Ve.dispose(),H.dispose(),De.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Kh),Y.removeEventListener("sessionend",Jh),Bi.stop()};function he(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let R=ke.autoReset,G=Le.enabled,j=Le.autoUpdate,Q=Le.needsUpdate,W=Le.type;fe(),ke.autoReset=R,Le.enabled=G,Le.autoUpdate=j,Le.needsUpdate=Q,Le.type=W}function we(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function qe(R){let G=R.target;G.removeEventListener("dispose",qe),bt(G)}function bt(R){Gt(R),Ee.remove(R)}function Gt(R){let G=Ee.get(R).programs;G!==void 0&&(G.forEach(function(j){De.releaseProgram(j)}),R.isShaderMaterial&&De.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,j,Q,W,ve){G===null&&(G=ge);let Ce=W.isMesh&&W.matrixWorld.determinant()<0,Ue=Fp(R,G,j,Q,W);_e.setMaterial(Q,Ce);let Ne=j.index,Xe=1;if(Q.wireframe===!0){if(Ne=pe.getWireframeAttribute(j),Ne===void 0)return;Xe=2}let Ke=j.drawRange,Fe=j.attributes.position,nt=Ke.start*Xe,gt=(Ke.start+Ke.count)*Xe;ve!==null&&(nt=Math.max(nt,ve.start*Xe),gt=Math.min(gt,(ve.start+ve.count)*Xe)),Ne!==null?(nt=Math.max(nt,0),gt=Math.min(gt,Ne.count)):Fe!=null&&(nt=Math.max(nt,0),gt=Math.min(gt,Fe.count));let _t=gt-nt;if(_t<0||_t===1/0)return;Ve.setup(W,Q,Ue,j,Ne);let Qt,it=le;if(Ne!==null&&(Qt=oe.get(Ne),it=Pe,it.setIndex(Qt)),W.isMesh)Q.wireframe===!0?(_e.setLineWidth(Q.wireframeLinewidth*ie()),it.setMode(D.LINES)):it.setMode(D.TRIANGLES);else if(W.isLine){let Be=Q.linewidth;Be===void 0&&(Be=1),_e.setLineWidth(Be*ie()),W.isLineSegments?it.setMode(D.LINES):W.isLineLoop?it.setMode(D.LINE_LOOP):it.setMode(D.LINE_STRIP)}else W.isPoints?it.setMode(D.POINTS):W.isSprite&&it.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)it.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))it.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Be=W._multiDrawStarts,Jn=W._multiDrawCounts,st=W._multiDrawCount,wn=Ne?oe.get(Ne).bytesPerElement:1,ss=Ee.get(Q).currentProgram.getUniforms();for(let sn=0;sn<st;sn++)ss.setValue(D,"_gl_DrawID",sn),it.render(Be[sn]/wn,Jn[sn])}else if(W.isInstancedMesh)it.renderInstances(nt,_t,W.count);else if(j.isInstancedBufferGeometry){let Be=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Jn=Math.min(j.instanceCount,Be);it.renderInstances(nt,_t,Jn)}else it.render(nt,_t)};function at(R,G,j){R.transparent===!0&&R.side===mn&&R.forceSinglePass===!1?(R.side=kt,R.needsUpdate=!0,Kr(R,G,j),R.side=ln,R.needsUpdate=!0,Kr(R,G,j),R.side=mn):Kr(R,G,j)}this.compile=function(R,G,j=null){j===null&&(j=R),p=$e.get(j),p.init(G),x.push(p),j.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==j&&R.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let Q=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ve=W.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let Ue=ve[Ce];at(Ue,j,W),Q.add(Ue)}else at(ve,j,W),Q.add(ve)}),x.pop(),p=null,Q},this.compileAsync=function(R,G,j=null){let Q=this.compile(R,G,j);return new Promise(W=>{function ve(){if(Q.forEach(function(Ce){Ee.get(Ce).currentProgram.isReady()&&Q.delete(Ce)}),Q.size===0){W(R);return}setTimeout(ve,10)}ce.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Tn=null;function Kn(R){Tn&&Tn(R)}function Kh(){Bi.stop()}function Jh(){Bi.start()}let Bi=new Bd;Bi.setAnimationLoop(Kn),typeof self!="undefined"&&Bi.setContext(self),this.setAnimationLoop=function(R){Tn=R,Y.setAnimationLoop(R),R===null?Bi.stop():Bi.start()},Y.addEventListener("sessionstart",Kh),Y.addEventListener("sessionend",Jh),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(G),G=Y.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,G,E),p=$e.get(R,x.length),p.init(G),x.push(p),q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),te.setFromProjectionMatrix(q),V=this.localClippingEnabled,B=me.init(this.clippingPlanes,V),g=Re.get(R,b.length),g.init(),b.push(g),Y.enabled===!0&&Y.isPresenting===!0){let ve=v.xr.getDepthSensingMesh();ve!==null&&Wa(ve,G,-1/0,v.sortObjects)}Wa(R,G,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(K,re),X=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,X&&ze.addToRenderList(g,R),this.info.render.frame++,B===!0&&me.beginShadows();let j=p.state.shadowsArray;Le.render(j,R,G),B===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,W=g.transmissive;if(p.setupLights(),G.isArrayCamera){let ve=G.cameras;if(W.length>0)for(let Ce=0,Ue=ve.length;Ce<Ue;Ce++){let Ne=ve[Ce];Qh(Q,W,R,Ne)}X&&ze.render(R);for(let Ce=0,Ue=ve.length;Ce<Ue;Ce++){let Ne=ve[Ce];jh(g,R,Ne,Ne.viewport)}}else W.length>0&&Qh(Q,W,R,G),X&&ze.render(R),jh(g,R,G);E!==null&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(v,R,G),Ve.resetDefaultState(),y=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],B===!0&&me.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Wa(R,G,j,Q){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||te.intersectsSprite(R)){Q&&ne.setFromMatrixPosition(R.matrixWorld).applyMatrix4(q);let Ce=ae.update(R),Ue=R.material;Ue.visible&&g.push(R,Ce,Ue,j,ne.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||te.intersectsObject(R))){let Ce=ae.update(R),Ue=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ne.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ne.copy(Ce.boundingSphere.center)),ne.applyMatrix4(R.matrixWorld).applyMatrix4(q)),Array.isArray(Ue)){let Ne=Ce.groups;for(let Xe=0,Ke=Ne.length;Xe<Ke;Xe++){let Fe=Ne[Xe],nt=Ue[Fe.materialIndex];nt&&nt.visible&&g.push(R,Ce,nt,j,ne.z,Fe)}}else Ue.visible&&g.push(R,Ce,Ue,j,ne.z,null)}}let ve=R.children;for(let Ce=0,Ue=ve.length;Ce<Ue;Ce++)Wa(ve[Ce],G,j,Q)}function jh(R,G,j,Q){let W=R.opaque,ve=R.transmissive,Ce=R.transparent;p.setupLightsView(j),B===!0&&me.setGlobalState(v.clippingPlanes,j),Q&&_e.viewport(T.copy(Q)),W.length>0&&$r(W,G,j),ve.length>0&&$r(ve,G,j),Ce.length>0&&$r(Ce,G,j),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Qh(R,G,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new zt(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?hn:li,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let ve=p.state.transmissionRenderTarget[Q.id],Ce=Q.viewport||T;ve.setSize(Ce.z,Ce.w);let Ue=v.getRenderTarget();v.setRenderTarget(ve),v.getClearColor(N),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),X&&ze.render(j);let Ne=v.toneMapping;v.toneMapping=Ci;let Xe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),B===!0&&me.setGlobalState(v.clippingPlanes,Q),$r(R,j,Q),I.updateMultisampleRenderTarget(ve),I.updateRenderTargetMipmap(ve),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Fe=0,nt=G.length;Fe<nt;Fe++){let gt=G[Fe],_t=gt.object,Qt=gt.geometry,it=gt.material,Be=gt.group;if(it.side===mn&&_t.layers.test(Q.layers)){let Jn=it.side;it.side=kt,it.needsUpdate=!0,eu(_t,j,Q,Qt,it,Be),it.side=Jn,it.needsUpdate=!0,Ke=!0}}Ke===!0&&(I.updateMultisampleRenderTarget(ve),I.updateRenderTargetMipmap(ve))}v.setRenderTarget(Ue),v.setClearColor(N,O),Xe!==void 0&&(Q.viewport=Xe),v.toneMapping=Ne}function $r(R,G,j){let Q=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ve=R.length;W<ve;W++){let Ce=R[W],Ue=Ce.object,Ne=Ce.geometry,Xe=Q===null?Ce.material:Q,Ke=Ce.group;Ue.layers.test(j.layers)&&eu(Ue,G,j,Ne,Xe,Ke)}}function eu(R,G,j,Q,W,ve){R.onBeforeRender(v,G,j,Q,W,ve),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(v,G,j,Q,R,ve),W.transparent===!0&&W.side===mn&&W.forceSinglePass===!1?(W.side=kt,W.needsUpdate=!0,v.renderBufferDirect(j,G,Q,W,R,ve),W.side=ln,W.needsUpdate=!0,v.renderBufferDirect(j,G,Q,W,R,ve),W.side=mn):v.renderBufferDirect(j,G,Q,W,R,ve),R.onAfterRender(v,G,j,Q,W,ve)}function Kr(R,G,j){G.isScene!==!0&&(G=ge);let Q=Ee.get(R),W=p.state.lights,ve=p.state.shadowsArray,Ce=W.state.version,Ue=De.getParameters(R,W.state,ve,G,j),Ne=De.getProgramCacheKey(Ue),Xe=Q.programs;Q.environment=R.isMeshStandardMaterial?G.environment:null,Q.fog=G.fog,Q.envMap=(R.isMeshStandardMaterial?$:A).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",qe),Xe=new Map,Q.programs=Xe);let Ke=Xe.get(Ne);if(Ke!==void 0){if(Q.currentProgram===Ke&&Q.lightsStateVersion===Ce)return nu(R,Ue),Ke}else Ue.uniforms=De.getUniforms(R),R.onBeforeCompile(Ue,v),Ke=De.acquireProgram(Ue,Ne),Xe.set(Ne,Ke),Q.uniforms=Ue.uniforms;let Fe=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=me.uniform),nu(R,Ue),Q.needsLights=Bp(R),Q.lightsStateVersion=Ce,Q.needsLights&&(Fe.ambientLightColor.value=W.state.ambient,Fe.lightProbe.value=W.state.probe,Fe.directionalLights.value=W.state.directional,Fe.directionalLightShadows.value=W.state.directionalShadow,Fe.spotLights.value=W.state.spot,Fe.spotLightShadows.value=W.state.spotShadow,Fe.rectAreaLights.value=W.state.rectArea,Fe.ltc_1.value=W.state.rectAreaLTC1,Fe.ltc_2.value=W.state.rectAreaLTC2,Fe.pointLights.value=W.state.point,Fe.pointLightShadows.value=W.state.pointShadow,Fe.hemisphereLights.value=W.state.hemi,Fe.directionalShadowMap.value=W.state.directionalShadowMap,Fe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Fe.spotShadowMap.value=W.state.spotShadowMap,Fe.spotLightMatrix.value=W.state.spotLightMatrix,Fe.spotLightMap.value=W.state.spotLightMap,Fe.pointShadowMap.value=W.state.pointShadowMap,Fe.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=Ke,Q.uniformsList=null,Ke}function tu(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Cs.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function nu(R,G){let j=Ee.get(R);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Fp(R,G,j,Q,W){G.isScene!==!0&&(G=ge),I.resetTextureUnits();let ve=G.fog,Ce=Q.isMeshStandardMaterial?G.environment:null,Ue=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:zs,Ne=(Q.isMeshStandardMaterial?$:A).get(Q.envMap||Ce),Xe=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ke=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Fe=!!j.morphAttributes.position,nt=!!j.morphAttributes.normal,gt=!!j.morphAttributes.color,_t=Ci;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(_t=v.toneMapping);let Qt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,it=Qt!==void 0?Qt.length:0,Be=Ee.get(Q),Jn=p.state.lights;if(B===!0&&(V===!0||R!==M)){let fn=R===M&&Q.id===y;me.setState(Q,R,fn)}let st=!1;Q.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Jn.state.version||Be.outputColorSpace!==Ue||W.isBatchedMesh&&Be.batching===!1||!W.isBatchedMesh&&Be.batching===!0||W.isBatchedMesh&&Be.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Be.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Be.instancing===!1||!W.isInstancedMesh&&Be.instancing===!0||W.isSkinnedMesh&&Be.skinning===!1||!W.isSkinnedMesh&&Be.skinning===!0||W.isInstancedMesh&&Be.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Be.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Be.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Be.instancingMorph===!1&&W.morphTexture!==null||Be.envMap!==Ne||Q.fog===!0&&Be.fog!==ve||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==me.numPlanes||Be.numIntersection!==me.numIntersection)||Be.vertexAlphas!==Xe||Be.vertexTangents!==Ke||Be.morphTargets!==Fe||Be.morphNormals!==nt||Be.morphColors!==gt||Be.toneMapping!==_t||Be.morphTargetsCount!==it)&&(st=!0):(st=!0,Be.__version=Q.version);let wn=Be.currentProgram;st===!0&&(wn=Kr(Q,G,W));let ss=!1,sn=!1,ir=!1,vt=wn.getUniforms(),kn=Be.uniforms;if(_e.useProgram(wn.program)&&(ss=!0,sn=!0,ir=!0),Q.id!==y&&(y=Q.id,sn=!0),ss||M!==R){_e.buffers.depth.getReversed()?(F.copy(R.projectionMatrix),Xm(F),qm(F),vt.setValue(D,"projectionMatrix",F)):vt.setValue(D,"projectionMatrix",R.projectionMatrix),vt.setValue(D,"viewMatrix",R.matrixWorldInverse);let _i=vt.map.cameraPosition;_i!==void 0&&_i.setValue(D,Z.setFromMatrixPosition(R.matrixWorld)),ye.logarithmicDepthBuffer&&vt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&vt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,sn=!0,ir=!0)}if(W.isSkinnedMesh){vt.setOptional(D,W,"bindMatrix"),vt.setOptional(D,W,"bindMatrixInverse");let fn=W.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),vt.setValue(D,"boneTexture",fn.boneTexture,I))}W.isBatchedMesh&&(vt.setOptional(D,W,"batchingTexture"),vt.setValue(D,"batchingTexture",W._matricesTexture,I),vt.setOptional(D,W,"batchingIdTexture"),vt.setValue(D,"batchingIdTexture",W._indirectTexture,I),vt.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&vt.setValue(D,"batchingColorTexture",W._colorsTexture,I));let sr=j.morphAttributes;if((sr.position!==void 0||sr.normal!==void 0||sr.color!==void 0)&&J.update(W,j,wn),(sn||Be.receiveShadow!==W.receiveShadow)&&(Be.receiveShadow=W.receiveShadow,vt.setValue(D,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(kn.envMap.value=Ne,kn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&G.environment!==null&&(kn.envMapIntensity.value=G.environmentIntensity),sn&&(vt.setValue(D,"toneMappingExposure",v.toneMappingExposure),Be.needsLights&&Op(kn,ir),ve&&Q.fog===!0&&Me.refreshFogUniforms(kn,ve),Me.refreshMaterialUniforms(kn,Q,k,ee,p.state.transmissionRenderTarget[R.id]),Cs.upload(D,tu(Be),kn,I)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Cs.upload(D,tu(Be),kn,I),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&vt.setValue(D,"center",W.center),vt.setValue(D,"modelViewMatrix",W.modelViewMatrix),vt.setValue(D,"normalMatrix",W.normalMatrix),vt.setValue(D,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let fn=Q.uniformsGroups;for(let _i=0,vi=fn.length;_i<vi;_i++){let iu=fn[_i];H.update(iu,wn),H.bind(iu,wn)}}return wn}function Op(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Bp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,G,j){Ee.get(R.texture).__webglTexture=G,Ee.get(R.depthTexture).__webglTexture=j;let Q=Ee.get(R);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=j===void 0,Q.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,G){let j=Ee.get(R);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,j=0){E=R,S=G,w=j;let Q=!0,W=null,ve=!1,Ce=!1;if(R){let Ne=Ee.get(R);if(Ne.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(D.FRAMEBUFFER,null),Q=!1;else if(Ne.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Ne.__hasExternalTextures)I.rebindTextures(R,Ee.get(R.texture).__webglTexture,Ee.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Fe=R.depthTexture;if(Ne.__boundDepthTexture!==Fe){if(Fe!==null&&Ee.has(Fe)&&(R.width!==Fe.image.width||R.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ce=!0);let Ke=Ee.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[G])?W=Ke[G][j]:W=Ke[G],ve=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?W=Ee.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?W=Ke[j]:W=Ke,T.copy(R.viewport),P.copy(R.scissor),U=R.scissorTest}else T.copy(de).multiplyScalar(k).floor(),P.copy(Se).multiplyScalar(k).floor(),U=Ae;if(_e.bindFramebuffer(D.FRAMEBUFFER,W)&&Q&&_e.drawBuffers(R,W),_e.viewport(T),_e.scissor(P),_e.setScissorTest(U),ve){let Ne=Ee.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ne.__webglTexture,j)}else if(Ce){let Ne=Ee.get(R.texture),Xe=G||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ne.__webglTexture,j||0,Xe)}y=-1},this.readRenderTargetPixels=function(R,G,j,Q,W,ve,Ce){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue){_e.bindFramebuffer(D.FRAMEBUFFER,Ue);try{let Ne=R.texture,Xe=Ne.format,Ke=Ne.type;if(!ye.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-Q&&j>=0&&j<=R.height-W&&D.readPixels(G,j,Q,W,Te.convert(Xe),Te.convert(Ke),ve)}finally{let Ne=E!==null?Ee.get(E).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(R,G,j,Q,W,ve,Ce){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue){let Ne=R.texture,Xe=Ne.format,Ke=Ne.type;if(!ye.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=R.width-Q&&j>=0&&j<=R.height-W){_e.bindFramebuffer(D.FRAMEBUFFER,Ue);let Fe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Fe),D.bufferData(D.PIXEL_PACK_BUFFER,ve.byteLength,D.STREAM_READ),D.readPixels(G,j,Q,W,Te.convert(Xe),Te.convert(Ke),0);let nt=E!==null?Ee.get(E).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,nt);let gt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Wm(D,gt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Fe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ve),D.deleteBuffer(Fe),D.deleteSync(gt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,G=null,j=0){R.isTexture!==!0&&(mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,R=arguments[1]);let Q=Math.pow(2,-j),W=Math.floor(R.image.width*Q),ve=Math.floor(R.image.height*Q),Ce=G!==null?G.x:0,Ue=G!==null?G.y:0;I.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,Ce,Ue,W,ve),_e.unbindTexture()},this.copyTextureToTexture=function(R,G,j=null,Q=null,W=0){R.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1],G=arguments[2],W=arguments[3]||0,j=null);let ve,Ce,Ue,Ne,Xe,Ke,Fe,nt,gt,_t=R.isCompressedTexture?R.mipmaps[W]:R.image;j!==null?(ve=j.max.x-j.min.x,Ce=j.max.y-j.min.y,Ue=j.isBox3?j.max.z-j.min.z:1,Ne=j.min.x,Xe=j.min.y,Ke=j.isBox3?j.min.z:0):(ve=_t.width,Ce=_t.height,Ue=_t.depth||1,Ne=0,Xe=0,Ke=0),Q!==null?(Fe=Q.x,nt=Q.y,gt=Q.z):(Fe=0,nt=0,gt=0);let Qt=Te.convert(G.format),it=Te.convert(G.type),Be;G.isData3DTexture?(I.setTexture3D(G,0),Be=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),Be=D.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),Be=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let Jn=D.getParameter(D.UNPACK_ROW_LENGTH),st=D.getParameter(D.UNPACK_IMAGE_HEIGHT),wn=D.getParameter(D.UNPACK_SKIP_PIXELS),ss=D.getParameter(D.UNPACK_SKIP_ROWS),sn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,_t.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ne),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ke);let ir=R.isDataArrayTexture||R.isData3DTexture,vt=G.isDataArrayTexture||G.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let kn=Ee.get(R),sr=Ee.get(G),fn=Ee.get(kn.__renderTarget),_i=Ee.get(sr.__renderTarget);_e.bindFramebuffer(D.READ_FRAMEBUFFER,fn.__webglFramebuffer),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let vi=0;vi<Ue;vi++)ir&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(R).__webglTexture,W,Ke+vi),R.isDepthTexture?(vt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(G).__webglTexture,W,gt+vi),D.blitFramebuffer(Ne,Xe,ve,Ce,Fe,nt,ve,Ce,D.DEPTH_BUFFER_BIT,D.NEAREST)):vt?D.copyTexSubImage3D(Be,W,Fe,nt,gt+vi,Ne,Xe,ve,Ce):D.copyTexSubImage2D(Be,W,Fe,nt,gt+vi,Ne,Xe,ve,Ce);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else vt?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Be,W,Fe,nt,gt,ve,Ce,Ue,Qt,it,_t.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(Be,W,Fe,nt,gt,ve,Ce,Ue,Qt,_t.data):D.texSubImage3D(Be,W,Fe,nt,gt,ve,Ce,Ue,Qt,it,_t):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,W,Fe,nt,ve,Ce,Qt,it,_t.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,W,Fe,nt,_t.width,_t.height,Qt,_t.data):D.texSubImage2D(D.TEXTURE_2D,W,Fe,nt,ve,Ce,Qt,it,_t);D.pixelStorei(D.UNPACK_ROW_LENGTH,Jn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,st),D.pixelStorei(D.UNPACK_SKIP_PIXELS,wn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ss),D.pixelStorei(D.UNPACK_SKIP_IMAGES,sn),W===0&&G.generateMipmaps&&D.generateMipmap(Be),_e.unbindTexture()},this.copyTextureToTexture3D=function(R,G,j=null,Q=null,W=0){return R.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Q=arguments[1]||null,R=arguments[2],G=arguments[3],W=arguments[4]||0),mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,G,j,Q,W)},this.initRenderTarget=function(R){Ee.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),_e.unbindTexture()},this.resetState=function(){S=0,w=0,E=null,_e.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}},qo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yo=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uc,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new L,Zo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=In(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=lt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fi=class extends ui{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cr=new L,Ms=new L,xs=new L,Ss=new se,hr=new se,Gd=new et,yo=new L,ur=new L,Mo=new L,sd=new se,xl=new se,rd=new se,Ii=class extends Tt{constructor(e=new fi){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Cc(t,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new Zo(i,3,0,!1)),ys.setAttribute("uv",new Zo(i,2,3,!1))}this.geometry=ys,this.material=e,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),Gd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-xs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;xo(yo.set(-.5,-.5,0),xs,o,Ms,s,r),xo(ur.set(.5,-.5,0),xs,o,Ms,s,r),xo(Mo.set(.5,.5,0),xs,o,Ms,s,r),sd.set(0,0),xl.set(1,0),rd.set(1,1);let a=e.ray.intersectTriangle(yo,ur,Mo,!1,cr);if(a===null&&(xo(ur.set(-.5,.5,0),xs,o,Ms,s,r),xl.set(0,1),a=e.ray.intersectTriangle(yo,Mo,ur,!1,cr),a===null))return;let l=e.ray.origin.distanceTo(cr);l<e.near||l>e.far||t.push({distance:l,point:cr.clone(),uv:wi.getInterpolation(cr,yo,ur,Mo,sd,xl,rd,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Rc=class extends en{constructor(e=null,t=1,i=1,s,r,o,a,l,c=an,h=an,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$o=class extends tt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new et,od=new et,So=[],ad=new hi,ky=new et,dr=new Ie,fr=new Pi,Os=class extends Ie{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ky)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bs),ad.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(ad)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bs),fr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(i),e.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),od.multiplyMatrices(i,bs),dr.matrixWorld=od,dr.raycast(e,So);for(let o=0,a=So.length;o<a;o++){let l=So[o];l.instanceId=r,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rc(new Float32Array(s*this.count),s,this.count,rh,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Pc=class extends ui{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ld=new et,Ic=new $i,bo=new Pi,Eo=new L,Xn=class extends Tt{constructor(e=new ct,t=new Pc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;ld.copy(s).invert(),Ic.copy(e.ray).applyMatrix4(ld);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=c.getX(m);Eo.fromBufferAttribute(u,g),cd(Eo,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Eo.fromBufferAttribute(u,m),cd(Eo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Dn=class extends en{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],r=[],o=[],a=new L,l=new et;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ar=class extends vn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lc=class extends Ar{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};To=new L,Sl=new uh,bl=new uh,El=new uh,yn=class extends vn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(To.subVectors(s[0],s[1]).add(s[0]),c=To);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(To.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=To),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Sl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),bl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),El.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),bl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),El.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Sl.calc(l),bl.calc(l),El.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ko=class extends vn{constructor(e=new se,t=new se,i=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xr(e,s.x,r.x,o.x,a.x),xr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dc=class extends vn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xr(e,s.x,r.x,o.x,a.x),xr(e,s.y,r.y,o.y,a.y),xr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends vn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends vn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends vn{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Mr(e,s.x,r.x,o.x),Mr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends vn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Mr(e,s.x,r.x,o.x),Mr(e,s.y,r.y,o.y),Mr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(hd(a,l.x,c.x,h.x,u.x),hd(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},ta=Object.freeze({__proto__:null,ArcCurve:Lc,CatmullRomCurve3:yn,CubicBezierCurve:Ko,CubicBezierCurve3:Dc,EllipseCurve:Ar,LineCurve:Jo,LineCurve3:Cr,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Qo,SplineCurve:ea}),Uc=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ta[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ta[s.type]().fromJSON(s))}return this}},na=class extends Uc{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Jo(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new jo(this.currentPoint.clone(),new se(e,t),new se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Ko(this.currentPoint.clone(),new se(e,t),new se(i,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ea(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Ar(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rr=class n extends ct{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ct(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,d=new se,f=new L,m=new L,_=new L,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let b=0;b<=t;b++){let x=i+b*h*s,v=Math.sin(x),C=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*C,o.push(u.x,u.y,u.z),d.x=b/t,d.y=S/(e.length-1),a.push(d.x,d.y);let w=l[3*S+0]*v,E=l[3*S+1],y=l[3*S+0]*C;c.push(w,E,y)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let v=x+b*e.length,C=v,S=v+e.length,w=v+e.length+1,E=v+1;r.push(C,S,E),r.push(w,E,S)}this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},pi=class n extends ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nt=class n extends ct{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=i/2,p=0;b(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(f,2));function b(){let v=new L,C=new L,S=0,w=(t-e)/i;for(let E=0;E<=r;E++){let y=[],M=E/r,T=M*(t-e)+e;for(let P=0;P<=s;P++){let U=P/s,N=U*l+a,O=Math.sin(N),z=Math.cos(N);C.x=T*O,C.y=-M*i+g,C.z=T*z,u.push(C.x,C.y,C.z),v.set(O,w,z).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-M),y.push(m++)}_.push(y)}for(let E=0;E<s;E++)for(let y=0;y<r;y++){let M=_[y][E],T=_[y+1][E],P=_[y+1][E+1],U=_[y][E+1];(e>0||y!==0)&&(h.push(M,T,U),S+=3),(t>0||y!==r-1)&&(h.push(T,P,U),S+=3)}c.addGroup(p,S,0),p+=S}function x(v){let C=m,S=new se,w=new L,E=0,y=v===!0?e:t,M=v===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;let T=m;for(let P=0;P<=s;P++){let N=P/s*l+a,O=Math.cos(N),z=Math.sin(N);w.x=y*z,w.y=g*M,w.z=y*O,u.push(w.x,w.y,w.z),d.push(0,M,0),S.x=O*.5+.5,S.y=z*.5*M+.5,f.push(S.x,S.y),m++}for(let P=0;P<s;P++){let U=C+P,N=T+P;v===!0?h.push(N,N+1,U):h.push(N+1,N,U),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Li=class n extends Nt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Di=class extends na{constructor(e){super(e),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new na().fromJSON(s))}return this}},Yy={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Wd(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=jy(n,e,r,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let m=t;m<s;m+=t)u=n[m],d=n[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Pr(r,o,t,a,l,f,0),o}};Ri=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];dd(e),fd(i,e);let o=e.length;t.forEach(dd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,fd(i,t[l]);let a=Yy.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Bs=class n extends ct{constructor(e=new Di([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ge(s,3)),this.setAttribute("uv",new Ge(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:h1,x,v=!1,C,S,w,E;p&&(x=p.getSpacedPoints(h),v=!0,d=!1,C=p.computeFrenetFrames(h,!1),S=new L,w=new L,E=new L),d||(g=0,f=0,m=0,_=0);let y=a.extractPoints(c),M=y.shape,T=y.holes;if(!Ri.isClockWise(M)){M=M.reverse();for(let X=0,ie=T.length;X<ie;X++){let D=T[X];Ri.isClockWise(D)&&(T[X]=D.reverse())}}let U=Ri.triangulateShape(M,T),N=M;for(let X=0,ie=T.length;X<ie;X++){let D=T[X];M=M.concat(D)}function O(X,ie,D){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(ie,D)}let z=M.length,ee=U.length;function k(X,ie,D){let ue,ce,ye,_e=X.x-ie.x,ke=X.y-ie.y,Ee=D.x-X.x,I=D.y-X.y,A=_e*_e+ke*ke,$=_e*I-ke*Ee;if(Math.abs($)>Number.EPSILON){let oe=Math.sqrt(A),pe=Math.sqrt(Ee*Ee+I*I),ae=ie.x-ke/oe,De=ie.y+_e/oe,Me=D.x-I/pe,Re=D.y+Ee/pe,$e=((Me-ae)*I-(Re-De)*Ee)/(_e*I-ke*Ee);ue=ae+_e*$e-X.x,ce=De+ke*$e-X.y;let me=ue*ue+ce*ce;if(me<=2)return new se(ue,ce);ye=Math.sqrt(me/2)}else{let oe=!1;_e>Number.EPSILON?Ee>Number.EPSILON&&(oe=!0):_e<-Number.EPSILON?Ee<-Number.EPSILON&&(oe=!0):Math.sign(ke)===Math.sign(I)&&(oe=!0),oe?(ue=-ke,ce=_e,ye=Math.sqrt(A)):(ue=_e,ce=ke,ye=Math.sqrt(A/2))}return new se(ue/ye,ce/ye)}let K=[];for(let X=0,ie=N.length,D=ie-1,ue=X+1;X<ie;X++,D++,ue++)D===ie&&(D=0),ue===ie&&(ue=0),K[X]=k(N[X],N[D],N[ue]);let re=[],de,Se=K.concat();for(let X=0,ie=T.length;X<ie;X++){let D=T[X];de=[];for(let ue=0,ce=D.length,ye=ce-1,_e=ue+1;ue<ce;ue++,ye++,_e++)ye===ce&&(ye=0),_e===ce&&(_e=0),de[ue]=k(D[ue],D[ye],D[_e]);re.push(de),Se=Se.concat(de)}for(let X=0;X<g;X++){let ie=X/g,D=f*Math.cos(ie*Math.PI/2),ue=m*Math.sin(ie*Math.PI/2)+_;for(let ce=0,ye=N.length;ce<ye;ce++){let _e=O(N[ce],K[ce],ue);F(_e.x,_e.y,-D)}for(let ce=0,ye=T.length;ce<ye;ce++){let _e=T[ce];de=re[ce];for(let ke=0,Ee=_e.length;ke<Ee;ke++){let I=O(_e[ke],de[ke],ue);F(I.x,I.y,-D)}}}let Ae=m+_;for(let X=0;X<z;X++){let ie=d?O(M[X],Se[X],Ae):M[X];v?(w.copy(C.normals[0]).multiplyScalar(ie.x),S.copy(C.binormals[0]).multiplyScalar(ie.y),E.copy(x[0]).add(w).add(S),F(E.x,E.y,E.z)):F(ie.x,ie.y,0)}for(let X=1;X<=h;X++)for(let ie=0;ie<z;ie++){let D=d?O(M[ie],Se[ie],Ae):M[ie];v?(w.copy(C.normals[X]).multiplyScalar(D.x),S.copy(C.binormals[X]).multiplyScalar(D.y),E.copy(x[X]).add(w).add(S),F(E.x,E.y,E.z)):F(D.x,D.y,u/h*X)}for(let X=g-1;X>=0;X--){let ie=X/g,D=f*Math.cos(ie*Math.PI/2),ue=m*Math.sin(ie*Math.PI/2)+_;for(let ce=0,ye=N.length;ce<ye;ce++){let _e=O(N[ce],K[ce],ue);F(_e.x,_e.y,u+D)}for(let ce=0,ye=T.length;ce<ye;ce++){let _e=T[ce];de=re[ce];for(let ke=0,Ee=_e.length;ke<Ee;ke++){let I=O(_e[ke],de[ke],ue);v?F(I.x,I.y+x[h-1].y,x[h-1].x+D):F(I.x,I.y,u+D)}}}te(),B();function te(){let X=s.length/3;if(d){let ie=0,D=z*ie;for(let ue=0;ue<ee;ue++){let ce=U[ue];q(ce[2]+D,ce[1]+D,ce[0]+D)}ie=h+g*2,D=z*ie;for(let ue=0;ue<ee;ue++){let ce=U[ue];q(ce[0]+D,ce[1]+D,ce[2]+D)}}else{for(let ie=0;ie<ee;ie++){let D=U[ie];q(D[2],D[1],D[0])}for(let ie=0;ie<ee;ie++){let D=U[ie];q(D[0]+z*h,D[1]+z*h,D[2]+z*h)}}i.addGroup(X,s.length/3-X,0)}function B(){let X=s.length/3,ie=0;V(N,ie),ie+=N.length;for(let D=0,ue=T.length;D<ue;D++){let ce=T[D];V(ce,ie),ie+=ce.length}i.addGroup(X,s.length/3-X,1)}function V(X,ie){let D=X.length;for(;--D>=0;){let ue=D,ce=D-1;ce<0&&(ce=X.length-1);for(let ye=0,_e=h+g*2;ye<_e;ye++){let ke=z*ye,Ee=z*(ye+1),I=ie+ue+ke,A=ie+ce+ke,$=ie+ce+Ee,oe=ie+ue+Ee;Z(I,A,$,oe)}}}function F(X,ie,D){l.push(X),l.push(ie),l.push(D)}function q(X,ie,D){ne(X),ne(ie),ne(D);let ue=s.length/3,ce=b.generateTopUV(i,s,ue-3,ue-2,ue-1);ge(ce[0]),ge(ce[1]),ge(ce[2])}function Z(X,ie,D,ue){ne(X),ne(ie),ne(ue),ne(ie),ne(D),ne(ue);let ce=s.length/3,ye=b.generateSideWallUV(i,s,ce-6,ce-3,ce-2,ce-1);ge(ye[0]),ge(ye[1]),ge(ye[3]),ge(ye[1]),ge(ye[2]),ge(ye[3])}function ne(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function ge(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return u1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ta[s.type]().fromJSON(s)),new n(i,e.options)}},h1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-u),new se(d,1-m),new se(_,1-p)]:[new se(a,1-l),new se(h,1-u),new se(f,1-m),new se(g,1-p)]}};ia=class n extends ct{constructor(e=new Di([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ge(s,3)),this.setAttribute("normal",new Ge(r,3)),this.setAttribute("uv",new Ge(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;Ri.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let b=m[g];Ri.isClockWise(b)===!0&&(m[g]=b.reverse())}let _=Ri.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let b=m[g];f=f.concat(b)}for(let g=0,p=f.length;g<p;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,p=_.length;g<p;g++){let b=_[g],x=b[0]+u,v=b[1]+u,C=b[2]+u;i.push(x,v,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return d1(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};Rt=class n extends ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let b=[],x=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let S=C/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+x*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(S+v,1-x),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let x=h[p][b+1],v=h[p][b],C=h[p+1][b],S=h[p+1][b+1];(p!==0||o>0)&&f.push(x,v,S),(p!==i-1||l<Math.PI)&&f.push(v,C,S)}this.setIndex(f),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(_,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Vt=class n extends ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let _=m/s*r,g=f/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;o.push(_,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},sa=class n extends ct{constructor(e=new Qo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new se,h=new L,u=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(f,2));function _(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),b(),p()}function g(x){h=e.getPointAt(x/t,h);let v=o.normals[x],C=o.binormals[x];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,E=Math.sin(w),y=-Math.cos(w);l.x=y*v.x+E*C.x,l.y=y*v.y+E*C.y,l.z=y*v.z+E*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let v=1;v<=s;v++){let C=(s+1)*(x-1)+(v-1),S=(s+1)*x+(v-1),w=(s+1)*x+v,E=(s+1)*(x-1)+v;m.push(C,S,E),m.push(S,w,E)}}function b(){for(let x=0;x<=t;x++)for(let v=0;v<=s;v++)c.x=x/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ra=class extends dt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ze=class extends ui{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ld,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oa=class extends Ze{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};ks=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oc=class extends ks{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cu:r=e,a=2*t-i;break;case hu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case cu:o=e,l=2*i-t;break;case hu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,b=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,x=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+b*o[c+C]+x*o[l+C]+v*o[u+C];return r}},Bc=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},kc=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Co(t,this.TimeBufferType),this.values=Co(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Co(e.times,Array),values:Co(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case No:t=this.InterpolantFactoryMethodDiscrete;break;case hc:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return hc;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&f1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Za,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=hc;Ji=class extends Un{constructor(e,t,i){super(e,t,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=No;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;Hc=class extends Un{};Hc.prototype.ValueTypeName="color";zc=class extends Un{};zc.prototype.ValueTypeName="number";Vc=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},aa=class extends Un{InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;ji=class extends Un{constructor(e,t,i){super(e,t,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=No;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;Gc=class extends Un{};Gc.prototype.ValueTypeName="vector";Wc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},p1=new Wc,Xc=class{constructor(e){this.manager=e!==void 0?e:p1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";Dr=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},la=class extends Dr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Tl=new et,pd=new L,md=new L,ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(pd),md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(md),t.updateMatrixWorld(),Tl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gd=new et,pr=new L,wl=new L,qc=class extends ca{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),pr.setFromMatrixPosition(e.matrixWorld),i.position.copy(pr),wl.copy(i.position),wl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wl),i.updateMatrixWorld(),s.makeTranslation(-pr.x,-pr.y,-pr.z),gd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gd)}},Ur=class extends Dr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Yc=class extends ca{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Yc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Hs=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_d(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=_d();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};dh="\\[\\]\\.:\\/",m1=new RegExp("["+dh+"]","g"),fh="[^"+dh+"]",g1="[^"+dh.replace("\\.","")+"]",_1=/((?:WC+[\/:])*)/.source.replace("WC",fh),v1=/(WCOD+)?/.source.replace("WCOD",g1),y1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),M1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),x1=new RegExp("^"+_1+v1+y1+M1+"$"),S1=["material","materials","bones","map"],Zc=class{constructor(e,t,i){let s=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m1,"")}static parseTrackName(e){let t=x1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);S1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Zc;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Fx=new Float32Array(1),vd=new et,ha=class{constructor(e,t,i=0,s=1/0){this.ray=new $i(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(e,t=!0,i=[]){return $c(e,this,i,t),i.sort(yd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)$c(e[s],this,i,t);return i.sort(yd),i}};Fr=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ua=class extends ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kc)});function E1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function T1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function w1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($d),this.state=ft.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function A1(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ft.DOLLY;break;case Qi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ft.ROTATE}break;case Qi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ft.PAN}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(mh)}function C1(n){switch(this.state){case ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function R1(n){this.enabled===!1||this.enableZoom===!1||this.state!==ft.NONE||(n.preventDefault(),this.dispatchEvent(mh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent($d))}function P1(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function I1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case es.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ft.TOUCH_ROTATE;break;case es.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ft.TOUCH_PAN;break;default:this.state=ft.NONE}break;case 2:switch(this.touches.TWO){case es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ft.TOUCH_DOLLY_PAN;break;case es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ft.TOUCH_DOLLY_ROTATE;break;default:this.state=ft.NONE}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(mh)}function L1(n){switch(this._trackPointer(n),this.state){case ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ft.NONE}}function D1(n){this.enabled!==!1&&n.preventDefault()}function U1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function N1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yd,mh,$d,_a,Zd,b1,Ft,tn,ft,ph,va,Kd=wt(()=>{un();Yd={type:"change"},mh={type:"start"},$d={type:"end"},_a=new $i,Zd=new Pn,b1=Math.cos(70*Nn.DEG2RAD),Ft=new L,tn=2*Math.PI,ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ph=1e-6,va=class extends ua{constructor(e,t=null){super(e,t),this.state=ft.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:es.ROTATE,TWO:es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new cn,this._lastTargetPosition=new L,this._quat=new cn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fr,this._sphericalDelta=new Fr,this._scale=1,this._panOffset=new L,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new L,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T1.bind(this),this._onPointerDown=E1.bind(this),this._onPointerUp=w1.bind(this),this._onContextMenu=D1.bind(this),this._onMouseWheel=R1.bind(this),this._onKeyDown=P1.bind(this),this._onTouchStart=I1.bind(this),this._onTouchMove=L1.bind(this),this._onMouseDown=A1.bind(this),this._onMouseMove=C1.bind(this),this._interceptControlDown=U1.bind(this),this._interceptControlUp=N1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yd),this.update(),this.state=ft.NONE}update(e=null){let t=this.object.position;Ft.copy(t).sub(this.target),Ft.applyQuaternion(this._quat),this._spherical.setFromVector3(Ft),this.autoRotate&&this.state===ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=tn:i>Math.PI&&(i-=tn),s<-Math.PI?s+=tn:s>Math.PI&&(s-=tn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ft.setFromSpherical(this._spherical),Ft.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ft),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ft.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ft.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(_a.origin.copy(this.object.position),_a.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_a.direction))<b1?this.object.lookAt(this.target):(Zd.setFromNormalAndCoplanarPoint(this.object.up,this.target),_a.intersectPlane(Zd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ph||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ph||this._lastTargetPosition.distanceToSquared(this.target)>ph?(this.dispatchEvent(Yd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?tn/60*this.autoRotateSpeed*e:tn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ft.setFromMatrixColumn(t,0),Ft.multiplyScalar(-e),this._panOffset.add(Ft)}_panUp(e,t){this.screenSpacePanning===!0?Ft.setFromMatrixColumn(t,1):(Ft.setFromMatrixColumn(t,0),Ft.crossVectors(this.object.up,Ft)),Ft.multiplyScalar(e),this._panOffset.add(Ft)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ft.copy(s).sub(this.target);let r=Ft.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new se,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});var ya,gh=wt(()=>{ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var dn,F1,_h,O1,Ni,Gs=wt(()=>{un();dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},F1=new Ns(-1,1,1,-1,0,1),_h=class extends ct{constructor(){super(),this.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ge([0,2,0,0,2,0],2))}},O1=new _h,Ni=class{constructor(e){this._mesh=new Ie(O1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,F1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Ma,Jd=wt(()=>{un();Gs();Ma=class extends dn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ui.clone(e.uniforms),this.material=new dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ni(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var kr,xa,vh=wt(()=>{Gs();kr=class extends dn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},xa=class extends dn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Ws,jd=wt(()=>{un();gh();Jd();vh();vh();Ws=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new se);this._width=i.width,this._height=i.height,t=new zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ma(ya),this.copyPass.material.blending=Vn,this.clock=new Hs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}kr!==void 0&&(o instanceof kr?i=!0:o instanceof xa&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Sa,Qd=wt(()=>{un();Gs();Sa=class extends dn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Oe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}});var ef,tf=wt(()=>{un();ef={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Oe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Xs,nf=wt(()=>{un();Gs();gh();tf();Xs=class n extends dn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new Oe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new zt(r,o,{type:hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new zt(r,o,{type:hn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new zt(r,o,{type:hn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=ef;this.highPassUniforms=Ui.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new se(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ya;this.copyUniforms=Ui.clone(h.uniforms),this.blendMaterial=new dt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Kt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Oe,this.oldClearAlpha=1,this.basic=new Jt,this.fsQuad=new Ni(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new dt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Xs.BlurDirectionX=new se(1,0);Xs.BlurDirectionY=new se(0,1)});var sf,rf=wt(()=>{sf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var ba,of=wt(()=>{un();Gs();rf();ba=class extends dn{constructor(){super();let e=sf;this.uniforms=Ui.clone(e.uniforms),this.material=new ra({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ni(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},je.getTransfer(this._outputColorSpace)===rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===eh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Or?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Br?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===th&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});function Ys(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Dn(i);return s.colorSpace=Et,s}function Aa(n="255,236,170",e=128){return Ys(e,e,(t,i)=>{let s=t.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);s.addColorStop(0,`rgba(${n},0.85)`),s.addColorStop(.35,`rgba(${n},0.28)`),s.addColorStop(1,`rgba(${n},0)`),t.fillStyle=s,t.fillRect(0,0,i,i)})}function k1(n,e=256){return Ys(e,e,(t,i)=>{let s=t.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);s.addColorStop(0,`rgba(${n},0.9)`),s.addColorStop(.2,`rgba(${n},0.42)`),s.addColorStop(.5,`rgba(${n},0.14)`),s.addColorStop(1,`rgba(${n},0)`),t.fillStyle=s,t.fillRect(0,0,i,i)})}function H1(){return Ys(64,64,n=>{let e=n.createRadialGradient(32,32,0,32,32,30);e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.5,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.beginPath(),n.arc(32,32,30,0,Math.PI*2),n.fill()})}function mt(n){let e=new Oe(n);return[e.r,e.g,e.b]}function pt(n,e,t,i=0,s=0,r=0,o=1,a=1,l=1,c=0,h=0,u=0,d=null,f=null,m=null,_=null){qs.position.set(i,s,r),qs.rotation.set(c,h,u),qs.scale.set(o,a,l),qs.updateMatrix(),_&&qs.matrix.premultiply(_),n.add(e,qs.matrix,t,d,f,m)}function G1(n,e){let t=new Rt(70,32,20),i=new dt({side:kt,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new Oe(e.skyTop)},uMid:{value:new Oe(e.skyMid)},uHor:{value:new Oe(e.skyHorizon)},uWarm:{value:new Oe(e.skyWarm)},uWarmMix:{value:e.skyWarmMix},uBand:{value:e.skyBand||.17},uFlash:{value:new L(0,0,0)}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec3 vP;
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHor; uniform vec3 uWarm; uniform vec3 uFlash;
      uniform float uWarmMix; uniform float uBand;
      void main(){
        vec3 dir = normalize(vP);
        float h = dir.y;
        vec3 col = mix(uHor, uMid, smoothstep(0.0, 0.30, h));
        col = mix(col, uTop, smoothstep(0.24, 0.85, h));
        // \u8D34\u5730\u4E00\u5708\u6696\u5149\uFF08\u6696\u5E26\u9AD8\u5EA6\u7531\u8272\u677F skyBand \u63A7\u5236\uFF0C\u5143\u65E6\u6536\u7A84\uFF0C\u907F\u514D\u6574\u7247\u5929\u53D1\u7070\u7C89\uFF09\uFF0C\u6811\u540E\uFF08-z\uFF09\u66F4\u6D53
        float band = smoothstep(uBand, 0.0, abs(h - 0.012));
        float behind = 0.6 + 0.4 * smoothstep(0.1, -1.0, dir.z);
        col = mix(col, uWarm, band * behind * uWarmMix);
        // \u70DF\u82B1\u70B8\u5F00\u65F6\u6574\u7247\u5929\u5149\u63D0\u4EAE\u4E00\u4E0B
        col += uFlash * (0.30 + 0.70 * smoothstep(-0.05, 0.45, h));
        gl_FragColor = vec4(col, 1.0);
      }`}),s=new Ie(t,i);return s.renderOrder=-10,n.add(s),s}function W1(n,e,t){let s=new Float32Array(2100),r=new Float32Array(700),o=new Float32Array(700),a=new Float32Array(700*3);for(let u=0;u<700;u++){let d=t()*Math.PI*2,f=Math.acos(t()*.85+.08),m=62;s[u*3]=m*Math.sin(f)*Math.cos(d),s[u*3+1]=m*Math.cos(f),s[u*3+2]=m*Math.sin(f)*Math.sin(d),r[u]=t()*Math.PI*2,o[u]=.5+t()*1.4;let g=e.goldStarRatio>0&&t()<e.goldStarRatio?e.starGold:e.starCool,p=.9+t()*.2;a[u*3]=g[0]*p,a[u*3+1]=g[1]*p,a[u*3+2]=g[2]*p}let l=new ct;l.setAttribute("position",new tt(s,3)),l.setAttribute("aPhase",new tt(r,1)),l.setAttribute("aSize",new tt(o,1)),l.setAttribute("aColor",new tt(a,3));let c=new dt({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:wa},vertexShader:`
      attribute float aPhase; attribute float aSize; attribute vec3 aColor;
      uniform float uTime; varying float vA; varying vec3 vC;
      void main(){
        vA = 0.55 + 0.45 * sin(uTime * 1.6 + aPhase);
        vC = aColor;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * 2.6;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying float vA; varying vec3 vC;
      void main(){
        vec2 c = gl_PointCoord - 0.5; float d = length(c);
        float a = smoothstep(0.5, 0.08, d) * vA;
        gl_FragColor = vec4(vC, a);
      }`}),h=new Xn(l,c);return n.add(h),h}function X1(n,e){let t=new Lt,i=new Ie(new Rt(e.moonR,24,24),new Jt({color:e.moonColor,fog:!1}));t.add(i);let s=new Ii(new fi({map:k1(e.moonHalo,256),transparent:!0,blending:Kt,depthWrite:!1,fog:!1,opacity:.95}));s.scale.setScalar(e.moonHaloScale),t.add(s);let r=e.moonPosNarrow&&innerWidth/innerHeight<.75?e.moonPosNarrow:e.moonPos;return t.position.set(r[0],r[1],r[2]),n.add(t),t}function q1(n,e,t,i){let s=new Ze({color:t.ground,roughness:1,metalness:0}),r=new Ie(new pi(62,56),s);r.rotation.x=-Math.PI/2,r.receiveShadow=!!e.shadows,n.add(r);let o=Ys(256,256,(c,h)=>{let u=c.createRadialGradient(h/2,h/2,0,h/2,h/2,h/2);u.addColorStop(0,t.glowStops[0]),u.addColorStop(.42,t.glowStops[1]),u.addColorStop(1,t.glowStops[2]),c.fillStyle=u,c.fillRect(0,0,h,h)}),a=new Ie(new di(10,10),new Jt({map:o,transparent:!0,blending:Kt,depthWrite:!1,opacity:t.glowOpacity,fog:!1}));a.rotation.x=-Math.PI/2,a.position.y=.02,a.renderOrder=1,n.add(a);let l=null;if(e.sparkle){let h=new Float32Array(780),u=new Float32Array(260);for(let _=0;_<260;_++){let g=2+i()*14,p=i()*Math.PI*2;h[_*3]=Math.cos(p)*g,h[_*3+1]=.02+i()*.03,h[_*3+2]=Math.sin(p)*g,u[_]=i()*Math.PI*2}let d=new ct;d.setAttribute("position",new tt(h,3)),d.setAttribute("aPhase",new tt(u,1));let f=new dt({transparent:!0,depthWrite:!1,blending:Kt,uniforms:{uTime:wa,uColor:{value:new L(t.sparkle[0],t.sparkle[1],t.sparkle[2])}},vertexShader:`
        attribute float aPhase; uniform float uTime; varying float vA;
        void main(){
          vA = max(0.0, sin(uTime * 1.3 + aPhase));
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = 3.2;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform vec3 uColor;
        varying float vA;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float a = smoothstep(0.5, 0.1, length(c)) * vA * 0.85;
          gl_FragColor = vec4(uColor, a);
        }`}),m=new Xn(d,f);n.add(m),l=f}return{ground:r,sparkles:l,glow:a}}function Y1(n,e,t,i){let s=e.snowCount||480,r=new Float32Array(s*3),o=new Float32Array(s),a=new Float32Array(s*3),l=new Float32Array(s),c=[[.85,.1,.06],[.95,.52,.14],[.95,.28,.42]];for(let f=0;f<s;f++){r[f*3]=(i()-.5)*44,r[f*3+1]=i()*13,r[f*3+2]=(i()-.5)*44,o[f]=i()*1e3;let m=t.confetti>0&&i()<t.confetti;l[f]=m?1:0;let _=m?c[Math.floor(i()*c.length)]:t.snowTint;a[f*3]=_[0],a[f*3+1]=_[1],a[f*3+2]=_[2]}let h=new ct;h.setAttribute("position",new tt(r,3)),h.setAttribute("aSeed",new tt(o,1)),h.setAttribute("aTint",new tt(a,3)),h.setAttribute("aKind",new tt(l,1));let u=new dt({transparent:!0,depthWrite:!1,blending:Ai,uniforms:{uTime:wa,uMap:{value:H1()},uSize:{value:e.snowSize||11},uOpacity:{value:t.snowOpacity}},vertexShader:`
      attribute float aSeed; attribute float aKind; attribute vec3 aTint;
      uniform float uTime; uniform float uSize;
      varying float vA; varying float vKind; varying vec3 vTint; varying float vSpin;
      void main(){
        vec3 p = position;
        float spd = mix(0.55 + fract(aSeed * 0.017) * 0.5, 0.32 + fract(aSeed * 0.013) * 0.22, aKind);
        float fall = mod(p.y - uTime * spd, 13.0);
        p.y = fall;
        float sway = mix(0.55, 1.15, aKind);
        p.x += sin(uTime * 0.7 + aSeed) * sway + sin(uTime * 0.23 + aSeed * 2.1) * aKind * 0.9;
        p.z += cos(uTime * 0.5 + aSeed * 1.3) * sway;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vA = smoothstep(0.0, 0.6, fall) * (0.75 + 0.25 * sin(aSeed + uTime)) * smoothstep(1.3, 3.6, -mv.z);
        vKind = aKind; vTint = aTint;
        vSpin = aSeed * 6.0 + uTime * (1.8 + fract(aSeed * 0.07) * 2.6);
        gl_PointSize = min(uSize * (300.0 / -mv.z) * (0.6 + fract(aSeed * 0.031) * 0.7) * mix(1.0, 0.85, aKind), 20.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform sampler2D uMap; uniform float uOpacity;
      varying float vA; varying float vKind; varying vec3 vTint; varying float vSpin;
      void main(){
        if (vKind > 0.5) {
          // \u7EB8\u5C51\uFF1A\u7FFB\u6EDA\u7684\u5C0F\u65B9\u7247
          vec2 p = gl_PointCoord - 0.5;
          float c = cos(vSpin), s = sin(vSpin);
          p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
          vec2 d = abs(p) - vec2(0.17, 0.105);
          float a = smoothstep(0.035, -0.01, max(d.x, d.y));
          if (a < 0.02) discard;
          gl_FragColor = vec4(vTint * 1.2, a * vA * 0.95);
        } else {
          vec4 s = texture2D(uMap, gl_PointCoord);
          gl_FragColor = vec4(vTint, s.a * vA * uOpacity);
        }
      }`}),d=new Xn(h,u);return d.frustumCulled=!1,n.add(d),u}function Z1(n,e,t,i,s){let r=new qn,o=i==="festive",a=new Rt(1,14,10),l=new Rt(1,8,6),c=new _n(1,1,1),h=new Nt(1,1,1,8),u=new Vt(1,.24,6,16),d=mt(15988479),f=mt(2105386),m=mt(15238703),_=mt(s&&s.red?s.red:13777452),g=mt(11085600),p=mt(15777123),b=mt(16774623),x=mt(5913122),v=new et().compose(new L(4.4,0,-3.6),new cn().setFromAxisAngle(new L(0,1,0),-.2),new L(1,1,1)),C=(T,P,U,N,O,z,ee,k,K=0,re=0,de=0)=>pt(r,T,P,U,N,O,z,ee,k,K,re,de,null,null,null,v);if(C(a,d,0,.5,0,.53,.5,.53),C(a,d,0,1.14,0,.37,.36,.37),C(a,d,0,1.64,0,.255,.25,.255),C(l,f,-.09,1.72,.215,.032,.036,.02),C(l,f,.09,1.72,.215,.032,.036,.02),C(new Li(.045,.2,10),m,0,1.65,.33,1,1,1,Math.PI/2,0,0),C(l,f,0,1.28,.335,.034,.034,.02),C(l,f,0,1.1,.345,.034,.034,.02),C(u,_,0,1.43,0,.21,.21,.24,Math.PI/2,0,0),C(c,_,.17,1.25,.2,.1,.34,.055,0,0,.25),!o)C(h,_,0,1.95,0,.16,.24,.16),C(u,b,0,1.86,0,.185,.185,.185,Math.PI/2,0,0),C(l,b,0,2.09,0,.06,.06,.06),C(h,x,-.46,1.56,0,.02,.62,.02,0,0,1.2),C(h,x,.46,1.56,0,.02,.62,.02,0,0,-1.2);else{let T=new Rt(.3,14,8,0,Math.PI*2,0,Math.PI*.44);C(T,_,0,1.72,0,1.05,1,1.05),C(u,b,0,1.785,0,.285,.285,.3,Math.PI/2,0,0),C(l,_,-.145,2,-.02,.085,.09,.06),C(l,_,.145,2,-.02,.085,.09,.06),C(l,p,-.145,2,.04,.048,.052,.03),C(l,p,.145,2,.04,.048,.052,.03),C(c,p,0,1.928,.246,.12,.022,.02,-.55,0,0),C(c,p,0,1.9,.263,.12,.022,.02,-.55,0,0),C(c,p,0,1.87,.28,.12,.022,.02,-.55,0,0),C(c,p,0,1.9,.264,.022,.075,.02,-.55,0,0),C(h,x,.44,1.56,.02,.02,.42,.02,0,0,-1.15),C(h,_,.655,1.29,.05,.008,.76,.008,0,0,.05);for(let P=0;P<6;P++){let U=1.56-P*.115,N=P%2===0?1:-1,O=.655+N*.05,z=N*.34;C(h,_,O,U,.05,.03,.1,.03,0,0,z),C(h,p,O-N*.018,U+.048,.05,.033,.016,.033,0,0,z),C(h,p,O+N*.018,U-.048,.05,.033,.016,.033,0,0,z)}}let S=(T,P)=>{let U=T/P*Math.PI*2+.45+(t()-.5)*.45,N=1.96+t()*.55;return{x:Math.cos(U)*N,z:Math.sin(U)*N,ry:t()*Math.PI}},w=(T,P,U,N,O,z,ee,k=1.06)=>{let K=N;pt(r,c,z,T,O/2,P,N,O,K,0,U,0),pt(r,c,z,T,O+.01,P,N*k,.06,K*k,0,U,0);let re=Math.cos(U),de=Math.sin(U);pt(r,c,ee,T,O/2,P,N*1.03,O*1.01,N*.16,0,U,0),pt(r,c,ee,T,O/2,P,N*.16,O*1.01,K*1.03,0,U,0),pt(r,l,ee,T-de*N*.16,O+.1,P-re*N*.16,N*.17,.055,N*.1,0,U,.35),pt(r,l,ee,T+de*N*.16,O+.1,P+re*N*.16,N*.17,.055,N*.1,0,U,-.35),pt(r,l,ee,T,O+.11,P,N*.07,.06,N*.07,0,U,0)};if(o){let T=[[mt(14697262),p],[mt(11085600),p],[mt(14263361),g],[mt(16774623),_]];for(let U=0;U<4;U++){let N=S(U,7),O=.36+t()*.22,z=.26+t()*.18;w(N.x,N.z,N.ry,O,z,T[U][0],T[U][1])}[[2.08,2.17,.55,-.12],[1.86,2.4,.62,.1],[1.61,2.61,.68,-.06]].forEach(([U,N,O,z],ee)=>{let K=.3+ee*.015;pt(r,c,_,U,K/2+.02,N,.22,K,.024,0,O,z),pt(r,c,p,U,K-.062,N,.22*.92,.02,.03,0,O,z),pt(r,c,mt(16771504),U,K-.062,N,.22*.92,.008,.033,0,O,z),pt(r,h,p,U,K-.062,N,.042,.03,.042,Math.PI/2,O,0)})}else{let T=[[mt(13120042),b],[mt(3107642),p],[mt(14263361),g],[mt(15853263),_],[mt(11085600),p],[mt(3104634),b]];for(let P=0;P<6;P++){let U=S(P,6),N=.34+t()*.26,O=.24+t()*.22;w(U.x,U.z,U.ry,N,O,T[P][0],T[P][1])}}let E=new Ze({vertexColors:!0,roughness:.82,metalness:.04}),y=new Lt,M=new Ie(r.build(),E);if(y.add(M),o){let U=new Ie(new _n(.48,.42,.48),new Ze({map:$1(),roughness:.5,metalness:.1}));U.position.set(1.43,.42/2+.02,1.7),U.rotation.y=.55,y.add(U)}return n.add(y),y}function $1(){return Ys(512,512,(n,e)=>{let t=n.createLinearGradient(0,0,0,e);t.addColorStop(0,"#d43a28"),t.addColorStop(1,"#a92720"),n.fillStyle=t,n.fillRect(0,0,e,e),n.strokeStyle="#f0bd63",n.lineWidth=18,n.strokeRect(26,26,e-52,e-52),n.fillStyle="rgba(240,189,99,0.92)",n.fillRect(e*.44,0,e*.12,e),n.fillRect(0,e*.44,e,e*.12);let i=n.createLinearGradient(0,e*.22,0,e*.78);i.addColorStop(0,"#fff3cf"),i.addColorStop(.5,"#f6c96e"),i.addColorStop(1,"#c08a2c"),n.font=`bold ${Math.round(e*.46)}px "ZCOOL KuaiLe","STKaiti","KaiTi","SimSun",serif`,n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(70,14,10,0.6)",n.fillText("\u798F",e/2+6,e*.55+8),n.fillStyle=i,n.fillText("\u798F",e/2,e*.55)})}function K1(n,e,t,i,s){let r=i.fireworks,o=Math.max(60,Math.min(150,e.fireworksCount||(e.tier==="refined"||e.shadows||e.toneMapping==="agx"?132:100))),a=Math.max(3,Math.floor(r.pool/o)),l=a*o,c=new Float32Array(l).fill(-1e3),h=new Float32Array(l*3),u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Float32Array(l);for(let E=0;E<l;E++)f[E]=t();let m=new ct,_=(E,y)=>{let M=new tt(E,y);return M.setUsage(Ud),M};m.setAttribute("position",_(new Float32Array(l*3),3)),m.setAttribute("aBirth",_(c,1)),m.setAttribute("aOrigin",_(h,3)),m.setAttribute("aVel",_(u,3)),m.setAttribute("aColor",_(d,3)),m.setAttribute("aSeed",_(f,1));let g=new dt({transparent:!0,depthWrite:!1,blending:Kt,uniforms:{uTime:{value:0},uLife:{value:r.life},uGrav:{value:r.grav},uSize:{value:1.05}},vertexShader:`
      attribute float aBirth; attribute vec3 aOrigin; attribute vec3 aVel; attribute vec3 aColor; attribute float aSeed;
      uniform float uTime; uniform float uLife; uniform float uGrav; uniform float uSize;
      varying vec3 vColor; varying float vA;
      void main(){
        float age = uTime - aBirth;
        float k = clamp(age / uLife, 0.0, 1.0);
        float alive = (age > 0.0 && age < uLife) ? 1.0 : 0.0;
        // \u629B\u7269\u7EBF\uFF1A\u521D\u901F\u5E26\u963B\u529B\u8870\u51CF + \u91CD\u529B\u4E0B\u5760
        float tt = k * uLife;
        float drag = 1.0 - 0.55 * k;
        vec3 p = aOrigin + aVel * tt * drag + vec3(0.0, -0.5 * uGrav * tt * tt, 0.0);
        // \u540E\u534A\u6BB5\u968F\u673A\u7728\u773C\uFF0C\u5C3E\u6BB5\u6E10\u9690
        float tw = mix(1.0, 0.5 + 0.5 * sin(uTime * 36.0 + aSeed * 41.0), smoothstep(0.32, 0.9, k));
        vA = alive * pow(1.0 - k, 1.35) * tw;
        vColor = aColor * (0.92 + 0.2 * (1.0 - k));   // \u53EA\u8F7B\u5FAE\u63D0\u4EAE\u8D77\u7206\uFF0C\u4FDD\u7559\u91D1/\u6731\u7EA2/\u6A31\u7C89\u672C\u8272\uFF08\u539F\u5148\u4E58\u5230 2.7\xD7 \u88AB ACES \u6EDA\u6210\u767D\u7403\uFF09
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = alive * uSize * (0.5 + 0.6 * (1.0 - k)) * 190.0 / max(5.0, -mv.z);
        gl_Position = projectionMatrix * mv;
        if (alive < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      }`,fragmentShader:`
      varying vec3 vColor; varying float vA;
      void main(){
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float glow = smoothstep(0.5, 0.0, d);
        float core = smoothstep(0.16, 0.0, d);
        float a = pow(glow, 2.0) * vA;
        gl_FragColor = vec4(vColor * (0.82 + core * 0.42), a);
      }`}),p=new Xn(m,g);p.frustumCulled=!1,n.add(p);let b={r:0,g:0,b:0,amt:0},x=1.25+t()*.8,v=0,C=0;function S(E){let y=v*o;v=(v+1)%a;let M=-2.2+(t()-.5)*1.05,T=9.5+t()*4.5,P=Math.cos(M)*T,U=Math.sin(M)*T,N=3.2+t()*3.6,O=r.colors[C++%r.colors.length],z=2.3+t()*1,ee=E;for(let k=0;k<o;k++){let K=y+k,re=t()*2-1,de=t()*Math.PI*2,Se=Math.sqrt(Math.max(0,1-re*re)),Ae=z*(.52+.48*Math.sqrt(t()));h[K*3]=P,h[K*3+1]=N,h[K*3+2]=U,u[K*3]=Se*Math.cos(de)*Ae,u[K*3+1]=re*Ae*.94+.12,u[K*3+2]=Se*Math.sin(de)*Ae;let te=.84+t()*.32;d[K*3]=O[0]*te,d[K*3+1]=O[1]*te,d[K*3+2]=O[2]*te,c[K]=ee+t()*.12,f[K]=t()}m.attributes.aBirth.needsUpdate=!0,m.attributes.aOrigin.needsUpdate=!0,m.attributes.aVel.needsUpdate=!0,m.attributes.aColor.needsUpdate=!0,m.attributes.aSeed.needsUpdate=!0,b.r=O[0],b.g=O[1],b.b=O[2],b.amt=.34}function w(E,y){g.uniforms.uTime.value=E,E>=x&&(S(E),x=E+3.6+t()*3.4),b.amt>.001&&(b.amt*=Math.exp(-(y||.016)*3.2),b.amt<.004&&(b.amt=0)),s&&s.uniforms.uFlash.value.set(b.r*b.amt,b.g*b.amt,b.b*b.amt)}return{update:w,launch:S,points:p,mat:g}}function Q1(){return Ys(512,160,(n,e,t)=>{n.clearRect(0,0,e,t);let i=(o,a,l,c,h)=>{if(n.beginPath(),n.roundRect){n.roundRect(o,a,l,c,h);return}n.moveTo(o+h,a),n.arcTo(o+l,a,o+l,a+c,h),n.arcTo(o+l,a+c,o,a+c,h),n.arcTo(o,a+c,o,a,h),n.arcTo(o,a,o+l,a,h),n.closePath()};i(8,8,e-16,t-16,22);let s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#c7352b"),s.addColorStop(.5,"#a92720"),s.addColorStop(1,"#7a1a16"),n.fillStyle=s,n.fill(),n.lineWidth=9,n.strokeStyle="#f0bd63",n.stroke(),i(19,19,e-38,t-38,14),n.lineWidth=2.5,n.strokeStyle="rgba(255,232,176,0.72)",n.stroke();let r=n.createLinearGradient(0,t*.22,0,t*.82);r.addColorStop(0,"#fff6d6"),r.addColorStop(.45,"#f6c96e"),r.addColorStop(1,"#bf8729"),n.font=`bold ${Math.round(t*.54)}px "ZCOOL KuaiLe","STKaiti","KaiTi","SimSun",serif`,n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(56,12,8,0.6)",n.fillText("\u65B0\u5E74\u5FEB\u4E50",e/2+4,t*.53+5),n.fillStyle=r,n.fillText("\u65B0\u5E74\u5FEB\u4E50",e/2,t*.53),n.lineWidth=2,n.strokeStyle="rgba(255,246,214,0.7)",n.strokeText("\u65B0\u5E74\u5FEB\u4E50",e/2,t*.53),n.fillStyle="#f0bd63";for(let o of[40,e-40])n.beginPath(),n.arc(o,t/2,6.5,0,Math.PI*2),n.fill()})}function eM(n,e,t){let i=typeof e=="function"?e:Math.random,s=yh.back,r=yh.span,o=yh.R+.09,a=s-r/2-.09,l=s+r/2+.09,c=new qn,h=new _n(1,1,1),u=new Rt(1,8,6),d=mt(5913124),f=mt(6964520),m=mt(9396796),_=mt(8148019),g=mt(15777123),p=25,b=[];for(let k=0;k<p;k++){let K=k/(p-1),re=a+K*(l-a),Se=1.72+.24*Math.cos((K-.5)*Math.PI*.92)+i()*.1,Ae=.105+i()*.035,te=o+(i()-.5)*.02;pt(c,h,k%2?m:_,Math.sin(re)*te,.03+Se/2,Math.cos(re)*te,Ae,Se,.048,0,re,0),b.push({a:re,h:Se})}for(let k of[0,.5,1]){let K=a+k*(l-a);pt(c,h,d,Math.sin(K)*(o+.03),1.13,Math.cos(K)*(o+.03),.12,2.26,.12,0,K,0),pt(c,u,g,Math.sin(K)*(o+.03),2.31,Math.cos(K)*(o+.03),.055,.07,.055)}let x=12;for(let k of[.58,1.74])for(let K=0;K<x;K++){let re=a+K/x*(l-a),de=a+(K+1)/x*(l-a),Se=(re+de)/2,Ae=o-.036,te=2*Ae*Math.sin((de-re)/2)+.014;pt(c,h,f,Math.sin(Se)*Ae,k,Math.cos(Se)*Ae,te,.075,.032,0,Se,0)}for(let k of t||[]){if(!k)continue;let K=+k[0],re=+k[1],de=+k[2];if(!isFinite(K)||!isFinite(re)||!isFinite(de))continue;let Se=Math.hypot(K,de)||1,Ae=(o-.05)/Se;pt(c,u,g,K*Ae,re,de*Ae,.03,.03,.03)}u.dispose();let v=new Lt;v.name="blessing-wall";let C=new Ze({vertexColors:!0,roughness:.86,metalness:.04}),S=new Ie(c.build(),C);v.add(S);let w=new Ie(new di(1.26,.4),new Jt({map:Q1(),transparent:!0,alphaTest:.05,side:ln}));w.position.set(Math.sin(s)*(o-.055),2.2,Math.cos(s)*(o-.055)),w.rotation.y=s+Math.PI,v.add(w),n.add(v);let E=30,y=10,M=E+y,T=new Float32Array(M*3),P=new Float32Array(M*3),U=new Float32Array(M),N=[[1,.78,.42],[1,.43,.26]];for(let k=0;k<M;k++){let K,re;if(k<E){let Ae=k/(E-1);K=a+Ae*(l-a),re=.03+b[Math.min(p-1,Math.round(Ae*(p-1)))].h+.055}else{let Ae=k-E;K=Ae%2===0?a:l,re=1.86-Math.floor(Ae/2)*.34}let de=o-.05;T[k*3]=Math.sin(K)*de,T[k*3+1]=re,T[k*3+2]=Math.cos(K)*de;let Se=N[k%2];P[k*3]=Se[0],P[k*3+1]=Se[1],P[k*3+2]=Se[2],U[k]=i()*Math.PI*2}let O=new ct;O.setAttribute("position",new tt(T,3)),O.setAttribute("aColor",new tt(P,3)),O.setAttribute("aPhase",new tt(U,1));let z=new dt({transparent:!0,depthWrite:!1,blending:Kt,uniforms:{uTime:wa,uPix:{value:1}},vertexShader:`
      attribute vec3 aColor; attribute float aPhase;
      uniform float uTime; uniform float uPix;
      varying vec3 vColor; varying float vTw;
      void main(){
        vColor = aColor;
        vTw = 0.74 + 0.26 * sin(uTime * 2.513 + aPhase);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = min(uPix * 130.0 * (0.6 + 0.4 * vTw) / -mv.z, 22.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec3 vColor; varying float vTw;
      void main(){
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float halo = smoothstep(0.5, 0.14, d);
        float core = smoothstep(0.2, 0.0, d);
        vec3 col = vColor * (0.86 + 0.30 * vTw) + vec3(1.0, 0.93, 0.8) * core * 0.55;
        gl_FragColor = vec4(col, halo * 0.9 * (0.72 + 0.28 * vTw));
      }`}),ee=new Xn(O,z);return ee.frustumCulled=!1,v.add(ee),{group:v,wall:S,banner:w,lights:ee,material:C,lightsMat:z}}function hf(n,e,t,i={}){let s=typeof t=="function"?t:Math.random,o=(typeof i=="string"?i:i&&i.theme)||e&&e.theme||"tree",a=B1[o==="festive"?"festive":"tree"],l=o==="festive";n.fog&&n.fog.color&&n.fog.color.setHex(a.fog);let c=G1(n,a),h=W1(n,a,s),u=X1(n,a),d=q1(n,e||{},a,s),f=Y1(n,e||{},a,s),m=Z1(n,e||{},s,l?"festive":"tree",a),_=l?K1(n,e||{},s,a,c.material):null,g=null;if(l){let p=i&&typeof i=="object"?i:{},b=Array.isArray(p.wallSpots)?p.wallSpots:typeof window!="undefined"&&Array.isArray(window.__NY_WALL_SPOTS)?window.__NY_WALL_SPOTS:[];g=eM(n,s,b)}return{stars:h,snow:f,ground:d.ground,glow:d.glow,sparkles:d.sparkles,sky:c,moon:u,props:m,fireworks:_,wall:g,theme:l?"festive":"tree",palette:a}}var B1,wa,z1,af,lf,Ea,Ta,cf,qs,qn,V1,J1,j1,yh,Mh=wt(()=>{un();B1={tree:{skyTop:461606,skyMid:2239068,skyHorizon:8088232,skyWarm:16764828,skyWarmMix:.32,skyBand:.17,fog:1843520,ground:9676494,glowStops:["rgba(255,216,164,0.55)","rgba(110,124,208,0.22)","rgba(0,0,0,0)"],glowOpacity:.55,sparkle:[1,1,1],starCool:[.92,.95,1],starGold:[1,.82,.48],goldStarRatio:0,moonColor:16774102,moonHalo:"255,238,200",moonHaloScale:15,moonR:2.2,moonPos:[-24,20,-34],snowTint:[.96,.98,1],snowOpacity:.32,confetti:0,red:13777452,fireworks:null},festive:{skyTop:1378321,skyMid:2756376,skyHorizon:8268595,skyWarm:14176300,skyWarmMix:.24,skyBand:.11,fog:2822425,ground:12031672,glowStops:["rgba(255,178,76,0.92)","rgba(224,67,46,0.55)","rgba(0,0,0,0)"],glowOpacity:.98,sparkle:[1,.8,.46],starCool:[1,.92,.8],starGold:[1,.78,.42],goldStarRatio:.3,moonColor:14852170,moonHalo:"255,190,104",moonHaloScale:17,moonR:2.6,moonPos:[-17.4,10.2,-58.6],moonPosNarrow:[-26,12,-40],snowTint:[1,.95,.9],snowOpacity:.3,confetti:.16,red:14697262,fireworks:{pool:900,life:1.1,grav:1.45,colors:[[1,.72,.34],[1,.3,.18],[1,.46,.62]]}}},wa={value:0};z1=[1,1,1],af=[0,0,0],lf=[0,0,0,0],Ea=new L,Ta=new L,cf=new Ye,qs=new Tt;qn=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[],this.glw=[],this.swy=[],this.idx=[],this.count=0}_push(e,t,i,s,r,o,a,l,c,h,u){this.pos.push(e,t,i),this.nor.push(s,r,o),this.uv.push(a,l),this.col.push(c[0],c[1],c[2]),this.glw.push(h[0],h[1],h[2]),this.swy.push(u[0],u[1],u[2],u[3])}add(e,t,i,s,r,o){let a=e.attributes.position,l=e.attributes.normal,c=e.attributes.uv,h=i||z1,u=r||af,d=o||lf,f=t||V1;cf.getNormalMatrix(f);let m=this.count;for(let _=0;_<a.count;_++){Ea.fromBufferAttribute(a,_).applyMatrix4(f);let g=0,p=1,b=0;l&&(Ta.fromBufferAttribute(l,_).applyMatrix3(cf).normalize(),g=Ta.x,p=Ta.y,b=Ta.z);let x=c?c.getX(_):.5,v=c?c.getY(_):.5;s&&(x=s.u0+x*s.W,v=s.v0+v*s.H),this._push(Ea.x,Ea.y,Ea.z,g,p,b,x,v,h,u,d)}if(e.index)for(let _=0;_<e.index.count;_++)this.idx.push(m+e.index.getX(_));else for(let _=0;_<a.count;_++)this.idx.push(m+_);return this.count+=a.count,this}quad(e,t,i,s,r,o,a,l,c,h,u){let d=this.count,f=u?r.u0+r.W:r.u0,m=u?r.u0:r.u0+r.W,_=r.v0,g=r.v0+r.H,p=c||af,b=h||lf,x=l||new L().subVectors(t,e).cross(new L().subVectors(s,e)).normalize();return this._push(e.x,e.y,e.z,x.x,x.y,x.z,f,_,o,p,b),this._push(t.x,t.y,t.z,x.x,x.y,x.z,m,_,o,p,b),this._push(i.x,i.y,i.z,x.x,x.y,x.z,m,g,a,p,b),this._push(s.x,s.y,s.z,x.x,x.y,x.z,f,g,a,p,b),this.idx.push(d,d+1,d+2,d,d+2,d+3),this.count+=4,this}build(){let e=new ct;return e.setAttribute("position",new Ge(this.pos,3)),e.setAttribute("normal",new Ge(this.nor,3)),e.setAttribute("uv",new Ge(this.uv,2)),e.setAttribute("color",new Ge(this.col,3)),e.setAttribute("aGlow",new Ge(this.glw,3)),e.setAttribute("aSway",new Ge(this.swy,4)),e.setIndex(this.idx),e.computeBoundingSphere(),e}get triangles(){return this.idx.length/3}},V1=new et;J1=typeof innerWidth=="number"&&innerHeight>0&&innerWidth/innerHeight<.75,j1=J1?-.42:-.8,yh={back:Math.atan2(4.6,6.3)+Math.PI+j1,R:4.35,span:.92}});function Th(n){return n/(gi-1)}function Ra(n){return On.yBase+Th(n)*On.height}function tM(n){return On.yBase+n*On.height}function $s(n){return On.radiusMax*Math.pow(1-n,.92)+.14}function mf(n){let e=Nn.clamp((n-On.yBase)/On.height,0,1);return $s(e)}function vf(n){return n?n.tier==="refined"||n.quality==="refined"||n.q==="refined"?!0:n.tier==="balanced"||n.quality==="balanced"||n.q==="balanced"?!1:n.toneMapping==="agx"?!0:!!n.shadows||(n.needlesPerBranch||0)>300:!1}function Zs(n,e,t,i){let s=n?n[e]:void 0;return typeof s=="number"?s:vf(n)?i:t}function yf(n,e){return((typeof n=="string"?n:n&&n.theme)||e&&e.theme||"tree")==="festive"?"festive":"tree"}function nM(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Vr(n,e,t,i,s){n.beginPath(),n.ellipse?n.ellipse(e,t,i,s,0,0,Math.PI*2):n.arc(e,t,Math.max(i,s),0,Math.PI*2),n.fill()}function Sh(n,e,t,i,s){let r=nn,o=e+r*.5,a=t+r*.055,l=t+r*.975,c=s.pal,h=_=>o+Math.sin(_*2.6+.4)*r*s.bend*(.4+_*.6),u=_=>l+(a-l)*_,d=_=>r*s.w*.5*Math.pow(Math.sin(Math.PI*Math.min(1,.1+_*.9)),.78),f=Math.atan2(a-l,h(1)-h(0));n.save(),n.beginPath(),n.rect(e,t,r,r),n.clip(),n.fillStyle=c[0],n.beginPath(),n.moveTo(h(0),l),n.quadraticCurveTo(o-r*s.w*.56,t+r*.52,h(1),a),n.quadraticCurveTo(o+r*s.w*.56,t+r*.52,h(0),l),n.fill();let m=[{k:.5,len:1,wd:3.3,col:c[0],a:.95},{k:.32,len:.8,wd:2.5,col:c[1],a:.96},{k:.22,len:.58,wd:1.8,col:c[2],a:.96}];n.lineCap="round";for(let _ of m){n.strokeStyle=_.col,n.globalAlpha=_.a;let g=Math.round(s.n*_.k);for(let p=0;p<g;p++){let b=.03+Math.pow(i(),.85)*.93,x=i()<.5?-1:1,v=h(b),C=u(b),S=d(b)*_.len*(.72+i()*.5);if(S<3)continue;let w=f+x*(.62+i()*.72),E=v+Math.cos(w)*S,y=C+Math.sin(w)*S,M=v+Math.cos(w-x*.22)*S*.52,T=C+Math.sin(w-x*.22)*S*.52;n.lineWidth=_.wd*(.55+i()*.7),n.beginPath(),n.moveTo(v,C),n.quadraticCurveTo(M,T,E,y),n.stroke()}}n.globalAlpha=.95,n.strokeStyle="#3b2a18",n.lineWidth=r*.026,n.beginPath(),n.moveTo(h(0),l),n.quadraticCurveTo(o,(l+a)*.5,h(1),a),n.stroke(),n.strokeStyle=s.frost?"#cfe3ee":c[3];for(let _=0;_<30;_++){let g=.56+i()*.42,p=i()<.5?-1:1,b=h(g),x=u(g),v=d(g)*(.5+i()*.48),C=f+p*(.34+i()*.78);n.globalAlpha=.86,n.lineWidth=1.5+i()*1.1,n.beginPath(),n.moveTo(b,x),n.lineTo(b+Math.cos(C)*v,x+Math.sin(C)*v),n.stroke()}if(n.globalAlpha=1,n.fillStyle=c[2],n.beginPath(),n.arc(h(1),a+4,r*.021,0,Math.PI*2),n.fill(),s.frost){n.fillStyle="rgba(236,246,255,0.9)";for(let _=0;_<14;_++){let g=i();n.beginPath(),n.arc(h(g)+(i()-.5)*d(g)*.8,u(g),1.6+i()*2.2,0,Math.PI*2),n.fill()}}if(s.snow){let _=8+Math.floor(i()*4);for(let g=0;g<_;g++){let p=.1+i()*.84,b=i()<.5?-1:1,x=d(p),v=h(p)+b*x*(.18+i()*.5),C=u(p)-x*.1+(i()-.5)*12,S=10+i()*13,w=5.5+i()*5.5;n.fillStyle="rgba(146,172,218,0.75)",Vr(n,v,C+w*.55,S,w*.9),n.fillStyle="rgba(246,250,255,0.98)",Vr(n,v,C,S,w*.82),n.fillStyle="rgba(255,255,255,0.95)",Vr(n,v-S*.22,C-w*.28,S*.5,w*.42)}n.fillStyle="rgba(146,172,218,0.62)",Vr(n,h(1),a+15,13,5),n.fillStyle="rgba(246,250,255,0.98)",Vr(n,h(1),a+8,15,9)}n.restore()}function iM(n,e,t,i){let s=nn;n.save(),n.beginPath(),n.rect(e,t,s,s),n.clip(),n.fillStyle="#6d4a2e",n.fillRect(e,t,s,s);for(let r=0;r<40;r++){let o=e+i()*s,a=4+i()*14,l=30+i()*130,c=t+i()*s,h=40+i()*48;n.fillStyle=`rgba(${h+34},${h+10},${h-12},${.25+i()*.3})`,n.beginPath(),n.ellipse?n.ellipse(o,c,a,l/2,(i()-.5)*.16,0,Math.PI*2):n.arc(o,c,a,0,Math.PI*2),n.fill()}for(let r=0;r<16;r++){n.strokeStyle=`rgba(46,28,16,${.4+i()*.3})`,n.lineWidth=2+i()*3.5;let o=e+i()*s;n.beginPath(),n.moveTo(o,t);for(let a=0;a<=s;a+=26)o+=(i()-.5)*12,n.lineTo(o,t+a);n.stroke()}n.restore()}function sM(n,e,t){let i=nn,s=e+i/2,r=t+i/2,o=n.createRadialGradient(s,r,0,s,r,i*.5);o.addColorStop(0,"rgba(255,246,222,1)"),o.addColorStop(.28,"rgba(255,206,128,1)"),o.addColorStop(.43,"rgba(255,142,68,0.97)"),o.addColorStop(.5,"rgba(255,120,50,0)"),n.fillStyle=o,n.beginPath(),n.arc(s,r,i*.5,0,Math.PI*2),n.fill()}function rM(){let n=document.createElement("canvas");n.width=Eh,n.height=Eh;let e=n.getContext("2d"),t=nM(5359525),i=o=>[o%Fi*nn,(o/Fi|0)*nn];[{pal:0,w:.92,bend:.05,n:150},{pal:1,w:1.04,bend:.1,n:160},{pal:2,w:.8,bend:.04,n:140},{pal:3,w:.96,bend:.14,n:150},{pal:4,w:.88,bend:.06,n:170},{pal:5,w:.9,bend:.08,n:150},{pal:0,w:.94,bend:.08,n:140,snow:!0},{pal:2,w:.82,bend:.05,n:130,snow:!0},{pal:1,w:1,bend:.12,n:140,snow:!0},{pal:4,w:.88,bend:.06,n:135,snow:!0}].forEach((o,a)=>{let[l,c]=i(a);Sh(e,l,c,t,{...o,pal:xh[o.pal]})});{let[o,a]=i(Qe.BARK);iM(e,o,a,t)}{let[o,a]=i(Qe.PLAIN);e.fillStyle="#ffffff",e.fillRect(o,a,nn,nn);let l=e.createLinearGradient(0,a,0,a+nn);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(1,"rgba(190,196,220,0.3)"),e.fillStyle=l,e.fillRect(o,a,nn,nn)}{let[o,a]=i(Qe.GLOW);sM(e,o,a)}{let[o,a]=i(Qe.DEEP);e.fillStyle="#1b3a2c",e.fillRect(o,a,nn,nn);for(let l=0;l<90;l++)e.fillStyle=`rgba(${8+t()*16},${26+t()*26},${18+t()*18},0.5)`,e.beginPath(),e.arc(o+t()*nn,a+t()*nn,3+t()*8,0,Math.PI*2),e.fill()}{let[o,a]=i(Qe.BOUGH);Sh(e,o,a,t,{pal:xh[1],w:1.06,bend:.16,n:175})}{let[o,a]=i(Qe.FROST);Sh(e,o,a,t,{pal:xh[5],w:.88,bend:.06,n:150,frost:!0})}let r=new Dn(n);return r.colorSpace=Et,r.wrapS=r.wrapT=si,r.generateMipmaps=!0,r.minFilter=ri,r.magFilter=gn,r}function xf(){return bh||(bh=rM()),bh}function Sf(n){return n.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 aGlow;
varying vec3 vGlow;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vGlow = aGlow;`),e.fragmentShader=`varying vec3 vGlow;
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += vGlow;`)},n}function oM(n,e){let t=new Ze({map:n,alphaTest:.42,roughness:.84,metalness:0,vertexColors:!0,side:e?mn:ln});return Sf(t)}function ns(n,e,t,i){let s=n.computeFrenetFrames(e,!1),r=[],o=[],a=[],l=[];for(let h=0;h<=e;h++){let u=h/e,d=n.getPointAt(Math.min(u,1)),f=s.normals[h],m=s.binormals[h],_=i(u);for(let g=0;g<=t;g++){let p=g/t*Math.PI*2,b=Math.sin(p),x=-Math.cos(p),v=x*f.x+b*m.x,C=x*f.y+b*m.y,S=x*f.z+b*m.z,w=Math.hypot(v,C,S)||1;r.push(d.x+_*v/w,d.y+_*C/w,d.z+_*S/w),o.push(v/w,C/w,S/w),l.push(u,g/t)}}for(let h=1;h<=e;h++)for(let u=1;u<=t;u++){let d=(t+1)*(h-1)+(u-1),f=(t+1)*h+(u-1),m=(t+1)*h+u,_=(t+1)*(h-1)+u;a.push(d,f,_,f,m,_)}let c=new ct;return c.setAttribute("position",new Ge(r,3)),c.setAttribute("normal",new Ge(o,3)),c.setAttribute("uv",new Ge(l,2)),c.setIndex(a),c}function aM(n,e,t,i){let s=n.getPointAt(e),r=n.getTangentAt(e),o=new L(-r.z,0,r.x).normalize();t()<.5&&o.negate();let a=o.multiplyScalar(.85).addScaledVector(r,.45).addScaledVector(Gr,-.3).normalize(),l=s.clone().addScaledVector(a,i*.5).addScaledVector(Gr,-i*.08),c=s.clone().addScaledVector(a,i).addScaledVector(Gr,-i*.28),h=new L(a.x,0,a.z).normalize();return{curve:new yn([s.clone(),l,c]),len:i,rad:h}}function lM(n,e,t,i,s){let r=Math.max(4,Math.round(Zs(e,"boardsPerBranch",10,16))),o=Math.max(2,Math.round(Zs(e,"sideBoards",4,6))),a=Zs(e,"snowLoad",i.snowLoad[0],i.snowLoad[1]),l=i.foliageDark,c=i.foliageLite,h=mi,u=[],d=[],f=v=>{let C=.48+.28*(1-v);return[.82*C,.75*C,.68*C]},m=[Qe.GREEN,Qe.GREEN+1,Qe.GREEN+2,Qe.GREEN+3,Qe.GREEN+4,Qe.GREEN+5,Qe.BOUGH,Qe.FROST],_=(v,C,S,w,E,y)=>{Mn.copy(C).multiplyScalar(.26+t()*.42).addScaledVector(S,.42+t()*.5).addScaledVector(Gr,.3+t()*.5).normalize();let M=t()*Math.PI;Fn.crossVectors(Mn,Gr),Fn.lengthSq()<1e-5?Fn.set(1,0,0):Fn.normalize(),Fn.applyAxisAngle(Mn,M);let T=(.25+t()*.13)*E,P=T*(.76+t()*.26),U=v.x-Mn.x*.035,N=v.y-Mn.y*.035,O=v.z-Mn.z*.035;Hr.set(U-Fn.x*P*.5,N-Fn.y*P*.5,O-Fn.z*P*.5),zr.set(U+Fn.x*P*.5,N+Fn.y*P*.5,O+Fn.z*P*.5),uf.set(Hr.x+Mn.x*T,Hr.y+Mn.y*T,Hr.z+Mn.z*T),df.set(zr.x+Mn.x*T,zr.y+Mn.y*T,zr.z+Mn.z*T);let ee=t()<a*(.35+.75*w)*y?Qe.SNOW+Math.floor(t()*4):m[Math.floor(t()*m.length)],k=.86+t()*.26,K=[l[0]*k*.92,l[1]*k*.98,l[2]*k*.94],re=[c[0]*k,c[1]*k,c[2]*k*.95];n.quad(Hr,zr,df,uf,h[ee],K,re,null,null,null,t()<.5)},g=[];for(let v=0;v<=5;v++){let C=v/5*On.trunkTop;g.push(new L(Math.sin(C*.9)*.045,C,Math.cos(C*.7)*.04))}let p=ns(new yn(g),8,8,v=>.27-v*.2);n.add(p,ts,[.92,.84,.78],h[Qe.BARK]),p.dispose();let b=new Rt(1,12,6,0,Math.PI*2,0,Math.PI/2);pt(n,b,[.86,.9,.97],0,.02,0,.6,.28,.6,0,0,0,h[Qe.PLAIN]),b.dispose();for(let v=0;v<gi;v++){let C=Th(v),S=Ra(v),w=$s(C),E=Math.round(5+w*4.8),y=t()*Math.PI*2+v*.7,M=[];for(let T=0;T<E;T++){let P=y+T/E*Math.PI*2+(t()-.5)*.4,U=new L(Math.cos(P),0,Math.sin(P)),N=w*.13,O=w*(.84+t()*.16),z=Math.min(O*(.18+t()*.1),S-.28),ee=U.clone().multiplyScalar(N).setY(S),k=U.clone().multiplyScalar(N+O*.36).setY(S+O*.1),K=U.clone().multiplyScalar(N+O*.74).setY(S+O*.05-z*.45),re=U.clone().multiplyScalar(N+O).setY(S-z),de=new yn([ee,k,K,re]),Se=.032*(.6+.4*(1-C)),Ae=ns(de,4,4,Z=>Se*(1-Z*.72));n.add(Ae,ts,f(C),h[Qe.BARK]),Ae.dispose();let te=Math.max(4,Math.round(r*(.64+.36*(1-C)))),B=.74+.3*(1-C);for(let Z=0;Z<te;Z++){let ne=Math.min(1,.12+.86*((Z+t())/te));_(de.getPointAt(ne),de.getTangentAt(ne),ff.set(U.x,0,U.z),ne,B,1)}if(_(de.getPointAt(1),de.getTangentAt(1),U,1,B*.92,1.25),_(de.getPointAt(.97),de.getTangentAt(.97),U,1,B*.8,1.2),t()<.82){let Z=t()<.42?2:1;for(let ne=0;ne<Z;ne++){let ge=.42+ne*.24+t()*.08,X=aM(de,ge,t,O*(.3+t()*.12)),ie=ns(X.curve,3,3,D=>Se*.62*(1-D*.72));n.add(ie,ts,f(C),h[Qe.BARK]),ie.dispose();for(let D=0;D<o;D++){let ue=Math.min(1,.2+.8*((D+t())/o));_(X.curve.getPointAt(ue),X.curve.getTangentAt(ue),X.rad,ue,B*.84,1.1)}_(X.curve.getPointAt(1),X.curve.getTangentAt(1),X.rad,1,B*.76,1.25)}}let V=.72+t()*.2,F=de.getPointAt(V),q={x:F.x,y:F.y,z:F.z,r:Math.hypot(F.x,F.z),ang:P,dir:U.clone(),tier:v,t:C};M.push(q),d.push(q)}u.push({t:C,y:S,maxR:w*1.07,anchors:M,angleOfs:y})}let x=tM(1);for(let v=0;v<8;v++){let C=v/8*Math.PI*2+t()*.6,S=.5+t()*.35,w=Math.cos(C),E=Math.sin(C),y=new L(w*.02,x-.24,E*.02),M=new L(w*.14*S,x-.06,E*.14*S),T=new L(w*.1,x+.22+t()*.08,E*.1),P=new yn([y,M,T]),U=ns(P,3,3,O=>.018*(1-O*.6));n.add(U,ts,f(1),h[Qe.BARK]),U.dispose();let N=ff.set(w,0,E);_(P.getPointAt(.5),P.getTangentAt(.5),N,.7,.7,1.3),_(P.getPointAt(.85),P.getTangentAt(.85),N,.95,.64,1.35),_(T,P.getTangentAt(1),N,1,.58,1.4)}return{tierData:u,anchors:d,boardsMain:r,boardsSide:o,snowLoad:a,hi:s}}function cM(n){let e=new qn,t=Math.max(3,Math.round(Zs(n,"shellLayers",6,12))),i=On.height/(gi-1),s=new Tt;for(let r=0;r<t;r++){let o=r/(t-1),a=.03+o*.9,l=$s(a)*.8,c=Ra(a)-i*.55,h=new Li(l,i*2.35,10,1,!0);s.position.set(0,c,0),s.rotation.set(0,r*.62,0),s.scale.set(1,1,1),s.updateMatrix();let u=.42+o*.36;e.add(h,s.matrix,[u,u,u],mi[Qe.DEEP]),h.dispose()}return e.build()}function hM(){let n=new qn,e=Wr,t=[.24,.03,.02],i=new Nt(.2,.27,.24,6,1,!0);pt(n,i,e,0,1,0),i.dispose();let s=new Vt(.12,.045,3,6);pt(n,s,e,0,1.22,0),s.dispose();let r=new Nt(.035,.035,.46,4,1,!0);return pt(n,r,t,0,1.5,0),r.dispose(),n.build()}function uM(n,e,t,i){let s=Math.max(0,Math.floor(Zs(n,"baubles",14,22))),r=new Lt,o=i.filter(S=>S.tier>=1&&S.tier<=gi-3);for(let S=o.length-1;S>0;S--){let w=Math.floor(e()*(S+1)),E=o[S];o[S]=o[w],o[w]=E}let a=[],l=[],c=[mt(t.glaze[0]),mt(t.glaze[1])];for(let S=0;S<s&&o.length;S++){let w=o[S%o.length],E=.095+e()*.055,y=w.x+w.dir.x*(.07+e()*.05),M=w.z+w.dir.z*(.07+e()*.05),T=w.y-E*.95-.04,P=e(),U={x:y,y:T,z:M,rad:E,rot:e()*Math.PI*2};P<.42?(U.c=c[0],a.push(U)):P<.72?(U.c=c[1],a.push(U)):l.push(U)}let h=a.concat(l),u=new Rt(1,9,7),d=hM(),f=new Ze({color:16777215,roughness:.2,metalness:.08,emissive:t.ballEmissive,emissiveIntensity:t.ballEmissiveIntensity}),m=new Ze({color:t.gold,roughness:.24,metalness:.92,emissive:3809800,emissiveIntensity:.55}),_=new Ze({vertexColors:!0,roughness:.45,metalness:.6}),g=new Os(u,f,Math.max(1,a.length)),p=new Os(u,m,Math.max(1,l.length)),b=new Os(d,_,Math.max(1,h.length));g.count=a.length,p.count=l.length,b.count=h.length;let x=new Tt,v=new Oe,C=(S,w,E)=>{x.position.set(E.x,E.y,E.z),x.rotation.set(0,E.rot,0),x.scale.setScalar(E.rad),x.updateMatrix(),S.setMatrixAt(w,x.matrix)};return a.forEach((S,w)=>{C(g,w,S),v.setRGB(S.c[0],S.c[1],S.c[2]),g.setColorAt(w,v)}),l.forEach((S,w)=>C(p,w,S)),h.forEach((S,w)=>C(b,w,S)),g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),p.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,r.add(g,p,b),r}function dM(n,e,t){let i=Math.max(16,Math.floor(Zs(n,"lights",120,200))),s=new Float32Array(i*3),r=new Float32Array(i*3),o=new Float32Array(i),a=t.lights;for(let d=0;d<i;d++){let f=Math.min(gi-1,Math.floor(d/i*gi)),m=Th(f),_=d*2.399963+e()*.5,p=$s(m)*(1+e()*.12)+.05;s[d*3]=Math.cos(_)*p,s[d*3+1]=Ra(f)+.05+(e()-.5)*.16-(f>=gi-1?.08:0),s[d*3+2]=Math.sin(_)*p;let b=a[Math.floor(e()*a.length)],x=.85+e()*.3;r[d*3]=b[0]*x,r[d*3+1]=b[1]*x,r[d*3+2]=b[2]*x,o[d]=e()*Math.PI*2}let l=new ct;l.setAttribute("position",new tt(s,3)),l.setAttribute("aColor",new tt(r,3)),l.setAttribute("aPhase",new tt(o,1));let c=new dt({transparent:!0,depthWrite:!1,blending:Kt,uniforms:{uTime:_f,uPix:{value:1}},vertexShader:`
      attribute vec3 aColor; attribute float aPhase;
      uniform float uTime; uniform float uPix;
      varying vec3 vColor; varying float vTw;
      void main(){
        vColor = aColor;
        // 0.4Hz \u6162\u95EA\uFF0C\u6E29\u67D4\u4E0D\u523A\u773C
        vTw = 0.76 + 0.24 * sin(uTime * 2.513 + aPhase);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = min(uPix * 170.0 * (0.62 + 0.38 * vTw) / -mv.z, 26.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec3 vColor; varying float vTw;
      void main(){
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float halo = smoothstep(0.5, 0.14, d);
        float core = smoothstep(0.2, 0.0, d);
        vec3 col = vColor * (0.86 + 0.30 * vTw) + vec3(1.0, 0.93, 0.8) * core * 0.55;
        gl_FragColor = vec4(col, halo * 0.9 * (0.72 + 0.28 * vTw));
      }`}),h=new Xn(l,c);h.frustumCulled=!1;let u=[];if(!n||n.innerLights!==0){let d=new Ur(t.innerLight,2.4,4.6,2);d.position.set(0,1.75,.15),u.push(d)}return{mat:c,warmLights:u,points:h}}function fM(n,e,t){let i=new Di;for(let s=0;s<n*2;s++){let r=s%2===0?e:t,o=s/(n*2)*Math.PI*2-Math.PI/2,a=Math.cos(o)*r,l=Math.sin(o)*r;s===0?i.moveTo(a,l):i.lineTo(a,l)}return i.closePath(),i}function pM(){return mM((n,e)=>{let t=n.createRadialGradient(e*.5,e*.52,e*.05,e*.5,e*.5,e*.56);t.addColorStop(0,"#c0281f"),t.addColorStop(.55,"#9c1f1a"),t.addColorStop(1,"#6f1614"),n.fillStyle=t,n.fillRect(0,0,e,e),n.save(),n.translate(e/2,e/2);for(let s=0;s<24;s++){n.rotate(Math.PI*2/24);let r=n.createLinearGradient(0,0,0,-e*.52);r.addColorStop(0,"rgba(255,214,130,0.34)"),r.addColorStop(1,"rgba(255,214,130,0)"),n.fillStyle=r,n.beginPath(),n.moveTo(-7,0),n.lineTo(7,0),n.lineTo(0,-e*.52),n.closePath(),n.fill()}n.restore(),n.strokeStyle="#f0bd63",n.lineWidth=12,n.beginPath(),n.arc(e/2,e/2,e*.4,0,Math.PI*2),n.stroke(),n.strokeStyle="rgba(255,229,160,0.85)",n.lineWidth=3,n.beginPath(),n.arc(e/2,e/2,e*.355,0,Math.PI*2),n.stroke();let i=n.createLinearGradient(0,e*.24,0,e*.78);i.addColorStop(0,"#fff3cf"),i.addColorStop(.45,"#f6c96e"),i.addColorStop(1,"#b97a24"),n.font=`bold ${Math.round(e*.52)}px "ZCOOL KuaiLe","STKaiti","KaiTi","SimSun",serif`,n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(60,12,8,0.55)",n.fillText("\u798F",e/2+5,e*.52+7),n.fillStyle=i,n.fillText("\u798F",e/2,e*.52),n.lineWidth=3,n.strokeStyle="rgba(255,244,210,0.9)",n.strokeText("\u798F",e/2,e*.52)})}function mM(n){let e=document.createElement("canvas");e.width=512,e.height=512,n(e.getContext("2d"),512);let t=new Dn(e);return t.colorSpace=Et,t}function gM(n,e,t){let i=e==="festive",s=On.yBase+On.height+.52+(i?.16:0),r=i?.44:.36,o=new Bs(fM(5,r,r*.42),{depth:i?.07:.06,bevelEnabled:!0,bevelThickness:i?.022:.02,bevelSize:i?.026:.02,bevelSegments:2});o.center();let a,l=null;if(i){let d=o.attributes.position,f=o.attributes.uv,m=r*2.24;for(let g=0;g<f.count;g++){let p=d.getZ(g)<-.02;f.setXY(g,(p?-1:1)*(d.getX(g)/m)+.5,d.getY(g)/m+.5)}let _=pM();a=new Ze({map:_,metalness:.55,roughness:.32,emissive:16757575,emissiveIntensity:.38,emissiveMap:_}),l=new Ze({color:15777123,metalness:.9,roughness:.25,emissive:12745246,emissiveIntensity:.7})}else a=new Ze({color:16767370,metalness:.7,roughness:.22,emissive:16758848,emissiveIntensity:1.1});let c=new Ie(o,l?[a,l]:a);c.position.y=s,c.rotation.y=Math.atan2(6.1,8.38);let h=new Ii(new fi({map:Aa(t.starHalo,256),transparent:!0,blending:Kt,depthWrite:!1,opacity:t.haloOpacity}));h.scale.setScalar(t.haloScale),h.position.y=s;let u=new Ur(t.starLight,3.6,6,2);return u.position.y=s,{star:c,halo:h,yTop:s,light:u}}function _M(n){return[[.001,-1.06],[.34,-1.04],[.62,-.84],[.86,-.5],[.98,-.12],[1,.22],[.9,.62],[.62,.92],[.36,1.1],[.001,1.12]].map(([t,i])=>new se(t*n,i*n))}function vM(){let n=[[.001,-.09],[.11,-.09],[.19,-.03],[.165,.05],[.1,.02],[.1,.1],[.05,.15],[.001,.16]].map(([e,t])=>new se(e,t));return new Rr(n,8)}function pf(n,e,t,i,s){let{x:r,y:o,z:a}=t,l=.13,c=new Cr(new L(r,o,a),new L(r,o-l,a)),h=ns(c,1,3,()=>.007);n.add(h,ts,gf,mi[Qe.PLAIN],null,[r,o,a,s]),h.dispose();let u=o-l-i*1.16,d=[r,o,a,s],f=new Rr(_M(i),9);pt(e,f,[.62,.03,.018],r,u,a,1,1,1,0,s*2.2,0,null,[.34,.05,.015],d),f.dispose();let m=new Nt(i*.36,i*.44,i*.3,8);pt(e,m,Wr,r,u+i*1.2,a,1,1,1,0,0,0,null,[.16,.06,.015],d),m.dispose();let _=new Nt(i*.42,i*.34,i*.24,8);pt(e,_,Wr,r,u-i*1.14,a,1,1,1,0,0,0,null,[.16,.06,.015],d),_.dispose();let g=new Li(i*.2,i*.8,5);pt(e,g,Wr,r,u-i*1.72,a,1,1,1,0,0,0,null,[.14,.05,.012],d),g.dispose()}function yM(n,e,t,i,s){let r=new qn,o=t()*Math.PI*2;for(let d=0;d<6;d++){let f=.42+d*.078,m=Math.round(f*(gi-1)),_=o+d*2.399963,g=$s(f)*1.02+.06,p=new L(Math.cos(_)*g,Ra(m)+.02,Math.sin(_)*g);pf(n,r,p,.15+t()*.05,.6+t()*1.6)}[o+.9,o+.9+Math.PI].forEach(d=>{let f=Math.cos(d),m=Math.sin(d),_=$s(.48)*1.05+.05,g=new yn([new L(f*.09,4.04,m*.09),new L(f*.42,3.66,m*.42),new L(f*.86,3.16,m*.86),new L(f*_,2.3,m*_)]),p=ns(g,12,3,()=>.011);n.add(p,ts,gf,mi[Qe.PLAIN]),p.dispose(),[.3,.72].forEach(b=>{pf(n,r,g.getPointAt(b),.125+t()*.04,.6+t()*1.6)})});let a=vM(),l=s.filter(d=>d.tier>=2&&d.tier<=gi-4),c=3+(t()<.5?1:0);for(let d=0;d<c&&l.length;d++){let f=l[Math.floor(t()*l.length)],m=.075+t()*.02;pt(r,a,Wr,f.x+f.dir.x*.14,f.y-.09,f.z+f.dir.z*.14,m,m,m,0,t()*Math.PI*2,.15,null,[.34,.2,.05],[f.x,f.y,f.z,.2+t()*1.4])}a.dispose();let h=new Ze({vertexColors:!0,roughness:.5,metalness:.2,emissive:11872788,emissiveIntensity:.26,side:mn});return h.onBeforeCompile=d=>{d.uniforms.uTime=_f,d.vertexShader=`uniform float uTime;
attribute vec4 aSway;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       float swayOn = step(0.001, aSway.w);
       float hang = max(0.0, aSway.y - transformed.y) * swayOn;
       transformed.x += (sin(uTime * 1.35 + aSway.w) * 0.16 + sin(uTime * 2.3 + aSway.w * 2.0) * 0.025) * hang;
       transformed.z += cos(uTime * 1.05 + aSway.w * 1.3) * 0.10 * hang;`)},{mesh:new Ie(r.build(),h),lampMat:h}}function bf(n,e,t,i={}){let s=typeof t=="function"?t:Math.random,r=e||{},o=yf(i,r),a=Mf[o],l=vf(r),c=xf();c.anisotropy=Math.max(1,r.aniso||(l?8:4));let h=new Lt;h.name="blessing-tree",n.add(h);let u=new qn,d=lM(u,r,s,a,l),f=null;o==="festive"&&(f=yM(u,r,s,a,d.anchors));let m=oM(c,!0),_=new Ie(u.build(),m);_.castShadow=!!r.shadows,h.add(_);let g=new Ze({map:c,vertexColors:!0,side:kt,roughness:1,metalness:0}),p=new Ie(cM(r),g);p.castShadow=!!r.shadows,h.add(p),h.add(uM(r,s,a,d.anchors));let b=dM(r,s,a);h.add(b.points),b.warmLights.forEach(v=>h.add(v));let x=gM(s,o,a);return h.add(x.star,x.halo,x.light),f&&h.add(f.mesh),{group:h,tierData:d.tierData,lights:b,star:x,needleMat:m,theme:o,anchors:d.anchors,materials:{foliageMat:m,shellMat:g,lampMat:f?f.lampMat:null}}}function MM(n){return Ca||(Ca=new Ze({map:n,alphaTest:.42,side:ln,roughness:.9,metalness:0,vertexColors:!0}),Sf(Ca)),Ca}function wh(n,e,t,i=48,s={}){let r=typeof t=="function"?t:Math.random,o=s,a=i;typeof o=="string"&&(o={theme:o}),typeof a=="string"&&(o={...o||{},theme:a},a=48),o=o||{};let l=yf(o,null),c=Mf[l==="festive"?"festive":"tree"],h=xf(),u=new qn,d=l==="festive"?.55:.68,f=[d*.86,d*.94,d*.9],m=[d*1.16,d*1.26,d*1.16],_=ns(new yn([new L(0,0,0),new L(.015,.34,0)]),2,4,T=>.085-T*.05);u.add(_,ts,[d,d*.9,d*.8],mi[Qe.BARK]),_.dispose();let g=1.72,p=.56,b=new Li(p,g,8,1,!1);pt(u,b,[d*.72,d*.86,d*.84],0,.34+g/2,0,1,1,1,0,0,0,mi[Qe.DEEP]),b.dispose();let x=typeof a=="number"&&a>0?a:48,v=Math.max(4,Math.min(7,Math.round(o.boards||x/12))),C=[Qe.GREEN,Qe.GREEN+1,Qe.GREEN+2,Qe.GREEN+3,Qe.GREEN+4,Qe.GREEN+5,Qe.BOUGH,Qe.FROST];for(let T=0;T<v;T++){let P=T/Math.max(1,v-1),U=T/v*Math.PI*2+(r()-.5)*.7,N=Math.cos(U),O=Math.sin(U),z=2.02-P*1.42,ee=.3+P*.42,k=new L(N*Math.sin(ee),Math.cos(ee),O*Math.sin(ee)).normalize(),K=.62+P*.52,re=K*(.72+r()*.16),de=new L(-O,0,N),Se=new L(N*.06,z,O*.06),Ae=Se.clone().addScaledVector(de,-re/2),te=Se.clone().addScaledVector(de,re/2),B=Ae.clone().addScaledVector(k,K),V=te.clone().addScaledVector(k,K),F=C[Math.floor(r()*C.length)];P<.5&&r()<.62&&(F=Qe.SNOW+Math.floor(r()*4));let q=mi[F],Z=r()<.5;u.quad(Ae,te,V,B,q,f,m,null,null,null,Z),u.quad(te,Ae,B,V,q,f,m,null,null,null,Z);let ne=new L().crossVectors(k,de).normalize(),ge=Se.clone().addScaledVector(ne,-re*.5),X=Se.clone().addScaledVector(ne,re*.5),ie=ge.clone().addScaledVector(k,K),D=X.clone().addScaledVector(k,K);u.quad(ge,X,D,ie,q,f,m,null,null,null,!Z),u.quad(X,ge,ie,D,q,f,m,null,null,null,!Z)}let S=1+(r()<.6?1:0),w=mi[Qe.GLOW],E=c.miniGlow;for(let T=0;T<S;T++){let P=.6+T*1.75+(r()-.5)*.9,U=Math.cos(P),N=Math.sin(P),O=.19+r()*.05,z=new L(U*(.52+r()*.1),1.28-T*.42+r()*.1,N*(.52+r()*.1)),ee=new L(-N,0,U),k=new L(U*.25,1,N*.25).normalize(),K=z.clone().addScaledVector(ee,-O/2).addScaledVector(k,-O/2),re=z.clone().addScaledVector(ee,O/2).addScaledVector(k,-O/2),de=K.clone().addScaledVector(k,O),Se=re.clone().addScaledVector(k,O),Ae=c.miniDot;u.quad(K,re,Se,de,w,Ae,Ae,null,E,null,!1),u.quad(re,K,de,Se,w,Ae,Ae,null,E,null,!1)}let y=new Ie(u.build(),MM(h)),M=new Lt;return M.add(y),M}var On,gi,Gr,ts,Hr,zr,uf,df,Mn,Fn,ff,gf,Wr,_f,Mf,Eh,Fi,nn,Qe,mi,xh,bh,Ca,Ah=wt(()=>{un();Mh();On={yBase:.5,height:3.6,radiusMax:1.55,trunkTop:4},gi=14;Gr=new L(0,1,0),ts=new et,Hr=new L,zr=new L,uf=new L,df=new L,Mn=new L,Fn=new L,ff=new L,gf=[.52,.035,.02],Wr=[.86,.52,.14],_f={value:0};Mf={tree:{snowLoad:[.2,.44],foliageDark:[.74,.8,.74],foliageLite:[1.1,1.16,1.04],lights:[[1,.84,.58],[1,.44,.34],[1,.74,.42],[.66,.92,.72],[.62,.8,1]],glaze:[14170412,15985884],gold:15250766,ballEmissive:0,ballEmissiveIntensity:0,innerLight:16761722,starLight:16765056,starHalo:"255,214,140",haloScale:1.9,haloOpacity:.8,miniGlow:[1.15,.82,.38],miniDot:[1,.84,.55]},festive:{snowLoad:[.14,.32],foliageDark:[.68,.68,.6],foliageLite:[1.06,1.02,.88],lights:[[1,.78,.42],[1,.43,.26],[1,.64,.36]],glaze:[14697262,16774623],gold:15777123,ballEmissive:16730654,ballEmissiveIntensity:.16,innerLight:16756838,starLight:16761712,starHalo:"255,196,110",haloScale:2.35,haloOpacity:.86,miniGlow:[1.9,.2,.06],miniDot:[.85,.12,.06]}},Eh=1024,Fi=4,nn=Eh/Fi,Qe={GREEN:0,SNOW:6,BARK:10,PLAIN:11,GLOW:12,DEEP:13,BOUGH:14,FROST:15},mi=[];for(let n=0;n<Fi*Fi;n++){let e=n%Fi,t=n/Fi|0,i=1/Fi;mi.push({u0:e*i,v0:1-(t+1)*i,W:i,H:i})}xh=[["#123a24","#1c5331","#2a7444","#58a262"],["#0f3322","#184b2f","#246a40","#4b9259"],["#163f2a","#225c38","#347f4b","#6cb06f"],["#10362a","#1a5039","#286e4b","#52996b"],["#1a3a22","#28522f","#3a7040","#73a257"],["#0e3130","#174b45","#25685c","#519a86"]];bh=null;Ca=null});function jt(){let n=typeof performance!="undefined"&&performance.now?performance.now():Date.now();if(Ch&&n-Ef<400)return Ch;let e=null;try{typeof document!="undefined"&&typeof getComputedStyle=="function"&&(e=getComputedStyle(document.documentElement))}catch{e=null}let t={};for(let[i,s]of xM){let r="";if(e)try{r=(e.getPropertyValue("--ny-"+s)||"").trim()}catch{r=""}t[i]=r||SM[i]}return Ch=t,Ef=n,t}function Of(n){return n==="lantern"||n==="santa"?"lantern":n==="fu"||n==="bell"?"fu":n==="letter"||n==="card"?"letter":""}function Zr(n){let e=n&&n.text!=null?String(n.text).trim():"",t=n&&n.nickname!=null?String(n.nickname).trim():"";return{text:e||bM,nickname:t||EM,hidden:!!(n&&n.hidden)}}function Ot(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function wM(n,e,t){let i=e.length;n.beginPath();for(let s=0;s<i;s++){let r=e[(s-1+i)%i],o=e[s],a=e[(s+1)%i],l=r[0]-o[0],c=r[1]-o[1],h=a[0]-o[0],u=a[1]-o[1],d=Math.hypot(l,c)||1,f=Math.hypot(h,u)||1,m=o[0]+l/d*t,_=o[1]+c/d*t,g=o[0]+h/f*t,p=o[1]+u/f*t;s===0?n.moveTo(m,_):n.lineTo(m,_),n.quadraticCurveTo(o[0],o[1],g,p)}n.closePath()}function Yn(n,e,t,i=1){n.save(),n.translate(e,t),n.scale(i,i),n.fillStyle="#8a6a3a",n.strokeStyle="#8a6a3a",n.lineWidth=4,n.beginPath(),n.arc(0,-6,7,Math.PI,0),n.stroke(),Ot(n,-10,-6,20,16,4),n.fill(),n.restore()}function Bf(n,e,t,i){let s=jt();n.save(),Ot(n,8,8,e-16,t-16,i);let r=n.createLinearGradient(0,0,0,t);r.addColorStop(0,s.cream),r.addColorStop(1,"#ffedcd"),n.fillStyle=r,n.fill(),n.lineWidth=8,n.strokeStyle=s.redDeep,n.stroke(),Ot(n,20,20,e-40,t-40,Math.max(4,i-10)),n.lineWidth=2.5,n.strokeStyle="rgba(240,189,99,0.6)",n.stroke(),n.restore()}function kf(n,e,t,i){let s=jt();n.save(),n.translate(e,t);let r=i/100;n.fillStyle="#3a2418";for(let o of[-1,1])n.beginPath(),n.arc(o*50*r,-72*r,25*r,0,Math.PI*2),n.fill();n.fillStyle="#ffe3c4",n.beginPath(),n.arc(0,4*r,84*r,0,Math.PI*2),n.fill(),n.fillStyle="#3a2418",n.beginPath(),n.moveTo(-82*r,-16*r),n.quadraticCurveTo(-66*r,-94*r,0,-94*r),n.quadraticCurveTo(66*r,-94*r,82*r,-16*r),n.quadraticCurveTo(44*r,-44*r,0,-48*r),n.quadraticCurveTo(-44*r,-44*r,-82*r,-16*r),n.fill(),n.fillStyle=s.red;for(let o of[-1,1])n.beginPath(),n.arc(o*50*r,-52*r,10*r,0,Math.PI*2),n.fill();n.fillStyle="rgba(240,120,110,0.5)";for(let o of[-1,1])n.beginPath(),n.arc(o*54*r,32*r,17*r,0,Math.PI*2),n.fill();n.strokeStyle="#3a2418",n.lineWidth=8*r,n.lineCap="round";for(let o of[-1,1])n.beginPath(),n.arc(o*34*r,6*r,17*r,Math.PI*1.12,Math.PI*1.88),n.stroke();n.fillStyle=s.red,n.beginPath(),n.arc(0,-18*r,7*r,0,Math.PI*2),n.fill(),n.strokeStyle="#c0382b",n.lineWidth=7*r,n.beginPath(),n.arc(0,36*r,24*r,Math.PI*.18,Math.PI*.82),n.stroke(),n.restore()}function AM(n,e,t,i,s,r){let o=jt();n.save(),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.clip();let a=n.createRadialGradient(e,t,i*.08,e,t,i);if(a.addColorStop(0,"#fff1d0"),a.addColorStop(.5,o.glow),a.addColorStop(1,o.red),n.fillStyle=a,n.fillRect(e-i,t-i,i*2,i*2),r){let l=Math.max(i*2/r.width,i*2/r.height),c=r.width*l,h=r.height*l;n.drawImage(r,e-c/2,t-h/2,c,h)}else kf(n,e,t+i*.05,i*.84);n.restore(),n.save(),n.lineWidth=Math.max(2,i*.075),n.strokeStyle=o.gold,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.stroke(),n.restore()}function Hf(n,e,t,i,s,r){let o=jt(),a=126*i,l=100*i,c=n.createRadialGradient(e,t,l*.55,e,t,a*1.42);c.addColorStop(0,"rgba(255,186,104,0.30)"),c.addColorStop(.6,"rgba(255,170,90,0.10)"),c.addColorStop(1,"rgba(255,170,90,0)"),n.fillStyle=c,n.beginPath(),n.arc(e,t,a*1.42,0,Math.PI*2),n.fill(),n.strokeStyle=o.gold,n.lineWidth=10*i,n.lineCap="round",n.beginPath(),n.arc(e,t-l-50*i,16*i,0,Math.PI*2),n.stroke();let h=n.createLinearGradient(0,t-l-34*i,0,t-l-4*i);h.addColorStop(0,"#ffe7ad"),h.addColorStop(.55,o.gold),h.addColorStop(1,"#c8933c"),n.fillStyle=h,Ot(n,e-62*i,t-l-32*i,124*i,28*i,8*i),n.fill();let u=n.createRadialGradient(e-a*.28,t-l*.32,a*.08,e,t,a*1.1);u.addColorStop(0,"#ff6a45"),u.addColorStop(.42,o.red),u.addColorStop(1,"#8f1e18"),n.fillStyle=u,n.beginPath(),n.ellipse(e,t,a,l,0,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.ellipse(e,t,a,l,0,0,Math.PI*2),n.clip(),n.strokeStyle="rgba(96,16,12,0.42)",n.lineWidth=6*i;for(let m of[-.62,.62])n.beginPath(),n.ellipse(e,t,Math.abs(a*m),l,0,0,Math.PI*2),n.stroke();let d=n.createLinearGradient(0,t,0,t+l);d.addColorStop(0,"rgba(60,8,8,0)"),d.addColorStop(1,"rgba(60,8,8,0.38)"),n.fillStyle=d,n.fillRect(e-a,t,a*2,l),n.strokeStyle="rgba(255,236,200,0.5)",n.lineWidth=8*i,n.beginPath(),n.ellipse(e,t,a*.86,l*.86,0,Math.PI*1.08,Math.PI*1.42),n.stroke(),n.restore(),AM(n,e,t,66*i,s,r),n.fillStyle=h,Ot(n,e-52*i,t+l-4*i,104*i,26*i,8*i),n.fill(),n.strokeStyle=o.gold,n.lineWidth=6*i,n.lineCap="round";let f=t+l+18*i;for(let m=-3;m<=3;m++)n.beginPath(),n.moveTo(e+m*5*i,f),n.quadraticCurveTo(e+m*9*i,f+32*i,e+m*15*i,f+62*i),n.stroke();n.fillStyle=o.gold,n.beginPath(),n.arc(e,f+4*i,11*i,0,Math.PI*2),n.fill()}function zf(n,e,t,i){let s=jt();n.save(),n.translate(e,t),n.fillStyle=s.gold;for(let r=0;r<5;r++){let o=Math.PI*2*r/5-Math.PI/2;n.beginPath(),n.arc(Math.cos(o)*i*.85,Math.sin(o)*i*.85,i*.62,0,Math.PI*2),n.fill()}n.fillStyle=s.redDeep,n.beginPath(),n.arc(0,0,i*.42,0,Math.PI*2),n.fill(),n.restore()}function Vf(n,e,t,i){let s=jt();n.save(),n.textAlign="center",n.textBaseline="middle",n.font=`bold ${i}px ${js}`,n.fillStyle="rgba(90,18,14,0.6)",n.fillText("\u798F",e+3,t+6);let r=n.createLinearGradient(0,t-i*.55,0,t+i*.55);r.addColorStop(0,"#fff2c4"),r.addColorStop(.45,s.gold),r.addColorStop(1,"#c08a34"),n.fillStyle=r,n.fillText("\u798F",e,t),n.restore()}function CM(n,e,t,i,s=0){let r=jt();n.save(),n.translate(e,t),n.rotate(s),n.fillStyle=r.gold,n.beginPath(),n.arc(0,5,7,0,Math.PI*2),n.fill(),n.strokeStyle=r.redDeep,n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(0,12),n.lineTo(0,22),n.stroke(),n.strokeStyle=r.gold,n.lineWidth=5;for(let o of[-7,0,7])n.beginPath(),n.moveTo(0,22),n.quadraticCurveTo(o*.5,22+i*.55,o,22+i),n.stroke();n.restore()}function Gf(n,e,t,i,s){let r=jt();n.save(),n.fillStyle=r.cream,n.beginPath(),n.arc(e,t,i+8,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.clip();let o=n.createRadialGradient(e,t,i*.1,e,t,i);if(o.addColorStop(0,"#fff1d0"),o.addColorStop(1,r.glow),n.fillStyle=o,n.fillRect(e-i,t-i,i*2,i*2),s){let a=Math.max(i*2/s.width,i*2/s.height),l=s.width*a,c=s.height*a;n.drawImage(s,e-l/2,t-c/2,l,c)}else kf(n,e,t+i*.02,i*.82);n.restore(),n.save(),n.lineWidth=6,n.strokeStyle=r.gold,n.beginPath(),n.arc(e,t,i+4,0,Math.PI*2),n.stroke(),n.lineWidth=4,n.strokeStyle=r.redDeep,n.beginPath(),n.arc(e,t,i-1,0,Math.PI*2),n.stroke(),n.restore()}function wf(n,e,t,i,s,r){n.save(),n.translate(e,t),n.strokeStyle=s,n.fillStyle=s,n.lineCap="round",n.lineWidth=4;for(let o=0;o<r;o++){let a=Math.PI*2*o/r+.2,l=i*.34,c=i*(o%2?.84:1);n.beginPath(),n.moveTo(Math.cos(a)*l,Math.sin(a)*l),n.lineTo(Math.cos(a)*c,Math.sin(a)*c),n.stroke(),n.beginPath(),n.arc(Math.cos(a)*c,Math.sin(a)*c,4.5,0,Math.PI*2),n.fill()}n.beginPath(),n.arc(0,0,5,0,Math.PI*2),n.fill(),n.restore()}function RM(n,e,t,i){let s=jt();n.save(),n.fillStyle=s.redDeep;for(let[o,a,l]of[[0,0,1],[-.72,.2,.55],[.66,-.26,.5],[.3,.74,.46]])n.beginPath(),n.arc(e+o*i,t+a*i,i*l,0,Math.PI*2),n.fill();let r=n.createRadialGradient(e-i*.3,t-i*.35,i*.1,e,t,i);r.addColorStop(0,"#e8553c"),r.addColorStop(.6,s.red),r.addColorStop(1,s.redDeep),n.fillStyle=r,n.beginPath(),n.arc(e,t,i*.86,0,Math.PI*2),n.fill(),n.lineWidth=3.5,n.strokeStyle=s.gold,n.beginPath(),n.arc(e,t,i*.66,0,Math.PI*2),n.stroke(),n.fillStyle=s.gold,n.textAlign="center",n.textBaseline="middle",n.font=`bold ${Math.round(i*.78)}px ${js}`,n.fillText("\u798F",e,t+2),n.strokeStyle="rgba(255,255,255,0.32)",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.arc(e,t,i*.8,Math.PI*1.1,Math.PI*1.45),n.stroke(),n.restore()}function Wf(n,e,t,i,s){let r=jt(),o=Zr(i),a=e/512,l=t/a;n.clearRect(0,0,e,t),n.save(),n.scale(a,a),Bf(n,512,l,40);let c=256,h=l/2+4;n.strokeStyle=r.red,n.lineWidth=7,n.lineCap="round",n.beginPath(),n.moveTo(c,30),n.quadraticCurveTo(c+5,(30+h-162)/2,c,h-162),n.stroke(),Hf(n,c,h,1,i,s),o.hidden&&Yn(n,72,76,2.2),n.restore()}function Xf(n,e,t,i,s){let r=jt(),o=Zr(i),a=e/512,l=t/a;n.clearRect(0,0,e,t),n.save(),n.scale(a,a),Bf(n,512,l,40);let c=256,h=l/2+6,u=218;n.strokeStyle=r.red,n.lineWidth=7,n.lineCap="round",n.beginPath(),n.moveTo(c,30),n.lineTo(c,h-u/2-28),n.stroke(),n.strokeStyle=r.gold,n.lineWidth=9,n.beginPath(),n.arc(c,h-u/2-12,15,0,Math.PI*2),n.stroke(),Ot(n,c-u/2,h-u/2,u,u,36);let d=n.createLinearGradient(c-u/2,h-u/2,c+u/2,h+u/2);d.addColorStop(0,"#ef5a3a"),d.addColorStop(.45,r.red),d.addColorStop(1,r.redDeep),n.fillStyle=d,n.fill(),n.lineWidth=10,n.strokeStyle=r.gold,n.stroke(),Ot(n,c-u/2+18,h-u/2+18,u-36,u-36,24),n.lineWidth=3,n.strokeStyle="rgba(255,226,156,0.75)",n.stroke();for(let[f,m]of[[-1,-1],[1,-1],[1,1],[-1,1]])zf(n,c+f*(u/2-26),h+m*(u/2-26),11);Vf(n,c,h+2,140);for(let f of[-1,1])CM(n,c+f*28,h+u/2+2,52,f*.08);Gf(n,c+74,h+74,38,s),o.hidden&&Yn(n,72,76,2.2),n.restore()}function Ia(n,e,t,i,s){let r=jt(),o=Zr(i),a=Math.min(e/512,t/640),l=(e-512*a)/2,c=(t-640*a)/2;n.clearRect(0,0,e,t),n.save(),n.translate(l,c),n.scale(a,a),Ot(n,10,10,492,620,34);let h=n.createLinearGradient(0,0,500,640);h.addColorStop(0,"#fffaf0"),h.addColorStop(1,r.cream),n.fillStyle=h,n.fill(),n.lineWidth=8,n.strokeStyle=r.redDeep,n.stroke(),Ot(n,28,28,456,584,22),n.lineWidth=2.5,n.strokeStyle="rgba(240,189,99,0.6)",n.stroke(),n.strokeStyle="rgba(169,39,32,0.10)",n.lineWidth=2;for(let f=220;f<=470;f+=42)n.beginPath(),n.moveTo(70,f),n.lineTo(442,f),n.stroke();if(n.save(),n.translate(256,46),n.rotate(-.05),n.globalAlpha=.92,n.fillStyle=r.red,n.fillRect(-92,-21,184,42),n.globalAlpha=1,n.fillStyle="rgba(255,255,255,0.28)",n.fillRect(-92,-9,184,6),n.fillRect(-92,6,184,6),n.restore(),wf(n,150,150,44,r.gold,8),wf(n,372,140,30,r.red,7),n.save(),n.translate(256,148),wM(n,[[0,-42],[42,0],[0,42],[-42,0]],8),n.fillStyle="rgba(224,67,46,0.12)",n.fill(),n.lineWidth=4,n.strokeStyle=r.red,n.stroke(),n.fillStyle=r.red,n.textAlign="center",n.textBaseline="middle",n.font=`bold 46px ${js}`,n.fillText("\u798F",0,3),n.restore(),s){n.save(),n.beginPath(),n.arc(440,88,40,0,Math.PI*2),n.clip();let f=Math.max(80/s.width,80/s.height),m=s.width*f,_=s.height*f;n.drawImage(s,440-m/2,88-_/2,m,_),n.restore(),n.lineWidth=5,n.strokeStyle=r.gold,n.beginPath(),n.arc(440,88,40,0,Math.PI*2),n.stroke()}let u=o.text,d=u.slice(0,7)+(u.length>7?"\u2026":"");n.fillStyle="#7a4128",n.textAlign="center",n.textBaseline="middle",n.font=`bold 48px ${js}`,n.fillText(d,256,330),n.fillStyle="#a3613f",n.font=`36px ${js}`,n.textAlign="right",n.fillText(`\u2014 ${o.nickname}`,456,470),RM(n,112,548,46),o.hidden&&Yn(n,66,72,2.2),n.restore()}function Af(n,e,t,i,s){let r=jt(),o=Zr(i);n.clearRect(0,0,e,t),n.save(),n.scale(e/512,t/512);let a=256,l=256,c=n.createRadialGradient(a-70,l-90,30,a,l,270);c.addColorStop(0,"#91231c"),c.addColorStop(.62,"#6a1713"),c.addColorStop(1,"#3f0d0c"),n.fillStyle=c,n.beginPath(),n.arc(a,l,258,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(a,l,256,0,Math.PI*2),n.clip();let h=n.createRadialGradient(a,l,170,a,l,256);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,0.36)"),n.fillStyle=h,n.fillRect(0,0,512,512),n.restore(),Hf(n,a,l+10,1.2,i,s),n.lineWidth=10,n.strokeStyle=r.gold,n.beginPath(),n.arc(a,l,246,0,Math.PI*2),n.stroke(),n.lineWidth=3,n.strokeStyle="rgba(255,226,156,0.6)",n.beginPath(),n.arc(a,l,231,0,Math.PI*2),n.stroke(),o.hidden&&Yn(n,96,104,2.2),n.restore()}function Cf(n,e,t,i,s){let r=jt(),o=Zr(i);n.clearRect(0,0,e,t),n.save(),n.scale(e/512,t/512);let a=n.createLinearGradient(0,0,512,512);a.addColorStop(0,"#ef5a3a"),a.addColorStop(.45,r.red),a.addColorStop(1,r.redDeep),n.fillStyle=a,n.fillRect(0,0,512,512),n.strokeStyle="rgba(120,24,16,0.16)",n.lineWidth=3;for(let l=0;l<6;l++){let c=50+l*80;n.beginPath(),n.moveTo(0,c),n.bezierCurveTo(140,c-16,360,c+18,512,c-6),n.stroke()}Ot(n,20,20,472,472,56),n.lineWidth=11,n.strokeStyle=r.gold,n.stroke(),Ot(n,42,42,428,428,40),n.lineWidth=3,n.strokeStyle="rgba(255,226,156,0.7)",n.stroke();for(let[l,c]of[[72,72],[440,72],[72,440],[440,440]])zf(n,l,c,16);Vf(n,256,250,280),Gf(n,408,408,56,s),o.hidden&&Yn(n,368,96,2.2),n.restore()}function PM(n,e,t){let i=jt();n.clearRect(0,0,e,t),n.save(),n.scale(e/512,t/512);let s=n.createLinearGradient(0,0,512,512);s.addColorStop(0,"#8a1f19"),s.addColorStop(1,"#5f1411"),n.fillStyle=s,n.fillRect(0,0,512,512),Ot(n,22,22,468,468,54),n.lineWidth=6,n.strokeStyle="rgba(240,189,99,0.32)",n.stroke(),n.beginPath(),n.arc(256,256,168,0,Math.PI*2),n.lineWidth=3,n.strokeStyle="rgba(240,189,99,0.2)",n.stroke(),n.fillStyle="rgba(240,189,99,0.18)",n.textAlign="center",n.textBaseline="middle",n.font=`bold 250px ${js}`,n.fillText("\u798F",256,262),n.restore()}function is(n,e,t,i,s,r){let o=document.createElement("canvas");o.width=n,o.height=e,t(o.getContext("2d"),n,e,i,r);let a=new Dn(o);return a.colorSpace=Et,a.anisotropy=s,{tex:a,canvas:o}}function Yr(n,e=.6){return new Ze({color:n,roughness:e,metalness:.05})}function Ks(n=.32){return new Ze({color:LM,metalness:.85,roughness:n})}function Js(n=.55){return new Ze({color:IM,roughness:n,metalness:.05})}function Dh(n){if(!n||!n.startsWith("u_"))return Promise.resolve(null);if(Rh.has(n))return Rh.get(n);let e=fetch("/api/avatar?id="+encodeURIComponent(n)).then(t=>{if(!t.ok)throw new Error("avatar load fail");return t.blob()}).then(t=>new Promise((i,s)=>{let r=URL.createObjectURL(t),o=new Image;o.onload=()=>i(o),o.onerror=s,o.src=r})).catch(()=>null);return Rh.set(n,e),e}function qf(n,e,t,i){let s=(e||"").trim();if(s.length<=i)return[s];let r=[],o="";for(let a of s)if(n.measureText(o+a).width>t||o.length>=i){if(r.push(o),o=a,r.length>=2)break}else o+=a;return r.length<2&&o&&r.push(o),r}function Yf(n,e,t,i){n.save(),n.translate(e,t);let s=i/100;n.fillStyle="#fdfaf4";for(let[r,o,a]of[[-52,58,34],[0,72,40],[52,58,34],[-30,44,30],[30,44,30]])n.beginPath(),n.arc(r*s,o*s,a*s,0,Math.PI*2),n.fill();n.fillStyle="#ffe0c2",n.beginPath(),n.arc(0,8*s,62*s,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff";for(let[r,o,a]of[[-44,62,30],[-14,74,34],[16,74,34],[44,62,30],[-30,52,26],[30,52,26],[0,58,28]])n.beginPath(),n.arc(r*s,o*s,a*s,0,Math.PI*2),n.fill();n.fillStyle="rgba(245,150,140,0.55)",n.beginPath(),n.arc(-40*s,26*s,13*s,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(40*s,26*s,13*s,0,Math.PI*2),n.fill(),n.fillStyle="#33261c",n.beginPath(),n.arc(-20*s,-6*s,7*s,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(20*s,-6*s,7*s,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(-18*s,-9*s,2.4*s,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(22*s,-9*s,2.4*s,0,Math.PI*2),n.fill(),n.fillStyle="#f0976c",n.beginPath(),n.arc(0,16*s,12*s,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.4)",n.beginPath(),n.arc(-3*s,12*s,4*s,0,Math.PI*2),n.fill(),n.fillStyle="#d8453f",n.beginPath(),n.moveTo(-66*s,-34*s),n.quadraticCurveTo(-58*s,-96*s,6*s,-98*s),n.quadraticCurveTo(62*s,-96*s,78*s,-30*s),n.quadraticCurveTo(40*s,-52*s,-66*s,-34*s),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.moveTo(-70*s,-30*s),n.quadraticCurveTo(0,-54*s,82*s,-26*s),n.quadraticCurveTo(60*s,-14*s,0,-20*s),n.quadraticCurveTo(-40*s,-16*s,-70*s,-30*s),n.fill(),n.beginPath(),n.arc(84*s,-24*s,15*s,0,Math.PI*2),n.fill(),n.restore()}function Zf(n,e,t,i,s){n.clearRect(0,0,e,t),Ot(n,6,6,e-12,t-12,44);let r=n.createLinearGradient(0,0,0,t);r.addColorStop(0,"#fff8ea"),r.addColorStop(1,"#ffeed6"),n.fillStyle=r,n.fill(),n.lineWidth=7,n.strokeStyle="#d8453f",n.stroke(),n.save(),Ot(n,6,6,e-12,120,44),n.clip(),n.fillStyle="#d8453f",n.fillRect(6,6,e-12,130),n.restore(),n.fillStyle="#d8453f";for(let c=30;c<e-20;c+=46)n.beginPath(),n.arc(c,126,21,0,Math.PI*2),n.fill();n.fillStyle="rgba(255,255,255,0.5)";for(let c=30;c<e-20;c+=46)n.beginPath(),n.arc(c,40,7,0,Math.PI*2),n.fill();let o=e/2,a=t/2-6;s?(n.save(),n.beginPath(),n.arc(o,a,132,0,Math.PI*2),n.clip(),n.drawImage(s,o-132,a-132,264,264),n.restore(),n.lineWidth=8,n.strokeStyle="#e2b556",n.beginPath(),n.arc(o,a,132,0,Math.PI*2),n.stroke()):Yf(n,o,a,122),n.fillStyle="#7a4a32",n.textAlign="center",n.font="bold 42px 'ZCOOL KuaiLe','PingFang SC','Microsoft YaHei',sans-serif",qf(n,i.text,e-100,9).forEach((c,h)=>n.fillText(c,e/2,t-138+h*54)),n.fillStyle="#b0794f",n.font="30px 'ZCOOL KuaiLe','PingFang SC',sans-serif",n.textAlign="right",n.fillText(`\u2014 ${i.nickname}`,e-40,t-36),i.hidden&&Yn(n,e-46,52)}function $f(n,e,t,i,s){n.clearRect(0,0,e,t),Ot(n,5,5,e-10,t-10,40);let r=n.createLinearGradient(0,0,e,t);r.addColorStop(0,"#fffdf6"),r.addColorStop(1,"#fff0e2"),n.fillStyle=r,n.fill(),n.setLineDash([12,9]),n.lineWidth=5,n.strokeStyle="#d9a86c",Ot(n,20,20,e-40,t-40,26),n.stroke(),n.setLineDash([]),n.save(),n.translate(e/2,28),n.rotate(-.06),n.fillStyle="rgba(255,178,200,0.85)",n.fillRect(-80,-22,160,44),n.fillStyle="rgba(255,255,255,0.5)",n.fillRect(-80,-8,160,6),n.fillRect(-80,8,160,6),n.restore();let o=e/2,a=t/2-26;n.save(),n.translate(o,a),n.fillStyle="#8a5a34",n.fillRect(-14,62,28,26);let l=["#2e7d3e","#37904b","#41a458"];for(let u=0;u<3;u++){n.fillStyle=l[u];let d=-70+u*34,f=34+u*26,m=d+52;n.beginPath(),n.moveTo(0,d),n.lineTo(f,m);for(let _=f;_>=-f;_-=18)n.quadraticCurveTo(_-9,m+10,_-18,m);n.closePath(),n.fill()}[["#e85a5a",-26,-18],["#f2c14e",24,4],["#6aa9e8",-16,26],["#e88aab",30,40],["#f2f2f0",-34,34]].forEach(([u,d,f])=>{n.fillStyle=u,n.beginPath(),n.arc(d,f,8,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.5)",n.beginPath(),n.arc(d-2.5,f-2.5,3,0,Math.PI*2),n.fill()}),n.fillStyle="#f2c14e",n.beginPath();for(let u=0;u<10;u++){let d=u%2===0?16:7,f=u/10*Math.PI*2-Math.PI/2,m=Math.cos(f)*d,_=Math.sin(f)*d-84;u===0?n.moveTo(m,_):n.lineTo(m,_)}n.closePath(),n.fill(),n.fillStyle="rgba(210,225,255,0.9)";for(let[u,d,f]of[[-90,-60,6],[88,-40,5],[-80,20,5],[92,30,6],[0,-110,5]])n.beginPath(),n.arc(u,d,f,0,Math.PI*2),n.fill();n.restore(),s&&(n.save(),n.beginPath(),n.arc(e-92,108,46,0,Math.PI*2),n.clip(),n.drawImage(s,e-138,62,92,92),n.restore(),n.lineWidth=6,n.strokeStyle="#e2b556",n.beginPath(),n.arc(e-92,108,46,0,Math.PI*2),n.stroke()),n.fillStyle="#6b4632",n.textAlign="center",n.font="bold 42px 'ZCOOL KuaiLe','PingFang SC','Microsoft YaHei',sans-serif",qf(n,i.text,e-110,9).forEach((u,d)=>n.fillText(u,e/2,t-132+d*54)),n.fillStyle="#b0794f",n.font="30px 'ZCOOL KuaiLe','PingFang SC',sans-serif",n.textAlign="right",n.fillText(`\u2014 ${i.nickname}`,e-38,t-34),i.hidden&&Yn(n,e-44,54)}function Pf(n,e,t,i,s){n.clearRect(0,0,e,t);let r=e/2,o=t/2+6,a=Math.min(e,t)/2-26;if(n.strokeStyle="#e2b556",n.lineWidth=10,n.beginPath(),n.arc(r,o-a-4,20,0,Math.PI*2),n.stroke(),n.save(),n.beginPath(),n.arc(r,o,a,0,Math.PI*2),n.clip(),s){let l=Math.max(a*2/s.width,a*2/s.height),c=s.width*l,h=s.height*l;n.drawImage(s,r-c/2,o-h/2,c,h)}else Yf(n,r,o-6,a*1.04);n.fillStyle="rgba(255,255,255,0.16)",n.beginPath(),n.arc(r,o+a*.62,a*.9,0,Math.PI*2),n.fill(),n.restore(),n.lineWidth=14,n.strokeStyle="#d8453f",n.beginPath(),n.arc(r,o,a+7,0,Math.PI*2),n.stroke(),n.lineWidth=5,n.strokeStyle="#e2b556",n.beginPath(),n.arc(r,o,a+18,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(255,255,255,0.85)";for(let[l,c,h]of[[-a*.8,-a*.95,8],[a*.72,-a*1.05,6],[a*.95,a*.55,6],[-a*.98,a*.5,5]])n.beginPath(),n.arc(r+l,o+c,h,0,Math.PI*2),n.fill();i&&i.hidden&&Yn(n,r+a*.72,o-a*.72)}function If(n,e,t,i,s){n.clearRect(0,0,e,t),Ot(n,5,5,e-10,t-10,40);let r=n.createLinearGradient(0,0,e,t);r.addColorStop(0,"#fffdf6"),r.addColorStop(1,"#fff0e2"),n.fillStyle=r,n.fill(),n.setLineDash([10,8]),n.lineWidth=5,n.strokeStyle="#d9a86c",Ot(n,18,18,e-36,t-36,26),n.stroke(),n.setLineDash([]),s&&(n.save(),n.beginPath(),n.arc(e-86,92,44,0,Math.PI*2),n.clip(),n.drawImage(s,e-130,48,88,88),n.restore(),n.lineWidth=6,n.strokeStyle="#e2b556",n.beginPath(),n.arc(e-86,92,44,0,Math.PI*2),n.stroke());let o=e/2,a=t/2-10;n.save(),n.translate(o,a),n.fillStyle="#8a5a34",n.fillRect(-12,52,24,22);let l=["#2e7d3e","#37904b","#41a458"];for(let u=0;u<3;u++){n.fillStyle=l[u];let d=-62+u*30,f=30+u*23,m=d+46;n.beginPath(),n.moveTo(0,d),n.lineTo(f,m);for(let _=f;_>=-f;_-=16)n.quadraticCurveTo(_-8,m+9,_-16,m);n.closePath(),n.fill()}[["#e85a5a",-22,-14],["#f2c14e",20,6],["#6aa9e8",-14,24],["#e88aab",26,36]].forEach(([u,d,f])=>{n.fillStyle=u,n.beginPath(),n.arc(d,f,7,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.5)",n.beginPath(),n.arc(d-2,f-2,2.5,0,Math.PI*2),n.fill()}),n.fillStyle="#f2c14e",n.beginPath();for(let u=0;u<10;u++){let d=u%2===0?14:6,f=u/10*Math.PI*2-Math.PI/2,m=Math.cos(f)*d,_=Math.sin(f)*d-74;u===0?n.moveTo(m,_):n.lineTo(m,_)}n.closePath(),n.fill(),n.restore(),n.fillStyle="#6b4632",n.textAlign="center",n.font="36px 'ZCOOL KuaiLe','PingFang SC','Microsoft YaHei',sans-serif";let h=(i.text||"").slice(0,7);n.fillText(h+((i.text||"").length>7?"\u2026":""),e/2,t-84),n.fillStyle="#b0794f",n.font="28px 'ZCOOL KuaiLe','PingFang SC',sans-serif",n.fillText(i.nickname,e/2,t-40),i&&i.hidden&&Yn(n,e-44,52)}function Kf(n,e,t,i){n.clearRect(0,0,e,t);let s=e/2,r=t/2-2,o=Math.min(e,t)*.32;n.strokeStyle="#c98a4b",n.lineWidth=5,n.beginPath(),n.moveTo(s,r-o-44),n.lineTo(s,r-o-12),n.stroke(),n.fillStyle="#e2b556",Ot(n,s-16,r-o-18,32,22,6),n.fill(),n.strokeStyle="#e2b556",n.lineWidth=6,n.beginPath(),n.arc(s,r-o-26,11,0,Math.PI*2),n.stroke();let a=n.createRadialGradient(s-o*.35,r-o*.4,o*.1,s,r,o);a.addColorStop(0,"#f26358"),a.addColorStop(.55,"#d0362f"),a.addColorStop(1,"#a52620"),n.fillStyle=a,n.beginPath(),n.arc(s,r,o,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(120,20,16,0.85)",n.lineWidth=4,n.beginPath(),n.arc(s,r,o*.92,Math.PI*.15,Math.PI*.85),n.stroke(),n.fillStyle="#e2b556",n.beginPath(),n.arc(s,r+o*.9,o*.16,0,Math.PI*2),n.fill(),n.fillStyle="#8a6a2a",n.beginPath(),n.arc(s,r+o*1.08,o*.1,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(255,255,255,0.95)",n.lineWidth=5,n.lineCap="round";let l=s,c=r-o*.38,h=o*.32;for(let u=0;u<6;u++){let d=Math.PI/3*u;n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(d)*h,c+Math.sin(d)*h),n.stroke();let f=l+Math.cos(d)*h*.6,m=c+Math.sin(d)*h*.6;for(let _ of[-.55,.55])n.beginPath(),n.moveTo(f,m),n.lineTo(f+Math.cos(d+_)*h*.26,m+Math.sin(d+_)*h*.26),n.stroke()}i&&i.hidden&&Yn(n,e-40,48)}function UM(n,e,t,i){n.clearRect(0,0,e,t);let s=e/2,r=t/2-10,o=e*.3;n.strokeStyle="rgba(255,255,255,0.95)",n.lineWidth=e*.035,n.lineCap="round";for(let a=0;a<6;a++){let l=Math.PI/3*a;n.beginPath(),n.moveTo(s,r),n.lineTo(s+Math.cos(l)*o,r+Math.sin(l)*o),n.stroke();let c=s+Math.cos(l)*o*.62,h=r+Math.sin(l)*o*.62;for(let u of[-.5,.5])n.beginPath(),n.moveTo(c,h),n.lineTo(c+Math.cos(l+u)*o*.24,h+Math.sin(l+u)*o*.24),n.stroke()}n.beginPath(),n.arc(s,r,e*.05,0,Math.PI*2),n.fillStyle="rgba(255,255,255,0.95)",n.fill()}function NM(n,e,t,i){let s=new Lt,r,o=null;if(n==="bell"){let a=new Rt(Yt,26,20),l=new oa({color:13645359,metalness:.12,roughness:.14,clearcoat:1,clearcoatRoughness:.08,emissive:4854288,emissiveIntensity:.25}),c=new Ie(a,l),h=new Ie(new Vt(Yt*.985,Yt*.035,8,30),new Ze({color:9313560,roughness:.4}));h.rotation.x=Math.PI/2-.35;let u=new Ie(new Nt(Yt*.34,Yt*.4,Yt*.42,12),new Ze({color:14857558,metalness:.9,roughness:.25}));u.position.y=Yt*.96;let d=new Ie(new Vt(Yt*.16,Yt*.045,8,16),new Ze({color:14857558,metalness:.9,roughness:.25}));d.position.y=Yt*1.24;let f=new Ie(new Nt(Yt*.14,Yt*.14,Yt*.12,10),new Ze({color:14857558,metalness:.85,roughness:.3}));f.position.y=-Yt*.94;let m=new Ie(new di(.11,.11),new Jt({map:is(256,256,UM,e,t).tex,transparent:!0}));m.position.set(0,Yt*.28,Yt*.94),m.rotation.x=-.28,s.add(c,h,u,d,f,m),r=c}else if(n==="santa"){let{tex:a,canvas:l}=is(512,512,Pf,e,t,i),c=new Ze({map:a,roughness:.72,metalness:0}),h=Yr(16248023),u=new Ie(new pi(Pa,40),c),d=new Ie(new pi(Pa,40),h);d.rotation.y=Math.PI,d.position.z=-.011;let f=new Ie(new Vt(Pa,.016,10,44),new Ze({color:14173503,roughness:.4})),m=new Ie(new Rt(.045,12,10),new Ze({color:14173503,roughness:.35}));m.position.y=Pa+.028,s.add(u,d,f,m),r=u,o=_=>{Pf(l.getContext("2d"),512,512,e,_),a.needsUpdate=!0}}else{let{tex:a,canvas:l}=is(512,640,If,e,t,i),c=new Ze({map:a,roughness:.75,metalness:0}),h=Yr(15260093),u=Yr(16248023),d=new _n(FM,OM,.02),f=new Ie(d,[h,h,h,h,c,u]);s.add(f),r=f,o=m=>{If(l.getContext("2d"),512,640,e,m),a.needsUpdate=!0}}return r.userData.isCard=!0,{grp:s,hitMesh:r,repaint:o}}function Uf(n,e,t){let i=new Di,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.absarc(s+n-t,r+t,t,-Math.PI/2,0,!1),i.lineTo(s+n,r+e-t),i.absarc(s+n-t,r+e-t,t,0,Math.PI/2,!1),i.lineTo(s+t,r+e),i.absarc(s+t,r+e-t,t,Math.PI/2,Math.PI,!1),i.lineTo(s,r+t),i.absarc(s+t,r+t,t,Math.PI,Math.PI*1.5,!1),i}function kM(n,e,t){let i=new ia(n,8),s=i.attributes.position,r=i.attributes.uv;for(let o=0;o<r.count;o++)r.setXY(o,s.getX(o)/e+.5,s.getY(o)/t+.5);return r.needsUpdate=!0,i}function Ih(n,e,t=0,i=.0055){let s=new yn([new L(0,n,t),new L(.006,(n+e)/2,t*.5),new L(0,e,0)]);return new Ie(new sa(s,6,i,6,!1),Js())}function HM(n,e,t,i){if(n==="santa"||n==="bell"||n==="card")return NM(n,e,t,i);let s=Of(n)||"lantern",r=new Lt,o,a=null;if(s==="lantern"){let{tex:l,canvas:c}=is(512,512,Af,e,t,i),h=new Ze({map:l,roughness:.55,metalness:0,emissive:new Oe(DM),emissiveMap:l,emissiveIntensity:.3}),u=new Ie(new pi(Xr,44),h),d=new Ie(new pi(Xr,44),new Ze({color:9313560,roughness:.6,metalness:.1}));d.rotation.y=Math.PI,d.position.z=-.012;let f=new Ie(new Vt(Xr,.016,10,48),Ks(.3));f.position.z=-.004;let m=new Ie(new Vt(.02,.006,8,18),Ks(.3));m.position.set(0,Xr+.032,-.004);let _=Ih(Xr+.045,qr.lantern,-.004),g=new Ie(new Vt(.015,.0045,6,12),Js());g.position.set(0,qr.lantern-.028,.002),g.scale.set(1,1.25,.7),r.add(u,d,f,m,_,g),o=u,a=p=>{Af(c.getContext("2d"),512,512,e,p),l.needsUpdate=!0}}else if(s==="fu"){let{tex:l,canvas:c}=is(512,512,Cf,e,t,i),h=is(512,512,PM,null,t,null).tex,u=Uf(Oi,Oi,Lf),d=new Bs(u,{depth:.016,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:6});d.translate(0,0,-.008);let f=new Ie(d,new Ze({color:Rf,roughness:.62,metalness:.12})),m=Oi-.006,_=kM(Uf(m,m,Lf-.003),m,m),g=new Ie(_,new Ze({map:l,roughness:.5,metalness:.15,emissive:new Oe(16756832),emissiveMap:l,emissiveIntensity:.14}));g.position.z=.0125;let p=new Ie(_,new Ze({map:h,roughness:.7,metalness:.1}));p.rotation.y=Math.PI,p.position.z=-.0125;let b=new Ie(new Vt(.02,.006,8,18),Ks(.3));b.position.set(0,Oi/2+.024,0);let x=Ih(Oi/2+.04,qr.fu),v=new Ie(new Vt(.018,.0045,6,4),Js());v.position.set(0,.205,.004),v.rotation.z=Math.PI/4,v.scale.set(1,1.15,.6);let C=new Ie(new Rt(.0075,8,8),Ks(.35));C.position.set(0,.205,.007);let S=[];for(let w of[-1,1]){let E=new Ie(new Rt(.009,8,8),Js());E.position.set(w*.04,-Oi/2-.008,0);let y=new Ie(new Nt(.0035,.0035,.028,6),Js());y.position.set(w*.04,-Oi/2-.024,0);let M=new Ie(new Nt(.006,.015,.062,8),Ks(.4));M.position.set(w*.04,-Oi/2-.069,0),S.push(E,y,M)}r.add(f,g,p,b,x,v,C,...S),o=g,a=w=>{Cf(c.getContext("2d"),512,512,e,w),l.needsUpdate=!0}}else{let{tex:l,canvas:c}=is(512,640,Ia,e,t,i),h=new Ze({map:l,roughness:.78,metalness:0}),u=Yr(15127214,.85),d=Yr(15983298,.85),f=new Ie(new _n(Ph,Df,.012),[u,u,u,u,h,d]),m=Df/2+.008,_=new Ze({color:Rf,roughness:.5,metalness:.1}),g=Ks(.3),p=new Nt(.016,.016,Ph+.05,14),b=new Rt(.019,10,8);for(let y of[-1,1]){let M=new Ie(p,_);M.rotation.z=Math.PI/2,M.position.set(0,y*m,0),r.add(M);for(let T of[-1,1]){let P=new Ie(b,g);P.position.set(T*(Ph/2+.025),y*m,0),r.add(P)}}let x=new Ie(new Vt(.023,.005,6,16),Js());x.rotation.y=Math.PI/2,x.position.set(0,m,0);let v=Ih(m+.026,qr.letter),C=new Ze({color:14198346,metalness:.8,roughness:.32}),S=new Ie(new Vt(.007,.0028,6,12),C);S.position.set(0,-m-.014,0);let w=new Ie(new Rt(.019,12,10),C);w.position.set(0,-.199,0);let E=new Ie(new Rt(.006,8,6),C);E.position.set(0,-.221,0),r.add(f,x,v,S,w,E),o=f,a=y=>{Ia(c.getContext("2d"),512,640,e,y),l.needsUpdate=!0}}return o.userData.isCard=!0,{grp:r,hitMesh:o,repaint:a}}function GM(n){let e=[],t=(r,o)=>{let a=mf(o)*1.19+.22+n()*.04;e.push({x:Math.cos(r)*a,y:o,z:Math.sin(r)*a,ang:r,phase:n()*Math.PI*2,speed:.9+n()*.7,amp:.05+n()*.04})};for(let r=0;r<Ff;r++){let o=r%2?1:-1,a=Nf+o*(.18+.155*Math.floor(r/2))+(n()-.5)*.06;t(a,VM[r])}let i=Lh-Ff,s=zM+.1;for(let r=0;r<i;r++){let o=(r+.5)/i,a=Nf+s+o*(Math.PI*2-2*s)+(n()-.5)*.08,l=r*.61803%1;t(a,1+l*2.35)}return e}function WM(){let n=null;try{n=typeof window!="undefined"?window.__NY_WALL_SPOTS:null}catch{n=null}if(!Array.isArray(n))return[];let e=[];for(let t of n){if(!t)continue;let i,s,r,o;if(Array.isArray(t))i=t[0],s=t[1],r=t[2],o=t[3];else if(typeof t=="object")i=t.x,s=t.y,r=t.z,o=t.ry!=null?t.ry:t.ang!=null?t.ang:t.rotY;else continue;if(i=Number(i),s=Number(s),r=Number(r),!isFinite(i)||!isFinite(s)||!isFinite(r))continue;i=Nn.clamp(i,-20,20),s=Nn.clamp(s,.25,12),r=Nn.clamp(r,-20,20);let a=o==null?NaN:Number(o);e.push({x:i,y:s,z:r,ry:isFinite(a)?a:null})}return e}var Lh,xM,SM,Ch,Ef,js,bM,EM,Tf,TM,IM,Rf,LM,DM,Rh,Xr,Oi,Lf,Ph,Df,Pa,Yt,FM,OM,qr,BM,Nf,Ff,zM,VM,La,Uh=wt(()=>{un();Ah();Lh=42,xM=[["night","night"],["ink","ink"],["horizon","horizon"],["red","red"],["redDeep","red-deep"],["gold","gold"],["glow","glow"],["cream","cream"],["text","text"],["textDim","text-dim"]],SM={night:"#2b1119",ink:"#1a0a10",horizon:"#7e2b33",red:"#e0432e",redDeep:"#a92720",gold:"#f0bd63",glow:"#ffc987",cream:"#fff5df",text:"#fcf0d8",textDim:"#d7b39c"},Ch=null,Ef=-1e9;js="'ZCOOL KuaiLe','PingFang SC','Microsoft YaHei',sans-serif",bM="\u65B0\u5E74\u5FEB\u4E50 \u4E07\u4E8B\u987A\u610F",EM="\u5C0F\u661F",Tf=["lantern","fu","letter"],TM=["santa","bell","card"];IM=14697262,Rf=11085600,LM=15777123,DM=16763271;Rh=new Map;Xr=.165,Oi=.23,Lf=.045,Ph=.24,Df=.3,Pa=.19,Yt=.12,FM=.3,OM=.4,qr={lantern:.32,fu:.26,letter:.3,santa:.14,bell:.11,card:.18},BM=1.4;Nf=Math.atan2(8.38,6.1),Ff=12,zM=.95,VM=[2.45,1.45,3.05,2.05,1.15,2.75,1.75,3.25,2.25,1.35,2.9,1.9];La=class{constructor(e,t,i,s,r){this.scene=e,this.Q=t,this.rng=i,this.camera=s||null,this.slots=GM(i),this.cards=[],this.hovered=null,this.types=Tf.slice(),this._wallCursor=0,this.wallOn=!!(r&&r.wall)}_wallSpots(){return this.wallOn?WM():[]}setTypes(e){let t=Tf.concat(TM),i=Array.isArray(e)?e.filter(s=>t.includes(s)):[];return i.length&&(this.types=i),this}_resolveOrn(e,t){let i=e&&e.type;if(i&&this.types.includes(i))return i;let s=Of(i);return s||this.types[t%this.types.length]}_attach(e,t,i){let s=this.cards.length;if(s>=Lh)return null;let r=this.slots[s],o=i&&i.orn||this._resolveOrn(e,s),a=i?i.wall:void 0;if(a===void 0&&(a=null,o==="letter")){let m=this._wallSpots();this._wallCursor<m.length&&(a=m[this._wallCursor++])}let l=HM(o,e,this.Q.aniso,null),c=l.grp,h=new Lt;h.add(c);let u=qr[o]||.28;c.position.y=-u;let d=new Lt;a?(d.position.set(a.x,a.y,a.z),d.rotation.y=a.ry!==null?a.ry:Math.atan2(-a.x,-a.z),d.rotation.x=(this.rng()-.5)*.04,d.rotation.z=(this.rng()-.5)*.04,h.scale.setScalar(BM)):(d.position.set(r.x,r.y,r.z),d.rotation.y=Math.PI/2-r.ang,d.rotation.x=(this.rng()-.5)*.14,d.rotation.z=(this.rng()-.5)*.1),d.add(h),this.scene.add(d),l.hitMesh.userData.item=e;let f={item:e,orn:o,pivot:d,sway:h,grp:c,hitMesh:l.hitMesh,slot:r,wall:a,homeY:d.position.y,spawnT:t?0:1,repaint:l.repaint};return this.cards.push(f),e&&e.avatar&&e.avatar.startsWith("u_")&&Dh(e.avatar).then(m=>{m&&f.repaint&&f.repaint(m)}),f}setBlessings(e){this.clear();let t=(e||[]).slice(0,Lh),i=t.map((l,c)=>this._resolveOrn(l,c)),s=this._wallSpots(),r=0;i.forEach(l=>{l==="letter"&&r++});let o=s.length?Math.min(s.length,t.length,Math.max(r,t.length-3)):0,a=new Map;for(let l=0;l<o;l++)a.set(l,s[l]);this._wallCursor=o,t.forEach((l,c)=>this._attach(l,!1,{orn:i[c],wall:a.get(c)||null}))}addBlessing(e){return this._attach(e,!0)}clear(){this.cards.forEach(e=>{this.scene.remove(e.pivot),e.pivot.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(s=>{s.map&&s.map.dispose(),s.emissiveMap&&s.emissiveMap!==s.map&&s.emissiveMap.dispose(),s.dispose()})})}),this.cards=[],this.hovered=null,this._wallCursor=0}update(e,t){for(let i of this.cards){let{slot:s,sway:r,pivot:o}=i;if(this.camera&&i.orn==="lantern"&&!i.wall&&(o.rotation.y=Math.atan2(this.camera.position.x-s.x,this.camera.position.z-s.z)),r.rotation.z=Math.sin(e*s.speed+s.phase)*s.amp*.55,r.rotation.x=Math.sin(e*s.speed*.7+s.phase*1.4)*s.amp*.25,i.spawnT<1){i.spawnT=Math.min(1,i.spawnT+t*1.6);let a=i.spawnT,l=a<.8?.2+1.15*a:1.12-.12*(a-.8)/.2;o.scale.setScalar(Math.max(.001,l)),o.position.y=i.homeY+(1-Math.min(1,a*1.4))*.55}else o.scale.x!==1&&this.hovered!==i&&(o.scale.setScalar(1),o.position.y=i.homeY)}}setHover(e){this.hovered!==e&&(this.hovered&&this.hovered.pivot.scale.setScalar(1),this.hovered=e,e&&e.pivot.scale.setScalar(1.12))}raycast(e){let t=this.cards.map(s=>s.hitMesh),i=e.intersectObjects(t,!1);return i.length&&this.cards.find(s=>s.hitMesh===i[0].object)||null}}});var Jf,jf,Qf,Da,Nh,ep,Ua,Qs,Fh=wt(()=>{Jf=["\u{1F3EE}","\u2728","\u{1F9E8}","\u{1F386}","\u{1F387}","\u{1F9E7}","\u{1F389}","\u{1F38A}","\u{1F95F}","\u{1F351}","\u{1F34A}","\u{1F361}","\u{1F381}","\u{1F48C}","\u{1F56F}\uFE0F","\u2744\uFE0F","\u2B50","\u{1F31F}","\u26C4","\u{1F9F8}","\u{1F43B}","\u{1F430}","\u{1F431}","\u{1F98A}","\u{1F43C}","\u{1F308}","\u{1F496}","\u{1F970}","\u{1F618}","\u{1F917}","\u{1F60A}","\u{1F604}","\u{1F973}","\u{1F929}","\u{1F60C}","\u{1F3B5}","\u{1F388}","\u2764\uFE0F","\u{1F495}","\u{1FAF6}","\u{1F64F}","\u{1F319}","\u{1F338}","\u{1F340}","\u{1F942}","\u{1F36C}","\u{1F36A}","\u2615","\u{1F4F8}","\u{1F9E3}"],jf=["(\u0E51\u2022\u0300\u3142\u2022\u0301)\u0648\u2727","\u30FD(\u30FB\u2200\u30FB)\u30CE","(\uFF61\u2665\u203F\u2665\uFF61)","\u10E6\u309D\u25E1\u2579)\u30CE\u2661","(\uFF3E\u25BD\uFF3E)","(\u3063\u02D8\u03C9\u02D8\u03C2)","\u30FE(\uFF3E\u25BD\uFF3E)\u30CE","(\uFFE3\u25BD\uFFE3)\u30CE","(\u0E51\xB4\u3142`\u0E51)","(\uA20D\u1D17\uA20D)","(\u0E51\u02C3\u0335\u1D17\u02C2\u0335)\u0648","\u0669(\u0E51\u275B\u1D17\u275B\u0E51)\u06F6","\u0669(\u02CA\u15DC\u02CB*)\u0648","\u30FD(\u2267\u25BD\u2266)\u30CE","(\uFF89\xB4\u30EE`)\uFF89*:\uFF65\uFF9F\u2727","(\u2267\u2207\u2266)\uFF89"],Qf=["\u65B0\u7684\u4E00\u5E74\uFF0C\u4F60\u6700\u60F3\u5B9E\u73B0\u7684\u5C0F\u5FC3\u613F\u662F\u4EC0\u4E48\uFF1F","\u60F3\u5BF9\u559C\u6B22\u7684\u4EBA\u8BF4\u7684\u7B2C\u4E00\u53E5\u65B0\u5E74\u795D\u798F\u662F\uFF1F","\u4ECA\u5E74\u6700\u60F3\u548C\u8C01\u4E00\u8D77\u8DE8\u5E74\u5012\u6570\u5440\uFF1F","\u6700\u671F\u5F85\u65B0\u5E74\u7B2C\u4E00\u987F\u5403\u5230\u7684\u54EA\u4E00\u53E3\uFF1F","\u60F3\u5BF9\u4E00\u5E74\u540E\u7684\u81EA\u5DF1\u7ACB\u4E2A\u4EC0\u4E48\u5C0F\u76EE\u6807\uFF1F","\u8FC7\u53BB\u4E00\u5E74\u6700\u6CBB\u6108\u4F60\u7684\u77AC\u95F4\u662F\u54EA\u4E00\u5E55\uFF1F","\u65B0\u5E74\u7B2C\u4E00\u5929\uFF0C\u4F60\u6700\u60F3\u6536\u5230\u8C01\u7684\u795D\u798F\uFF1F","\u5982\u679C\u70DF\u82B1\u80FD\u66FF\u4F60\u5B9E\u73B0\u4E00\u4E2A\u613F\u671B\uFF0C\u4F60\u8BB8\u4EC0\u4E48\uFF1F","\u4ECA\u5E74\u4F60\u6084\u6084\u5B8C\u6210\u4E86\u54EA\u4EF6\u4E86\u4E0D\u8D77\u7684\u5C0F\u4E8B\uFF1F","\u65B0\u7684\u4E00\u5E74\uFF0C\u60F3\u628A\u300E\u5E73\u5B89\u559C\u4E50\u300F\u9001\u7ED9\u8C01\u5440\uFF1F"],Da=["\u{1F43B}","\u{1F430}","\u{1F431}","\u{1F98A}","\u{1F43C}","\u{1F438}","\u{1F427}","\u26C4","\u{1F31F}","\u2744\uFE0F","\u{1F380}","\u{1F370}","\u{1F3EE}","\u{1F9E7}"],Nh={"\u{1F43B}":"#f6c9a0","\u{1F430}":"#fbdde4","\u{1F431}":"#f5d9b5","\u{1F98A}":"#f9c48f","\u{1F43C}":"#e3e6ea","\u{1F438}":"#cdeab8","\u{1F427}":"#cfd8e6","\u26C4":"#dff0fa","\u{1F31F}":"#ffe9a8","\u2744\uFE0F":"#d8ecff","\u{1F380}":"#ffd3e2","\u{1F370}":"#ffe0d1","\u{1F3EE}":"#ffe2b4","\u{1F9E7}":"#ffd0bd"},ep=[{id:"lantern",label:"\u706F\u7B3C\u724C",emoji:"\u{1F3EE}",desc:"\u5706\u9F13\u9F13\u7684\u5C0F\u706F\u7B3C\uFF0C\u6696\u5149\u4ECE\u91CC\u900F\u51FA"},{id:"fu",label:"\u798F\u724C",emoji:"\u{1F9E7}",desc:"\u70EB\u91D1\u798F\u5B57\u5C0F\u6728\u724C\uFF0C\u597D\u8FD0\u6302\u4E0A\u95E8"},{id:"letter",label:"\u5FC3\u613F\u7B3A",emoji:"\u{1F48C}",desc:"\u628A\u65B0\u5E74\u5FC3\u613F\u5199\u8FDB\u4FE1\u7B3A\u91CC"}],Ua=[{id:"santa",label:"\u5723\u8BDE\u8001\u4EBA",emoji:"\u{1F385}",desc:"\u7EA2\u5E3D\u7ED2\u7ED2\u7684\u8001\u670B\u53CB"},{id:"bell",label:"\u5C0F\u7EA2\u94C3\u94DB",emoji:"\u{1F514}",desc:"\u6447\u4E00\u6447\u5C31\u6709\u597D\u8FD0"},{id:"card",label:"\u6E29\u6696\u8D3A\u5361",emoji:"\u{1F48C}",desc:"\u628A\u60F3\u8BF4\u7684\u8BDD\u88C5\u8FDB\u53BB"}],Qs="\u5C0F\u661F\u7684\u5723\u8BDE\u6811"});function ip(n){return String(n).padStart(2,"0")}function XM(n){let e=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(n||"").trim());if(!e)return null;let t=+e[1],i=+e[2],s=+e[3],r=new Date(t,i-1,s);return r.getFullYear()!==t||r.getMonth()!==i-1||r.getDate()!==s?null:{year:t,month:i,day:s}}function qM(){let n=new Date;return{year:n.getFullYear(),month:n.getMonth()+1,day:n.getDate()}}function lp({month:n,day:e}){let t=n*100+e,i=tp.month*100+tp.day,s=np.month*100+np.day;return i>s?t>=i||t<=s:t>=i&&t<=s}function YM(){try{return localStorage.getItem(Na)}catch{return null}}function cp(){let n=null;try{n=XM(new URLSearchParams(location.search).get("date"))}catch{}return n?{date:n,source:"url-date"}:{date:qM(),source:"local-date"}}function ZM(){let n=cp(),e=n.date,t=lp(e),i=YM(),s=i===sp,r=i===rp,o=s?"tree":r||t?"festive":"tree";return{mode:o,isFestive:o==="festive",seasonal:t,manualTree:s,manualFestive:r,source:n.source,date:`${e.year}-${ip(e.month)}-${ip(e.day)}`,ornaments:op.slice(),labels:{...ap},copy:ot,look:Fa[o]}}function Oh(n){try{n==="tree"?localStorage.setItem(Na,sp):lp(cp().date)?localStorage.removeItem(Na):localStorage.setItem(Na,rp)}catch{}location.reload()}var tp,np,Na,sp,rp,op,ap,ot,Fa,We,Bh=wt(()=>{tp={month:12,day:26},np={month:1,day:6},Na="ct_view",sp="tree",rp="festive",op=["lantern","fu","letter"],ap={lantern:"\u706F\u7B3C\u724C",fu:"\u798F\u724C",letter:"\u5FC3\u613F\u7B3A"},ot={festive:{titleSuffix:"\u7684\u65B0\u5E74\u795D\u798F\u5899",sub:"\u70DF\u706B\u5411\u6696\uFF0C\u65B0\u5C81\u53EF\u671F\uFF0C\u6302\u4E2A\u65B0\u5E74\u613F\u671B\u5427 \u2728",hint:"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u4E00\u70B9\u5C0F\u6302\u4EF6",blessBtn:"\u6302\u4E2A\u795D\u798F \u{1F9E7}",themeBtn:"\u{1F384} \u5723\u8BDE\u6811",themeBtnTip:"\u5207\u6362\u56DE\u5723\u8BDE\u6811",wallTitle:"\u5FC3\u613F\u6728\u724C",wallSub:"\u6765\u770B\u770B\u5927\u5BB6\u6302\u5728\u5899\u4E0A\u7684\u795D\u798F",posterTitle:"\u6765\u7ED9\u6211\u7684\u65B0\u5E74\u795D\u798F\u5899",posterBig:"\u6302\u4E2A\u795D\u798F\u5427",posterPill:"\u{1F3EE} \u6302\u4E0A\u4F60\u7684\u613F\u671B\uFF0C\u65B0\u5E74\u4E00\u8D77\u70B9\u4EAE",posterBoxHas:"\u65B0\u5E74\u795D\u798F\u5899\u7559\u8A00\u7BB1 \xB7 \u5899\u4E0A\u5DF2\u7ECF\u6709 {n} \u6761\u795D\u798F",posterBoxEmpty:"\u65B0\u5E74\u795D\u798F\u5899\u7559\u8A00\u7BB1 \xB7 \u7B49\u4F60\u7684\u7B2C\u4E00\u6761\u795D\u798F",submitOk:"\u6302\u597D\u5566\uFF01\u4F60\u7684\u795D\u798F\u5DF2\u7ECF\u6302\u4E0A\u795D\u798F\u5899\u5566 \u{1F3EE}",submitDup:"\u8FD9\u53E5\u8BDD\u5DF2\u7ECF\u5728\u795D\u798F\u5899\u4E0A\u5566\uFF0C\u53BB\u5899\u8FB9\u627E\u627E\u5427 \u{1F3EE}",submitOkRefresh:"\u6302\u597D\u5566\uFF01\u5237\u65B0\u4E00\u4E0B\u5C31\u80FD\u5728\u795D\u798F\u5899\u4E0A\u770B\u5230 \u{1F3EE}",mapTitle:"\u65B0\u5E74\u795D\u798F\u5899\u7FA4\u5C9B \u{1F5FA}\uFE0F",applyBtn:"\u{1F331} \u7533\u8BF7\u6211\u7684\u795D\u798F\u5899",applyTitle:"\u7533\u8BF7\u6211\u7684\u795D\u798F\u5899 \u{1F331}",applySub:"\u586B\u5199\u4EE5\u4E0B\u4FE1\u606F\uFF0C\u4E3B\u4EBA\u5BA1\u6838\u901A\u8FC7\u540E\uFF0C\u4F60\u5C31\u4F1A\u62E5\u6709\u4E00\u9762\u81EA\u5DF1\u7684\u65B0\u5E74\u795D\u798F\u5899\uFF0C\u5E76\u83B7\u5F97\u4E13\u5C5E\u7BA1\u7406\u94FE\u63A5\u548C\u5BC6\u7801\u3002",favicon:"\u{1F3EE}",loader:"\u6B63\u5728\u70B9\u4EAE\u65B0\u5E74\u795D\u798F\u2026",modeTitle:"\u9009\u4E00\u79CD\u770B\u6CD5\u5427 \u{1F3EE}",activityOff:"\u{1F319} \u6D3B\u52A8\u6682\u65F6\u6CA1\u6709\u5F00\u542F\uFF0C\u5148\u770B\u770B\u795D\u798F\u5899\u5427",onlyHang:"\u{1F4CE} \u8FD9\u9762\u795D\u798F\u5899\u53EA\u63A5\u53D7\u795D\u798F\u6302\u8F7D\uFF0C\u5B8C\u6574\u795D\u798F\u8BF7\u524D\u5F80 ",onlyHangToast:"\u8FD9\u9762\u795D\u798F\u5899\u53EA\u63A5\u53D7\u795D\u798F\u6302\u8F7D\uFF0C\u5B8C\u6574\u795D\u798F\u8BF7\u524D\u5F80\u67E5\u770B\u9875\u9762 \u{1F4CE}",pwdTitle:"\u8FD9\u9762\u795D\u798F\u5899\u8BBE\u7F6E\u4E86\u67E5\u770B\u5BC6\u7801 \u{1F510}",pwdErr:"\u5BC6\u7801\u4E0D\u5BF9\u54E6\uFF0C\u95EE\u95EE\u795D\u798F\u5899\u4E3B\u4EBA\u5427 \u{1F648}",hiddenTip:"\u52FE\u9009\u540E\u8FD9\u6761\u4F1A\u53D8\u6210\u5C0F\u79D8\u5BC6\uFF0C\u53EA\u6709\u795D\u798F\u5899\u4E3B\u4EBA\u80FD\u770B\u5230",lockOther:"\u{1F512} \u8FD9\u662F TA \u7684\u5C0F\u79D8\u5BC6\uFF0C\u53EA\u6709\u795D\u798F\u5899\u4E3B\u4EBA\u80FD\u770B\u5230",homeTitle:"\u56DE\u5230\u4E3B\u795D\u798F\u5899",homeIcon:"\u{1F3EE}",applyReasonPh:"\u60F3\u628A\u8FD9\u9762\u795D\u798F\u5899\u7528\u5728\u54EA\u91CC\uFF1F",islandBadge:n=>`\u7FA4\u5C9B\u5730\u56FE \xB7 ${n} \u9762\u522B\u4EBA\u7684\u795D\u798F\u5899`,backHomeMeta:"\u70B9\u8FD9\u91CC\u56DE\u4E3B\u795D\u798F\u5899",bootFail1:"\u795D\u798F\u5899\u6CA1\u70B9\u4EAE\u6210\u529F\uFF0C\u70B9\u4E00\u4E0B\u5237\u65B0\u8BD5\u8BD5 \u{1F504}",bootFail2:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u753B\u4E0D\u51FA 3D \u795D\u798F\u5899 \u{1F319} \u6362\u4E2A\u6D4F\u89C8\u5668\u6216\u6253\u5F00\u786C\u4EF6\u52A0\u901F\u518D\u8BD5\u8BD5"},tree:{sub:"\u6302\u4E0A\u4F60\u7684\u795D\u798F \u2728",hint:"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u4E00\u70B9\u5C0F\u6302\u4EF6",blessBtn:"\u6302\u4E2A\u795D\u798F \u{1F381}",themeBtn:"\u{1F3EE} \u65B0\u5E74\u795D\u798F\u5899",themeBtnTip:"\u56DE\u5230\u65B0\u5E74\u795D\u798F\u5899",emptySub:"\u8FD9\u68F5\u6811\u8FD8\u7A7A\u7740\uFF0C\u6302\u4E0A\u7B2C\u4E00\u4EFD\u795D\u798F\u5427 \u{1F381}",failSub:"\u5148\u8F6C\u4E00\u8F6C\u8FD9\u68F5\u6811\u5427 \u2728",submitOk:"\u6302\u597D\u5566\uFF01\u4F60\u7684\u795D\u798F\u5DF2\u7ECF\u5728\u6811\u4E0A\u4E86 \u{1F384}",submitDup:"\u8FD9\u53E5\u8BDD\u5DF2\u7ECF\u5728\u6811\u4E0A\u5566\uFF0C\u53BB\u6811\u8FB9\u627E\u627E\u5427 \u{1F384}",submitOkRefresh:"\u6302\u597D\u5566\uFF01\u5237\u65B0\u4E00\u4E0B\u5C31\u80FD\u5728\u6811\u4E0A\u770B\u5230 \u{1F384}",mapTitle:"\u5723\u8BDE\u6811\u7FA4\u5C9B \u{1F5FA}\uFE0F",applyBtn:"\u{1F331} \u7533\u8BF7\u6211\u7684\u5723\u8BDE\u6811",applyTitle:"\u7533\u8BF7\u6211\u7684\u5723\u8BDE\u6811 \u{1F331}",applySub:"\u586B\u5199\u4EE5\u4E0B\u4FE1\u606F\uFF0C\u6811\u4E3B\u4EBA\u5BA1\u6838\u901A\u8FC7\u540E\uFF0C\u4F60\u5C31\u4F1A\u62E5\u6709\u4E00\u68F5\u81EA\u5DF1\u7684\u5723\u8BDE\u6811\uFF0C\u5E76\u83B7\u5F97\u4E13\u5C5E\u7BA1\u7406\u94FE\u63A5\u548C\u5BC6\u7801\u3002",favicon:"\u{1F384}",loader:"\u6B63\u5728\u70B9\u4EAE\u5C0F\u6811\u2026",modeTitle:"\u9009\u4E00\u79CD\u770B\u6CD5\u5427 \u{1F384}",activityOff:"\u{1F319} \u6D3B\u52A8\u6682\u65F6\u6CA1\u6709\u5F00\u542F\uFF0C\u5148\u770B\u770B\u6811\u5427",onlyHang:"\u{1F4CE} \u8FD9\u68F5\u6811\u53EA\u63A5\u53D7\u795D\u798F\u6302\u8F7D\uFF0C\u5B8C\u6574\u795D\u798F\u8BF7\u524D\u5F80 ",onlyHangToast:"\u8FD9\u68F5\u6811\u53EA\u63A5\u53D7\u795D\u798F\u6302\u8F7D\uFF0C\u5B8C\u6574\u795D\u798F\u8BF7\u524D\u5F80\u67E5\u770B\u9875\u9762 \u{1F4CE}",pwdTitle:"\u8FD9\u68F5\u6811\u8BBE\u7F6E\u4E86\u67E5\u770B\u5BC6\u7801 \u{1F510}",pwdErr:"\u5BC6\u7801\u4E0D\u5BF9\u54E6\uFF0C\u95EE\u95EE\u6811\u4E3B\u4EBA\u5427 \u{1F648}",hiddenTip:"\u52FE\u9009\u540E\u8FD9\u6761\u4F1A\u53D8\u6210\u5C0F\u79D8\u5BC6\uFF0C\u53EA\u6709\u6811\u4E3B\u4EBA\u80FD\u770B\u5230",lockOther:"\u{1F512} \u8FD9\u662F TA \u7684\u5C0F\u79D8\u5BC6\uFF0C\u53EA\u6709\u6811\u4E3B\u4EBA\u80FD\u770B\u5230",homeTitle:"\u56DE\u5230\u4E3B\u6811",homeIcon:"\u{1F332}",applyReasonPh:"\u60F3\u628A\u8FD9\u68F5\u6811\u7528\u5728\u54EA\u91CC\uFF1F",islandBadge:n=>`\u7FA4\u5C9B\u5730\u56FE \xB7 ${n} \u68F5\u522B\u4EBA\u7684\u5723\u8BDE\u6811`,backHomeMeta:"\u70B9\u8FD9\u91CC\u56DE\u4E3B\u6811",bootFail1:"\u5C0F\u6811\u6CA1\u70B9\u4EAE\u6210\u529F\uFF0C\u70B9\u4E00\u4E0B\u5237\u65B0\u8BD5\u8BD5 \u{1F504}",bootFail2:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u753B\u4E0D\u51FA 3D \u5C0F\u6811 \u{1F319} \u6362\u4E2A\u6D4F\u89C8\u5668\u6216\u6253\u5F00\u786C\u4EF6\u52A0\u901F\u518D\u8BD5\u8BD5"}},Fa={tree:{fog:{color:1843520,near:11,far:40},exposure:.72,hemi:{sky:9413593,ground:3484710,intensity:.24},key:{color:14082293,intensity:.9},fill:{color:7176920,intensity:.6},ibl:{stops:[[0,"#04060f"],[.42,"#0e1228"],[.62,"#1e1c38"],[.72,"#342c44"],[.82,"#1a1626"],[1,"#0c0a16"]],moon:{x:280,y:130,r0:10,r1:150,rgb:"255,240,210",a:.5},horizon:{x:700,y:370,r0:20,r1:220,rgb:"255,190,120",a:.35}}},festive:{fog:{color:2822425,near:11,far:40},exposure:.74,hemi:{sky:16763271,ground:4856610,intensity:.34},key:{color:16765601,intensity:1},fill:{color:14697262,intensity:.42},ibl:{stops:[[0,"#1a0a10"],[.4,"#2b1119"],[.58,"#451720"],[.68,"#63212a"],[.78,"#7e2b33"],[.86,"#40141b"],[1,"#1a0a10"]],moon:{x:280,y:130,r0:12,r1:190,rgb:"255,201,135",a:.62},horizon:{x:700,y:370,r0:24,r1:260,rgb:"240,189,99",a:.5}}}};We=ZM();typeof document!="undefined"&&(document.documentElement.dataset.nyMode=We.mode);typeof window!="undefined"&&(window.__NY_THEME={mode:We.mode,ornaments:op.slice(),labels:{...ap}})});function ht(n,e=2600){let t=He("#toast");t.textContent=n,t.classList.add("show"),clearTimeout(hp),hp=setTimeout(()=>t.classList.remove("show"),e)}function $M(n){return Hh[n]?Hh[n]:kh[n]?kh[n]:We.isFestive?kh.letter:Hh.card}function pp(n,e,t,i,s,r){let o=Math.min(window.devicePixelRatio||1,2);n.width=s*o,n.height=r*o,n.style.width=s+"px",n.style.height=r+"px";let a=n.getContext("2d");a.scale(o,o),a.clearRect(0,0,s,r);let l=$M(e);a.save(),a.scale(s/512,s/512),l.h===512&&a.translate(0,64),l.paint(a,l.w,l.h,t,i),a.restore()}function mp(n,e){let t=We.isFestive?{text:"\u65B0\u5E74\u5FEB\u4E50 \u4E07\u4E8B\u987A\u610F",nickname:"\u5C0F\u661F",hidden:!1}:{text:"\u5723\u8BDE\u5FEB\u4E50 \u5E73\u5B89\u559C\u4E50",nickname:"\u5C0F\u96EA",hidden:!1};pp(n,e,e==="fu"?null:t,null,KM,JM)}function gp(n){let e=He("#modeOverlay");function t(){e.classList.add("show")}He("#modeBalanced").addEventListener("click",()=>n.onMode("balanced")),He("#modeRefined").addEventListener("click",()=>n.onMode("refined")),He("#btnMode").addEventListener("click",()=>{localStorage.removeItem("ct_mode"),t(),setTimeout(()=>ht("\u9009\u62E9\u540E\u9875\u9762\u4F1A\u5237\u65B0\u4E00\u6B21\u54E6"),900)}),He("#btnMusic").addEventListener("click",()=>{He("#btnMusic").textContent=jM.toggle()?"\u{1F514}":"\u{1F3B5}"}),He("#btnBless").addEventListener("click",()=>{if(document.body.classList.contains("activity-off")){ht((We.isFestive?ot.festive:ot.tree).activityOff.replace(/^🌙\s*/,"")+" \u{1F319}");return}up()}),He("#blessClose").addEventListener("click",_p),He("#detailClose").addEventListener("click",()=>He("#detailModal").classList.remove("show"));let i=He("#mapModal");He("#mapClose").addEventListener("click",()=>i.classList.remove("show")),i.addEventListener("click",o=>{if(o.target===i){i.classList.remove("show");return}let a=o.target.closest("[data-href]");a&&(location.href=a.dataset.href)});let s=He("#posterModal");return He("#posterClose").addEventListener("click",()=>s.classList.remove("show")),s.addEventListener("click",o=>{o.target===s&&s.classList.remove("show")}),He("#posterSave").addEventListener("click",cx),tx(n),ex(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{document.querySelectorAll(".card-pick").forEach(o=>{mp(o.querySelector("canvas"),o.dataset.type)})}),new URLSearchParams(location.search).get("ui")==="bless"&&setTimeout(()=>up(),600),{showMode:t,toast:ht,hideLoader:ix,initApply:sx,showPwdGate:rx,openMap:ox,showIslandTip:ax,openPoster:lx}}function ex(){let n=Array.from(document.querySelectorAll(".card-pick"));n.forEach((e,t)=>{let i=Oa[t%Oa.length];e.dataset.type=i.id;let s=e.querySelector("span");s&&(s.textContent=i.label),e.title=i.desc||""}),n.forEach(e=>{mp(e.querySelector("canvas"),e.dataset.type),e.addEventListener("click",()=>{Pt.type=e.dataset.type,document.querySelectorAll(".card-pick").forEach(t=>t.classList.toggle("active",t===e))})})}function up(){He("#blessModal").classList.add("show"),document.querySelectorAll(".card-pick").forEach(n=>{n.classList.toggle("active",n.dataset.type===Pt.type)})}function _p(){He("#blessModal").classList.remove("show")}function tx(n){Pt.avatar=Da[Math.floor(Math.random()*Da.length)],Pt.type=fp,Pt.uploadDataUrl=null;let e=He("#blessModal"),t=e&&e.querySelector("h2");t&&(t.textContent=zh.pickTitle);let i=He("#blessSubmit");i&&(i.textContent=zh.submit);let s=He("#emojiPanel");Jf.forEach(h=>{let u=document.createElement("button");u.className="emoji-item",u.type="button",u.textContent=h,u.addEventListener("click",()=>dp(He("#blessText"),h)),s.appendChild(u)});let r=He("#stickerPanel");jf.forEach(h=>{let u=document.createElement("button");u.className="sticker-item",u.type="button",u.textContent=h,u.addEventListener("click",()=>dp(He("#blessText")," "+h+" ")),r.appendChild(u)});let o=He("#questionRow");(We.isFestive?Qf:QM).forEach(h=>{let u=document.createElement("button");u.className="q-chip",u.type="button",u.textContent=h,u.addEventListener("click",()=>{Pt.question===h?(Pt.question="",u.classList.remove("active")):(Pt.question=h,o.querySelectorAll(".q-chip").forEach(d=>d.classList.remove("active")),u.classList.add("active"))}),o.appendChild(u)});let a=He("#avatarRow");Da.forEach(h=>{let u=document.createElement("button");u.className="avatar-item"+(h===Pt.avatar?" active":""),u.type="button",u.textContent=h,u.style.background=Nh[h]||"#eee",u.addEventListener("click",()=>{Pt.avatar=h,Pt.uploadDataUrl=null,a.querySelectorAll(".avatar-item").forEach(d=>d.classList.remove("active")),u.classList.add("active")}),a.appendChild(u)});let l=document.createElement("button");l.className="avatar-item avatar-upload",l.type="button",l.textContent="\uFF0B",l.title="\u4E0A\u4F20\u5934\u50CF",l.addEventListener("click",()=>He("#avatarFile").click()),a.appendChild(l),He("#avatarFile").addEventListener("change",h=>{let u=h.target.files&&h.target.files[0];if(!u)return;if(u.size>8*1024*1024){ht("\u56FE\u7247\u592A\u5927\u5566\uFF0C\u6362\u4E00\u5F20\u5C0F\u4E00\u70B9\u7684 \u{1F648}");return}let d=new FileReader;d.onload=()=>{let f=new Image;f.onload=()=>{let _=document.createElement("canvas");_.width=96,_.height=96;let g=_.getContext("2d"),p=Math.max(96/f.width,96/f.height),b=f.width*p,x=f.height*p;g.drawImage(f,(96-b)/2,(96-x)/2,b,x),Pt.uploadDataUrl=_.toDataURL("image/jpeg",.85),l.style.backgroundImage=`url(${Pt.uploadDataUrl})`,l.classList.add("has-img","active"),a.querySelectorAll(".avatar-item:not(.avatar-upload)").forEach(v=>v.classList.remove("active")),ht("\u5934\u50CF\u597D\u5566\uFF0C\u6302\u795D\u798F\u65F6\u4F1A\u7528\u4E0A \u2728")},f.src=d.result},d.readAsDataURL(u),h.target.value=""}),He("#btnEmoji").addEventListener("click",h=>{h.stopPropagation(),He("#emojiPanel").classList.toggle("show"),He("#stickerPanel").classList.remove("show")}),He("#btnSticker").addEventListener("click",h=>{h.stopPropagation(),He("#stickerPanel").classList.toggle("show"),He("#emojiPanel").classList.remove("show")}),document.addEventListener("click",h=>{!h.target.closest("#emojiPanel")&&!h.target.closest("#btnEmoji")&&He("#emojiPanel").classList.remove("show"),!h.target.closest("#stickerPanel")&&!h.target.closest("#btnSticker")&&He("#stickerPanel").classList.remove("show")});let c=He("#blessText");c.addEventListener("input",()=>{He("#charCount").textContent=`${c.value.length}/120`}),He("#hiddenCheck").addEventListener("change",h=>{Pt.hidden=h.target.checked}),He("#blessSubmit").addEventListener("click",async()=>{let h=He("#blessText").value.trim(),u=He("#blessNick").value.trim();if(!h){ht("\u5199\u70B9\u4EC0\u4E48\u518D\u6302\u4E0A\u53BB\u561B \u270D\uFE0F");return}if(!u){ht("\u7559\u4E0B\u4F60\u7684\u540D\u5B57\u5427 \u{1F43E}");return}let d=He("#blessSubmit");d.disabled=!0,d.textContent="\u6302\u4E0A\u53BB\u4E2D\u2026";let f=!1;try{let m=Pt.avatar;if(Pt.uploadDataUrl)if(typeof n.uploadAvatar=="function"){let _=await n.uploadAvatar(Pt.uploadDataUrl);_&&_.id?m=_.id:ht("\u5934\u50CF\u4E0A\u4F20\u5931\u8D25\uFF0C\u5148\u7528\u5C0F\u52A8\u7269\u5934\u50CF\u5427 \u{1F43B}")}else ht("\u5934\u50CF\u4E0A\u4F20\u5931\u8D25\uFF0C\u5148\u7528\u5C0F\u52A8\u7269\u5934\u50CF\u5427 \u{1F43B}");f=await n.onSubmit({type:Pt.type,text:h.slice(0,120),question:Pt.question||null,nickname:u.slice(0,16),avatar:m,hidden:Pt.hidden})}catch(m){console.warn("\u63D0\u4EA4\u5F02\u5E38:",m),ht("\u51FA\u4E86\u70B9\u5C0F\u72B6\u51B5\uFF0C\u518D\u8BD5\u4E00\u6B21\u5427 \u{1F64F}"),f=!1}finally{d.disabled=!1,d.textContent=zh.submit}f&&(He("#blessText").value="",He("#charCount").textContent="0/120",_p())})}function dp(n,e){let t=n.selectionStart||n.value.length,i=n.selectionEnd||n.value.length;n.value=n.value.slice(0,t)+e+n.value.slice(i),n.selectionStart=n.selectionEnd=t+e.length,n.focus(),n.dispatchEvent(new Event("input"))}function vp(n,e={}){let t=He("#detailModal"),i=He("#detailCard"),s=200,r=250,o=He("#detailSub");o&&(e.wall?(o.textContent="\u5FC3\u613F\u6728\u724C \xB7 \u6765\u770B\u770B\u5927\u5BB6\u6302\u5728\u5899\u4E0A\u7684\u795D\u798F",o.style.display="block"):(o.style.display="none",o.textContent=""));let a=d=>pp(i,n.type,n,d,s,r);a(null),n.avatar&&n.avatar.startsWith("u_")&&Dh(n.avatar).then(d=>{d&&a(d)});let l=He("#detailText");l.textContent=n.text,l.style.maxHeight="32vh",l.style.overflowY="auto",He("#detailNick").textContent=`${n.nickname}`;let c=He("#detailAvatar");n.avatar&&n.avatar.startsWith("u_")?(c.innerHTML=`<img src="/api/avatar?id=${encodeURIComponent(n.avatar)}" alt="">`,c.classList.add("is-img")):(c.textContent=n.avatar||"\u26C4",c.style.background=Nh[n.avatar]||"#eee",c.classList.remove("is-img")),He("#detailTime").textContent=nx(n.ts);let h=He("#detailQuestion");n.question?(h.textContent="\u{1F4AD} "+n.question,h.style.display=""):h.style.display="none";let u=He("#detailLock");n.hidden?(u.textContent=e.isAdmin?"\u{1F512} \u5C0F\u79D8\u5BC6 \xB7 \u53EA\u6709\u4F60\u80FD\u770B\u5230":(We.isFestive?ot.festive:ot.tree).lockOther,u.style.display=""):u.style.display="none",t.classList.add("show")}function nx(n){if(!n)return"";let e=new Date(n),t=i=>String(i).padStart(2,"0");return`${e.getMonth()+1}\u6708${e.getDate()}\u65E5 ${t(e.getHours())}:${t(e.getMinutes())}`}function ix(){let n=document.getElementById("bootLoader");n&&(n.classList.add("hide"),setTimeout(()=>n.remove(),800))}function sx(n){let e=document.getElementById("btnApply");e&&(e.addEventListener("click",()=>{document.getElementById("applyModal").classList.add("show")}),document.getElementById("applyClose").addEventListener("click",()=>{document.getElementById("applyModal").classList.remove("show")}),document.getElementById("applySubmit").addEventListener("click",async()=>{let t=document.getElementById("applyName").value.trim(),i=document.getElementById("applyContact").value.trim(),s=document.getElementById("applyReason").value.trim();if(!t){ht("\u5199\u4E0B\u4F60\u7684\u540D\u5B57\u5427 \u{1F331}");return}if(!i){ht("\u7559\u4E2A\u8054\u7CFB\u65B9\u5F0F\uFF0C\u65B9\u4FBF\u901A\u77E5\u4F60 \u{1F4EE}");return}if(!s){ht(We.isFestive?"\u8BF4\u8BF4\u662F\u60F3\u628A\u795D\u798F\u5899\u7528\u5728\u54EA\u91CC\u5440 \u{1F3EE}":"\u8BF4\u8BF4\u662F\u60F3\u628A\u8FD9\u68F5\u6811\u7528\u5728\u54EA\u91CC\u5440 \u{1F384}");return}let r=document.getElementById("applySubmit");r.disabled=!0,r.textContent="\u6295\u9012\u4E2D\u2026";let o=!1;try{o=await n({name:t,contact:i,reason:s}),o&&document.getElementById("applyModal").classList.remove("show")}catch{ht("\u51FA\u4E86\u70B9\u5C0F\u72B6\u51B5\uFF0C\u518D\u8BD5\u4E00\u6B21\u5427 \u{1F64F}")}finally{r.disabled=!1,r.textContent="\u63D0\u4EA4\u7533\u8BF7 \u{1F48C}"}}))}function rx(n){let e=document.getElementById("pwdGate");if(!e)return;e.classList.add("show");let t=async()=>{let i=document.getElementById("treePwd").value;if(!i)return;let s=document.getElementById("treePwdGo");s.disabled=!0,s.textContent="\u9A8C\u8BC1\u4E2D\u2026";let r=await n(i);s.disabled=!1,s.textContent="\u8FDB\u5165",r||(document.getElementById("treePwdErr").textContent=(We.isFestive?ot.festive:ot.tree).pwdErr)};document.getElementById("treePwdGo").addEventListener("click",t),document.getElementById("treePwd").addEventListener("keydown",i=>{i.key==="Enter"&&t()})}function ox({islands:n,current:e,canApply:t}){let i=document.getElementById("mapModal"),s=document.getElementById("mapBoard");if(!i||!s)return;let r=e&&e.slug||"",o=(n||[]).filter(u=>u.slug!==r).sort((u,d)=>(d.blessings||0)-(u.blessings||0)||String(u.title).localeCompare(String(d.title),"zh")),a=We.isFestive,l=({title:u,meta:d,href:f,current:m,lock:_})=>{let g=document.createElement(f!==void 0?"button":"div");g.className="map-node"+(m?" current":""),f!==void 0&&(g.type="button",g.dataset.href=f);let p=document.createElement("span");p.className="map-tree",p.textContent=m?a?"\u{1F3EE}":"\u{1F332}":a?"\u{1F9E7}":"\u{1F384}";let b=document.createElement("b");b.className="map-name",b.textContent=u||(a?"\u795D\u798F\u5899":"\u5723\u8BDE\u6811");let x=document.createElement("small");if(x.className="map-meta",x.textContent=d,g.append(p,b,x),_){let v=document.createElement("span");v.className="map-lock",v.textContent="\u{1F510}",g.append(v)}return g};if(s.innerHTML="",s.appendChild(l({title:e&&e.title||(a?"\u6211\u7684\u65B0\u5E74\u795D\u798F\u5899":"\u4F60\u7684\u5723\u8BDE\u6811"),meta:"\u4F60\u5728\u8FD9\u91CC",current:!0})),o.forEach(u=>{s.appendChild(l({title:u.title,meta:u.meta||`by ${u.owner||"\u795E\u79D8\u4EBA"} \xB7 ${u.blessings||0} \u6761\u795D\u798F`,href:u.href||"/t/"+u.slug,lock:u.needPassword}))}),!o.length){let u=document.createElement("p");u.className="map-empty",u.innerHTML=a?"\u8FD8\u6CA1\u6709\u522B\u7684\u795D\u798F\u5899\u5165\u9A7B\u7FA4\u5C9B \u{1F3DD}\uFE0F<br>\u628A\u94FE\u63A5\u53D1\u7ED9\u670B\u53CB\uFF0C\u6216\u6279\u51C6\u4E00\u4EFD\u7533\u8BF7\uFF0C\u4ED6\u4EEC\u7684\u795D\u798F\u5899\u5C31\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC":"\u8FD8\u6CA1\u6709\u522B\u7684\u5723\u8BDE\u6811\u5165\u9A7B\u7FA4\u5C9B \u{1F3DD}\uFE0F<br>\u628A\u94FE\u63A5\u53D1\u7ED9\u670B\u53CB\uFF0C\u6216\u6279\u51C6\u4E00\u4EFD\u7533\u8BF7\uFF0C\u4ED6\u4EEC\u7684\u6811\u5C31\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC",s.appendChild(u)}let c=document.getElementById("mapSub");c&&(c.textContent=o.length?a?`\u5171 ${o.length} \u9762\u522B\u4EBA\u7684\u795D\u798F\u5899\uFF0C\u70B9\u4E00\u9762\u5C31\u53BB\u4E32\u95E8 \u2728`:`\u5171 ${o.length} \u68F5\u522B\u4EBA\u7684\u6811\uFF0C\u70B9\u4E00\u68F5\u5C31\u53BB\u4E32\u95E8 \u2728`:"\u7FA4\u5C9B\u8FD8\u5728\u7B49\u7B2C\u4E00\u4F4D\u5BA2\u4EBA");let h=document.getElementById("btnApply");h&&(h.textContent=(a?ot.festive:ot.tree).applyBtn,h.style.display=t?"":"none"),i.classList.add("show")}function ax(n,e=0,t=0){let i=document.getElementById("islandTip");if(!i)return;if(!n){i.classList.remove("show");return}let s=We.isFestive?"\u795D\u798F\u5899":"\u5723\u8BDE\u6811";i.textContent=`\u{1F3DD}\uFE0F ${n.title||s} \xB7 \u70B9\u51FB\u524D\u5F80`;let r=i.offsetWidth||160;i.style.left=Math.max(8,Math.min(e+16,innerWidth-r-12))+"px",i.style.top=Math.min(t+18,innerHeight-52)+"px",i.classList.add("show")}function lx(){let n=document.getElementById("posterModal");n&&n.classList.add("show")}function cx(){let n=document.getElementById("posterCanvas");if(!n||!n.width)return;let t=(document.documentElement.dataset.nyMode==="festive"?"\u65B0\u5E74\u795D\u798F\u5899\u6D77\u62A5":"\u5723\u8BDE\u6811\u6D77\u62A5")+".png",i=()=>ht("\u6D77\u62A5\u5DF2\u4FDD\u5B58\uFF0C\u53BB\u76F8\u518C\u770B\u770B \u{1F3AB}");try{if(n.toBlob)n.toBlob(s=>{if(!s){ht("\u4FDD\u5B58\u5931\u8D25\uFF0C\u957F\u6309\u56FE\u7247\u8BD5\u8BD5 \u{1F648}");return}let r=document.createElement("a");r.href=URL.createObjectURL(s),r.download=t,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),4e3),i()},"image/png");else{let s=document.createElement("a");s.href=n.toDataURL("image/png"),s.download=t,s.click(),i()}}catch{ht("\u4FDD\u5B58\u5931\u8D25\uFF0C\u957F\u6309\u56FE\u7247\u8BD5\u8BD5 \u{1F648}")}}var He,Oa,fp,hp,kh,Hh,KM,JM,Vh,jM,Pt,zh,QM,yp=wt(()=>{Fh();Uh();Bh();He=n=>document.querySelector(n),Oa=We.isFestive?ep:Ua,fp=Oa[0]&&Oa[0].id||"lantern",hp=null;kh={lantern:{paint:Wf,w:512,h:512},fu:{paint:Xf,w:512,h:512},letter:{paint:Ia,w:512,h:640}},Hh={santa:{paint:Zf,w:512,h:640},bell:{paint:Kf,w:512,h:640},card:{paint:$f,w:512,h:640}};KM=120,JM=150;Vh=class{constructor(){qa(this,"notes",[["E5",1],["E5",1],["E5",2],["E5",1],["E5",1],["E5",2],["E5",1],["G5",1],["C5",1.5],["D5",.5],["E5",4],["F5",1],["F5",1],["F5",1.5],["F5",.5],["F5",1],["E5",1],["E5",1],["E5",.5],["E5",.5],["E5",1],["D5",1],["D5",1],["E5",1],["D5",2],["G5",2],["G5",1]]);qa(this,"freq",{E5:659.25,G5:783.99,C5:523.25,D5:587.33,F5:698.46});this.on=!1,this.ctx=null,this.timer=null}_play(){if(!this.on)return;let e=this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext));e.state==="suspended"&&e.resume();let t=.42,i=e.currentTime+.1;this.notes.forEach(([s,r])=>{let o=r*t,a=this.freq[s];this._bell(e,a,i,o),i+=o}),this.timer=setTimeout(()=>this._play(),(i-e.currentTime)*1e3+1200)}_bell(e,t,i,s){[[1,.5],[2,.16],[2.99,.06]].forEach(([r,o])=>{let a=e.createOscillator(),l=e.createGain();a.type="sine",a.frequency.value=t*r,l.gain.setValueAtTime(0,i),l.gain.linearRampToValueAtTime(o*.16,i+.012),l.gain.exponentialRampToValueAtTime(1e-4,i+Math.min(s*1.4,1.5)),a.connect(l).connect(e.destination),a.start(i),a.stop(i+Math.min(s*1.4,1.6))})}toggle(){return this.on=!this.on,this.on?(this._play(),ht("\u{1F3B5} \u5C0F\u94C3\u94DB\u54CD\u8D77\u6765\u5566~")):clearTimeout(this.timer),this.on}},jM=new Vh,Pt={type:fp,question:"",avatar:"",hidden:!1,uploadDataUrl:null},zh=We.isFestive?{pickTitle:"\u6311\u4E00\u4E2A\u65B0\u5E74\u6302\u4EF6 \u{1F3EE}",submit:"\u6302\u4E0A\u795D\u798F\u5899 \u{1F3EE}"}:{pickTitle:"\u6311\u4E00\u5F20\u5723\u8BDE\u6302\u4EF6 \u{1F384}",submit:"\u6302\u4E0A\u5723\u8BDE\u6811 \u{1F384}"},QM=["\u4ECA\u5E74\u5723\u8BDE\u8282\uFF0C\u4F60\u6700\u60F3\u548C\u8C01\u4E00\u8D77\u8FC7\uFF1F","\u5723\u8BDE\u889C\u91CC\u6700\u60F3\u6536\u5230\u4EC0\u4E48\u5C0F\u793C\u7269\uFF1F","\u4F60\u8BB0\u5FC6\u91CC\u6700\u6696\u7684\u4E00\u4E2A\u5723\u8BDE\u8282\u662F\u4EC0\u4E48\u6837\u7684\uFF1F","\u5E73\u5B89\u591C\u51C6\u5907\u8BB8\u4E00\u4E2A\u4EC0\u4E48\u613F\u671B\uFF1F","\u4ECA\u5E74\u6700\u60F3\u5BF9 TA \u8BF4\u7684\u4E00\u53E5\u5723\u8BDE\u795D\u798F\u662F\uFF1F","\u5723\u8BDE\u6811\u4E0B\u4F60\u6700\u60F3\u62C6\u5230\u54EA\u4E00\u4EFD\u60CA\u559C\uFF1F","\u8FD9\u4E2A\u51AC\u5929\uFF0C\u54EA\u4EF6\u5C0F\u4E8B\u8BA9\u4F60\u89C9\u5F97\u88AB\u6CBB\u6108\u4E86\uFF1F","\u5982\u679C\u53EF\u4EE5\u548C\u5723\u8BDE\u8001\u4EBA\u8981\u4E00\u6837\u4E1C\u897F\uFF0C\u4F60\u9009\u4EC0\u4E48\uFF1F","\u4ECA\u5E74\u4F60\u6700\u60F3\u611F\u8C22\u7684\u4EBA\u662F\u8C01\uFF1F","\u65B0\u7684\u4E00\u5E74\uFF0C\u60F3\u9001\u7ED9\u81EA\u5DF1\u4E00\u53E5\u4EC0\u4E48\u8BDD\uFF1F"]});async function Mt(n,e={}){let t=new AbortController,i=setTimeout(()=>t.abort(),25e3);try{let s=await fetch(n,{headers:{"Content-Type":"application/json"},credentials:"same-origin",signal:t.signal,...e}),r=await s.json().catch(()=>({}));if(!s.ok)throw new Error(r.error||s.status);return r}catch(s){return{ok:!1,error:s.name==="AbortError"?"timeout":s.message||"network"}}finally{clearTimeout(i)}}var xn,Mp=wt(()=>{xn={get:n=>Mt(n),post:(n,e)=>Mt(n,{method:"POST",body:JSON.stringify(e)}),config:()=>Mt("/api/config"),visit:()=>Mt("/api/visit",{method:"POST"}),islands:()=>Mt("/api/islands"),blessings:()=>Mt("/api/blessings"),createBlessing:n=>Mt("/api/blessings",{method:"POST",body:JSON.stringify(n)}),uploadAvatar:n=>Mt("/api/avatar",{method:"POST",body:JSON.stringify({dataUrl:n})}),apply:n=>Mt("/api/apply",{method:"POST",body:JSON.stringify(n)}),login:n=>Mt("/api/admin/login",{method:"POST",body:JSON.stringify({password:n})}),logout:()=>Mt("/api/admin/logout",{method:"POST"}),me:()=>Mt("/api/admin/me"),overview:()=>Mt("/api/admin/overview"),saveSettings:n=>Mt("/api/admin/settings",{method:"PUT",body:JSON.stringify(n)}),deleteBlessing:n=>Mt("/api/admin/blessing?id="+encodeURIComponent(n),{method:"DELETE"}),approve:n=>Mt("/api/admin/approve",{method:"POST",body:JSON.stringify({appId:n})}),reject:n=>Mt("/api/admin/reject",{method:"POST",body:JSON.stringify({appId:n})}),deleteTree:n=>Mt("/api/admin/tree?slug="+encodeURIComponent(n),{method:"DELETE"}),treeConfig:n=>Mt(`/api/t/${n}/config`),treeVerify:(n,e)=>Mt(`/api/t/${n}/verify`,{method:"POST",body:JSON.stringify({password:e})}),treeLogin:(n,e)=>Mt(`/api/t/${n}/admin/login`,{method:"POST",body:JSON.stringify({password:e})}),treeOverview:n=>Mt(`/api/t/${n}/admin/overview`),treeSaveSettings:(n,e)=>Mt(`/api/t/${n}/admin/settings`,{method:"PUT",body:JSON.stringify(e)}),treeDeleteBlessing:(n,e)=>Mt(`/api/t/${n}/admin/blessing?id=`+encodeURIComponent(e),{method:"DELETE"})}});var Ep=su((Sp,bp)=>{var xp=function(){var n=function(b,x){var v=236,C=17,S=b,w=t[x],E=null,y=0,M=null,T=[],P={},U=function(B,V){y=S*4+17,E=function(F){for(var q=new Array(F),Z=0;Z<F;Z+=1){q[Z]=new Array(F);for(var ne=0;ne<F;ne+=1)q[Z][ne]=null}return q}(y),N(0,0),N(y-7,0),N(0,y-7),ee(),z(),K(B,V),S>=7&&k(B),M==null&&(M=Se(S,w,T)),re(M,V)},N=function(B,V){for(var F=-1;F<=7;F+=1)if(!(B+F<=-1||y<=B+F))for(var q=-1;q<=7;q+=1)V+q<=-1||y<=V+q||(0<=F&&F<=6&&(q==0||q==6)||0<=q&&q<=6&&(F==0||F==6)||2<=F&&F<=4&&2<=q&&q<=4?E[B+F][V+q]=!0:E[B+F][V+q]=!1)},O=function(){for(var B=0,V=0,F=0;F<8;F+=1){U(!0,F);var q=s.getLostPoint(P);(F==0||B>q)&&(B=q,V=F)}return V},z=function(){for(var B=8;B<y-8;B+=1)E[B][6]==null&&(E[B][6]=B%2==0);for(var V=8;V<y-8;V+=1)E[6][V]==null&&(E[6][V]=V%2==0)},ee=function(){for(var B=s.getPatternPosition(S),V=0;V<B.length;V+=1)for(var F=0;F<B.length;F+=1){var q=B[V],Z=B[F];if(E[q][Z]==null)for(var ne=-2;ne<=2;ne+=1)for(var ge=-2;ge<=2;ge+=1)ne==-2||ne==2||ge==-2||ge==2||ne==0&&ge==0?E[q+ne][Z+ge]=!0:E[q+ne][Z+ge]=!1}},k=function(B){for(var V=s.getBCHTypeNumber(S),F=0;F<18;F+=1){var q=!B&&(V>>F&1)==1;E[Math.floor(F/3)][F%3+y-8-3]=q}for(var F=0;F<18;F+=1){var q=!B&&(V>>F&1)==1;E[F%3+y-8-3][Math.floor(F/3)]=q}},K=function(B,V){for(var F=w<<3|V,q=s.getBCHTypeInfo(F),Z=0;Z<15;Z+=1){var ne=!B&&(q>>Z&1)==1;Z<6?E[Z][8]=ne:Z<8?E[Z+1][8]=ne:E[y-15+Z][8]=ne}for(var Z=0;Z<15;Z+=1){var ne=!B&&(q>>Z&1)==1;Z<8?E[8][y-Z-1]=ne:Z<9?E[8][15-Z-1+1]=ne:E[8][15-Z-1]=ne}E[y-8][8]=!B},re=function(B,V){for(var F=-1,q=y-1,Z=7,ne=0,ge=s.getMaskFunction(V),X=y-1;X>0;X-=2)for(X==6&&(X-=1);;){for(var ie=0;ie<2;ie+=1)if(E[q][X-ie]==null){var D=!1;ne<B.length&&(D=(B[ne]>>>Z&1)==1);var ue=ge(q,X-ie);ue&&(D=!D),E[q][X-ie]=D,Z-=1,Z==-1&&(ne+=1,Z=7)}if(q+=F,q<0||y<=q){q-=F,F=-F;break}}},de=function(B,V){for(var F=0,q=0,Z=0,ne=new Array(V.length),ge=new Array(V.length),X=0;X<V.length;X+=1){var ie=V[X].dataCount,D=V[X].totalCount-ie;q=Math.max(q,ie),Z=Math.max(Z,D),ne[X]=new Array(ie);for(var ue=0;ue<ne[X].length;ue+=1)ne[X][ue]=255&B.getBuffer()[ue+F];F+=ie;var ce=s.getErrorCorrectPolynomial(D),ye=o(ne[X],ce.getLength()-1),_e=ye.mod(ce);ge[X]=new Array(ce.getLength()-1);for(var ue=0;ue<ge[X].length;ue+=1){var ke=ue+_e.getLength()-ge[X].length;ge[X][ue]=ke>=0?_e.getAt(ke):0}}for(var Ee=0,ue=0;ue<V.length;ue+=1)Ee+=V[ue].totalCount;for(var I=new Array(Ee),A=0,ue=0;ue<q;ue+=1)for(var X=0;X<V.length;X+=1)ue<ne[X].length&&(I[A]=ne[X][ue],A+=1);for(var ue=0;ue<Z;ue+=1)for(var X=0;X<V.length;X+=1)ue<ge[X].length&&(I[A]=ge[X][ue],A+=1);return I},Se=function(B,V,F){for(var q=a.getRSBlocks(B,V),Z=l(),ne=0;ne<F.length;ne+=1){var ge=F[ne];Z.put(ge.getMode(),4),Z.put(ge.getLength(),s.getLengthInBits(ge.getMode(),B)),ge.write(Z)}for(var X=0,ne=0;ne<q.length;ne+=1)X+=q[ne].dataCount;if(Z.getLengthInBits()>X*8)throw"code length overflow. ("+Z.getLengthInBits()+">"+X*8+")";for(Z.getLengthInBits()+4<=X*8&&Z.put(0,4);Z.getLengthInBits()%8!=0;)Z.putBit(!1);for(;!(Z.getLengthInBits()>=X*8||(Z.put(v,8),Z.getLengthInBits()>=X*8));)Z.put(C,8);return de(Z,q)};P.addData=function(B,V){V=V||"Byte";var F=null;switch(V){case"Numeric":F=c(B);break;case"Alphanumeric":F=h(B);break;case"Byte":F=u(B);break;case"Kanji":F=d(B);break;default:throw"mode:"+V}T.push(F),M=null},P.isDark=function(B,V){if(B<0||y<=B||V<0||y<=V)throw B+","+V;return E[B][V]},P.getModuleCount=function(){return y},P.make=function(){if(S<1){for(var B=1;B<40;B++){for(var V=a.getRSBlocks(B,w),F=l(),q=0;q<T.length;q++){var Z=T[q];F.put(Z.getMode(),4),F.put(Z.getLength(),s.getLengthInBits(Z.getMode(),B)),Z.write(F)}for(var ne=0,q=0;q<V.length;q++)ne+=V[q].dataCount;if(F.getLengthInBits()<=ne*8)break}S=B}U(!1,O())},P.createTableTag=function(B,V){B=B||2,V=typeof V=="undefined"?B*4:V;var F="";F+='<table style="',F+=" border-width: 0px; border-style: none;",F+=" border-collapse: collapse;",F+=" padding: 0px; margin: "+V+"px;",F+='">',F+="<tbody>";for(var q=0;q<P.getModuleCount();q+=1){F+="<tr>";for(var Z=0;Z<P.getModuleCount();Z+=1)F+='<td style="',F+=" border-width: 0px; border-style: none;",F+=" border-collapse: collapse;",F+=" padding: 0px; margin: 0px;",F+=" width: "+B+"px;",F+=" height: "+B+"px;",F+=" background-color: ",F+=P.isDark(q,Z)?"#000000":"#ffffff",F+=";",F+='"/>';F+="</tr>"}return F+="</tbody>",F+="</table>",F},P.createSvgTag=function(B,V,F,q){var Z={};typeof arguments[0]=="object"&&(Z=arguments[0],B=Z.cellSize,V=Z.margin,F=Z.alt,q=Z.title),B=B||2,V=typeof V=="undefined"?B*4:V,F=typeof F=="string"?{text:F}:F||{},F.text=F.text||null,F.id=F.text?F.id||"qrcode-description":null,q=typeof q=="string"?{text:q}:q||{},q.text=q.text||null,q.id=q.text?q.id||"qrcode-title":null;var ne=P.getModuleCount()*B+V*2,ge,X,ie,D,ue="",ce;for(ce="l"+B+",0 0,"+B+" -"+B+",0 0,-"+B+"z ",ue+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',ue+=Z.scalable?"":' width="'+ne+'px" height="'+ne+'px"',ue+=' viewBox="0 0 '+ne+" "+ne+'" ',ue+=' preserveAspectRatio="xMinYMin meet"',ue+=q.text||F.text?' role="img" aria-labelledby="'+Ae([q.id,F.id].join(" ").trim())+'"':"",ue+=">",ue+=q.text?'<title id="'+Ae(q.id)+'">'+Ae(q.text)+"</title>":"",ue+=F.text?'<description id="'+Ae(F.id)+'">'+Ae(F.text)+"</description>":"",ue+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',ue+='<path d="',ie=0;ie<P.getModuleCount();ie+=1)for(D=ie*B+V,ge=0;ge<P.getModuleCount();ge+=1)P.isDark(ie,ge)&&(X=ge*B+V,ue+="M"+X+","+D+ce);return ue+='" stroke="transparent" fill="black"/>',ue+="</svg>",ue},P.createDataURL=function(B,V){B=B||2,V=typeof V=="undefined"?B*4:V;var F=P.getModuleCount()*B+V*2,q=V,Z=F-V;return p(F,F,function(ne,ge){if(q<=ne&&ne<Z&&q<=ge&&ge<Z){var X=Math.floor((ne-q)/B),ie=Math.floor((ge-q)/B);return P.isDark(ie,X)?0:1}else return 1})},P.createImgTag=function(B,V,F){B=B||2,V=typeof V=="undefined"?B*4:V;var q=P.getModuleCount()*B+V*2,Z="";return Z+="<img",Z+=' src="',Z+=P.createDataURL(B,V),Z+='"',Z+=' width="',Z+=q,Z+='"',Z+=' height="',Z+=q,Z+='"',F&&(Z+=' alt="',Z+=Ae(F),Z+='"'),Z+="/>",Z};var Ae=function(B){for(var V="",F=0;F<B.length;F+=1){var q=B.charAt(F);switch(q){case"<":V+="&lt;";break;case">":V+="&gt;";break;case"&":V+="&amp;";break;case'"':V+="&quot;";break;default:V+=q;break}}return V},te=function(B){var V=1;B=typeof B=="undefined"?V*2:B;var F=P.getModuleCount()*V+B*2,q=B,Z=F-B,ne,ge,X,ie,D,ue={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},ce={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},ye="";for(ne=0;ne<F;ne+=2){for(X=Math.floor((ne-q)/V),ie=Math.floor((ne+1-q)/V),ge=0;ge<F;ge+=1)D="\u2588",q<=ge&&ge<Z&&q<=ne&&ne<Z&&P.isDark(X,Math.floor((ge-q)/V))&&(D=" "),q<=ge&&ge<Z&&q<=ne+1&&ne+1<Z&&P.isDark(ie,Math.floor((ge-q)/V))?D+=" ":D+="\u2588",ye+=B<1&&ne+1>=Z?ce[D]:ue[D];ye+=`
`}return F%2&&B>0?ye.substring(0,ye.length-F-1)+Array(F+1).join("\u2580"):ye.substring(0,ye.length-1)};return P.createASCII=function(B,V){if(B=B||1,B<2)return te(V);B-=1,V=typeof V=="undefined"?B*2:V;var F=P.getModuleCount()*B+V*2,q=V,Z=F-V,ne,ge,X,ie,D=Array(B+1).join("\u2588\u2588"),ue=Array(B+1).join("  "),ce="",ye="";for(ne=0;ne<F;ne+=1){for(X=Math.floor((ne-q)/B),ye="",ge=0;ge<F;ge+=1)ie=1,q<=ge&&ge<Z&&q<=ne&&ne<Z&&P.isDark(X,Math.floor((ge-q)/B))&&(ie=0),ye+=ie?D:ue;for(X=0;X<B;X+=1)ce+=ye+`
`}return ce.substring(0,ce.length-1)},P.renderTo2dContext=function(B,V){V=V||2;for(var F=P.getModuleCount(),q=0;q<F;q++)for(var Z=0;Z<F;Z++)B.fillStyle=P.isDark(q,Z)?"black":"white",B.fillRect(q*V,Z*V,V,V)},P};n.stringToBytesFuncs={default:function(b){for(var x=[],v=0;v<b.length;v+=1){var C=b.charCodeAt(v);x.push(C&255)}return x}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(b,x){var v=function(){for(var S=_(b),w=function(){var z=S.read();if(z==-1)throw"eof";return z},E=0,y={};;){var M=S.read();if(M==-1)break;var T=w(),P=w(),U=w(),N=String.fromCharCode(M<<8|T),O=P<<8|U;y[N]=O,E+=1}if(E!=x)throw E+" != "+x;return y}(),C=63;return function(S){for(var w=[],E=0;E<S.length;E+=1){var y=S.charCodeAt(E);if(y<128)w.push(y);else{var M=v[S.charAt(E)];typeof M=="number"?(M&255)==M?w.push(M):(w.push(M>>>8),w.push(M&255)):w.push(C)}}return w}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=function(){var b=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],x=1335,v=7973,C=21522,S={},w=function(E){for(var y=0;E!=0;)y+=1,E>>>=1;return y};return S.getBCHTypeInfo=function(E){for(var y=E<<10;w(y)-w(x)>=0;)y^=x<<w(y)-w(x);return(E<<10|y)^C},S.getBCHTypeNumber=function(E){for(var y=E<<12;w(y)-w(v)>=0;)y^=v<<w(y)-w(v);return E<<12|y},S.getPatternPosition=function(E){return b[E-1]},S.getMaskFunction=function(E){switch(E){case i.PATTERN000:return function(y,M){return(y+M)%2==0};case i.PATTERN001:return function(y,M){return y%2==0};case i.PATTERN010:return function(y,M){return M%3==0};case i.PATTERN011:return function(y,M){return(y+M)%3==0};case i.PATTERN100:return function(y,M){return(Math.floor(y/2)+Math.floor(M/3))%2==0};case i.PATTERN101:return function(y,M){return y*M%2+y*M%3==0};case i.PATTERN110:return function(y,M){return(y*M%2+y*M%3)%2==0};case i.PATTERN111:return function(y,M){return(y*M%3+(y+M)%2)%2==0};default:throw"bad maskPattern:"+E}},S.getErrorCorrectPolynomial=function(E){for(var y=o([1],0),M=0;M<E;M+=1)y=y.multiply(o([1,r.gexp(M)],0));return y},S.getLengthInBits=function(E,y){if(1<=y&&y<10)switch(E){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+E}else if(y<27)switch(E){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+E}else if(y<41)switch(E){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+E}else throw"type:"+y},S.getLostPoint=function(E){for(var y=E.getModuleCount(),M=0,T=0;T<y;T+=1)for(var P=0;P<y;P+=1){for(var U=0,N=E.isDark(T,P),O=-1;O<=1;O+=1)if(!(T+O<0||y<=T+O))for(var z=-1;z<=1;z+=1)P+z<0||y<=P+z||O==0&&z==0||N==E.isDark(T+O,P+z)&&(U+=1);U>5&&(M+=3+U-5)}for(var T=0;T<y-1;T+=1)for(var P=0;P<y-1;P+=1){var ee=0;E.isDark(T,P)&&(ee+=1),E.isDark(T+1,P)&&(ee+=1),E.isDark(T,P+1)&&(ee+=1),E.isDark(T+1,P+1)&&(ee+=1),(ee==0||ee==4)&&(M+=3)}for(var T=0;T<y;T+=1)for(var P=0;P<y-6;P+=1)E.isDark(T,P)&&!E.isDark(T,P+1)&&E.isDark(T,P+2)&&E.isDark(T,P+3)&&E.isDark(T,P+4)&&!E.isDark(T,P+5)&&E.isDark(T,P+6)&&(M+=40);for(var P=0;P<y;P+=1)for(var T=0;T<y-6;T+=1)E.isDark(T,P)&&!E.isDark(T+1,P)&&E.isDark(T+2,P)&&E.isDark(T+3,P)&&E.isDark(T+4,P)&&!E.isDark(T+5,P)&&E.isDark(T+6,P)&&(M+=40);for(var k=0,P=0;P<y;P+=1)for(var T=0;T<y;T+=1)E.isDark(T,P)&&(k+=1);var K=Math.abs(100*k/y/y-50)/5;return M+=K*10,M},S}(),r=function(){for(var b=new Array(256),x=new Array(256),v=0;v<8;v+=1)b[v]=1<<v;for(var v=8;v<256;v+=1)b[v]=b[v-4]^b[v-5]^b[v-6]^b[v-8];for(var v=0;v<255;v+=1)x[b[v]]=v;var C={};return C.glog=function(S){if(S<1)throw"glog("+S+")";return x[S]},C.gexp=function(S){for(;S<0;)S+=255;for(;S>=256;)S-=255;return b[S]},C}();function o(b,x){if(typeof b.length=="undefined")throw b.length+"/"+x;var v=function(){for(var S=0;S<b.length&&b[S]==0;)S+=1;for(var w=new Array(b.length-S+x),E=0;E<b.length-S;E+=1)w[E]=b[E+S];return w}(),C={};return C.getAt=function(S){return v[S]},C.getLength=function(){return v.length},C.multiply=function(S){for(var w=new Array(C.getLength()+S.getLength()-1),E=0;E<C.getLength();E+=1)for(var y=0;y<S.getLength();y+=1)w[E+y]^=r.gexp(r.glog(C.getAt(E))+r.glog(S.getAt(y)));return o(w,0)},C.mod=function(S){if(C.getLength()-S.getLength()<0)return C;for(var w=r.glog(C.getAt(0))-r.glog(S.getAt(0)),E=new Array(C.getLength()),y=0;y<C.getLength();y+=1)E[y]=C.getAt(y);for(var y=0;y<S.getLength();y+=1)E[y]^=r.gexp(r.glog(S.getAt(y))+w);return o(E,0).mod(S)},C}var a=function(){var b=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],x=function(S,w){var E={};return E.totalCount=S,E.dataCount=w,E},v={},C=function(S,w){switch(w){case t.L:return b[(S-1)*4+0];case t.M:return b[(S-1)*4+1];case t.Q:return b[(S-1)*4+2];case t.H:return b[(S-1)*4+3];default:return}};return v.getRSBlocks=function(S,w){var E=C(S,w);if(typeof E=="undefined")throw"bad rs block @ typeNumber:"+S+"/errorCorrectionLevel:"+w;for(var y=E.length/3,M=[],T=0;T<y;T+=1)for(var P=E[T*3+0],U=E[T*3+1],N=E[T*3+2],O=0;O<P;O+=1)M.push(x(U,N));return M},v}(),l=function(){var b=[],x=0,v={};return v.getBuffer=function(){return b},v.getAt=function(C){var S=Math.floor(C/8);return(b[S]>>>7-C%8&1)==1},v.put=function(C,S){for(var w=0;w<S;w+=1)v.putBit((C>>>S-w-1&1)==1)},v.getLengthInBits=function(){return x},v.putBit=function(C){var S=Math.floor(x/8);b.length<=S&&b.push(0),C&&(b[S]|=128>>>x%8),x+=1},v},c=function(b){var x=e.MODE_NUMBER,v=b,C={};C.getMode=function(){return x},C.getLength=function(E){return v.length},C.write=function(E){for(var y=v,M=0;M+2<y.length;)E.put(S(y.substring(M,M+3)),10),M+=3;M<y.length&&(y.length-M==1?E.put(S(y.substring(M,M+1)),4):y.length-M==2&&E.put(S(y.substring(M,M+2)),7))};var S=function(E){for(var y=0,M=0;M<E.length;M+=1)y=y*10+w(E.charAt(M));return y},w=function(E){if("0"<=E&&E<="9")return E.charCodeAt(0)-48;throw"illegal char :"+E};return C},h=function(b){var x=e.MODE_ALPHA_NUM,v=b,C={};C.getMode=function(){return x},C.getLength=function(w){return v.length},C.write=function(w){for(var E=v,y=0;y+1<E.length;)w.put(S(E.charAt(y))*45+S(E.charAt(y+1)),11),y+=2;y<E.length&&w.put(S(E.charAt(y)),6)};var S=function(w){if("0"<=w&&w<="9")return w.charCodeAt(0)-48;if("A"<=w&&w<="Z")return w.charCodeAt(0)-65+10;switch(w){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+w}};return C},u=function(b){var x=e.MODE_8BIT_BYTE,v=b,C=n.stringToBytes(b),S={};return S.getMode=function(){return x},S.getLength=function(w){return C.length},S.write=function(w){for(var E=0;E<C.length;E+=1)w.put(C[E],8)},S},d=function(b){var x=e.MODE_KANJI,v=b,C=n.stringToBytesFuncs.SJIS;if(!C)throw"sjis not supported.";(function(E,y){var M=C(E);if(M.length!=2||(M[0]<<8|M[1])!=y)throw"sjis not supported."})("\u53CB",38726);var S=C(b),w={};return w.getMode=function(){return x},w.getLength=function(E){return~~(S.length/2)},w.write=function(E){for(var y=S,M=0;M+1<y.length;){var T=(255&y[M])<<8|255&y[M+1];if(33088<=T&&T<=40956)T-=33088;else if(57408<=T&&T<=60351)T-=49472;else throw"illegal char at "+(M+1)+"/"+T;T=(T>>>8&255)*192+(T&255),E.put(T,13),M+=2}if(M<y.length)throw"illegal char at "+(M+1)},w},f=function(){var b=[],x={};return x.writeByte=function(v){b.push(v&255)},x.writeShort=function(v){x.writeByte(v),x.writeByte(v>>>8)},x.writeBytes=function(v,C,S){C=C||0,S=S||v.length;for(var w=0;w<S;w+=1)x.writeByte(v[w+C])},x.writeString=function(v){for(var C=0;C<v.length;C+=1)x.writeByte(v.charCodeAt(C))},x.toByteArray=function(){return b},x.toString=function(){var v="";v+="[";for(var C=0;C<b.length;C+=1)C>0&&(v+=","),v+=b[C];return v+="]",v},x},m=function(){var b=0,x=0,v=0,C="",S={},w=function(y){C+=String.fromCharCode(E(y&63))},E=function(y){if(!(y<0)){if(y<26)return 65+y;if(y<52)return 97+(y-26);if(y<62)return 48+(y-52);if(y==62)return 43;if(y==63)return 47}throw"n:"+y};return S.writeByte=function(y){for(b=b<<8|y&255,x+=8,v+=1;x>=6;)w(b>>>x-6),x-=6},S.flush=function(){if(x>0&&(w(b<<6-x),b=0,x=0),v%3!=0)for(var y=3-v%3,M=0;M<y;M+=1)C+="="},S.toString=function(){return C},S},_=function(b){var x=b,v=0,C=0,S=0,w={};w.read=function(){for(;S<8;){if(v>=x.length){if(S==0)return-1;throw"unexpected end of file./"+S}var y=x.charAt(v);if(v+=1,y=="=")return S=0,-1;if(y.match(/^\s$/))continue;C=C<<6|E(y.charCodeAt(0)),S+=6}var M=C>>>S-8&255;return S-=8,M};var E=function(y){if(65<=y&&y<=90)return y-65;if(97<=y&&y<=122)return y-97+26;if(48<=y&&y<=57)return y-48+52;if(y==43)return 62;if(y==47)return 63;throw"c:"+y};return w},g=function(b,x){var v=b,C=x,S=new Array(b*x),w={};w.setPixel=function(T,P,U){S[P*v+T]=U},w.write=function(T){T.writeString("GIF87a"),T.writeShort(v),T.writeShort(C),T.writeByte(128),T.writeByte(0),T.writeByte(0),T.writeByte(0),T.writeByte(0),T.writeByte(0),T.writeByte(255),T.writeByte(255),T.writeByte(255),T.writeString(","),T.writeShort(0),T.writeShort(0),T.writeShort(v),T.writeShort(C),T.writeByte(0);var P=2,U=y(P);T.writeByte(P);for(var N=0;U.length-N>255;)T.writeByte(255),T.writeBytes(U,N,255),N+=255;T.writeByte(U.length-N),T.writeBytes(U,N,U.length-N),T.writeByte(0),T.writeString(";")};var E=function(T){var P=T,U=0,N=0,O={};return O.write=function(z,ee){if(z>>>ee)throw"length over";for(;U+ee>=8;)P.writeByte(255&(z<<U|N)),ee-=8-U,z>>>=8-U,N=0,U=0;N=z<<U|N,U=U+ee},O.flush=function(){U>0&&P.writeByte(N)},O},y=function(T){for(var P=1<<T,U=(1<<T)+1,N=T+1,O=M(),z=0;z<P;z+=1)O.add(String.fromCharCode(z));O.add(String.fromCharCode(P)),O.add(String.fromCharCode(U));var ee=f(),k=E(ee);k.write(P,N);var K=0,re=String.fromCharCode(S[K]);for(K+=1;K<S.length;){var de=String.fromCharCode(S[K]);K+=1,O.contains(re+de)?re=re+de:(k.write(O.indexOf(re),N),O.size()<4095&&(O.size()==1<<N&&(N+=1),O.add(re+de)),re=de)}return k.write(O.indexOf(re),N),k.write(U,N),k.flush(),ee.toByteArray()},M=function(){var T={},P=0,U={};return U.add=function(N){if(U.contains(N))throw"dup key:"+N;T[N]=P,P+=1},U.size=function(){return P},U.indexOf=function(N){return T[N]},U.contains=function(N){return typeof T[N]!="undefined"},U};return w},p=function(b,x,v){for(var C=g(b,x),S=0;S<x;S+=1)for(var w=0;w<b;w+=1)C.setPixel(w,S,v(w,S));var E=f();C.write(E);for(var y=m(),M=E.toByteArray(),T=0;T<M.length;T+=1)y.writeByte(M[T]);return y.flush(),"data:image/gif;base64,"+y};return n}();(function(){xp.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var i=[],s=0;s<t.length;s++){var r=t.charCodeAt(s);r<128?i.push(r):r<2048?i.push(192|r>>6,128|r&63):r<55296||r>=57344?i.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|t.charCodeAt(s)&1023),i.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return i}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof Sp=="object"&&(bp.exports=n())})(function(){return xp})});function Zn(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function hx(n){return new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n})}function ux(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function dx(n,e){let t=n.createLinearGradient(0,0,0,Ba);for(let[r,o]of e.sky)t.addColorStop(r,o);n.fillStyle=t,n.fillRect(0,0,xt,Ba);let i=ux(e.starSeed);for(let r=0;r<180;r++){let o=i()*xt,a=i()*Ba*.92,l=.6+i()*2;n.globalAlpha=.22+i()*.62,n.fillStyle=i()<e.starWarmRate?e.starWarm:e.starCool,n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill()}n.globalAlpha=1;let s=n.createRadialGradient(xt/2,700,60,xt/2,700,560);s.addColorStop(0,e.halo),s.addColorStop(1,e.haloEnd),n.fillStyle=s,n.fillRect(0,260,xt,1100)}function wp(n,e,t,i,s,r){n.save(),n.globalAlpha=r,n.strokeStyle=s,n.fillStyle=s,n.lineWidth=3.5,n.lineCap="round";let o=16;for(let a=0;a<o;a++){let l=a/o*Math.PI*2+.18,c=i*(.62+.3*(a*7%5)/5);n.beginPath(),n.moveTo(e+Math.cos(l)*i*.3,t+Math.sin(l)*i*.3),n.lineTo(e+Math.cos(l)*c,t+Math.sin(l)*c),n.stroke(),n.beginPath(),n.arc(e+Math.cos(l)*(c+5),t+Math.sin(l)*(c+5),2.6,0,Math.PI*2),n.fill()}n.beginPath(),n.arc(e,t,i*.08,0,Math.PI*2),n.fill(),n.restore()}function Ap(n,e,t,i,s){let r=i*.9,o=i*.34,a=t-s-o*.55,l=t+s-o*.45;n.strokeStyle="#a92720",n.lineWidth=Math.max(2.5,i*.07),n.beginPath(),n.moveTo(e,0),n.lineTo(e,a+2),n.stroke();let c=n.createRadialGradient(e,t,i*.15,e,t,i*2.4);c.addColorStop(0,"rgba(255,201,135,0.4)"),c.addColorStop(1,"rgba(255,201,135,0)"),n.fillStyle=c,n.beginPath(),n.arc(e,t,i*2.4,0,Math.PI*2),n.fill();let h=n.createRadialGradient(e-i*.22,t-s*.28,i*.12,e,t,s*1.08);h.addColorStop(0,"#ff9966"),h.addColorStop(.42,"#e0432e"),h.addColorStop(1,"#a92720"),n.fillStyle=h,n.beginPath(),n.ellipse(e,t,i,s,0,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(112,20,18,0.5)",n.lineWidth=Math.max(1.5,i*.05);for(let d of[.38,.72])n.beginPath(),n.ellipse(e,t,i*d,s,0,0,Math.PI*2),n.stroke();n.fillStyle="#f0bd63",Zn(n,e-r/2,a,r,o,o*.32),n.fill(),n.fillStyle="#d99b45",Zn(n,e-r/2,l,r,o,o*.32),n.fill();let u=l+o;n.strokeStyle="#f0bd63",n.lineWidth=Math.max(2.5,i*.06),n.lineCap="round";for(let d=0;d<5;d++){let f=d/4-.5;n.beginPath(),n.moveTo(e+f*i*.24,u),n.lineTo(e+f*i*.62,u+s*.72),n.stroke()}n.fillStyle="#f0bd63",n.beginPath(),n.arc(e,u,i*.13,0,Math.PI*2),n.fill()}function fx(n){let s=n.createRadialGradient(886,242,14.4,886,242,115.2);s.addColorStop(0,"rgba(255,201,135,0.5)"),s.addColorStop(.45,"rgba(255,201,135,0.18)"),s.addColorStop(1,"rgba(255,201,135,0)"),n.fillStyle=s,n.beginPath(),n.arc(886,242,36*3.2,0,Math.PI*2),n.fill();let r=n.createRadialGradient(886-36*.3,242-36*.3,36*.12,886,242,36);r.addColorStop(0,"#fff6d8"),r.addColorStop(.65,"#ffd98a"),r.addColorStop(1,"#f0bd63"),n.fillStyle=r,n.beginPath(),n.arc(886,242,36,0,Math.PI*2),n.fill(),wp(n,196,402,56,"#f0bd63",.85),wp(n,888,412,50,"#ff9fb8",.8),Ap(n,98,252,54,56),Ap(n,986,214,44,46)}async function px(n,e,t,i,s){let r=await hx(e),o=Math.max(xt/r.width,i/r.height),a=r.width*o,l=r.height*o;n.drawImage(r,(xt-a)/2,t+(i-l)/2,a,l);let c=n.createLinearGradient(0,t,0,t+i*.2);c.addColorStop(0,s.treeFadeTop),c.addColorStop(1,s.treeFadeTopEnd),n.fillStyle=c,n.fillRect(0,t,xt,i*.2);let h=n.createLinearGradient(0,t+i*.72,0,t+i);h.addColorStop(0,s.treeFadeBottom),h.addColorStop(1,s.treeFadeBottomEnd),n.fillStyle=h,n.fillRect(0,t+i*.72,xt,i*.28);let u=n.createLinearGradient(0,0,xt*.14,0);u.addColorStop(0,s.treeFadeSide),u.addColorStop(1,s.treeFadeSideEnd),n.fillStyle=u,n.fillRect(0,t,xt*.14,i);let d=n.createLinearGradient(xt,0,xt*.86,0);d.addColorStop(0,s.treeFadeSide),d.addColorStop(1,s.treeFadeSideEnd),n.fillStyle=d,n.fillRect(xt*.86,t,xt*.14,i)}function mx(n,e,t,i){n.font=`600 34px ${Sn}`;let s=n.measureText(t).width,r=Math.min(xt-120,s+118),o=64,a=(xt-r)/2;Zn(n,a,e-o/2,r,o,o/2),n.fillStyle=i.badgeBg,n.fill(),n.strokeStyle=i.badgeStroke,n.lineWidth=2,n.stroke(),n.save(),n.beginPath(),n.arc(a+40,e,23,0,Math.PI*2),n.fillStyle=i.badgeIconBg,n.fill(),n.font=`28px ${Sn}`,n.textAlign="center",n.textBaseline="middle",n.fillStyle=i.badgeIconInk,n.fillText(i.badgeIcon,a+40,e+1),n.restore(),n.font=`600 34px ${Sn}`,n.textAlign="left",n.textBaseline="middle",n.fillStyle=i.badgeText,n.fillText(t,a+76,e+1,r-100)}function gx(n,e,t,i){n.font=`28px ${Sn}`;let r=n.measureText(t).width+76,o=62,a=(xt-r)/2;Zn(n,a,e-o/2,r,o,o/2),n.fillStyle=i.pillBg,n.fill(),n.strokeStyle=i.pillStroke,n.lineWidth=2,n.stroke(),n.textAlign="center",n.textBaseline="middle",n.fillStyle=i.pillInk,n.fillText(t,xt/2,e+1)}function _x(n,e,t,i,s,r){let o=(0,Cp.default)(0,"M");o.addData(e),o.make();let a=o.getModuleCount(),l=14;Zn(n,t-l,i-l,s+l*2,s+l*2,18),n.fillStyle="#ffffff",n.fill();let c=s/a;n.fillStyle=r.qrInk;for(let f=0;f<a;f++)for(let m=0;m<a;m++)o.isDark(f,m)&&n.fillRect(t+m*c,i+f*c,Math.ceil(c),Math.ceil(c));let h=s*.24,u=t+s/2,d=i+s/2;Zn(n,u-h/2,d-h/2,h,h,h*.28),n.fillStyle="#ffffff",n.fill(),n.font=`${Math.round(h*.72)}px ${Sn}`,n.textAlign="center",n.textBaseline="middle",n.fillText(r.qrIcon,u,d+1)}function vx(n,e){let t=e>0?`\u{1F3EE} \u5DF2\u6709 ${e} \u6761\u795D\u798F`:"\u{1F3EE} \u7B49\u4F60\u6765\u6302\u7B2C\u4E00\u6761\u795D\u798F";n.font=`600 27px ${Sn}`;let s=n.measureText(t).width+56,r=50,o=xt-54-s,a=1378-r/2;n.save(),n.shadowColor="rgba(26,10,16,0.4)",n.shadowBlur=14,n.shadowOffsetY=5,Zn(n,o,a,s,r,r/2);let l=n.createLinearGradient(o,a,o,a+r);l.addColorStop(0,"#e0432e"),l.addColorStop(1,"#a92720"),n.fillStyle=l,n.fill(),n.restore(),Zn(n,o,a,s,r,r/2),n.strokeStyle="rgba(255,213,132,0.85)",n.lineWidth=2.5,n.stroke(),n.fillStyle="#fff5df",n.textAlign="center",n.textBaseline="middle",n.fillText(t,o+s/2,a+r/2+1)}function yx(n,{name:e,url:t,blessings:i,th:s}){let a=xt-108,l=212;n.save(),n.shadowColor="rgba(0,0,0,0.35)",n.shadowBlur=30,n.shadowOffsetY=10,Zn(n,54,1378,a,l,30),n.fillStyle=s.cardBg,n.fill(),n.restore(),s.cardStroke&&(Zn(n,54,1378,a,l,30),n.strokeStyle=s.cardStroke,n.lineWidth=3,n.stroke()),_x(n,t,100,1410,148,s);let c=290,h=54+a-c-34;n.textAlign="left",n.textBaseline="alphabetic";let u=`\u957F\u6309\u8BC6\u522B\uFF0C\u7ED9${e}\u6302\u4E2A\u795D\u798F`,d=36;for(n.font=`700 ${d}px ${Sn}`;n.measureText(u).width>h&&d>24;)d-=2,n.font=`700 ${d}px ${Sn}`;n.fillStyle=s.cardLine,n.fillText(u,c,1454),n.font=`26px ${Sn}`,n.fillStyle=s.cardSub,n.fillText(s.subText(i),c,1504),n.font=`23px ${Sn}`,n.fillStyle=s.cardUrl;let f=String(t||"").replace(/^https?:\/\//,"");n.fillText(f,c,1550,h)}async function Rp(n,e={}){document.fonts&&document.fonts.ready&&await document.fonts.ready;let i=(e.mode||document.documentElement.dataset.nyMode||"festive")==="tree"?Tp.tree:Tp.festive;n.width=xt,n.height=Ba;let s=n.getContext("2d");if(s.textBaseline="alphabetic",dx(s,i),i.decor&&i.decor(s),e.treeImage)try{await px(s,e.treeImage,470,1080,i)}catch(l){console.warn("\u6D77\u62A5\u6811\u56FE\u7ED8\u5236\u5931\u8D25:",l)}let r=String(e.name||"").replace(/\s*的(?:圣诞树|新年祝福墙)$/,"").trim()||"\u6211";mx(s,112,r,i),s.textAlign="center",s.textBaseline="alphabetic",s.font=`600 62px ${Sn}`,s.fillStyle=i.titleMainInk,s.shadowColor=i.titleMainShadow,s.shadowBlur=18,s.fillText(i.titleMain,xt/2,258);let o=s.createLinearGradient(0,300,0,420);o.addColorStop(0,i.titleGold[0]),o.addColorStop(.5,i.titleGold[1]),o.addColorStop(1,i.titleGold[2]),s.font=`700 112px ${Sn}`,s.fillStyle=o,s.shadowColor=i.titleGoldGlow,s.shadowBlur=26,s.fillText("\u6302\u4E2A\u795D\u798F\u5427",xt/2,392),s.shadowColor="transparent",s.shadowBlur=0,gx(s,448,i.pill,i);let a=e.blessings||0;yx(s,{name:r,url:e.url,blessings:a,th:i}),i.countBadge&&vx(s,a)}var Cp,xt,Ba,Sn,Tp,Pp=wt(()=>{Cp=qp(Ep()),xt=1080,Ba=1620,Sn='"ZCOOL KuaiLe", "PingFang SC", "Microsoft YaHei", sans-serif';Tp={tree:{sky:[[0,"#05081a"],[.4,"#0c1330"],[.72,"#1a2042"],[1,"#262a4a"]],starSeed:20261225,starWarm:"#ffe6b0",starCool:"#dfe8ff",starWarmRate:.22,halo:"rgba(240,195,108,0.16)",haloEnd:"rgba(240,195,108,0)",decor:null,treeFadeTop:"rgba(10,16,40,0.95)",treeFadeTopEnd:"rgba(10,16,40,0)",treeFadeBottom:"rgba(24,26,58,0)",treeFadeBottomEnd:"rgba(24,26,58,0.95)",treeFadeSide:"rgba(8,12,32,0.75)",treeFadeSideEnd:"rgba(8,12,32,0)",badgeIcon:"\u{1F384}",badgeBg:"rgba(16,22,48,0.72)",badgeStroke:"rgba(240,195,108,0.35)",badgeIconBg:"rgba(240,195,108,0.16)",badgeIconInk:"#ffe6b0",badgeText:"#fff6e6",titleMain:"\u6765\u7ED9\u6211\u7684\u5723\u8BDE\u6811",titleMainInk:"#fff6e6",titleMainShadow:"rgba(0,0,0,0.45)",titleGold:["#fff0c4","#f0c36c","#d9a24c"],titleGoldGlow:"rgba(240,195,108,0.45)",pill:"\u{1F381} \u6302\u4E0A\u4F60\u7684\u795D\u798F\uFF0C\u5723\u8BDE\u4E00\u8D77\u62C6\u5F00",pillBg:"rgba(12,18,42,0.6)",pillStroke:"rgba(255,224,168,0.28)",pillInk:"#ffe9c0",cardBg:"#fdf4e3",cardStroke:null,cardLine:"#3b2a18",cardSub:"#8d7a60",cardUrl:"#b39c7c",qrInk:"#101528",qrIcon:"\u{1F384}",subText:n=>n>0?`\u5723\u8BDE\u6811\u7559\u8A00\u7BB1 \xB7 \u6811\u4E0A\u5DF2\u7ECF\u6709 ${n} \u6761\u795D\u798F`:"\u5723\u8BDE\u6811\u7559\u8A00\u7BB1 \xB7 \u7B49\u4F60\u7684\u7B2C\u4E00\u6761\u795D\u798F",countBadge:!1},festive:{sky:[[0,"#1a0a10"],[.3,"#2b1119"],[.55,"#4a1c26"],[.78,"#7e2b33"],[.9,"#5c2028"],[1,"#34121a"]],starSeed:20270101,starWarm:"#ffd98a",starCool:"#fff5df",starWarmRate:.3,halo:"rgba(255,201,135,0.2)",haloEnd:"rgba(255,201,135,0)",decor:fx,treeFadeTop:"rgba(42,17,24,0.95)",treeFadeTopEnd:"rgba(42,17,24,0)",treeFadeBottom:"rgba(69,27,35,0)",treeFadeBottomEnd:"rgba(69,27,35,0.95)",treeFadeSide:"rgba(26,10,16,0.75)",treeFadeSideEnd:"rgba(26,10,16,0)",badgeIcon:"\u{1F3EE}",badgeBg:"rgba(43,21,27,0.72)",badgeStroke:"rgba(255,213,132,0.35)",badgeIconBg:"rgba(255,201,135,0.16)",badgeIconInk:"#ffc987",badgeText:"#fff5df",titleMain:"\u6765\u7ED9\u6211\u7684\u65B0\u5E74\u795D\u798F\u5899",titleMainInk:"#fff5df",titleMainShadow:"rgba(26,10,16,0.5)",titleGold:["#fff3cf","#f0bd63","#d99b45"],titleGoldGlow:"rgba(255,201,135,0.5)",pill:"\u{1F3EE} \u6302\u4E0A\u4F60\u7684\u613F\u671B\uFF0C\u65B0\u5E74\u4E00\u8D77\u70B9\u4EAE",pillBg:"rgba(26,10,16,0.62)",pillStroke:"rgba(255,213,132,0.3)",pillInk:"#ffdca6",cardBg:"#fff5df",cardStroke:"rgba(169,39,32,0.32)",cardLine:"#5a1f18",cardSub:"#9c5741",cardUrl:"#bf9077",qrInk:"#2b1119",qrIcon:"\u{1F3EE}",subText:n=>n>0?`\u65B0\u5E74\u795D\u798F\u5899\u7559\u8A00\u7BB1 \xB7 \u5899\u4E0A\u5DF2\u7ECF\u6709 ${n} \u6761\u795D\u798F`:"\u65B0\u5E74\u795D\u798F\u5899\u7559\u8A00\u7BB1 \xB7 \u7B49\u4F60\u7684\u7B2C\u4E00\u6761\u795D\u798F",countBadge:!0}}});var Ux=su(()=>{un();Kd();jd();Qd();nf();of();Mh();Ah();Uh();yp();Mp();Pp();Fh();Bh();var It=n=>document.querySelector(n),bn=We.look||Fa[We.mode]||Fa.tree,Mx={balanced:{tier:"balanced",antialias:!0,maxPixelRatio:1.5,pixelRatio:Math.min(window.devicePixelRatio||1,1.5),toneMapping:"aces",envInt:.5,postfx:!0,bloom:!0,bloomStrength:.22,bloomRadius:.75,bloomThreshold:.9,msaa:4,shadowTier:0,shadows:!1,shadowMapSize:0,shadowRadius:4,boardsPerBranch:10,sideBoards:4,shellLayers:6,baubles:14,lights:120,innerLights:1,aniso:4,snowCount:480,snowSize:11,sparkle:!1,miniTrees:!0,miniBoards:4,fireworksCount:100},refined:{tier:"refined",antialias:!0,maxPixelRatio:1.75,pixelRatio:Math.min(window.devicePixelRatio||1,1.75),toneMapping:"agx",envInt:.55,postfx:!0,bloom:!0,bloomStrength:.28,bloomRadius:.75,bloomThreshold:.9,msaa:4,shadowTier:2,shadows:!0,shadowMapSize:2048,shadowRadius:4,boardsPerBranch:16,sideBoards:6,shellLayers:12,baubles:22,lights:200,innerLights:1,aniso:8,snowCount:520,snowSize:11,sparkle:!0,miniTrees:!0,miniBoards:5,fireworksCount:140}},Ip={0:0,1:1024,2:2048};function Gh(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var xx=typeof innerWidth=="number"&&innerHeight>0&&innerWidth/innerHeight<.75,Sx=xx?-.42:-.8;function bx(n=12){let e=[],t=Math.atan2(4.6,6.3)+Math.PI+Sx,i=4.35,s=.92;for(let r=0;r<n;r++){let o=n>1?r/(n-1):.5,a=t+(o-.5)*s,l=1.18+r%2*.38;e.push([+(Math.sin(a)*i).toFixed(3),l,+(Math.cos(a)*i).toFixed(3)])}return e}window.__NY_WALL_SPOTS=[];try{window.__NY_WALL_SPOTS=bx()}catch(n){console.warn("\u795D\u798F\u5899\u6302\u70B9\u751F\u6210\u5931\u8D25:",n)}function Ex(n,e){let t=new Fs(n),i=document.createElement("canvas");i.width=1024,i.height=512;let s=i.getContext("2d"),r=s.createLinearGradient(0,0,0,512);e.ibl.stops.forEach(([c,h])=>r.addColorStop(c,h)),s.fillStyle=r,s.fillRect(0,0,1024,512);let o=({x:c,y:h,r0:u,r1:d,rgb:f,a:m})=>{let _=s.createRadialGradient(c,h,u,c,h,d);_.addColorStop(0,`rgba(${f},${m})`),_.addColorStop(1,`rgba(${f},0)`),s.fillStyle=_,s.fillRect(0,0,1024,512)};o(e.ibl.moon),o(e.ibl.horizon);let a=new Dn(i);a.mapping=Sr,a.colorSpace=Et;let l=t.fromEquirectangular(a).texture;return t.dispose(),a.dispose(),l}function Tx(n,e,t){let i=new Set,s=r=>{r&&r.isObject3D&&i.add(r)};if(e&&(Array.isArray(e.shadowCasters)?e.shadowCasters.forEach(s):e.shadowCasters&&s(e.shadowCasters)),n.traverse(r=>{r.isMesh&&r.userData&&r.userData.shadowCaster===!0&&i.add(r)}),!i.size&&e&&e.group){let r=e.materials||{};(r.foliageMat||r.shellMat)&&e.group.traverse(o=>{o.isMesh&&!o.isInstancedMesh&&(o.material===r.foliageMat||o.material===r.shellMat)&&i.add(o)}),i.size||e.group.traverse(o=>{o.isMesh&&!o.isInstancedMesh&&i.add(o)})}return n.traverse(r=>{(r.isMesh||r.isInstancedMesh)&&(r.castShadow=i.has(r))}),t&&t.ground&&t.ground.traverse&&t.ground.traverse(r=>{r.isMesh&&(r.receiveShadow=!0,r.castShadow=!1)}),i}function ka(n,e){n&&n.uniforms&&n.uniforms.uTime&&(n.uniforms.uTime.value=e)}function Ga(n){return(String(n||"").replace(/\s*(的圣诞树|的祝福墙|的新年祝福墙)$/,"").trim()||"\u5C0F\u661F")+"\u7684\u65B0\u5E74\u795D\u798F\u5899"}function wx(){let n=We.isFestive?ot.festive:ot.tree,e=document.getElementById("treeTitle");e&&(e.textContent=We.isFestive?Ga(Qs):Qs),document.title=e?e.textContent:document.title;let t=document.getElementById("treeSub");t&&We.isFestive&&(t.textContent=ot.festive.sub);let i=document.querySelector('link[rel="icon"]');i&&n.favicon&&i.getAttribute("href").startsWith("data:")&&i.setAttribute("href","data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>"+n.favicon+"</text></svg>");let s=document.getElementById("mapTitle");s&&(s.textContent=n.mapTitle);let r=document.getElementById("applyTitle");r&&(r.textContent=n.applyTitle);let o=document.getElementById("applySub");o&&(o.textContent=n.applySub);let a=document.getElementById("btnApply");a&&(a.textContent=n.applyBtn);let l=(m,_)=>{let g=document.getElementById(m);g&&_&&(g.textContent=_)};l("activityOff",n.activityOff),l("onlyHangPrefix",n.onlyHang),l("bootLoaderText",n.loader),l("pwdGateTitle",n.pwdTitle),l("modeTitle",n.modeTitle),l("hiddenTip",n.hiddenTip);let c=document.getElementById("applyReason");c&&n.applyReasonPh&&c.setAttribute("placeholder",n.applyReasonPh);let h=document.getElementById("btnHome");h&&(h.title=n.homeTitle,h.textContent=n.homeIcon);let u=document.getElementById("btnTheme");u||(u=document.createElement("button"),u.id="btnTheme",u.type="button",u.className="chip theme-chip",u.style.cssText="position:fixed;top:18px;right:74px;z-index:7;width:auto;height:38px;padding:0 14px;border-radius:999px;font-size:13px;line-height:1;white-space:nowrap;",document.body.appendChild(u)),u.textContent=n.themeBtn,u.title=n.themeBtnTip,u.setAttribute("aria-label",n.themeBtnTip),u.addEventListener("click",()=>{if(u.dataset.switching)return;let m=We.isFestive?"tree":"festive";try{sessionStorage.setItem("ct_skip_intro","1")}catch{}if(typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){Oh(m);return}u.dataset.switching="1";let g=document.getElementById("themeWash");g||(g=document.createElement("div"),g.id="themeWash",document.body.appendChild(g));try{let p=u.getBoundingClientRect();g.style.setProperty("--wash-x",p.left+p.width/2+"px"),g.style.setProperty("--wash-y",p.top+p.height/2+"px")}catch{}requestAnimationFrame(()=>g.classList.add("show")),setTimeout(()=>Oh(m),560)});let d=document.getElementById("hint");d&&(d.textContent=n.hint);let f=document.getElementById("btnBless");f&&(f.textContent=n.blessBtn)}var er=null,Ha=null,Xh=null,tr=new URLSearchParams(location.search),Ax=tr.get("quality")||tr.get("mode"),Cx=(()=>{try{return localStorage.getItem("ct_mode")}catch{return null}})(),Rx=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||""),Lp=location.pathname.match(/^\/t\/([a-z0-9-]+)\/?$/),Ht=Lp?Lp[1]:null,nr=Ht?`/api/t/${Ht}`:"/api",Px={activity_disabled:"\u6D3B\u52A8\u6682\u65F6\u6CA1\u6709\u5F00\u542F\u54E6 \u{1F319}",duplicate:"\u8FD9\u53E5\u8BDD\u521A\u521A\u5DF2\u7ECF\u6302\u4E0A\u53BB\u5566\uFF0C\u6362\u4E2A\u8BF4\u6CD5\u518D\u6302\u4E00\u6B21\u5427 \u270D\uFE0F",bad_request:"\u8FD8\u5DEE\u4E00\u70B9\u5185\u5BB9\uFF0C\u68C0\u67E5\u4E00\u4E0B\u518D\u63D0\u4EA4\u5427 \u270D\uFE0F",too_large:"\u5934\u50CF\u592A\u5927\u5566\uFF0C\u6362\u4E00\u5F20\u5C0F\u4E00\u70B9\u7684 \u{1F648}"},En=gp({onMode(n){localStorage.setItem("ct_mode",n),location.reload()},uploadAvatar:n=>xn.uploadAvatar(n),onSubmit:async n=>{let e=We.isFestive?ot.festive:ot.tree,t=await xn.post(nr+"/blessings",n);if(t&&t.error==="duplicate")return ht(e.submitDup,3200),!0;if(t&&t.item){if(er){try{er.cards.addBlessing(t.item),er.items.push(t.item),$h=er.items.length,Xh&&Xh(t.item)}catch(i){console.warn("3D \u6302\u5361\u5F02\u5E38\uFF08\u795D\u798F\u5DF2\u4FDD\u5B58\uFF0C\u5237\u65B0\u540E\u53EF\u89C1\uFF09:",i)}ht(Ha?"\u6302\u597D\u5566\uFF01\u8BB0\u5F97\u524D\u5F80\u67E5\u770B\u9875\u9762\u770B\u770B\u5B83 \u{1F4CE}":e.submitOk)}else ht(e.submitOkRefresh,3200);return!0}return ht(Px[t&&t.error]||"\u7F51\u7EDC\u4E0D\u592A\u987A\u7545\uFF0C\u518D\u8BD5\u4E00\u6B21\u5427 \u2601\uFE0F"),!1}});wx();var Bn=[],$n=null,za=null,Va=null,qh=null,Yh=null,$h=0;function Np(){return xn.islands().then(n=>{if(!n||!Array.isArray(n.islands))return Bn;Bn.length=0,Bn.push(...n.islands.filter(i=>i.slug!==Ht));let e=It("#btnMap");e.dataset.n=String(Bn.length);let t=We.isFestive?ot.festive:ot.tree;return e.title=Bn.length?t.islandBadge(Bn.length):"\u7FA4\u5C9B\u5730\u56FE",qh&&qh(),Bn}).catch(()=>Bn)}function Dp(){return{islands:Ht?[{slug:"",href:"/",title:Va?We.isFestive?Ga(Va):Va:We.isFestive?"\u4E3B\u795D\u798F\u5899":"\u4E3B\u5723\u8BDE\u6811",meta:(We.isFestive?ot.festive:ot.tree).backHomeMeta,owner:"",blessings:0,needPassword:!1},...Bn]:Bn,current:{slug:Ht,title:$n&&We.isFestive?Ga($n):$n},canApply:!Ht}}var Ix=Np();Ht&&xn.get("/api/config").then(n=>{n&&n.name&&(Va=n.name)});It("#btnMap").addEventListener("click",async()=>{if(En.showIslandTip(null),Ht&&!$n){let n=await xn.get(nr+"/config");n&&(n.title||n.name)&&($n=n.title||n.name)}En.openMap(Dp()),Np().then(()=>En.openMap(Dp()))});var Wh=!1;It("#btnPoster").addEventListener("click",async()=>{if(Wh)return;Wh=!0;let n=It("#btnPoster");n.disabled=!0;try{if(Ht&&!$n){let i=await xn.get(nr+"/config");i&&(i.title||i.name)&&($n=i.title||i.name,za=i.owner||za)}let e=Yh?Yh():null,t=(za||$n||Qs).replace(/\s*(的圣诞树|的新年祝福墙|的祝福墙)$/,"");await Rp(It("#posterCanvas"),{treeImage:e,name:t||"\u6211",title:$n||Qs,url:location.origin+(Ht?"/t/"+Ht:"/"),blessings:$h,mode:We.mode}),En.openPoster()}catch(e){console.warn("\u6D77\u62A5\u751F\u6210\u5931\u8D25:",e),ht("\u6D77\u62A5\u6CA1\u751F\u6210\u51FA\u6765\uFF0C\u518D\u8BD5\u4E00\u6B21\u5427 \u{1F648}")}finally{Wh=!1,n.disabled=!1}});var Up=Ax||Cx;!Up&&!Rx?En.showMode():(Lx((Up||"balanced")==="refined"?"refined":"balanced").catch(e=>{console.error("\u542F\u52A8\u5931\u8D25:",e),Zh((We.isFestive?ot.festive:ot.tree).bootFail1)}),setTimeout(()=>{["done","failed","no-webgl","pwd-gate"].includes(window.__bootStage)||Zh("\u52A0\u8F7D\u6709\u70B9\u6162\uFF0C\u70B9\u4E00\u4E0B\u5237\u65B0\u8BD5\u8BD5 \u{1F504}")},9e3));function Zh(n,e="failed"){window.__bootStage=e;let t=document.getElementById("bootLoader");if(!t){ht(n,6e3);return}t.classList.remove("hide");let i=t.querySelector("p");i&&(i.textContent=n),t.style.cursor="pointer",t.addEventListener("click",()=>location.reload(),{once:!0})}async function Lx(n){if(window.__bootStage="start",!Dx()){window.__bootStage="no-webgl",Zh((We.isFestive?ot.festive:ot.tree).bootFail2,"no-webgl");return}let e={...Mx[n]};e.theme=We.mode,e.tier=n,e.shadows=!!e.shadows&&(Ip[e.shadowTier]||0)>0,e.shadowMapSize=e.shadows?Ip[e.shadowTier]||e.shadowMapSize||2048:0,window.__bootStage="renderer";let t=document.getElementById("scene"),i=new Xo({canvas:t,antialias:e.antialias,alpha:!1,powerPreference:"high-performance"});i.setPixelRatio(e.pixelRatio),i.setSize(innerWidth,innerHeight);let s=Math.min(window.devicePixelRatio||1,e.maxPixelRatio),r=Math.min(e.pixelRatio,s),o="";function a(){try{let J=i.getContext(),le=J.getExtension("WEBGL_debug_renderer_info");return o=le?String(J.getParameter(le.UNMASKED_RENDERER_WEBGL)):"",/swiftshader|llvmpipe|software|basic render/i.test(o)}catch{return!1}}let l=a();window.__glInfo={renderer:o,softGL:l,theme:We.mode,quality:n},l&&(i.setPixelRatio(1),r=1,e.msaa=0,e.shadows=!1,e.shadowTier=0,e.shadowMapSize=0,e.postfx=!1,e.bloom=!1),window.__NY_QUALITY=e,i.outputColorSpace=Et,i.toneMapping=e.toneMapping==="agx"?Br:Or,i.toneMappingExposure=bn.exposure,e.shadows&&(i.shadowMap.enabled=!0,i.shadowMap.type=Jc,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0);let c=new Yo;c.fog=new qo(bn.fog.color,bn.fog.near,bn.fog.far);let h=new qt(45,innerWidth/innerHeight,.05,160),u=innerWidth/innerHeight<.75,d=u?new L(5.4,3.1,7.42):new L(6.1,3.86,8.38),f=u?new L(0,2.22,0):new L(0,2.4,0);h.position.set(9.5,5.2,11.5),h.lookAt(f);let m=new va(h,i.domElement);m.target.copy(f),m.enableDamping=!0,m.dampingFactor=.08,m.enablePan=!1,m.minDistance=1.15,m.maxDistance=14,m.minPolarAngle=.14,m.maxPolarAngle=1.52,m.rotateSpeed=.85,m.enabled=!1,c.environment=Ex(i,bn),c.environmentIntensity=e.envInt;let _=new la(bn.hemi.sky,bn.hemi.ground,bn.hemi.intensity);c.add(_);let g=new Nr(bn.key.color,bn.key.intensity);g.position.set(6,9,5),e.shadows&&(g.castShadow=!0,g.shadow.mapSize.set(e.shadowMapSize,e.shadowMapSize),g.shadow.camera.left=-7,g.shadow.camera.right=7,g.shadow.camera.top=7,g.shadow.camera.bottom=-7,g.shadow.camera.far=25,g.shadow.bias=-2e-4,g.shadow.normalBias=.02,g.shadow.radius=e.shadowRadius,g.shadow.camera.updateProjectionMatrix()),c.add(g);let p=new Nr(bn.fill.color,bn.fill.intensity);p.position.set(-8,11,-6),c.add(p),window.__bootStage="env";let b=Gh(20261225),x=Gh(20261226),v=Gh(20261225),C=hf(c,e,b,{theme:We.mode,wallSpots:window.__NY_WALL_SPOTS})||{};window.__bootStage="tree-build";let S=bf(c,e,x,{theme:We.mode})||{};window.__bootStage="cards";let w=new La(c,e,v,h,{wall:!!(C&&C.wall)}),E=We.isFestive?We.ornaments.slice():Ua.map(J=>J.id);typeof w.setTypes=="function"?w.setTypes(E):We.isFestive&&console.warn("CardSystem.setTypes \u672A\u5B9E\u73B0\uFF0Cfestive \u6682\u7528\u9ED8\u8BA4\u6302\u4EF6"),er={cards:w},Object.defineProperty(er,"items",{get:()=>K}),window.__bootStage="mini-trees";let y=[];if(e.miniTrees&&!C.forest&&!S.forest&&typeof wh=="function"){let J=S.needleMat||new Ze({roughness:.9,metalness:.05,color:16777215}),le=new Ze({color:4862240,roughness:1});[[-5.5,0,-7,1.15],[-8.5,0,-4,.9],[6.5,0,-8,1.2],[9,0,-2.5,.85],[-4,0,-10,1.05],[4,0,-11,1],[11,0,-6,.95],[-9,0,-8.5,.8]].forEach(([Te,Ve,H,fe])=>{let Y=wh(J,le,x,e.miniBoards,{theme:We.mode,boards:e.miniBoards});Y.scale.setScalar(fe),Y.position.set(Te,Ve,H),Y.rotation.y=x()*Math.PI*2,c.add(Y),y.push(Y)})}e.shadows&&Tx(c,S,C);let M=[],T=[],P=new Ie(new Nt(.32,1.52,3.9,10),new Jt({visible:!1}));P.position.y=2.35,c.add(P);let U=[P];function N(){M.forEach(J=>{J.parent&&J.parent.remove(J)}),T.forEach(J=>{J.parent&&J.parent.remove(J)}),M.length=0,T.length=0,Bn.slice(0,y.length).forEach((J,le)=>{let Pe=y[le],Te=new Ii(new fi({map:Aa(We.isFestive?"255,201,135":"180,220,255",128),transparent:!0,blending:Kt,depthWrite:!1,opacity:.85}));Te.scale.setScalar(.5),Te.position.set(0,2.7,0),Te.userData.island=J,Pe.add(Te),T.push(Te);let Ve=new Ie(new Nt(.9,.9,3.4,8),new Jt({visible:!1}));Ve.position.set(0,1.7,0),Ve.userData.island=J,Pe.add(Ve),M.push(Ve)}),U=[P,...M]}Ix.then(()=>{y.length&&N()}),qh=()=>{y.length&&N()};let O=null,z=null;function ee(){O&&(O.setPixelRatio(r),O.setSize(innerWidth,innerHeight),z&&z.setSize(innerWidth*r*.55,innerHeight*r*.55))}function k(J){J=Math.max(1,Math.min(s,Math.round(J*100)/100)),!(Math.abs(J-r)<.02)&&(r=J,i.setPixelRatio(r),O?ee():i.setSize(innerWidth,innerHeight))}if(e.postfx&&e.bloom){try{if(e.msaa&&!l){let J=new zt(2,2,{samples:e.msaa,type:hn});O=new Ws(i,J)}else O=new Ws(i)}catch(J){console.warn("MSAA render target unavailable, fallback:",J),O=new Ws(i)}O.addPass(new Sa(c,h)),z=new Xs(new se(innerWidth,innerHeight),e.bloomStrength,e.bloomRadius,e.bloomThreshold),O.addPass(z),O.addPass(new ba),ee()}window.__bootStage="postfx";let K=[],re=!1;function de(){if(!w)return null;let J=1080,le=i.getPixelRatio(),Pe=i.getSize(new se),Te=h.aspect,Ve=h.fov,H=h.position.clone(),fe=h.quaternion.clone();try{return i.setPixelRatio(1),i.setSize(J,J,!1),h.aspect=1,h.fov=42,h.position.set(2.35,2.3,6.7),h.lookAt(0,1.95,0),h.updateProjectionMatrix(),O?(O.setPixelRatio(1),O.setSize(J,J),z&&z.setSize(J*.55,J*.55),O.render()):i.render(c,h),i.domElement.toDataURL("image/png")}catch(Y){return console.warn("\u6D77\u62A5\u622A\u56FE\u5931\u8D25:",Y),null}finally{i.setPixelRatio(le),i.setSize(Pe.x,Pe.y,!1),h.aspect=Te,h.fov=Ve,h.position.copy(H),h.quaternion.copy(fe),h.updateProjectionMatrix(),O&&ee()}}Yh=de,En.hideLoader(),Ht?(It("#btnHome").style.display="",It("#btnHome").addEventListener("click",()=>{location.href="/"})):En.initApply(async J=>{let le=await xn.post("/api/apply",J);return le&&le.ok?(ht("\u7533\u8BF7\u5DF2\u63D0\u4EA4\uFF0C\u7B49\u5F85\u5BA1\u6838 \u2728 \u90AE\u4EF6\u5DF2\u5BC4\u51FA"),!0):(ht(le&&le.error==="too_many"?"\u7533\u8BF7\u592A\u9891\u7E41\u5566\uFF0C\u660E\u5929\u518D\u8BD5 \u{1F319}":le&&le.error==="bad_contact"?"\u8054\u7CFB\u65B9\u5F0F\u683C\u5F0F\u4E0D\u592A\u5BF9\u54E6":"\u63D0\u4EA4\u5931\u8D25\uFF0C\u518D\u8BD5\u4E00\u6B21\u5427 \u2601\uFE0F"),!1)}),Se(),Ae();async function Se(){let J=await xn.get(nr+"/config");if(Ht&&J&&J.needPassword&&!sessionStorage.getItem("ct_view_"+Ht)){En.showPwdGate(async Te=>{let Ve=await xn.post(nr+"/verify",{password:Te});return Ve&&Ve.ok?(sessionStorage.setItem("ct_view_"+Ht,"1"),location.reload(),!0):!1}),window.__bootStage="pwd-gate",It("#bootLoader").classList.add("hide");return}let le=J&&J.title||J&&J.name||Qs;$n=le,za=J&&J.owner||null;let Pe=We.isFestive?Ga(le):le;if(document.title=Pe,It("#treeTitle").textContent=Pe,We.isFestive){let Te=It("#treeSub");Te&&(Te.textContent=ot.festive.sub)}J&&J.enabled===!1&&(document.body.classList.add("activity-off"),It("#activityOff").style.display=""),Ht&&J&&J.onlyHangUrl&&(Ha=J.onlyHangUrl,It("#onlyHangLink").href=Ha,It("#onlyHangBar").style.display="")}async function Ae(){let J=await xn.get(nr+"/blessings");J&&J.items?(K=J.items,$h=K.length,re=K.some(le=>le.hidden),w.setBlessings(K.filter(le=>!le.hidden||re))):It("#treeSub").textContent=We.isFestive?ot.festive.sub:ot.tree.failSub,K.length===0&&(We.isFestive||(It("#treeSub").textContent=ot.tree.emptySub))}Ht||xn.visit();let te=new ha,B=new se,V=null,F=null,q=0,Z=!1;function ne(J,le){return B.set(J/innerWidth*2-1,-(le/innerHeight)*2+1),te.setFromCamera(B,h),w.raycast(te)}function ge(J,le){B.set(J/innerWidth*2-1,-(le/innerHeight)*2+1),te.setFromCamera(B,h);let Pe=te.intersectObjects(U,!1);return!Pe.length||Pe[0].object===P?null:Pe[0].object.userData.island||null}i.domElement.addEventListener("pointerdown",J=>{V={x:J.clientX,y:J.clientY,t:performance.now()}}),i.domElement.addEventListener("pointerup",J=>{if(!V)return;let le=J.clientX-V.x,Pe=J.clientY-V.y,Te=performance.now()-V.t;if(V=null,Math.hypot(le,Pe)>9||Te>700)return;let Ve=ge(J.clientX,J.clientY);if(Ve){En.showIslandTip(null),ht(`\u6B63\u5728\u524D\u5F80\u300C${Ve.title}\u300D\u2026`,1200),location.href="/t/"+Ve.slug;return}let H=ne(J.clientX,J.clientY);H?(ie(H),Ha?ht((We.isFestive?ot.festive:ot.tree).onlyHangToast):vp(H.item,{isAdmin:re,wall:!!H.wall})):(It("#detailModal").classList.remove("show"),D())}),i.domElement.addEventListener("pointermove",J=>{Z=!0,A.x=J.clientX,A.y=J.clientY}),i.domElement.addEventListener("pointerleave",()=>En.showIslandTip(null)),It("#detailClose").addEventListener("click",()=>D()),It("#detailModal").addEventListener("click",J=>{J.target===It("#detailModal")&&(It("#detailModal").classList.remove("show"),D())});function X(J){let le=w.cards.find(Pe=>Pe.item===J);le&&ie(le)}Xh=X;function ie(J){let le=new L;J.pivot.getWorldPosition(le);let Pe=h.position.clone(),Te=m.target.clone(),Ve=new L().subVectors(h.position,le).normalize(),H=1.45,fe=le.clone(),Y=le.clone().addScaledVector(Ve,H);Y.y=Math.max(le.y+.1,Math.min(Y.y,le.y+.9)),(!F||!F.prevP)&&(F={prevP:Pe,prevT:Te}),F.returning=!1,ue(Y,fe,.9)}function D(){if(!F||!F.prevP)return;let J=F.prevP.clone(),le=F.prevT.clone();ue(J,le,.9),F.returning=!0}function ue(J,le,Pe){F=F||{},F.tween={t:0,dur:Pe,fromP:h.position.clone(),toP:J.clone(),fromT:m.target.clone(),toT:le.clone()},m.enabled=!1}let ce=tr.has("shot"),ye=!1;try{ye=sessionStorage.getItem("ct_skip_intro")==="1",ye&&sessionStorage.removeItem("ct_skip_intro")}catch{ye=!1}let _e={t:0,dur:ce||ye?0:2.4,fromP:h.position.clone()};if(ce){let J=parseFloat(tr.get("az")||"35"),le=parseFloat(tr.get("el")||"16"),Pe=parseFloat(tr.get("dist")||"8.4"),Te=Nn.degToRad(90-le),Ve=Nn.degToRad(J);h.position.setFromSphericalCoords(Pe,Te,Ve).add(f),h.lookAt(f),m.enabled=!0}else ye&&(h.position.copy(d),h.lookAt(f),m.target.copy(f),m.enabled=!0);let ke=new Hs,Ee=new L,I=new L,A={x:-999,y:-999},$=J=>J<.5?4*J*J*J:1-Math.pow(-2*J+2,3)/2,oe=J=>1-Math.pow(1-J,3),pe=0,ae=0,De=0,Me=0,Re=0,$e=0,me=S.star&&S.star.halo&&S.star.halo.material?S.star.halo.material:null,Le=me&&typeof me.opacity=="number"?me.opacity:.8;function ze(J){if(ce&&pe>=4)return;requestAnimationFrame(ze);let le=J||performance.now();if(le-ae<15.5)return;ae=le;let Pe=Math.min(ke.getDelta(),.1),Te=ke.elapsedTime;if(!ce&&!l&&Pe<.05&&(De+=Pe,Me++,De>1.2)){let fe=De/Me*1e3;fe>21?k(r-.15):$e<5.5&&fe<18&&k(r+.1),De=0,Me=0}e.shadows&&Re++%2===0&&(i.shadowMap.needsUpdate=!0),ka(S.lights&&S.lights.mat,Te),ka(C.snow,Te),ka(C.stars&&(C.stars.material||C.stars),Te),ka(C.sparkles&&(C.sparkles.material||C.sparkles),Te),C.fireworks&&typeof C.fireworks.update=="function"&&C.fireworks.update(Te,Pe),S.star&&S.star.star&&(We.isFestive?S.star.star.rotation.y=Math.atan2(6.1,8.38)+Math.sin(Te*.55)*.08:S.star.star.rotation.y+=Pe*.6,me&&(me.opacity=Math.max(0,Math.min(1,Le+Math.sin(Te*1.8)*.14)))),w.update(Te,Pe);for(let fe=0;fe<T.length;fe++){let Y=T[fe];Y&&Y.material&&(Y.position.y=2.7+Math.sin(Te*1.6+fe)*.12,Y.material.opacity=.55+Math.sin(Te*2.1+fe*1.3)*.25)}if(_e.t<_e.dur){_e.t+=Pe;let fe=oe(Math.min(1,_e.t/_e.dur));Ee.lerpVectors(_e.fromP,d,fe),h.position.copy(Ee),h.lookAt(f),_e.t>=_e.dur&&(m.enabled=!0,m.target.copy(f))}else if(F&&F.tween){let fe=F.tween;fe.t+=Pe;let Y=$(Math.min(1,fe.t/fe.dur));h.position.lerpVectors(fe.fromP,fe.toP,Y),m.target.lerpVectors(fe.fromT,fe.toT,Y),fe.t>=fe.dur&&(F.tween=null,m.enabled=!0,F.returning&&(F=null))}else m.update();if(q-=Pe,m.enabled&&Z&&q<=0){q=.1,Z=!1;let fe=ne(A.x,A.y);w.setHover(fe);let Y=fe?null:ge(A.x,A.y);En.showIslandTip(Y,A.x,A.y),i.domElement.style.cursor=fe||Y?"pointer":""}let Ve=performance.now();O?O.render():i.render(c,h);let H=performance.now()-Ve;if($e=$e?$e*.9+H*.1:H,pe++,ce&&pe===4){try{let Y=i.getContext();console.log("[DBG] drawingBuffer:",Y.drawingBufferWidth,"x",Y.drawingBufferHeight);let he=document.createElement("canvas");he.width=32,he.height=32;let be=he.getContext("2d");be.drawImage(i.domElement,0,0,32,32);let we=[...be.getImageData(16,16,1,1).data],qe=[...be.getImageData(8,24,1,1).data];console.log("[DBG] centerPixel:",we.join(",")," lowerPixel:",qe.join(","))}catch(Y){console.log("[DBG] probe fail:",Y.message)}let fe=new L;console.log("[DBG] theme:",We.mode,"quality:",JSON.stringify(window.__NY_QUALITY)),console.log("[DBG] render:",JSON.stringify(i.info.render)),console.log("[DBG] cam:",h.position.toArray().map(Y=>Y.toFixed(2)).join(","),"target:",m.target.toArray().map(Y=>Y.toFixed(2)).join(",")),console.log("[DBG] sceneChildren:",c.children.length,"cards:",w.cards.length,"treePos:",S.group?S.group.position.toArray().join(","):"none"),S.group&&S.group.traverse(Y=>{Y.isMesh&&(Y.getWorldPosition(fe),console.log("[DBG] mesh:",Y.type,"worldY:",fe.y.toFixed(2),"visible:",Y.visible))})}}if(ze(),addEventListener("resize",()=>{h.aspect=innerWidth/innerHeight,h.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight),ee()}),window.__bootStage="app-ready",En.hideLoader(),Ht){let J=document.getElementById("btnHome");J&&(J.style.display="")}window.__bootStage="done"}function Dx(){try{let n=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(n.getContext("webgl2")||n.getContext("webgl")))}catch{return!1}}});export default Ux();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
