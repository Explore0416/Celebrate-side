var om=Object.create;var nl=Object.defineProperty;var am=Object.getOwnPropertyDescriptor;var lm=Object.getOwnPropertyNames;var cm=Object.getPrototypeOf,hm=Object.prototype.hasOwnProperty;var um=(n,e,t)=>e in n?nl(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var It=(n,e)=>()=>(n&&(e=n(n=0)),e);var vu=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var dm=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of lm(e))!hm.call(n,s)&&s!==t&&nl(n,s,{get:()=>e[s],enumerable:!(i=am(e,s))||i.enumerable});return n};var fm=(n,e,t)=>(t=n!=null?om(cm(n)):{},dm(e||!n||!n.__esModule?nl(t,"default",{value:n,enumerable:!0}):t,n));var il=(n,e,t)=>um(n,typeof e!="symbol"?e+"":e,t);function $n(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function Dt(n,e,t){return Math.max(e,Math.min(t,n))}function Mh(n,e){return(n%e+e)%e}function Zm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function $m(n,e,t){return n!==e?(t-n)/(e-n):0}function Tr(n,e,t){return(1-t)*n+t*e}function Km(n,e,t,i){return Tr(n,e,1-Math.exp(-t*i))}function Jm(n,e=1){return e-Math.abs(Mh(n,e*2)-e)}function jm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function e0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function t0(n,e){return n+Math.random()*(e-n)}function n0(n){return n*(.5-Math.random())}function i0(n){n!==void 0&&(Au=n);let e=Au+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function s0(n){return n*Er}function r0(n){return n*Ir}function o0(n){return(n&n-1)===0&&n!==0}function a0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function l0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function c0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function $d(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h0(){let n=$o("canvas");return n.style.display="block",n}function Sr(n){n in Ru||(Ru[n]=!0,console.warn(n))}function u0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function d0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function f0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function al(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?bc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function cl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Yi.fromArray(n,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),h=i.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Sl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function T0(n,e,t,i,s,r,o,a){let l;if(e.side===Vt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===mn,a),l===null)return null;To.copy(a),To.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(To);return c<t.near||c>t.far?null:{distance:c,point:To.clone(),object:n}}function wo(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,xo),n.getVertexPosition(l,So),n.getVertexPosition(c,bo);let h=T0(n,e,t,i,xo,So,bo,Xu);if(h){let u=new P;Li.getBarycoord(Xu,xo,So,bo,u),s&&(h.uv=Li.getInterpolatedAttribute(s,a,l,c,u,new ne)),r&&(h.uv1=Li.getInterpolatedAttribute(r,a,l,c,u,new ne)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};Li.getNormal(xo,So,bo,d.normal),h.face=d,h.barycoord=u}return h}function Gs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qt(n){let e={};for(let t=0;t<n.length;t++){let i=Gs(n[t]);for(let s in i)e[s]=i[s]}return e}function w0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}function jd(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function I0(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function dv(n,e,t,i,s,r,o){let a=new ke(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function _(b){let M=!1,v=g(b);v===null?p(a,l):v&&v.isColor&&(p(v,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===ba)?(h===void 0&&(h=new we(new qt(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:Gs(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ki.copy(M.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(Ki)),h.material.toneMapped=tt.getTransfer(v.colorSpace)!==lt,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new we(new bn(2,2),new pt({name:"BackgroundMaterial",uniforms:Gs(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=tt.getTransfer(v.colorSpace)!==lt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(Ro,Jd(n)),i.buffers.color.setClear(Ro.r,Ro.g,Ro.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:m}}function fv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(x,A,I,D,N){let H=!1,z=u(D,I,A);r!==z&&(r=z,c(r.object)),H=f(x,D,I,N),H&&g(x,D,I,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(x,A,I,D),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function u(x,A,I){let D=I.wireframe===!0,N=i[x.id];N===void 0&&(N={},i[x.id]=N);let H=N[A.id];H===void 0&&(H={},N[A.id]=H);let z=H[D];return z===void 0&&(z=d(l()),H[D]=z),z}function d(x){let A=[],I=[],D=[];for(let N=0;N<t;N++)A[N]=0,I[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:D,object:x,attributes:{},index:null}}function f(x,A,I,D){let N=r.attributes,H=A.attributes,z=0,ee=I.getAttributes();for(let k in ee)if(ee[k].location>=0){let re=N[k],he=H[k];if(he===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(he=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(he=x.instanceColor)),re===void 0||re.attribute!==he||he&&re.data!==he.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function g(x,A,I,D){let N={},H=A.attributes,z=0,ee=I.getAttributes();for(let k in ee)if(ee[k].location>=0){let re=H[k];re===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(re=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(re=x.instanceColor));let he={};he.attribute=re,re&&re.data&&(he.data=re.data),N[k]=he,z++}r.attributes=N,r.attributesNum=z,r.index=D}function _(){let x=r.newAttributes;for(let A=0,I=x.length;A<I;A++)x[A]=0}function m(x){p(x,0)}function p(x,A){let I=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;I[x]=1,D[x]===0&&(n.enableVertexAttribArray(x),D[x]=1),N[x]!==A&&(n.vertexAttribDivisor(x,A),N[x]=A)}function b(){let x=r.newAttributes,A=r.enabledAttributes;for(let I=0,D=A.length;I<D;I++)A[I]!==x[I]&&(n.disableVertexAttribArray(I),A[I]=0)}function M(x,A,I,D,N,H,z){z===!0?n.vertexAttribIPointer(x,A,I,N,H):n.vertexAttribPointer(x,A,I,D,N,H)}function v(x,A,I,D){_();let N=D.attributes,H=I.getAttributes(),z=A.defaultAttributeValues;for(let ee in H){let k=H[ee];if(k.location>=0){let $=N[ee];if($===void 0&&(ee==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),ee==="instanceColor"&&x.instanceColor&&($=x.instanceColor)),$!==void 0){let re=$.normalized,he=$.itemSize,Ee=e.get($);if(Ee===void 0)continue;let Re=Ee.buffer,te=Ee.type,B=Ee.bytesPerElement,G=te===n.INT||te===n.UNSIGNED_INT||$.gpuType===fh;if($.isInterleavedBufferAttribute){let F=$.data,V=F.stride,Z=$.offset;if(F.isInstancedInterleavedBuffer){for(let se=0;se<k.locationSize;se++)p(k.location+se,F.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let se=0;se<k.locationSize;se++)m(k.location+se);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let se=0;se<k.locationSize;se++)M(k.location+se,he/k.locationSize,te,re,V*B,(Z+he/k.locationSize*se)*B,G)}else{if($.isInstancedBufferAttribute){for(let F=0;F<k.locationSize;F++)p(k.location+F,$.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let F=0;F<k.locationSize;F++)m(k.location+F);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let F=0;F<k.locationSize;F++)M(k.location+F,he/k.locationSize,te,re,he*B,he/k.locationSize*F*B,G)}}else if(z!==void 0){let re=z[ee];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(k.location,re);break;case 3:n.vertexAttrib3fv(k.location,re);break;case 4:n.vertexAttrib4fv(k.location,re);break;default:n.vertexAttrib1fv(k.location,re)}}}}b()}function E(){T();for(let x in i){let A=i[x];for(let I in A){let D=A[I];for(let N in D)h(D[N].object),delete D[N];delete A[I]}delete i[x]}}function S(x){if(i[x.id]===void 0)return;let A=i[x.id];for(let I in A){let D=A[I];for(let N in D)h(D[N].object),delete D[N];delete A[I]}delete i[x.id]}function w(x){for(let A in i){let I=i[A];if(I[x.id]===void 0)continue;let D=I[x.id];for(let N in D)h(D[N].object),delete D[N];delete I[x.id]}}function T(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function pv(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==On&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==pi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Yn&&!T)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:E,maxSamples:S}}function gv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Nn,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,M=b*4,v=p.clippingState||null;l.value=v,v=h(g,d,M,f);for(let E=0;E!==M;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function _v(n){let e=new WeakMap;function t(o,a){return a===Cr?o.mapping=ks:a===Yl&&(o.mapping=Hs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cr||a===Yl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ac(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}function vv(n){let e=[],t=[],i=[],s=n,r=n-Ds+1+Zu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ds?l=Zu[o-n+Ds-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let S=0;S<f;S++){let w=S%3*2/3-1,T=S>2?0:-1,y=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];b.set(y,_*g*S),M.set(d,m*g*S);let x=[S,S,S,S,S,S];v.set(x,p*g*S)}let E=new rt;E.setAttribute("position",new it(b,_)),E.setAttribute("uv",new it(M,m)),E.setAttribute("faceIndex",new it(v,p)),e.push(E),s>Ds&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ju(n,e,t){let i=new Xt(n,e,t);return i.texture.mapping=ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Co(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function yv(n,e,t){let i=new Float32Array(es),s=new P(0,1,0);return new pt({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xh(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function ju(){return new pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xh(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Qu(){return new pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function xh(){return`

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
	`}function Mv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Cr||l===Yl,h=l===ks||l===Hs;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Xs(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Xs(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function xv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Sr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Sv(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let M=0,v=b.length;M<v;M+=3){let E=b[M+0],S=b[M+1],w=b[M+2];d.push(E,S,S,w,w,E)}}else if(g!==void 0){let b=g.array;_=g.version;for(let M=0,v=b.length/3-1;M<v;M+=3){let E=M+0,S=M+1,w=M+2;d.push(E,S,S,w,w,E)}}else return;let m=new($d(d)?Qo:jo)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function bv(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*_[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ev(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Tv(n,e,t){let i=new WeakMap,s=new ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let y=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*E*4*u),w=new Jo(S,v,E,u);w.type=Yn,w.needsUpdate=!0;let T=M*4;for(let x=0;x<u;x++){let A=m[x],I=p[x],D=b[x],N=v*E*4*x;for(let H=0;H<A.count;H++){let z=H*T;f===!0&&(s.fromBufferAttribute(A,H),S[N+z+0]=s.x,S[N+z+1]=s.y,S[N+z+2]=s.z,S[N+z+3]=0),g===!0&&(s.fromBufferAttribute(I,H),S[N+z+4]=s.x,S[N+z+5]=s.y,S[N+z+6]=s.z,S[N+z+7]=0),_===!0&&(s.fromBufferAttribute(D,H),S[N+z+8]=s.x,S[N+z+9]=s.y,S[N+z+10]=s.z,S[N+z+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new ne(v,E)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function wv(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function Js(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ta(n,e){let t=nd[e];t===void 0&&(t=new Int32Array(e),nd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Av(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function Iv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;rd.set(i),n.uniformMatrix2fv(this.addr,!1,rd),Ot(t,i)}}function Lv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;sd.set(i),n.uniformMatrix3fv(this.addr,!1,sd),Ot(t,i)}}function Dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;id.set(i),n.uniformMatrix4fv(this.addr,!1,id),Ot(t,i)}}function Uv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function Bv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function Hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function Vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ed.compareFunction=Yd,r=ed):r=Qd,t.setTexture2D(e||r,s)}function Gv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tf,s)}function Wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||nf,s)}function Xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ef,s)}function qv(n){switch(n){case 5126:return Av;case 35664:return Rv;case 35665:return Cv;case 35666:return Pv;case 35674:return Iv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Uv;case 35667:case 35671:return Nv;case 35668:case 35672:return Fv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return kv;case 36295:return Hv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}function Yv(n,e){n.uniform1fv(this.addr,e)}function Zv(n,e){let t=Js(e,this.size,2);n.uniform2fv(this.addr,t)}function $v(n,e){let t=Js(e,this.size,3);n.uniform3fv(this.addr,t)}function Kv(n,e){let t=Js(e,this.size,4);n.uniform4fv(this.addr,t)}function Jv(n,e){let t=Js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jv(n,e){let t=Js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Qv(n,e){let t=Js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ey(n,e){n.uniform1iv(this.addr,e)}function ty(n,e){n.uniform2iv(this.addr,e)}function ny(n,e){n.uniform3iv(this.addr,e)}function iy(n,e){n.uniform4iv(this.addr,e)}function sy(n,e){n.uniform1uiv(this.addr,e)}function ry(n,e){n.uniform2uiv(this.addr,e)}function oy(n,e){n.uniform3uiv(this.addr,e)}function ay(n,e){n.uniform4uiv(this.addr,e)}function ly(n,e,t){let i=this.cache,s=e.length,r=Ta(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Qd,r[o])}function cy(n,e,t){let i=this.cache,s=e.length,r=Ta(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tf,r[o])}function hy(n,e,t){let i=this.cache,s=e.length,r=Ta(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||nf,r[o])}function uy(n,e,t){let i=this.cache,s=e.length,r=Ta(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ef,r[o])}function dy(n){switch(n){case 5126:return Yv;case 35664:return Zv;case 35665:return $v;case 35666:return Kv;case 35674:return Jv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return ey;case 35667:case 35671:return ty;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return oy;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}function od(n,e){n.seq.push(e),n.map[e.id]=e}function fy(n,e,t){let i=n.name,s=i.length;for(Il.lastIndex=0;;){let r=Il.exec(i),o=Il.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){od(t,c===void 0?new Rc(a,n,e):new Cc(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Pc(a),od(t,u)),t=u}}}function ad(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function gy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function _y(n){tt._getMatrix(ld,tt.workingColorSpace,n);let e=`mat3( ${ld.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Ea:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+gy(n.getShaderSource(e),o)}else return s}function vy(n,e){let t=_y(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yy(n,e){let t;switch(e){case ch:t="Linear";break;case hh:t="Reinhard";break;case uh:t="Cineon";break;case Vr:t="ACESFilmic";break;case Gr:t="AgX";break;case dh:t="Neutral";break;case Fm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function My(){tt.getLuminanceCoefficients(Po);let n=Po.x.toFixed(4),e=Po.y.toFixed(4),t=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function Sy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function by(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function br(n){return n!==""}function hd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ud(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ic(n){return n.replace(Ey,wy)}function wy(n,e){let t=Je[e];if(t===void 0){let i=Ty.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ic(t)}function dd(n){return n.replace(Ay,Ry)}function Ry(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Cy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ud?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Py(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ks:case Hs:e="ENVMAP_TYPE_CUBE";break;case ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Iy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Hs:e="ENVMAP_MODE_REFRACTION";break}return e}function Ly(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nd:e="ENVMAP_BLENDING_MULTIPLY";break;case Um:e="ENVMAP_BLENDING_MIX";break;case Nm:e="ENVMAP_BLENDING_ADD";break}return e}function Dy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Uy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Cy(t),c=Py(t),h=Iy(t),u=Ly(t),d=Dy(t),f=xy(t),g=Sy(r),_=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(br).join(`
`),p.length>0&&(p+=`
`)):(m=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ui?yy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,vy("linearToOutputTexel",t.outputColorSpace),My(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),o=Ic(o),o=hd(o,t),o=ud(o,t),a=Ic(a),a=hd(a,t),a=ud(a,t),o=dd(o),a=dd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+m+o,v=b+p+a,E=ad(s,s.VERTEX_SHADER,M),S=ad(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(A){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(E).trim(),N=s.getShaderInfoLog(S).trim(),H=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,S);else{let ee=cd(s,E,"vertex"),k=cd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+ee+`
`+k)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||N==="")&&(z=!1);z&&(A.diagnostics={runnable:H,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(E),s.deleteShader(S),T=new Os(s,_),y=by(s,_)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,py)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=my++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=S,this}function Fy(n,e,t,i,s,r,o){let a=new Lr,l=new Lc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,x,A,I,D){let N=I.fog,H=D.geometry,z=y.isMeshStandardMaterial?I.environment:null,ee=(y.isMeshStandardMaterial?t:e).get(y.envMap||z),k=ee&&ee.mapping===ba?ee.image.height:null,$=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let re=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,he=re!==void 0?re.length:0,Ee=0;H.morphAttributes.position!==void 0&&(Ee=1),H.morphAttributes.normal!==void 0&&(Ee=2),H.morphAttributes.color!==void 0&&(Ee=3);let Re,te,B,G;if($){let ht=qn[$];Re=ht.vertexShader,te=ht.fragmentShader}else Re=y.vertexShader,te=y.fragmentShader,l.update(y),B=l.getVertexShaderID(y),G=l.getFragmentShaderID(y);let F=n.getRenderTarget(),V=n.state.buffers.depth.getReversed(),Z=D.isInstancedMesh===!0,se=D.isBatchedMesh===!0,_e=!!y.map,q=!!y.matcap,oe=!!ee,U=!!y.aoMap,ce=!!y.lightMap,ue=!!y.bumpMap,xe=!!y.normalMap,ve=!!y.displacementMap,Ue=!!y.emissiveMap,Ae=!!y.metalnessMap,L=!!y.roughnessMap,R=y.anisotropy>0,Y=y.clearcoat>0,le=y.dispersion>0,fe=y.iridescence>0,ae=y.sheen>0,De=y.transmission>0,Se=R&&!!y.anisotropyMap,Ce=Y&&!!y.clearcoatMap,Qe=Y&&!!y.clearcoatNormalMap,pe=Y&&!!y.clearcoatRoughnessMap,Ie=fe&&!!y.iridescenceMap,He=fe&&!!y.iridescenceThicknessMap,Xe=ae&&!!y.sheenColorMap,Le=ae&&!!y.sheenRoughnessMap,ie=!!y.specularMap,ye=!!y.specularColorMap,Ne=!!y.specularIntensityMap,O=De&&!!y.transmissionMap,me=De&&!!y.thicknessMap,j=!!y.gradientMap,Q=!!y.alphaMap,de=y.alphaTest>0,Te=!!y.alphaHash,Ye=!!y.extensions,xt=Ui;y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(xt=n.toneMapping);let Ht={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:Re,fragmentShader:te,defines:y.defines,customVertexShaderID:B,customFragmentShaderID:G,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:se,batchingColor:se&&D._colorsTexture!==null,instancing:Z,instancingColor:Z&&D.instanceColor!==null,instancingMorph:Z&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:F===null?n.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ks,alphaToCoverage:!!y.alphaToCoverage,map:_e,matcap:q,envMap:oe,envMapMode:oe&&ee.mapping,envMapCubeUVHeight:k,aoMap:U,lightMap:ce,bumpMap:ue,normalMap:xe,displacementMap:d&&ve,emissiveMap:Ue,normalMapObjectSpace:xe&&y.normalMapType===Hm,normalMapTangentSpace:xe&&y.normalMapType===qd,metalnessMap:Ae,roughnessMap:L,anisotropy:R,anisotropyMap:Se,clearcoat:Y,clearcoatMap:Ce,clearcoatNormalMap:Qe,clearcoatRoughnessMap:pe,dispersion:le,iridescence:fe,iridescenceMap:Ie,iridescenceThicknessMap:He,sheen:ae,sheenColorMap:Xe,sheenRoughnessMap:Le,specularMap:ie,specularColorMap:ye,specularIntensityMap:Ne,transmission:De,transmissionMap:O,thicknessMap:me,gradientMap:j,opaque:y.transparent===!1&&y.blending===Di&&y.alphaToCoverage===!1,alphaMap:Q,alphaTest:de,alphaHash:Te,combine:y.combine,mapUv:_e&&_(y.map.channel),aoMapUv:U&&_(y.aoMap.channel),lightMapUv:ce&&_(y.lightMap.channel),bumpMapUv:ue&&_(y.bumpMap.channel),normalMapUv:xe&&_(y.normalMap.channel),displacementMapUv:ve&&_(y.displacementMap.channel),emissiveMapUv:Ue&&_(y.emissiveMap.channel),metalnessMapUv:Ae&&_(y.metalnessMap.channel),roughnessMapUv:L&&_(y.roughnessMap.channel),anisotropyMapUv:Se&&_(y.anisotropyMap.channel),clearcoatMapUv:Ce&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:He&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Le&&_(y.sheenRoughnessMap.channel),specularMapUv:ie&&_(y.specularMap.channel),specularColorMapUv:ye&&_(y.specularColorMap.channel),specularIntensityMapUv:Ne&&_(y.specularIntensityMap.channel),transmissionMapUv:O&&_(y.transmissionMap.channel),thicknessMapUv:me&&_(y.thicknessMap.channel),alphaMapUv:Q&&_(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(xe||R),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(_e||Q),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:V,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ee,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:_e&&y.map.isVideoTexture===!0&&tt.getTransfer(y.map.colorSpace)===lt,decodeVideoTextureEmissive:Ue&&y.emissiveMap.isVideoTexture===!0&&tt.getTransfer(y.emissiveMap.colorSpace)===lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===Vt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ye&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&y.extensions.multiDraw===!0||se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function p(y){let x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)x.push(A),x.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(b(x,y),M(x,y),x.push(n.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function b(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function M(y,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let x=g[y.type],A;if(x){let I=qn[x];A=ki.clone(I.uniforms)}else A=y.uniforms;return A}function E(y,x){let A;for(let I=0,D=h.length;I<D;I++){let N=h[I];if(N.cacheKey===x){A=N,++A.usedTimes;break}}return A===void 0&&(A=new Uy(n,x,y,r),h.push(A)),A}function S(y){if(--y.usedTimes===0){let x=h.indexOf(y);h[x]=h[h.length-1],h.pop(),y.destroy()}}function w(y){l.remove(y)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:T}}function Oy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function By(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function pd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function md(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||By),i.length>1&&i.sort(d||pd),s.length>1&&s.sort(d||pd)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ky(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new md,n.set(i,[o])):s>=r.length?(o=new md,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Hy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ke};break;case"SpotLight":t={position:new P,direction:new P,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function zy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Gy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Wy(n){let e=new Hy,t=zy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new je,o=new je;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,M=0,v=0,E=0,S=0,w=0;c.sort(Gy);for(let y=0,x=c.length;y<x;y++){let A=c[y],I=A.color,D=A.intensity,N=A.distance,H=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*D,u+=I.g*D,d+=I.b*D;else if(A.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(A.sh.coefficients[z],D);w++}else if(A.isDirectionalLight){let z=e.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let ee=A.shadow,k=t.get(A);k.shadowIntensity=ee.intensity,k.shadowBias=ee.bias,k.shadowNormalBias=ee.normalBias,k.shadowRadius=ee.radius,k.shadowMapSize=ee.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=A.shadow.matrix,b++}i.directional[f]=z,f++}else if(A.isSpotLight){let z=e.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(I).multiplyScalar(D),z.distance=N,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,i.spot[_]=z;let ee=A.shadow;if(A.map&&(i.spotLightMap[E]=A.map,E++,ee.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[_]=ee.matrix,A.castShadow){let k=t.get(A);k.shadowIntensity=ee.intensity,k.shadowBias=ee.bias,k.shadowNormalBias=ee.normalBias,k.shadowRadius=ee.radius,k.shadowMapSize=ee.mapSize,i.spotShadow[_]=k,i.spotShadowMap[_]=H,v++}_++}else if(A.isRectAreaLight){let z=e.get(A);z.color.copy(I).multiplyScalar(D),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=z,m++}else if(A.isPointLight){let z=e.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){let ee=A.shadow,k=t.get(A);k.shadowIntensity=ee.intensity,k.shadowBias=ee.bias,k.shadowNormalBias=ee.normalBias,k.shadowRadius=ee.radius,k.shadowMapSize=ee.mapSize,k.shadowCameraNear=ee.camera.near,k.shadowCameraFar=ee.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=A.shadow.matrix,M++}i.point[g]=z,g++}else if(A.isHemisphereLight){let z=e.get(A);z.skyColor.copy(A.color).multiplyScalar(D),z.groundColor.copy(A.groundColor).multiplyScalar(D),i.hemi[p]=z,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==b||T.numPointShadows!==M||T.numSpotShadows!==v||T.numSpotMaps!==E||T.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=b,T.numPointShadows=M,T.numSpotShadows=v,T.numSpotMaps=E,T.numLightProbes=w,i.version=Vy++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let M=c[p];if(M.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function gd(n){let e=new Wy(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Xy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gd(n),e.set(s,[a])):r>=o.length?(a=new gd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Zy(n,e,t){let i=new Dr,s=new ne,r=new ne,o=new ft,a=new Uc({depthPacking:km}),l=new Nc,c={},h=t.maxTextureSize,u={[mn]:Vt,[Vt]:mn,[sn]:sn},d=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:qy,fragmentShader:Yy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new rt;g.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new we(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ud;let p=this.type;this.render=function(S,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=n.getRenderTarget(),x=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Zn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=p!==ci&&this.type===ci,N=p===ci&&this.type!==ci;for(let H=0,z=S.length;H<z;H++){let ee=S[H],k=ee.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();if(s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y)),k.map===null||D===!0||N===!0){let he=this.type!==ci?{minFilter:pn,magFilter:pn}:{};k.map!==null&&k.map.dispose(),k.map=new Xt(s.x,s.y,he),k.map.texture.name=ee.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let re=k.getViewportCount();for(let he=0;he<re;he++){let Ee=k.getViewport(he);o.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),I.viewport(o),k.updateMatrices(ee,he),i=k.getFrustum(),v(w,T,k.camera,ee,this.type)}k.isPointLightShadow!==!0&&this.type===ci&&b(k,T),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,x,A)};function b(S,w){let T=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Xt(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,T,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,T,f,_,null)}function M(S,w,T,y){let x=null,A=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)x=A;else if(x=T.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let I=x.uuid,D=w.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let H=N[D];H===void 0&&(H=x.clone(),N[D]=H,w.addEventListener("dispose",E)),x=H}if(x.visible=w.visible,x.wireframe=w.wireframe,y===ci?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:u[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let I=n.properties.get(x);I.light=T}return x}function v(S,w,T,y,x){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===ci)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let D=e.update(S),N=S.material;if(Array.isArray(N)){let H=D.groups;for(let z=0,ee=H.length;z<ee;z++){let k=H[z],$=N[k.materialIndex];if($&&$.visible){let re=M(S,$,y,x);S.onBeforeShadow(n,S,w,T,D,re,k),n.renderBufferDirect(T,null,D,re,S,k),S.onAfterShadow(n,S,w,T,D,re,k)}}}else if(N.visible){let H=M(S,N,y,x);S.onBeforeShadow(n,S,w,T,D,H,null),n.renderBufferDirect(T,null,D,H,S,null),S.onAfterShadow(n,S,w,T,D,H,null)}}let I=S.children;for(let D=0,N=I.length;D<N;D++)v(I[D],w,T,y,x)}function E(S){S.target.removeEventListener("dispose",E);for(let T in c){let y=c[T],x=S.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}function Ky(n,e){function t(){let O=!1,me=new ft,j=null,Q=new ft(0,0,0,0);return{setMask:function(de){j!==de&&!O&&(n.colorMask(de,de,de,de),j=de)},setLocked:function(de){O=de},setClear:function(de,Te,Ye,xt,Ht){Ht===!0&&(de*=xt,Te*=xt,Ye*=xt),me.set(de,Te,Ye,xt),Q.equals(me)===!1&&(n.clearColor(de,Te,Ye,xt),Q.copy(me))},reset:function(){O=!1,j=null,Q.set(-1,0,0,0)}}}function i(){let O=!1,me=!1,j=null,Q=null,de=null;return{setReversed:function(Te){if(me!==Te){let Ye=e.get("EXT_clip_control");me?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);let xt=de;de=null,this.setClear(xt)}me=Te},getReversed:function(){return me},setTest:function(Te){Te?F(n.DEPTH_TEST):V(n.DEPTH_TEST)},setMask:function(Te){j!==Te&&!O&&(n.depthMask(Te),j=Te)},setFunc:function(Te){if(me&&(Te=$y[Te]),Q!==Te){switch(Te){case Hl:n.depthFunc(n.NEVER);break;case zl:n.depthFunc(n.ALWAYS);break;case Vl:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case Gl:n.depthFunc(n.EQUAL);break;case Wl:n.depthFunc(n.GEQUAL);break;case Xl:n.depthFunc(n.GREATER);break;case ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=Te}},setLocked:function(Te){O=Te},setClear:function(Te){de!==Te&&(me&&(Te=1-Te),n.clearDepth(Te),de=Te)},reset:function(){O=!1,j=null,Q=null,de=null,me=!1}}}function s(){let O=!1,me=null,j=null,Q=null,de=null,Te=null,Ye=null,xt=null,Ht=null;return{setTest:function(ht){O||(ht?F(n.STENCIL_TEST):V(n.STENCIL_TEST))},setMask:function(ht){me!==ht&&!O&&(n.stencilMask(ht),me=ht)},setFunc:function(ht,Pn,ni){(j!==ht||Q!==Pn||de!==ni)&&(n.stencilFunc(ht,Pn,ni),j=ht,Q=Pn,de=ni)},setOp:function(ht,Pn,ni){(Te!==ht||Ye!==Pn||xt!==ni)&&(n.stencilOp(ht,Pn,ni),Te=ht,Ye=Pn,xt=ni)},setLocked:function(ht){O=ht},setClear:function(ht){Ht!==ht&&(n.clearStencil(ht),Ht=ht)},reset:function(){O=!1,me=null,j=null,Q=null,de=null,Te=null,Ye=null,xt=null,Ht=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,M=null,v=null,E=null,S=null,w=new ke(0,0,0),T=0,y=!1,x=null,A=null,I=null,D=null,N=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=ee>=1):k.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=ee>=2);let $=null,re={},he=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),Re=new ft().fromArray(he),te=new ft().fromArray(Ee);function B(O,me,j,Q){let de=new Uint8Array(4),Te=n.createTexture();n.bindTexture(O,Te),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<j;Ye++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(me+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return Te}let G={};G[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(n.DEPTH_TEST),o.setFunc(Bs),ue(!1),xe(yu),F(n.CULL_FACE),U(Zn);function F(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function V(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Z(O,me){return u[O]!==me?(n.bindFramebuffer(O,me),u[O]=me,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=me),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=me),!0):!1}function se(O,me){let j=f,Q=!1;if(O){j=d.get(me),j===void 0&&(j=[],d.set(me,j));let de=O.textures;if(j.length!==de.length||j[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,Ye=de.length;Te<Ye;Te++)j[Te]=n.COLOR_ATTACHMENT0+Te;j.length=de.length,Q=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,Q=!0);Q&&n.drawBuffers(j)}function _e(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let q={[Qi]:n.FUNC_ADD,[_m]:n.FUNC_SUBTRACT,[vm]:n.FUNC_REVERSE_SUBTRACT};q[ym]=n.MIN,q[Mm]=n.MAX;let oe={[xm]:n.ZERO,[Sm]:n.ONE,[bm]:n.SRC_COLOR,[Bl]:n.SRC_ALPHA,[Cm]:n.SRC_ALPHA_SATURATE,[Am]:n.DST_COLOR,[Tm]:n.DST_ALPHA,[Em]:n.ONE_MINUS_SRC_COLOR,[kl]:n.ONE_MINUS_SRC_ALPHA,[Rm]:n.ONE_MINUS_DST_COLOR,[wm]:n.ONE_MINUS_DST_ALPHA,[Pm]:n.CONSTANT_COLOR,[Im]:n.ONE_MINUS_CONSTANT_COLOR,[Lm]:n.CONSTANT_ALPHA,[Dm]:n.ONE_MINUS_CONSTANT_ALPHA};function U(O,me,j,Q,de,Te,Ye,xt,Ht,ht){if(O===Zn){_===!0&&(V(n.BLEND),_=!1);return}if(_===!1&&(F(n.BLEND),_=!0),O!==gm){if(O!==m||ht!==y){if((p!==Qi||v!==Qi)&&(n.blendEquation(n.FUNC_ADD),p=Qi,v=Qi),ht)switch(O){case Di:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wt:n.blendFunc(n.ONE,n.ONE);break;case Mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Di:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,M=null,E=null,S=null,w.set(0,0,0),T=0,m=O,y=ht}return}de=de||me,Te=Te||j,Ye=Ye||Q,(me!==p||de!==v)&&(n.blendEquationSeparate(q[me],q[de]),p=me,v=de),(j!==b||Q!==M||Te!==E||Ye!==S)&&(n.blendFuncSeparate(oe[j],oe[Q],oe[Te],oe[Ye]),b=j,M=Q,E=Te,S=Ye),(xt.equals(w)===!1||Ht!==T)&&(n.blendColor(xt.r,xt.g,xt.b,Ht),w.copy(xt),T=Ht),m=O,y=!1}function ce(O,me){O.side===sn?V(n.CULL_FACE):F(n.CULL_FACE);let j=O.side===Vt;me&&(j=!j),ue(j),O.blending===Di&&O.transparent===!1?U(Zn):U(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Q=O.stencilWrite;a.setTest(Q),Q&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ue(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?F(n.SAMPLE_ALPHA_TO_COVERAGE):V(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(O){x!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),x=O)}function xe(O){O!==pm?(F(n.CULL_FACE),O!==A&&(O===yu?n.cullFace(n.BACK):O===mm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):V(n.CULL_FACE),A=O}function ve(O){O!==I&&(z&&n.lineWidth(O),I=O)}function Ue(O,me,j){O?(F(n.POLYGON_OFFSET_FILL),(D!==me||N!==j)&&(n.polygonOffset(me,j),D=me,N=j)):V(n.POLYGON_OFFSET_FILL)}function Ae(O){O?F(n.SCISSOR_TEST):V(n.SCISSOR_TEST)}function L(O){O===void 0&&(O=n.TEXTURE0+H-1),$!==O&&(n.activeTexture(O),$=O)}function R(O,me,j){j===void 0&&($===null?j=n.TEXTURE0+H-1:j=$);let Q=re[j];Q===void 0&&(Q={type:void 0,texture:void 0},re[j]=Q),(Q.type!==O||Q.texture!==me)&&($!==j&&(n.activeTexture(j),$=j),n.bindTexture(O,me||G[O]),Q.type=O,Q.texture=me)}function Y(){let O=re[$];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function le(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function He(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Xe(O){Re.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Re.copy(O))}function Le(O){te.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),te.copy(O))}function ie(O,me){let j=c.get(me);j===void 0&&(j=new WeakMap,c.set(me,j));let Q=j.get(O);Q===void 0&&(Q=n.getUniformBlockIndex(me,O.name),j.set(O,Q))}function ye(O,me){let Q=c.get(me).get(O);l.get(me)!==Q&&(n.uniformBlockBinding(me,Q,O.__bindingPointIndex),l.set(me,Q))}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},$=null,re={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,M=null,v=null,E=null,S=null,w=new ke(0,0,0),T=0,y=!1,x=null,A=null,I=null,D=null,N=null,Re.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:V,bindFramebuffer:Z,drawBuffers:se,useProgram:_e,setBlending:U,setMaterial:ce,setFlipSided:ue,setCullFace:xe,setLineWidth:ve,setPolygonOffset:Ue,setScissorTest:Ae,activeTexture:L,bindTexture:R,unbindTexture:Y,compressedTexImage2D:le,compressedTexImage3D:fe,texImage2D:Ie,texImage3D:He,updateUBOMapping:ie,uniformBlockBinding:ye,texStorage2D:Qe,texStorage3D:pe,texSubImage2D:ae,texSubImage3D:De,compressedTexSubImage2D:Se,compressedTexSubImage3D:Ce,scissor:Xe,viewport:Le,reset:Ne}}function _d(n,e,t,i){let s=Jy(i);switch(t){case Hd:return n*e;case Vd:return n*e;case Gd:return n*e*2;case gh:return n*e/s.components*s.byteLength;case _h:return n*e/s.components*s.byteLength;case Wd:return n*e*2/s.components*s.byteLength;case vh:return n*e*2/s.components*s.byteLength;case zd:return n*e*3/s.components*s.byteLength;case On:return n*e*4/s.components*s.byteLength;case yh:return n*e*4/s.components*s.byteLength;case zo:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Go:case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:case jl:return Math.max(n,16)*Math.max(e,8)/4;case $l:case Jl:return Math.max(n,8)*Math.max(e,8)/2;case Ql:case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xo:case gc:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xd:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yc:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jy(n){switch(n){case pi:case Od:return{byteLength:1,components:1};case Pr:case Bd:case _n:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case ts:case fh:case Yn:return{byteLength:4,components:1};case kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function jy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return f?new OffscreenCanvas(L,R):$o("canvas")}function _(L,R,Y){let le=1,fe=Ae(L);if((fe.width>Y||fe.height>Y)&&(le=Y/Math.max(fe.width,fe.height)),le<1)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let ae=Math.floor(le*fe.width),De=Math.floor(le*fe.height);u===void 0&&(u=g(ae,De));let Se=R?g(ae,De):u;return Se.width=ae,Se.height=De,Se.getContext("2d").drawImage(L,0,0,ae,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+ae+"x"+De+")."),Se}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(L,R,Y,le,fe=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ae=R;if(R===n.RED&&(Y===n.FLOAT&&(ae=n.R32F),Y===n.HALF_FLOAT&&(ae=n.R16F),Y===n.UNSIGNED_BYTE&&(ae=n.R8)),R===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.R8UI),Y===n.UNSIGNED_SHORT&&(ae=n.R16UI),Y===n.UNSIGNED_INT&&(ae=n.R32UI),Y===n.BYTE&&(ae=n.R8I),Y===n.SHORT&&(ae=n.R16I),Y===n.INT&&(ae=n.R32I)),R===n.RG&&(Y===n.FLOAT&&(ae=n.RG32F),Y===n.HALF_FLOAT&&(ae=n.RG16F),Y===n.UNSIGNED_BYTE&&(ae=n.RG8)),R===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ae=n.RG16UI),Y===n.UNSIGNED_INT&&(ae=n.RG32UI),Y===n.BYTE&&(ae=n.RG8I),Y===n.SHORT&&(ae=n.RG16I),Y===n.INT&&(ae=n.RG32I)),R===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),Y===n.UNSIGNED_INT&&(ae=n.RGB32UI),Y===n.BYTE&&(ae=n.RGB8I),Y===n.SHORT&&(ae=n.RGB16I),Y===n.INT&&(ae=n.RGB32I)),R===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ae=n.RGBA32UI),Y===n.BYTE&&(ae=n.RGBA8I),Y===n.SHORT&&(ae=n.RGBA16I),Y===n.INT&&(ae=n.RGBA32I)),R===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),R===n.RGBA){let De=fe?Ea:tt.getTransfer(le);Y===n.FLOAT&&(ae=n.RGBA32F),Y===n.HALF_FLOAT&&(ae=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ae=De===lt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function v(L,R){let Y;return L?R===null||R===ts||R===zs?Y=n.DEPTH24_STENCIL8:R===Yn?Y=n.DEPTH32F_STENCIL8:R===Pr&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ts||R===zs?Y=n.DEPTH_COMPONENT24:R===Yn?Y=n.DEPTH_COMPONENT32F:R===Pr&&(Y=n.DEPTH_COMPONENT16),Y}function E(L,R){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==pn&&L.minFilter!==Sn?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function S(L){let R=L.target;R.removeEventListener("dispose",S),T(R),R.isVideoTexture&&h.delete(R)}function w(L){let R=L.target;R.removeEventListener("dispose",w),x(R)}function T(L){let R=i.get(L);if(R.__webglInit===void 0)return;let Y=L.source,le=d.get(Y);if(le){let fe=le[R.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&y(L),Object.keys(le).length===0&&d.delete(Y)}i.remove(L)}function y(L){let R=i.get(L);n.deleteTexture(R.__webglTexture);let Y=L.source,le=d.get(Y);delete le[R.__cacheKey],o.memory.textures--}function x(L){let R=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(R.__webglFramebuffer[le]))for(let fe=0;fe<R.__webglFramebuffer[le].length;fe++)n.deleteFramebuffer(R.__webglFramebuffer[le][fe]);else n.deleteFramebuffer(R.__webglFramebuffer[le]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[le])}else{if(Array.isArray(R.__webglFramebuffer))for(let le=0;le<R.__webglFramebuffer.length;le++)n.deleteFramebuffer(R.__webglFramebuffer[le]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let le=0;le<R.__webglColorRenderbuffer.length;le++)R.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[le]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Y=L.textures;for(let le=0,fe=Y.length;le<fe;le++){let ae=i.get(Y[le]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),o.memory.textures--),i.remove(Y[le])}i.remove(L)}let A=0;function I(){A=0}function D(){let L=A;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),A+=1,L}function N(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function H(L,R){let Y=i.get(L);if(L.isVideoTexture&&ve(L),L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){let le=L.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(Y,L,R);return}}t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+R)}function z(L,R){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){te(Y,L,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+R)}function ee(L,R){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){te(Y,L,R);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+R)}function k(L,R){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){B(Y,L,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+R)}let $={[qo]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[Zl]:n.MIRRORED_REPEAT},re={[pn]:n.NEAREST,[Om]:n.NEAREST_MIPMAP_NEAREST,[co]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[sl]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},he={[zm]:n.NEVER,[Ym]:n.ALWAYS,[Vm]:n.LESS,[Yd]:n.LEQUAL,[Gm]:n.EQUAL,[qm]:n.GEQUAL,[Wm]:n.GREATER,[Xm]:n.NOTEQUAL};function Ee(L,R){if(R.type===Yn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Sn||R.magFilter===sl||R.magFilter===co||R.magFilter===ui||R.minFilter===Sn||R.minFilter===sl||R.minFilter===co||R.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,$[R.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,$[R.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,$[R.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,re[R.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,re[R.minFilter]),R.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,he[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===pn||R.minFilter!==co&&R.minFilter!==ui||R.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Re(L,R){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",S));let le=R.source,fe=d.get(le);fe===void 0&&(fe={},d.set(le,fe));let ae=N(R);if(ae!==L.__cacheKey){fe[ae]===void 0&&(fe[ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),fe[ae].usedTimes++;let De=fe[L.__cacheKey];De!==void 0&&(fe[L.__cacheKey].usedTimes--,De.usedTimes===0&&y(R)),L.__cacheKey=ae,L.__webglTexture=fe[ae].texture}return Y}function te(L,R,Y){let le=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(le=n.TEXTURE_3D);let fe=Re(L,R),ae=R.source;t.bindTexture(le,L.__webglTexture,n.TEXTURE0+Y);let De=i.get(ae);if(ae.version!==De.__version||fe===!0){t.activeTexture(n.TEXTURE0+Y);let Se=tt.getPrimaries(tt.workingColorSpace),Ce=R.colorSpace===Ii?null:tt.getPrimaries(R.colorSpace),Qe=R.colorSpace===Ii||Se===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let pe=_(R.image,!1,s.maxTextureSize);pe=Ue(R,pe);let Ie=r.convert(R.format,R.colorSpace),He=r.convert(R.type),Xe=M(R.internalFormat,Ie,He,R.colorSpace,R.isVideoTexture);Ee(le,R);let Le,ie=R.mipmaps,ye=R.isVideoTexture!==!0,Ne=De.__version===void 0||fe===!0,O=ae.dataReady,me=E(R,pe);if(R.isDepthTexture)Xe=v(R.format===Vs,R.type),Ne&&(ye?t.texStorage2D(n.TEXTURE_2D,1,Xe,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Xe,pe.width,pe.height,0,Ie,He,null));else if(R.isDataTexture)if(ie.length>0){ye&&Ne&&t.texStorage2D(n.TEXTURE_2D,me,Xe,ie[0].width,ie[0].height);for(let j=0,Q=ie.length;j<Q;j++)Le=ie[j],ye?O&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Le.width,Le.height,Ie,He,Le.data):t.texImage2D(n.TEXTURE_2D,j,Xe,Le.width,Le.height,0,Ie,He,Le.data);R.generateMipmaps=!1}else ye?(Ne&&t.texStorage2D(n.TEXTURE_2D,me,Xe,pe.width,pe.height),O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Ie,He,pe.data)):t.texImage2D(n.TEXTURE_2D,0,Xe,pe.width,pe.height,0,Ie,He,pe.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ye&&Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Xe,ie[0].width,ie[0].height,pe.depth);for(let j=0,Q=ie.length;j<Q;j++)if(Le=ie[j],R.format!==On)if(Ie!==null)if(ye){if(O)if(R.layerUpdates.size>0){let de=_d(Le.width,Le.height,R.format,R.type);for(let Te of R.layerUpdates){let Ye=Le.data.subarray(Te*de/Le.data.BYTES_PER_ELEMENT,(Te+1)*de/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,Te,Le.width,Le.height,1,Ie,Ye)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Le.width,Le.height,pe.depth,Ie,Le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Xe,Le.width,Le.height,pe.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Le.width,Le.height,pe.depth,Ie,He,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,Xe,Le.width,Le.height,pe.depth,0,Ie,He,Le.data)}else{ye&&Ne&&t.texStorage2D(n.TEXTURE_2D,me,Xe,ie[0].width,ie[0].height);for(let j=0,Q=ie.length;j<Q;j++)Le=ie[j],R.format!==On?Ie!==null?ye?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,Le.width,Le.height,Ie,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,j,Xe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?O&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Le.width,Le.height,Ie,He,Le.data):t.texImage2D(n.TEXTURE_2D,j,Xe,Le.width,Le.height,0,Ie,He,Le.data)}else if(R.isDataArrayTexture)if(ye){if(Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Xe,pe.width,pe.height,pe.depth),O)if(R.layerUpdates.size>0){let j=_d(pe.width,pe.height,R.format,R.type);for(let Q of R.layerUpdates){let de=pe.data.subarray(Q*j/pe.data.BYTES_PER_ELEMENT,(Q+1)*j/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,pe.width,pe.height,1,Ie,He,de)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ie,He,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Xe,pe.width,pe.height,pe.depth,0,Ie,He,pe.data);else if(R.isData3DTexture)ye?(Ne&&t.texStorage3D(n.TEXTURE_3D,me,Xe,pe.width,pe.height,pe.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ie,He,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Xe,pe.width,pe.height,pe.depth,0,Ie,He,pe.data);else if(R.isFramebufferTexture){if(Ne)if(ye)t.texStorage2D(n.TEXTURE_2D,me,Xe,pe.width,pe.height);else{let j=pe.width,Q=pe.height;for(let de=0;de<me;de++)t.texImage2D(n.TEXTURE_2D,de,Xe,j,Q,0,Ie,He,null),j>>=1,Q>>=1}}else if(ie.length>0){if(ye&&Ne){let j=Ae(ie[0]);t.texStorage2D(n.TEXTURE_2D,me,Xe,j.width,j.height)}for(let j=0,Q=ie.length;j<Q;j++)Le=ie[j],ye?O&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Ie,He,Le):t.texImage2D(n.TEXTURE_2D,j,Xe,Ie,He,Le);R.generateMipmaps=!1}else if(ye){if(Ne){let j=Ae(pe);t.texStorage2D(n.TEXTURE_2D,me,Xe,j.width,j.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ie,He,pe)}else t.texImage2D(n.TEXTURE_2D,0,Xe,Ie,He,pe);m(R)&&p(le),De.__version=ae.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function B(L,R,Y){if(R.image.length!==6)return;let le=Re(L,R),fe=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Y);let ae=i.get(fe);if(fe.version!==ae.__version||le===!0){t.activeTexture(n.TEXTURE0+Y);let De=tt.getPrimaries(tt.workingColorSpace),Se=R.colorSpace===Ii?null:tt.getPrimaries(R.colorSpace),Ce=R.colorSpace===Ii||De===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Qe=R.isCompressedTexture||R.image[0].isCompressedTexture,pe=R.image[0]&&R.image[0].isDataTexture,Ie=[];for(let Q=0;Q<6;Q++)!Qe&&!pe?Ie[Q]=_(R.image[Q],!0,s.maxCubemapSize):Ie[Q]=pe?R.image[Q].image:R.image[Q],Ie[Q]=Ue(R,Ie[Q]);let He=Ie[0],Xe=r.convert(R.format,R.colorSpace),Le=r.convert(R.type),ie=M(R.internalFormat,Xe,Le,R.colorSpace),ye=R.isVideoTexture!==!0,Ne=ae.__version===void 0||le===!0,O=fe.dataReady,me=E(R,He);Ee(n.TEXTURE_CUBE_MAP,R);let j;if(Qe){ye&&Ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,ie,He.width,He.height);for(let Q=0;Q<6;Q++){j=Ie[Q].mipmaps;for(let de=0;de<j.length;de++){let Te=j[de];R.format!==On?Xe!==null?ye?O&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,0,0,Te.width,Te.height,Xe,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,ie,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,0,0,Te.width,Te.height,Xe,Le,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,ie,Te.width,Te.height,0,Xe,Le,Te.data)}}}else{if(j=R.mipmaps,ye&&Ne){j.length>0&&me++;let Q=Ae(Ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,ie,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(pe){ye?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ie[Q].width,Ie[Q].height,Xe,Le,Ie[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ie,Ie[Q].width,Ie[Q].height,0,Xe,Le,Ie[Q].data);for(let de=0;de<j.length;de++){let Ye=j[de].image[Q].image;ye?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,0,0,Ye.width,Ye.height,Xe,Le,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,ie,Ye.width,Ye.height,0,Xe,Le,Ye.data)}}else{ye?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Xe,Le,Ie[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ie,Xe,Le,Ie[Q]);for(let de=0;de<j.length;de++){let Te=j[de];ye?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,0,0,Xe,Le,Te.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,ie,Xe,Le,Te.image[Q])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),ae.__version=fe.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function G(L,R,Y,le,fe,ae){let De=r.convert(Y.format,Y.colorSpace),Se=r.convert(Y.type),Ce=M(Y.internalFormat,De,Se,Y.colorSpace),Qe=i.get(R),pe=i.get(Y);if(pe.__renderTarget=R,!Qe.__hasExternalTextures){let Ie=Math.max(1,R.width>>ae),He=Math.max(1,R.height>>ae);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,ae,Ce,Ie,He,R.depth,0,De,Se,null):t.texImage2D(fe,ae,Ce,Ie,He,0,De,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),xe(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,fe,pe.__webglTexture,0,ue(R)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,fe,pe.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function F(L,R,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,L),R.depthBuffer){let le=R.depthTexture,fe=le&&le.isDepthTexture?le.type:null,ae=v(R.stencilBuffer,fe),De=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=ue(R);xe(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se,ae,R.width,R.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,ae,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ae,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,L)}else{let le=R.textures;for(let fe=0;fe<le.length;fe++){let ae=le[fe],De=r.convert(ae.format,ae.colorSpace),Se=r.convert(ae.type),Ce=M(ae.internalFormat,De,Se,ae.colorSpace),Qe=ue(R);Y&&xe(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,Ce,R.width,R.height):xe(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,Ce,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function V(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=i.get(R.depthTexture);le.__renderTarget=R,(!le.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),H(R.depthTexture,0);let fe=le.__webglTexture,ae=ue(R);if(R.depthTexture.format===Ns)xe(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0);else if(R.depthTexture.format===Vs)xe(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function Z(L){let R=i.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let le=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),le){let fe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,le.removeEventListener("dispose",fe)};le.addEventListener("dispose",fe),R.__depthDisposeCallback=fe}R.__boundDepthTexture=le}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");V(R.__webglFramebuffer,L)}else if(Y){R.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[le]),R.__webglDepthbuffer[le]===void 0)R.__webglDepthbuffer[le]=n.createRenderbuffer(),F(R.__webglDepthbuffer[le],L,!1);else{let fe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=R.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),F(R.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(L,R,Y){let le=i.get(L);R!==void 0&&G(le.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Z(L)}function _e(L){let R=L.texture,Y=i.get(L),le=i.get(R);L.addEventListener("dispose",w);let fe=L.textures,ae=L.isWebGLCubeRenderTarget===!0,De=fe.length>1;if(De||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=R.version,o.memory.textures++),ae){Y.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer[Se]=[];for(let Ce=0;Ce<R.mipmaps.length;Ce++)Y.__webglFramebuffer[Se][Ce]=n.createFramebuffer()}else Y.__webglFramebuffer[Se]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Se=0;Se<R.mipmaps.length;Se++)Y.__webglFramebuffer[Se]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(De)for(let Se=0,Ce=fe.length;Se<Ce;Se++){let Qe=i.get(fe[Se]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&xe(L)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Se=0;Se<fe.length;Se++){let Ce=fe[Se];Y.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Se]);let Qe=r.convert(Ce.format,Ce.colorSpace),pe=r.convert(Ce.type),Ie=M(Ce.internalFormat,Qe,pe,Ce.colorSpace,L.isXRRenderTarget===!0),He=ue(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Ie,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),F(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Ee(n.TEXTURE_CUBE_MAP,R);for(let Se=0;Se<6;Se++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ce=0;Ce<R.mipmaps.length;Ce++)G(Y.__webglFramebuffer[Se][Ce],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ce);else G(Y.__webglFramebuffer[Se],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);m(R)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Se=0,Ce=fe.length;Se<Ce;Se++){let Qe=fe[Se],pe=i.get(Qe);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),Ee(n.TEXTURE_2D,Qe),G(Y.__webglFramebuffer,L,Qe,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,0),m(Qe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Se=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Se=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,le.__webglTexture),Ee(Se,R),R.mipmaps&&R.mipmaps.length>0)for(let Ce=0;Ce<R.mipmaps.length;Ce++)G(Y.__webglFramebuffer[Ce],L,R,n.COLOR_ATTACHMENT0,Se,Ce);else G(Y.__webglFramebuffer,L,R,n.COLOR_ATTACHMENT0,Se,0);m(R)&&p(Se),t.unbindTexture()}L.depthBuffer&&Z(L)}function q(L){let R=L.textures;for(let Y=0,le=R.length;Y<le;Y++){let fe=R[Y];if(m(fe)){let ae=b(L),De=i.get(fe).__webglTexture;t.bindTexture(ae,De),p(ae),t.unbindTexture()}}}let oe=[],U=[];function ce(L){if(L.samples>0){if(xe(L)===!1){let R=L.textures,Y=L.width,le=L.height,fe=n.COLOR_BUFFER_BIT,ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(L),Se=R.length>1;if(Se)for(let Ce=0;Ce<R.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ce=0;Ce<R.length;Ce++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),Se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);let Qe=i.get(R[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,Y,le,0,0,Y,le,fe,n.NEAREST),l===!0&&(oe.length=0,U.length=0,oe.push(n.COLOR_ATTACHMENT0+Ce),L.depthBuffer&&L.resolveDepthBuffer===!1&&(oe.push(ae),U.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let Ce=0;Ce<R.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);let Qe=i.get(R[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let R=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function ue(L){return Math.min(s.maxSamples,L.samples)}function xe(L){let R=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ve(L){let R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function Ue(L,R){let Y=L.colorSpace,le=L.format,fe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Ks&&Y!==Ii&&(tt.getTransfer(Y)===lt?(le!==On||fe!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),R}function Ae(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=H,this.setTexture2DArray=z,this.setTexture3D=ee,this.setTextureCube=k,this.rebindTextures=se,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=G,this.useMultisampledRTT=xe}function Qy(n,e){function t(i,s=Ii){let r,o=tt.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Od)return n.BYTE;if(i===Bd)return n.SHORT;if(i===Pr)return n.UNSIGNED_SHORT;if(i===fh)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===_n)return n.HALF_FLOAT;if(i===Hd)return n.ALPHA;if(i===zd)return n.RGB;if(i===On)return n.RGBA;if(i===Vd)return n.LUMINANCE;if(i===Gd)return n.LUMINANCE_ALPHA;if(i===Ns)return n.DEPTH_COMPONENT;if(i===Vs)return n.DEPTH_STENCIL;if(i===gh)return n.RED;if(i===_h)return n.RED_INTEGER;if(i===Wd)return n.RG;if(i===vh)return n.RG_INTEGER;if(i===yh)return n.RGBA_INTEGER;if(i===zo||i===Vo||i===Go||i===Wo)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Kl||i===Jl||i===jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===ec||i===tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ql||i===ec)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ic)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ac)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xo||i===gc||i===_c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xo)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xd||i===vc||i===yc||i===Mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function s1(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Jd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Vt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Vt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),M=b.envMap,v=b.envMapRotation;M&&(m.envMap.value=M,Ji.copy(v),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),m.envMapRotation.value.setFromMatrix4(i1.makeRotationFromEuler(Ji)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function r1(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let v=M.program;i.uniformBlockBinding(b,v)}function c(b,M){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));let E=M.program;i.updateUBOMapping(b,E);let S=e.render.frame;r[b.id]!==S&&(d(b),r[b.id]=S)}function h(b){let M=u();b.__bindingPointIndex=M;let v=n.createBuffer(),E=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let M=s[b.id],v=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,w=v.length;S<w;S++){let T=Array.isArray(v[S])?v[S]:[v[S]];for(let y=0,x=T.length;y<x;y++){let A=T[y];if(f(A,S,y,E)===!0){let I=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],N=0;for(let H=0;H<D.length;H++){let z=D[H],ee=_(z);typeof z=="number"||typeof z=="boolean"?(A.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,I+N,A.__data)):z.isMatrix3?(A.__data[0]=z.elements[0],A.__data[1]=z.elements[1],A.__data[2]=z.elements[2],A.__data[3]=0,A.__data[4]=z.elements[3],A.__data[5]=z.elements[4],A.__data[6]=z.elements[5],A.__data[7]=0,A.__data[8]=z.elements[6],A.__data[9]=z.elements[7],A.__data[10]=z.elements[8],A.__data[11]=0):(z.toArray(A.__data,N),N+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,M,v,E){let S=b.value,w=M+"_"+v;if(E[w]===void 0)return typeof S=="number"||typeof S=="boolean"?E[w]=S:E[w]=S.clone(),!0;{let T=E[w];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return E[w]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function g(b){let M=b.uniforms,v=0,E=16;for(let w=0,T=M.length;w<T;w++){let y=Array.isArray(M[w])?M[w]:[M[w]];for(let x=0,A=y.length;x<A;x++){let I=y[x],D=Array.isArray(I.value)?I.value:[I.value];for(let N=0,H=D.length;N<H;N++){let z=D[N],ee=_(z),k=v%E,$=k%ee.boundary,re=k+$;v+=$,re!==0&&E-re<ee.storage&&(v+=E-re),I.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=ee.storage}}}let S=v%E;return S>0&&(v+=E-S),b.__size=v,b.__cache={},this}function _(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}function Do(n,e,t,i,s,r){Is.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(_r.x=r*Is.x-s*Is.y,_r.y=s*Is.x+r*Is.y):_r.copy(Is),n.copy(e),n.x+=_r.x,n.y+=_r.y,n.applyMatrix4(sf)}function bd(n,e,t,i,s,r,o){let a=Vc.distanceSqToPoint(n);if(a<t){let l=new P;Vc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Sh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}function Ed(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function a1(n,e){let t=1-n;return t*t*e}function l1(n,e){return 2*(1-n)*n*e}function c1(n,e){return n*n*e}function Ar(n,e,t,i){return a1(n,e)+l1(n,t)+c1(n,i)}function h1(n,e){let t=1-n;return t*t*t*e}function u1(n,e){let t=1-n;return 3*t*t*n*e}function d1(n,e){return 3*(1-n)*n*n*e}function f1(n,e){return n*n*n*e}function Rr(n,e,t,i,s){return h1(n,e)+u1(n,t)+d1(n,i)+f1(n,s)}function rf(n,e,t,i,s){let r,o;if(s===P1(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Td(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Td(r,n[r],n[r+1],o);return o&&wa(o,o.next)&&(Br(o),o=o.next),o}function ss(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(wa(t,t.next)||wt(t.prev,t,t.next)===0)){if(Br(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Fr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&E1(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?g1(n,i,s,r):m1(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Br(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=_1(ss(n),e,t),Fr(n,e,t,i,s,r,2)):o===2&&v1(n,e,t,i,s,r):Fr(ss(n),e,t,i,s,r,1);break}}}function m1(n){let e=n.prev,t=n,i=n.next;if(wt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Us(s,a,r,l,o,c,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function g1(n,e,t,i){let s=n.prev,r=n,o=n.next;if(wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=qc(f,g,e,t,i),b=qc(_,m,e,t,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=p&&v&&v.z<=b;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Us(a,h,l,u,c,d,M.x,M.y)&&wt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Us(a,h,l,u,c,d,v.x,v.y)&&wt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Us(a,h,l,u,c,d,M.x,M.y)&&wt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Us(a,h,l,u,c,d,v.x,v.y)&&wt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function _1(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!wa(s,r)&&of(s,i,i.next,r)&&Or(s,r)&&Or(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Br(i),Br(i.next),i=n=r),i=i.next}while(i!==n);return ss(i)}function v1(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&A1(o,a)){let l=af(o,a);o=ss(o,o.next),l=ss(l,l.next),Fr(o,e,t,i,s,r,0),Fr(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function y1(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=rf(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(w1(c));for(s.sort(M1),r=0;r<s.length;r++)t=x1(s[r],t);return t}function M1(n,e){return n.x-e.x}function x1(n,e){let t=S1(n,e);if(!t)return e;let i=af(t,n);return ss(i,i.next),ss(t,t.next)}function S1(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Us(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Or(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&b1(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function b1(n,e){return wt(n.prev,n,e.prev)<0&&wt(e.next,n,n.next)<0}function E1(n,e,t,i){let s=n;do s.z===0&&(s.z=qc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,T1(s)}function T1(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function qc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function w1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Us(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function A1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!R1(n,e)&&(Or(n,e)&&Or(e,n)&&C1(n,e)&&(wt(n.prev,n,e.prev)||wt(n,e.prev,e))||wa(n,e)&&wt(n.prev,n,n.next)>0&&wt(e.prev,e,e.next)>0)}function wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function wa(n,e){return n.x===e.x&&n.y===e.y}function of(n,e,t,i){let s=ko(wt(n,e,t)),r=ko(wt(n,e,i)),o=ko(wt(t,i,n)),a=ko(wt(t,i,e));return!!(s!==r&&o!==a||s===0&&Bo(n,t,e)||r===0&&Bo(n,i,e)||o===0&&Bo(t,n,i)||a===0&&Bo(t,e,i))}function Bo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ko(n){return n>0?1:n<0?-1:0}function R1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&of(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Or(n,e){return wt(n.prev,n,n.next)<0?wt(n,e,n.next)>=0&&wt(n,n.prev,e)>=0:wt(n,e,n.prev)<0||wt(n,n.next,e)<0}function C1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function af(n,e){let t=new Yc(n.i,n.x,n.y),i=new Yc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Td(n,e,t,i){let s=new Yc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Br(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function P1(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function wd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ad(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function L1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function D1(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function Ho(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function U1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Id(){return performance.now()}function Dd(n,e){return n.distance-e.distance}function oh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)oh(r[o],e,t,!0)}}var ah,as,ls,pm,yu,mm,Ud,lh,ci,mn,Vt,sn,Zn,Di,Wt,Mu,xu,gm,Qi,_m,vm,ym,Mm,xm,Sm,bm,Em,Bl,kl,Tm,wm,Am,Rm,Cm,Pm,Im,Lm,Dm,Hl,zl,Vl,Bs,Gl,Wl,Xl,ql,Nd,Um,Nm,Ui,ch,hh,uh,Vr,Fm,Gr,dh,Fd,ks,Hs,Cr,Yl,ba,qo,hi,Zl,pn,Om,co,Sn,sl,ui,pi,Od,Bd,Pr,fh,ts,Yn,_n,ph,mh,zs,kd,Hd,zd,On,Vd,Gd,Ns,Vs,gh,_h,Wd,vh,yh,zo,Vo,Go,Wo,$l,Kl,Jl,jl,Ql,ec,tc,nc,ic,sc,rc,oc,ac,lc,cc,hc,uc,dc,fc,pc,mc,Xo,gc,_c,Xd,vc,yc,Mc,Yo,xc,rl,Su,bu,Eu,Bm,km,qd,Hm,Ii,At,Ks,Ea,lt,ps,Tu,zm,Vm,Gm,Yd,Wm,Xm,qm,Ym,Sc,Zd,wu,di,Zo,mi,Zt,Au,Er,Ir,on,ne,$e,ol,Ru,tt,Cu,Pu,Iu,Lu,Du,ms,bc,p0,Ko,m0,rn,ft,Ec,Xt,Jo,Tc,gn,P,ll,Uu,gi,si,Ln,ho,gs,_s,vs,Ti,wi,qi,dr,uo,fo,Yi,g0,fr,hl,Fi,ri,ul,po,Ai,dl,mo,fl,ns,je,ys,Dn,_0,v0,Ri,go,dn,Nu,Fu,Kn,Lr,y0,Ou,Ms,oi,_o,pr,M0,x0,Bu,ku,Hu,zu,S0,xs,pl,Ct,Un,ai,ml,li,Ss,bs,Vu,gl,_l,vl,yl,Ml,xl,Li,Kd,Ci,vo,ke,$t,b0,_i,en,Lt,yo,it,jo,Qo,We,E0,xn,bl,Es,fn,mr,zt,rt,Gu,Zi,Mo,Wu,xo,So,bo,El,Eo,Xu,To,we,qt,ki,A0,R0,pt,ea,Pi,qu,Yu,Kt,Ts,ws,wc,ta,Ac,Tl,C0,P0,Nn,$i,Ao,Dr,bn,L0,D0,U0,N0,F0,O0,B0,k0,H0,z0,V0,G0,W0,X0,q0,Y0,Z0,$0,K0,J0,j0,Q0,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,_g,vg,yg,Mg,xg,Sg,bg,Eg,Tg,wg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ug,Ng,Fg,Og,Bg,kg,Hg,zg,Vg,Gg,Wg,Xg,qg,Yg,Zg,$g,Kg,Jg,jg,Qg,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,d_,f_,p_,m_,g_,__,v_,y_,M_,x_,S_,b_,E_,T_,w_,A_,R_,C_,P_,I_,L_,D_,U_,N_,F_,O_,B_,k_,H_,z_,V_,G_,W_,X_,q_,Y_,Z_,$_,K_,J_,j_,Q_,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,hv,Je,be,qn,Ro,Ki,uv,Ws,Ds,Zu,es,wl,$u,Al,Rl,Cl,Pl,ji,As,Ku,Xs,na,Qd,ed,ef,tf,nf,td,nd,id,sd,rd,Rc,Cc,Pc,Il,Os,py,my,ld,Po,Ey,Ty,Ay,Ny,Lc,Dc,Vy,Uc,Nc,qy,Yy,$y,Fc,Rt,e1,wr,t1,n1,Oc,Bc,Ji,i1,ia,sa,ra,kc,jt,oa,Bn,Rs,gr,Cs,Ps,Is,_r,sf,Io,vr,Lo,vd,Ll,yd,Jn,Hc,aa,Ls,Md,Uo,xd,o1,yr,Mr,qs,zc,Sd,Vc,No,Fo,jn,kn,En,Ur,Gc,Oo,Dl,Ul,Nl,Yt,la,Wc,ca,Nr,ha,ua,da,fa,Xc,pa,is,vi,bt,Hn,Oi,p1,Ni,Ys,I1,ma,vt,Pt,yi,ga,qe,_a,Zs,Zc,$c,Kc,zn,rs,Jc,jc,Qc,va,os,eh,th,N1,nh,kr,ya,Fl,Rd,Cd,Ma,Pd,xr,Ol,ih,Bi,sh,Hr,$s,bh,F1,Eh,O1,B1,k1,H1,z1,V1,G1,rh,St,uS,Ld,xa,zr,Sa,an=It(()=>{ah="170",as={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ls={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pm=0,yu=1,mm=2,Ud=1,lh=2,ci=3,mn=0,Vt=1,sn=2,Zn=0,Di=1,Wt=2,Mu=3,xu=4,gm=5,Qi=100,_m=101,vm=102,ym=103,Mm=104,xm=200,Sm=201,bm=202,Em=203,Bl=204,kl=205,Tm=206,wm=207,Am=208,Rm=209,Cm=210,Pm=211,Im=212,Lm=213,Dm=214,Hl=0,zl=1,Vl=2,Bs=3,Gl=4,Wl=5,Xl=6,ql=7,Nd=0,Um=1,Nm=2,Ui=0,ch=1,hh=2,uh=3,Vr=4,Fm=5,Gr=6,dh=7,Fd=300,ks=301,Hs=302,Cr=303,Yl=304,ba=306,qo=1e3,hi=1001,Zl=1002,pn=1003,Om=1004,co=1005,Sn=1006,sl=1007,ui=1008,pi=1009,Od=1010,Bd=1011,Pr=1012,fh=1013,ts=1014,Yn=1015,_n=1016,ph=1017,mh=1018,zs=1020,kd=35902,Hd=1021,zd=1022,On=1023,Vd=1024,Gd=1025,Ns=1026,Vs=1027,gh=1028,_h=1029,Wd=1030,vh=1031,yh=1033,zo=33776,Vo=33777,Go=33778,Wo=33779,$l=35840,Kl=35841,Jl=35842,jl=35843,Ql=36196,ec=37492,tc=37496,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,hc=37816,uc=37817,dc=37818,fc=37819,pc=37820,mc=37821,Xo=36492,gc=36494,_c=36495,Xd=36283,vc=36284,yc=36285,Mc=36286,Yo=2300,xc=2301,rl=2302,Su=2400,bu=2401,Eu=2402,Bm=3200,km=3201,qd=0,Hm=1,Ii="",At="srgb",Ks="srgb-linear",Ea="linear",lt="srgb",ps=7680,Tu=519,zm=512,Vm=513,Gm=514,Yd=515,Wm=516,Xm=517,qm=518,Ym=519,Sc=35044,Zd=35048,wu="300 es",di=2e3,Zo=2001,mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Au=1234567,Er=Math.PI/180,Ir=180/Math.PI;on={DEG2RAD:Er,RAD2DEG:Ir,generateUUID:$n,clamp:Dt,euclideanModulo:Mh,mapLinear:Zm,inverseLerp:$m,lerp:Tr,damp:Km,pingpong:Jm,smoothstep:jm,smootherstep:Qm,randInt:e0,randFloat:t0,randFloatSpread:n0,seededRandom:i0,degToRad:s0,radToDeg:r0,isPowerOfTwo:o0,ceilPowerOfTwo:a0,floorPowerOfTwo:l0,setQuaternionFromProperEuler:c0,normalize:ut,denormalize:Fn},ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],M=s[4],v=s[7],E=s[2],S=s[5],w=s[8];return r[0]=o*_+a*b+l*E,r[3]=o*m+a*M+l*S,r[6]=o*p+a*v+l*w,r[1]=c*_+h*b+u*E,r[4]=c*m+h*M+u*S,r[7]=c*p+h*v+u*w,r[2]=d*_+f*b+g*E,r[5]=d*m+f*M+g*S,r[8]=d*p+f*v+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ol.makeScale(e,t)),this}rotate(e){return this.premultiply(ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ol=new $e;Ru={};tt={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===lt&&(n.r=fi(n.r),n.g=fi(n.g),n.b=fi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===lt&&(n.r=Fs(n.r),n.g=Fs(n.g),n.b=Fs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ii?Ea:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};Cu=[.64,.33,.3,.6,.15,.06],Pu=[.2126,.7152,.0722],Iu=[.3127,.329],Lu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[Ks]:{primaries:Cu,whitePoint:Iu,transfer:Ea,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:Pu,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:Cu,whitePoint:Iu,transfer:lt,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:Pu,outputColorSpaceConfig:{drawingBufferColorSpace:At}}});bc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ms===void 0&&(ms=$o("canvas")),ms.width=e.width,ms.height=e.height;let i=ms.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ms}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=$o("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fi(t[i]/255)*255):t[i]=fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},p0=0,Ko=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(al(s[o].image)):r.push(al(s[o]))}else r=al(s);i.url=r}return t||(e.images[this.uuid]=i),i}};m0=0,rn=class n extends mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hi,s=hi,r=Sn,o=ui,a=On,l=pi,c=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=$n(),this.name="",this.source=new Ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qo:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qo:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Fd;rn.DEFAULT_ANISOTROPY=1;ft=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(f+1)/2,E=(p+1)/2,S=(h+d)/4,w=(u+_)/4,T=(g+m)/4;return M>v&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=w/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=T/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=w/r,s=T/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends mi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ko(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends Ec{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Jo=class extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Tc=class extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let E=Math.sqrt(M),S=Math.atan2(E,p*b);m=Math.sin(m*S)/E,a=Math.sin(a*S)/E}let v=a*b;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ll.copy(this).projectOnVector(e),this.sub(ll)}reflect(e){return this.sub(ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ll=new P,Uu=new gn,gi=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),uo.subVectors(this.max,dr),gs.subVectors(e.a,dr),_s.subVectors(e.b,dr),vs.subVectors(e.c,dr),Ti.subVectors(_s,gs),wi.subVectors(vs,_s),qi.subVectors(gs,vs);let t=[0,-Ti.z,Ti.y,0,-wi.z,wi.y,0,-qi.z,qi.y,Ti.z,0,-Ti.x,wi.z,0,-wi.x,qi.z,0,-qi.x,-Ti.y,Ti.x,0,-wi.y,wi.x,0,-qi.y,qi.x,0];return!cl(t,gs,_s,vs,uo)||(t=[1,0,0,0,1,0,0,0,1],!cl(t,gs,_s,vs,uo))?!1:(fo.crossVectors(Ti,wi),t=[fo.x,fo.y,fo.z],cl(t,gs,_s,vs,uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},si=[new P,new P,new P,new P,new P,new P,new P,new P],Ln=new P,ho=new gi,gs=new P,_s=new P,vs=new P,Ti=new P,wi=new P,qi=new P,dr=new P,uo=new P,fo=new P,Yi=new P;g0=new gi,fr=new P,hl=new P,Fi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):g0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(hl)),this.expandByPoint(fr.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new P,ul=new P,po=new P,Ai=new P,dl=new P,mo=new P,fl=new P,ns=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ul.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(ul);let r=e.distanceTo(t)*.5,o=-this.direction.dot(po),a=Ai.dot(this.direction),l=-Ai.dot(po),c=Ai.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ul).addScaledVector(po,d),f}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let i=ri.dot(this.direction),s=ri.dot(ri)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,i,s,r){dl.subVectors(t,e),mo.subVectors(i,e),fl.crossVectors(dl,mo);let o=this.direction.dot(fl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,e);let l=a*this.direction.dot(mo.crossVectors(Ai,mo));if(l<0)return null;let c=a*this.direction.dot(dl.cross(Ai));if(c<0||l+c>o)return null;let h=-a*Ai.dot(fl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),r=1/ys.setFromMatrixColumn(e,1).length(),o=1/ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,v0)}lookAt(e,t,i){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ri.crossVectors(i,dn),Ri.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ri.crossVectors(i,dn)),Ri.normalize(),go.crossVectors(dn,Ri),s[0]=Ri.x,s[4]=go.x,s[8]=dn.x,s[1]=Ri.y,s[5]=go.y,s[9]=dn.y,s[2]=Ri.z,s[6]=go.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],M=i[7],v=i[11],E=i[15],S=s[0],w=s[4],T=s[8],y=s[12],x=s[1],A=s[5],I=s[9],D=s[13],N=s[2],H=s[6],z=s[10],ee=s[14],k=s[3],$=s[7],re=s[11],he=s[15];return r[0]=o*S+a*x+l*N+c*k,r[4]=o*w+a*A+l*H+c*$,r[8]=o*T+a*I+l*z+c*re,r[12]=o*y+a*D+l*ee+c*he,r[1]=h*S+u*x+d*N+f*k,r[5]=h*w+u*A+d*H+f*$,r[9]=h*T+u*I+d*z+f*re,r[13]=h*y+u*D+d*ee+f*he,r[2]=g*S+_*x+m*N+p*k,r[6]=g*w+_*A+m*H+p*$,r[10]=g*T+_*I+m*z+p*re,r[14]=g*y+_*D+m*ee+p*he,r[3]=b*S+M*x+v*N+E*k,r[7]=b*w+M*A+v*H+E*$,r[11]=b*T+M*I+v*z+E*re,r[15]=b*y+M*D+v*ee+E*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,M=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,E=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,S=t*b+i*M+s*v+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=b*w,e[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*w,e[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*w,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*w,e[4]=M*w,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*w,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*w,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*w,e[8]=v*w,e[9]=(g*u*r-h*_*r-g*i*f+t*_*f+h*i*p-t*u*p)*w,e[10]=(o*_*r-g*a*r+g*i*c-t*_*c-o*i*p+t*a*p)*w,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*w,e[12]=E*w,e[13]=(h*_*s-g*u*s+g*i*d-t*_*d-h*i*m+t*u*m)*w,e[14]=(g*a*s-o*_*s-g*i*l+t*_*l+o*i*m-t*a*m)*w,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,b=l*c,M=l*h,v=l*u,E=i.x,S=i.y,w=i.z;return s[0]=(1-(_+p))*E,s[1]=(f+v)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+p))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(g+M)*w,s[9]=(m-b)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);let c=1/r,h=1/o,u=1/a;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,t.setFromRotationMatrix(Dn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=di){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(a===di)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Zo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=di){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*c,f=(i+s)*h,g,_;if(a===di)g=(o+r)*u,_=-2*u;else if(a===Zo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ys=new P,Dn=new je,_0=new P(0,0,0),v0=new P(1,1,1),Ri=new P,go=new P,dn=new P,Nu=new je,Fu=new gn,Kn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y0=0,Ou=new P,Ms=new gn,oi=new je,_o=new P,pr=new P,M0=new P,x0=new gn,Bu=new P(1,0,0),ku=new P(0,1,0),Hu=new P(0,0,1),zu={type:"added"},S0={type:"removed"},xs={type:"childadded",child:null},pl={type:"childremoved",child:null},Ct=class n extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new Kn,i=new gn,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new $e}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(Bu,e)}rotateY(e){return this.rotateOnAxis(ku,e)}rotateZ(e){return this.rotateOnAxis(Hu,e)}translateOnAxis(e,t){return Ou.copy(e).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bu,e)}translateY(e){return this.translateOnAxis(ku,e)}translateZ(e){return this.translateOnAxis(Hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_o.copy(e):_o.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(pr,_o,this.up):oi.lookAt(_o,pr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(oi),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zu),xs.child=e,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S0),pl.child=e,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zu),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,M0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,x0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ct.DEFAULT_UP=new P(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Un=new P,ai=new P,ml=new P,li=new P,Ss=new P,bs=new P,Vu=new P,gl=new P,_l=new P,vl=new P,yl=new ft,Ml=new ft,xl=new ft,Li=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Un.subVectors(s,t),ai.subVectors(i,t),ml.subVectors(e,t);let o=Un.dot(Un),a=Un.dot(ai),l=Un.dot(ml),c=ai.dot(ai),h=ai.dot(ml),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return yl.setScalar(0),Ml.setScalar(0),xl.setScalar(0),yl.fromBufferAttribute(e,t),Ml.fromBufferAttribute(e,i),xl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yl,r.x),o.addScaledVector(Ml,r.y),o.addScaledVector(xl,r.z),o}static isFrontFacing(e,t,i,s){return Un.subVectors(i,t),ai.subVectors(e,t),Un.cross(ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Un.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,i),bs.subVectors(r,i),gl.subVectors(e,i);let l=Ss.dot(gl),c=bs.dot(gl);if(l<=0&&c<=0)return t.copy(i);_l.subVectors(e,s);let h=Ss.dot(_l),u=bs.dot(_l);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Ss,o);vl.subVectors(e,r);let f=Ss.dot(vl),g=bs.dot(vl);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(bs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Vu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Vu,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(Ss,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},vo={h:0,s:0,l:0};ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=Mh(e,1),t=Dt(t,0,1),i=Dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Sl(o,r,e+1/3),this.g=Sl(o,r,e),this.b=Sl(o,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=At){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let i=Kd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return tt.fromWorkingColorSpace($t.copy(this),e),Math.round(Dt($t.r*255,0,255))*65536+Math.round(Dt($t.g*255,0,255))*256+Math.round(Dt($t.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace($t.copy(this),t);let i=$t.r,s=$t.g,r=$t.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=At){tt.fromWorkingColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,s=$t.b;return e!==At?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(vo);let i=Tr(Ci.h,vo.h,t),s=Tr(Ci.s,vo.s,t),r=Tr(Ci.l,vo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new ke;ke.NAMES=Kd;b0=0,_i=class extends mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=$n(),this.name="",this.blending=Di,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=kl,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(i.blending=this.blending),this.side!==mn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bl&&(i.blendSrc=this.blendSrc),this.blendDst!==kl&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},en=class extends _i{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lt=new P,yo=new ne,it=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sc,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Fn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sc&&(e.usage=this.usage),e}},jo=class extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Qo=class extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}},We=class extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}},E0=0,xn=new je,bl=new Ct,Es=new P,fn=new gi,mr=new gi,zt=new P,rt=class n extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($d(e)?Qo:jo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,i){return xn.makeTranslation(e,t,i),this.applyMatrix4(xn),this}scale(e,t,i){return xn.makeScale(e,t,i),this.applyMatrix4(xn),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(fn.min,mr.min),fn.expandByPoint(zt),zt.addVectors(fn.max,mr.max),fn.expandByPoint(zt)):(fn.expandByPoint(mr.min),fn.expandByPoint(mr.max))}fn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)zt.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(e,c),zt.add(Es)),s=Math.max(s,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new P,l[T]=new P;let c=new P,h=new P,u=new P,d=new ne,f=new ne,g=new ne,_=new P,m=new P;function p(T,y,x){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,x),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),a[T].add(_),a[y].add(_),a[x].add(_),l[T].add(m),l[y].add(m),l[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,y=b.length;T<y;++T){let x=b[T],A=x.start,I=x.count;for(let D=A,N=A+I;D<N;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new P,v=new P,E=new P,S=new P;function w(T){E.fromBufferAttribute(s,T),S.copy(E);let y=a[T];M.copy(y),M.sub(E.multiplyScalar(E.dot(y))).normalize(),v.crossVectors(S,y);let A=v.dot(l[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,A)}for(let T=0,y=b.length;T<y;++T){let x=b[T],A=x.start,I=x.count;for(let D=A,N=A+I;D<N;D+=3)w(e.getX(D+0)),w(e.getX(D+1)),w(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new it(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gu=new je,Zi=new ns,Mo=new Fi,Wu=new P,xo=new P,So=new P,bo=new P,El=new P,Eo=new P,Xu=new P,To=new P,we=class extends Ct{constructor(e=new rt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(El.fromBufferAttribute(u,e),o?Eo.addScaledVector(El,h):Eo.addScaledVector(El.sub(t),h))}t.add(Eo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(Mo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Mo,Wu)===null||Zi.origin.distanceToSquared(Wu)>(e.far-e.near)**2))&&(Gu.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Gu),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,E=M;v<E;v+=3){let S=a.getX(v),w=a.getX(v+1),T=a.getX(v+2);s=wo(this,p,e,i,c,h,u,S,w,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=wo(this,o,e,i,c,h,u,b,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,E=M;v<E;v+=3){let S=v,w=v+1,T=v+2;s=wo(this,p,e,i,c,h,u,S,w,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=m,M=m+1,v=m+2;s=wo(this,o,e,i,c,h,u,b,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};qt=class n extends rt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function g(_,m,p,b,M,v,E,S,w,T,y){let x=v/w,A=E/T,I=v/2,D=E/2,N=S/2,H=w+1,z=T+1,ee=0,k=0,$=new P;for(let re=0;re<z;re++){let he=re*A-D;for(let Ee=0;Ee<H;Ee++){let Re=Ee*x-I;$[_]=Re*b,$[m]=he*M,$[p]=N,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=S>0?1:-1,h.push($.x,$.y,$.z),u.push(Ee/w),u.push(1-re/T),ee+=1}}for(let re=0;re<T;re++)for(let he=0;he<w;he++){let Ee=d+he+H*re,Re=d+he+H*(re+1),te=d+(he+1)+H*(re+1),B=d+(he+1)+H*re;l.push(Ee,Re,B),l.push(Re,te,B),k+=6}a.addGroup(f,k,y),f+=k,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};ki={clone:Gs,merge:Qt},A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends _i{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=w0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ea=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new P,qu=new ne,Yu=new ne,Kt=class extends ea{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,qu,Yu),t.subVectors(Yu,qu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Er*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ts=-90,ws=1,wc=class extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Ts,ws,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Ts,ws,e,t);r.layers=this.layers,this.add(r);let o=new Kt(Ts,ws,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Ts,ws,e,t);a.layers=this.layers,this.add(a);let l=new Kt(Ts,ws,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Ts,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ta=class extends rn{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ks,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ac=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ta(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qt(5,5,5),r=new pt({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:Zn});r.uniforms.tEquirect.value=t;let o=new we(s,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=Sn),new wc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Tl=new P,C0=new P,P0=new $e,Nn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Tl.subVectors(i,t).cross(C0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Tl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||P0.getNormalMatrix(e),s=this.coplanarPoint(Tl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new Fi,Ao=new P,Dr=class{constructor(e=new Nn,t=new Nn,i=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],b=s[13],M=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-f,v-p).normalize(),i[1].setComponents(l+r,d+c,m+f,v+p).normalize(),i[2].setComponents(l+o,d+h,m+g,v+b).normalize(),i[3].setComponents(l-o,d-h,m-g,v-b).normalize(),i[4].setComponents(l-a,d-u,m-_,v-M).normalize(),t===di)i[5].setComponents(l+a,d+u,m+_,v+M).normalize();else if(t===Zo)i[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ao.x=s.normal.x>0?e.max.x:e.min.x,Ao.y=s.normal.y>0?e.max.y:e.min.y,Ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};bn=class n extends rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-b,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let M=b+c*p,v=b+c*(p+1),E=b+1+c*(p+1),S=b+1+c*p;f.push(M,v,S),f.push(v,E,S)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,k0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,ng=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Pg=`struct PhysicalMaterial {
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
}`,Ig=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,t_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g_=`float getShadowMask() {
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
}`,__=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,x_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L_=`uniform sampler2D t2D;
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`#include <common>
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
}`,B_=`#if DEPTH_PACKING == 3200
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
}`,k_=`#define DISTANCE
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
}`,H_=`#define DISTANCE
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`uniform float scale;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#define LAMBERT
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
}`,Z_=`#define LAMBERT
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
}`,$_=`#define MATCAP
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
}`,K_=`#define MATCAP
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
}`,J_=`#define NORMAL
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
}`,j_=`#define NORMAL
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
}`,Q_=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,tv=`#define STANDARD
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
}`,nv=`#define STANDARD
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
}`,iv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,lv=`uniform vec3 color;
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
}`,cv=`uniform float rotation;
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
}`,hv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:L0,alphahash_pars_fragment:D0,alphamap_fragment:U0,alphamap_pars_fragment:N0,alphatest_fragment:F0,alphatest_pars_fragment:O0,aomap_fragment:B0,aomap_pars_fragment:k0,batching_pars_vertex:H0,batching_vertex:z0,begin_vertex:V0,beginnormal_vertex:G0,bsdfs:W0,iridescence_fragment:X0,bumpmap_pars_fragment:q0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:$0,clipping_planes_vertex:K0,color_fragment:J0,color_pars_fragment:j0,color_pars_vertex:Q0,color_vertex:eg,common:tg,cube_uv_reflection_fragment:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:og,emissivemap_pars_fragment:ag,colorspace_fragment:lg,colorspace_pars_fragment:cg,envmap_fragment:hg,envmap_common_pars_fragment:ug,envmap_pars_fragment:dg,envmap_pars_vertex:fg,envmap_physical_pars_fragment:Eg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:_g,fog_pars_fragment:vg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:Mg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:Sg,lights_pars_begin:bg,lights_toon_fragment:Tg,lights_toon_pars_fragment:wg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Rg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Pg,lights_fragment_begin:Ig,lights_fragment_maps:Lg,lights_fragment_end:Dg,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:kg,map_particle_fragment:Hg,map_particle_pars_fragment:zg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Wg,morphcolor_vertex:Xg,morphnormal_vertex:qg,morphtarget_pars_vertex:Yg,morphtarget_vertex:Zg,normal_fragment_begin:$g,normal_fragment_maps:Kg,normal_pars_fragment:Jg,normal_pars_vertex:jg,normal_vertex:Qg,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:t_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:s_,opaque_fragment:r_,packing:o_,premultiplied_alpha_fragment:a_,project_vertex:l_,dithering_fragment:c_,dithering_pars_fragment:h_,roughnessmap_fragment:u_,roughnessmap_pars_fragment:d_,shadowmap_pars_fragment:f_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:g_,skinbase_vertex:__,skinning_pars_vertex:v_,skinning_vertex:y_,skinnormal_vertex:M_,specularmap_fragment:x_,specularmap_pars_fragment:S_,tonemapping_fragment:b_,tonemapping_pars_fragment:E_,transmission_fragment:T_,transmission_pars_fragment:w_,uv_pars_fragment:A_,uv_pars_vertex:R_,uv_vertex:C_,worldpos_vertex:P_,background_vert:I_,background_frag:L_,backgroundCube_vert:D_,backgroundCube_frag:U_,cube_vert:N_,cube_frag:F_,depth_vert:O_,depth_frag:B_,distanceRGBA_vert:k_,distanceRGBA_frag:H_,equirect_vert:z_,equirect_frag:V_,linedashed_vert:G_,linedashed_frag:W_,meshbasic_vert:X_,meshbasic_frag:q_,meshlambert_vert:Y_,meshlambert_frag:Z_,meshmatcap_vert:$_,meshmatcap_frag:K_,meshnormal_vert:J_,meshnormal_frag:j_,meshphong_vert:Q_,meshphong_frag:ev,meshphysical_vert:tv,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:ov,shadow_vert:av,shadow_frag:lv,sprite_vert:cv,sprite_frag:hv},be={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},qn={basic:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ke(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Qt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Qt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ke(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Qt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Qt([be.points,be.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Qt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Qt([be.common,be.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Qt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Qt([be.sprite,be.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Qt([be.common,be.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Qt([be.lights,be.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};qn.physical={uniforms:Qt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};Ro={r:0,b:0,g:0},Ki=new Kn,uv=new je;Ws=class extends ea{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ds=4,Zu=[.125,.215,.35,.446,.526,.582],es=20,wl=new Ws,$u=new ke,Al=null,Rl=0,Cl=0,Pl=!1,ji=(1+Math.sqrt(5))/2,As=1/ji,Ku=[new P(-ji,As,0),new P(ji,As,0),new P(-As,0,ji),new P(As,0,ji),new P(0,ji,-As),new P(0,ji,As),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Xs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,Rl,Cl),this._renderer.xr.enabled=Pl,e.scissorTest=!1,Co(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:_n,format:On,colorSpace:Ks,depthBuffer:!1},s=Ju(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ju(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vv(r)),this._blurMaterial=yv(r,e,t)}return s}_compileMaterial(e){let t=new we(this._lodPlanes[0],e);this._renderer.compile(t,wl)}_sceneToCubeUV(e,t,i,s){let a=new Kt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor($u),h.toneMapping=Ui,h.autoClear=!1;let f=new en({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),g=new we(new qt,f),_=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy($u),_=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let M=this._cubeSize;Co(s,b*M,p>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ks||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ju());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new we(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Co(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,wl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ku[(s-r-1)%Ku.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new we(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*es-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):es;m>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);let p=[],b=0;for(let w=0;w<es;++w){let T=w/_,y=Math.exp(-T*T/2);p.push(y),w===0?b+=y:w<m&&(b+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let v=this._sizeLods[s],E=3*v*(s>M-Ds?s-M+Ds:0),S=4*(this._cubeSize-v);Co(t,E,S,3*v,2*v),l.setRenderTarget(t),l.render(u,wl)}};na=class extends rn{constructor(e,t,i,s,r,o,a,l,c,h=Ns){if(h!==Ns&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ns&&(i=ts),i===void 0&&h===Vs&&(i=zs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qd=new rn,ed=new na(1,1),ef=new Jo,tf=new Tc,nf=new ta,td=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);Rc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qv(t.type)}},Cc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dy(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Il=/(\w+)(\])?(\[|\.)?/g;Os=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);fy(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};py=37297,my=0;ld=new $e;Po=new P;Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;Ty=new Map;Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Ny=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dc(e),t.set(e,i)),i}},Dc=class{constructor(e){this.id=Ny++,this.code=e,this.usedTimes=0}};Vy=0;Uc=class extends _i{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends _i{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yy=`uniform sampler2D shadow_pass;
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
}`;$y={[Hl]:zl,[Vl]:Xl,[Gl]:ql,[Bs]:Wl,[zl]:Hl,[Xl]:Vl,[ql]:Gl,[Wl]:Bs};Fc=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Rt=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},e1={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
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

}`,Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pt({vertexShader:t1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends mi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new Oc,m=t.getContextAttributes(),p=null,b=null,M=[],v=[],E=new ne,S=null,w=new Kt;w.viewport=new ft;let T=new Kt;T.viewport=new ft;let y=[w,T],x=new Fc,A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let B=M[te];return B===void 0&&(B=new wr,M[te]=B),B.getTargetRaySpace()},this.getControllerGrip=function(te){let B=M[te];return B===void 0&&(B=new wr,M[te]=B),B.getGripSpace()},this.getHand=function(te){let B=M[te];return B===void 0&&(B=new wr,M[te]=B),B.getHandSpace()};function D(te){let B=v.indexOf(te.inputSource);if(B===-1)return;let G=M[B];G!==void 0&&(G.update(te.inputSource,te.frame,c||o),G.dispatchEvent({type:te.type,data:te.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let te=0;te<M.length;te++){let B=v[te];B!==null&&(v[te]=null,M[te].disconnect(B))}A=null,I=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0){let B={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Xt(f.framebufferWidth,f.framebufferHeight,{format:On,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let B=null,G=null,F=null;m.depth&&(F=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=m.stencil?Vs:Ns,G=m.stencil?zs:ts);let V={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(V),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Xt(d.textureWidth,d.textureHeight,{format:On,type:pi,depthTexture:new na(d.textureWidth,d.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(te){for(let B=0;B<te.removed.length;B++){let G=te.removed[B],F=v.indexOf(G);F>=0&&(v[F]=null,M[F].disconnect(G))}for(let B=0;B<te.added.length;B++){let G=te.added[B],F=v.indexOf(G);if(F===-1){for(let Z=0;Z<M.length;Z++)if(Z>=v.length){v.push(G),F=Z;break}else if(v[Z]===null){v[Z]=G,F=Z;break}if(F===-1)break}let V=M[F];V&&V.connect(G)}}let z=new P,ee=new P;function k(te,B,G){z.setFromMatrixPosition(B.matrixWorld),ee.setFromMatrixPosition(G.matrixWorld);let F=z.distanceTo(ee),V=B.projectionMatrix.elements,Z=G.projectionMatrix.elements,se=V[14]/(V[10]-1),_e=V[14]/(V[10]+1),q=(V[9]+1)/V[5],oe=(V[9]-1)/V[5],U=(V[8]-1)/V[0],ce=(Z[8]+1)/Z[0],ue=se*U,xe=se*ce,ve=F/(-U+ce),Ue=ve*-U;if(B.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Ue),te.translateZ(ve),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),V[10]===-1)te.projectionMatrix.copy(B.projectionMatrix),te.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let Ae=se+ve,L=_e+ve,R=ue-Ue,Y=xe+(F-Ue),le=q*_e/L*Ae,fe=oe*_e/L*Ae;te.projectionMatrix.makePerspective(R,Y,le,fe,Ae,L),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function $(te,B){B===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(B.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let B=te.near,G=te.far;_.texture!==null&&(_.depthNear>0&&(B=_.depthNear),_.depthFar>0&&(G=_.depthFar)),x.near=T.near=w.near=B,x.far=T.far=w.far=G,(A!==x.near||I!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),A=x.near,I=x.far),w.layers.mask=te.layers.mask|2,T.layers.mask=te.layers.mask|4,x.layers.mask=w.layers.mask|T.layers.mask;let F=te.parent,V=x.cameras;$(x,F);for(let Z=0;Z<V.length;Z++)$(V[Z],F);V.length===2?k(x,w,T):x.projectionMatrix.copy(w.projectionMatrix),re(te,x,F)};function re(te,B,G){G===null?te.matrix.copy(B.matrixWorld):(te.matrix.copy(G.matrixWorld),te.matrix.invert(),te.matrix.multiply(B.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(B.projectionMatrix),te.projectionMatrixInverse.copy(B.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Ir*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let he=null;function Ee(te,B){if(h=B.getViewerPose(c||o),g=B,h!==null){let G=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let F=!1;G.length!==x.cameras.length&&(x.cameras.length=0,F=!0);for(let Z=0;Z<G.length;Z++){let se=G[Z],_e=null;if(f!==null)_e=f.getViewport(se);else{let oe=u.getViewSubImage(d,se);_e=oe.viewport,Z===0&&(e.setRenderTargetTextures(b,oe.colorTexture,d.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(b))}let q=y[Z];q===void 0&&(q=new Kt,q.layers.enable(Z),q.viewport=new ft,y[Z]=q),q.matrix.fromArray(se.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(se.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(_e.x,_e.y,_e.width,_e.height),Z===0&&(x.matrix.copy(q.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),F===!0&&x.cameras.push(q)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")){let Z=u.getDepthInformation(G[0]);Z&&Z.isValid&&Z.texture&&_.init(e,Z,s.renderState)}}for(let G=0;G<M.length;G++){let F=v[G],V=M[G];F!==null&&V!==void 0&&V.update(F,B,c||o)}he&&he(te,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),g=null}let Re=new jd;Re.setAnimationLoop(Ee),this.setAnimationLoop=function(te){he=te},this.dispose=function(){}}},Ji=new Kn,i1=new je;ia=class{constructor(e={}){let{canvas:t=h0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=Ui,this.toneMappingExposure=1;let v=this,E=!1,S=0,w=0,T=null,y=-1,x=null,A=new ft,I=new ft,D=null,N=new ke(0),H=0,z=t.width,ee=t.height,k=1,$=null,re=null,he=new ft(0,0,z,ee),Ee=new ft(0,0,z,ee),Re=!1,te=new Dr,B=!1,G=!1,F=new je,V=new je,Z=new P,se=new ft,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function oe(){return T===null?k:1}let U=i;function ce(C,W){return t.getContext(C,W)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ah}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",Te,!1),U===null){let W="webgl2";if(U=ce(W,C),U===null)throw ce(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ue,xe,ve,Ue,Ae,L,R,Y,le,fe,ae,De,Se,Ce,Qe,pe,Ie,He,Xe,Le,ie,ye,Ne,O;function me(){ue=new xv(U),ue.init(),ye=new Qy(U,ue),xe=new mv(U,ue,e,ye),ve=new Ky(U,ue),xe.reverseDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),Ue=new Ev(U),Ae=new Oy,L=new jy(U,ue,ve,Ae,xe,ye,Ue),R=new _v(v),Y=new Mv(v),le=new I0(U),Ne=new fv(U,le),fe=new Sv(U,le,Ue,Ne),ae=new wv(U,fe,le,Ue),Xe=new Tv(U,xe,L),pe=new gv(Ae),De=new Fy(v,R,Y,ue,xe,Ne,pe),Se=new s1(v,Ae),Ce=new ky,Qe=new Xy(ue),He=new dv(v,R,Y,ve,ae,f,l),Ie=new Zy(v,ae,xe),O=new r1(U,Ue,xe,ve),Le=new pv(U,ue,Ue),ie=new bv(U,ue,Ue),Ue.programs=De.programs,v.capabilities=xe,v.extensions=ue,v.properties=Ae,v.renderLists=Ce,v.shadowMap=Ie,v.state=ve,v.info=Ue}me();let j=new Bc(v,U);this.xr=j,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=ue.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ue.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(z,ee,!1))},this.getSize=function(C){return C.set(z,ee)},this.setSize=function(C,W,K=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,ee=W,t.width=Math.floor(C*k),t.height=Math.floor(W*k),K===!0&&(t.style.width=C+"px",t.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(z*k,ee*k).floor()},this.setDrawingBufferSize=function(C,W,K){z=C,ee=W,k=K,t.width=Math.floor(C*K),t.height=Math.floor(W*K),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(he)},this.setViewport=function(C,W,K,J){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,W,K,J),ve.viewport(A.copy(he).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(Ee)},this.setScissor=function(C,W,K,J){C.isVector4?Ee.set(C.x,C.y,C.z,C.w):Ee.set(C,W,K,J),ve.scissor(I.copy(Ee).multiplyScalar(k).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(C){ve.setScissorTest(Re=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){re=C},this.getClearColor=function(C){return C.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(C=!0,W=!0,K=!0){let J=0;if(C){let X=!1;if(T!==null){let Me=T.texture.format;X=Me===yh||Me===vh||Me===_h}if(X){let Me=T.texture.type,Pe=Me===pi||Me===ts||Me===Pr||Me===zs||Me===ph||Me===mh,Fe=He.getClearColor(),Oe=He.getClearAlpha(),Ze=Fe.r,Ke=Fe.g,Be=Fe.b;Pe?(g[0]=Ze,g[1]=Ke,g[2]=Be,g[3]=Oe,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Ze,_[1]=Ke,_[2]=Be,_[3]=Oe,U.clearBufferiv(U.COLOR,0,_))}else J|=U.COLOR_BUFFER_BIT}W&&(J|=U.DEPTH_BUFFER_BIT),K&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ce.dispose(),Qe.dispose(),Ae.dispose(),R.dispose(),Y.dispose(),ae.dispose(),Ne.dispose(),O.dispose(),De.dispose(),j.dispose(),j.removeEventListener("sessionstart",hu),j.removeEventListener("sessionend",uu),Xi.stop()};function Q(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=Ue.autoReset,W=Ie.enabled,K=Ie.autoUpdate,J=Ie.needsUpdate,X=Ie.type;me(),Ue.autoReset=C,Ie.enabled=W,Ie.autoUpdate=K,Ie.needsUpdate=J,Ie.type=X}function Te(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ye(C){let W=C.target;W.removeEventListener("dispose",Ye),xt(W)}function xt(C){Ht(C),Ae.remove(C)}function Ht(C){let W=Ae.get(C).programs;W!==void 0&&(W.forEach(function(K){De.releaseProgram(K)}),C.isShaderMaterial&&De.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,K,J,X,Me){W===null&&(W=_e);let Pe=X.isMesh&&X.matrixWorld.determinant()<0,Fe=im(C,W,K,J,X);ve.setMaterial(J,Pe);let Oe=K.index,Ze=1;if(J.wireframe===!0){if(Oe=fe.getWireframeAttribute(K),Oe===void 0)return;Ze=2}let Ke=K.drawRange,Be=K.attributes.position,st=Ke.start*Ze,_t=(Ke.start+Ke.count)*Ze;Me!==null&&(st=Math.max(st,Me.start*Ze),_t=Math.min(_t,(Me.start+Me.count)*Ze)),Oe!==null?(st=Math.max(st,0),_t=Math.min(_t,Oe.count)):Be!=null&&(st=Math.max(st,0),_t=Math.min(_t,Be.count));let yt=_t-st;if(yt<0||yt===1/0)return;Ne.setup(X,J,Fe,K,Oe);let nn,ot=Le;if(Oe!==null&&(nn=le.get(Oe),ot=ie,ot.setIndex(nn)),X.isMesh)J.wireframe===!0?(ve.setLineWidth(J.wireframeLinewidth*oe()),ot.setMode(U.LINES)):ot.setMode(U.TRIANGLES);else if(X.isLine){let ze=J.linewidth;ze===void 0&&(ze=1),ve.setLineWidth(ze*oe()),X.isLineSegments?ot.setMode(U.LINES):X.isLineLoop?ot.setMode(U.LINE_LOOP):ot.setMode(U.LINE_STRIP)}else X.isPoints?ot.setMode(U.POINTS):X.isSprite&&ot.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ot.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))ot.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ze=X._multiDrawStarts,ii=X._multiDrawCounts,at=X._multiDrawCount,In=Oe?le.get(Oe).bytesPerElement:1,fs=Ae.get(J).currentProgram.getUniforms();for(let un=0;un<at;un++)fs.setValue(U,"_gl_DrawID",un),ot.render(ze[un]/In,ii[un])}else if(X.isInstancedMesh)ot.renderInstances(st,yt,X.count);else if(K.isInstancedBufferGeometry){let ze=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ii=Math.min(K.instanceCount,ze);ot.renderInstances(st,yt,ii)}else ot.render(st,yt)};function ht(C,W,K){C.transparent===!0&&C.side===sn&&C.forceSinglePass===!1?(C.side=Vt,C.needsUpdate=!0,lo(C,W,K),C.side=mn,C.needsUpdate=!0,lo(C,W,K),C.side=sn):lo(C,W,K)}this.compile=function(C,W,K=null){K===null&&(K=C),p=Qe.get(K),p.init(W),M.push(p),K.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),C!==K&&C.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let J=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Me=X.material;if(Me)if(Array.isArray(Me))for(let Pe=0;Pe<Me.length;Pe++){let Fe=Me[Pe];ht(Fe,K,X),J.add(Fe)}else ht(Me,K,X),J.add(Me)}),M.pop(),p=null,J},this.compileAsync=function(C,W,K=null){let J=this.compile(C,W,K);return new Promise(X=>{function Me(){if(J.forEach(function(Pe){Ae.get(Pe).currentProgram.isReady()&&J.delete(Pe)}),J.size===0){X(C);return}setTimeout(Me,10)}ue.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Pn=null;function ni(C){Pn&&Pn(C)}function hu(){Xi.stop()}function uu(){Xi.start()}let Xi=new jd;Xi.setAnimationLoop(ni),typeof self!="undefined"&&Xi.setContext(self),this.setAnimationLoop=function(C){Pn=C,j.setAnimationLoop(C),C===null?Xi.stop():Xi.start()},j.addEventListener("sessionstart",hu),j.addEventListener("sessionend",uu),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(W),W=j.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,W,T),p=Qe.get(C,M.length),p.init(W),M.push(p),V.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),te.setFromProjectionMatrix(V),G=this.localClippingEnabled,B=pe.init(this.clippingPlanes,G),m=Ce.get(C,b.length),m.init(),b.push(m),j.enabled===!0&&j.isPresenting===!0){let Me=v.xr.getDepthSensingMesh();Me!==null&&tl(Me,W,-1/0,v.sortObjects)}tl(C,W,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,re),q=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,q&&He.addToRenderList(m,C),this.info.render.frame++,B===!0&&pe.beginShadows();let K=p.state.shadowsArray;Ie.render(K,C,W),B===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){let Me=W.cameras;if(X.length>0)for(let Pe=0,Fe=Me.length;Pe<Fe;Pe++){let Oe=Me[Pe];fu(J,X,C,Oe)}q&&He.render(C);for(let Pe=0,Fe=Me.length;Pe<Fe;Pe++){let Oe=Me[Pe];du(m,C,Oe,Oe.viewport)}}else X.length>0&&fu(J,X,C,W),q&&He.render(C),du(m,C,W);T!==null&&(L.updateMultisampleRenderTarget(T),L.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(v,C,W),Ne.resetDefaultState(),y=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],B===!0&&pe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function tl(C,W,K,J){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||te.intersectsSprite(C)){J&&se.setFromMatrixPosition(C.matrixWorld).applyMatrix4(V);let Pe=ae.update(C),Fe=C.material;Fe.visible&&m.push(C,Pe,Fe,K,se.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||te.intersectsObject(C))){let Pe=ae.update(C),Fe=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),se.copy(C.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),se.copy(Pe.boundingSphere.center)),se.applyMatrix4(C.matrixWorld).applyMatrix4(V)),Array.isArray(Fe)){let Oe=Pe.groups;for(let Ze=0,Ke=Oe.length;Ze<Ke;Ze++){let Be=Oe[Ze],st=Fe[Be.materialIndex];st&&st.visible&&m.push(C,Pe,st,K,se.z,Be)}}else Fe.visible&&m.push(C,Pe,Fe,K,se.z,null)}}let Me=C.children;for(let Pe=0,Fe=Me.length;Pe<Fe;Pe++)tl(Me[Pe],W,K,J)}function du(C,W,K,J){let X=C.opaque,Me=C.transmissive,Pe=C.transparent;p.setupLightsView(K),B===!0&&pe.setGlobalState(v.clippingPlanes,K),J&&ve.viewport(A.copy(J)),X.length>0&&ao(X,W,K),Me.length>0&&ao(Me,W,K),Pe.length>0&&ao(Pe,W,K),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function fu(C,W,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Xt(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?_n:pi,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let Me=p.state.transmissionRenderTarget[J.id],Pe=J.viewport||A;Me.setSize(Pe.z,Pe.w);let Fe=v.getRenderTarget();v.setRenderTarget(Me),v.getClearColor(N),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),q&&He.render(K);let Oe=v.toneMapping;v.toneMapping=Ui;let Ze=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),B===!0&&pe.setGlobalState(v.clippingPlanes,J),ao(C,K,J),L.updateMultisampleRenderTarget(Me),L.updateRenderTargetMipmap(Me),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Be=0,st=W.length;Be<st;Be++){let _t=W[Be],yt=_t.object,nn=_t.geometry,ot=_t.material,ze=_t.group;if(ot.side===sn&&yt.layers.test(J.layers)){let ii=ot.side;ot.side=Vt,ot.needsUpdate=!0,pu(yt,K,J,nn,ot,ze),ot.side=ii,ot.needsUpdate=!0,Ke=!0}}Ke===!0&&(L.updateMultisampleRenderTarget(Me),L.updateRenderTargetMipmap(Me))}v.setRenderTarget(Fe),v.setClearColor(N,H),Ze!==void 0&&(J.viewport=Ze),v.toneMapping=Oe}function ao(C,W,K){let J=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Me=C.length;X<Me;X++){let Pe=C[X],Fe=Pe.object,Oe=Pe.geometry,Ze=J===null?Pe.material:J,Ke=Pe.group;Fe.layers.test(K.layers)&&pu(Fe,W,K,Oe,Ze,Ke)}}function pu(C,W,K,J,X,Me){C.onBeforeRender(v,W,K,J,X,Me),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(v,W,K,J,C,Me),X.transparent===!0&&X.side===sn&&X.forceSinglePass===!1?(X.side=Vt,X.needsUpdate=!0,v.renderBufferDirect(K,W,J,X,C,Me),X.side=mn,X.needsUpdate=!0,v.renderBufferDirect(K,W,J,X,C,Me),X.side=sn):v.renderBufferDirect(K,W,J,X,C,Me),C.onAfterRender(v,W,K,J,X,Me)}function lo(C,W,K){W.isScene!==!0&&(W=_e);let J=Ae.get(C),X=p.state.lights,Me=p.state.shadowsArray,Pe=X.state.version,Fe=De.getParameters(C,X.state,Me,W,K),Oe=De.getProgramCacheKey(Fe),Ze=J.programs;J.environment=C.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(C.isMeshStandardMaterial?Y:R).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Ze===void 0&&(C.addEventListener("dispose",Ye),Ze=new Map,J.programs=Ze);let Ke=Ze.get(Oe);if(Ke!==void 0){if(J.currentProgram===Ke&&J.lightsStateVersion===Pe)return gu(C,Fe),Ke}else Fe.uniforms=De.getUniforms(C),C.onBeforeCompile(Fe,v),Ke=De.acquireProgram(Fe,Oe),Ze.set(Oe,Ke),J.uniforms=Fe.uniforms;let Be=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Be.clippingPlanes=pe.uniform),gu(C,Fe),J.needsLights=rm(C),J.lightsStateVersion=Pe,J.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.lightProbe.value=X.state.probe,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.directionalShadowMap.value=X.state.directionalShadowMap,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotShadowMap.value=X.state.spotShadowMap,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMap.value=X.state.pointShadowMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=Ke,J.uniformsList=null,Ke}function mu(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=Os.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function gu(C,W){let K=Ae.get(C);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function im(C,W,K,J,X){W.isScene!==!0&&(W=_e),L.resetTextureUnits();let Me=W.fog,Pe=J.isMeshStandardMaterial?W.environment:null,Fe=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ks,Oe=(J.isMeshStandardMaterial?Y:R).get(J.envMap||Pe),Ze=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ke=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Be=!!K.morphAttributes.position,st=!!K.morphAttributes.normal,_t=!!K.morphAttributes.color,yt=Ui;J.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(yt=v.toneMapping);let nn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ot=nn!==void 0?nn.length:0,ze=Ae.get(J),ii=p.state.lights;if(B===!0&&(G===!0||C!==x)){let Mn=C===x&&J.id===y;pe.setState(J,C,Mn)}let at=!1;J.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==ii.state.version||ze.outputColorSpace!==Fe||X.isBatchedMesh&&ze.batching===!1||!X.isBatchedMesh&&ze.batching===!0||X.isBatchedMesh&&ze.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ze.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ze.instancing===!1||!X.isInstancedMesh&&ze.instancing===!0||X.isSkinnedMesh&&ze.skinning===!1||!X.isSkinnedMesh&&ze.skinning===!0||X.isInstancedMesh&&ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ze.instancingMorph===!1&&X.morphTexture!==null||ze.envMap!==Oe||J.fog===!0&&ze.fog!==Me||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==pe.numPlanes||ze.numIntersection!==pe.numIntersection)||ze.vertexAlphas!==Ze||ze.vertexTangents!==Ke||ze.morphTargets!==Be||ze.morphNormals!==st||ze.morphColors!==_t||ze.toneMapping!==yt||ze.morphTargetsCount!==ot)&&(at=!0):(at=!0,ze.__version=J.version);let In=ze.currentProgram;at===!0&&(In=lo(J,W,X));let fs=!1,un=!1,hr=!1,Mt=In.getUniforms(),Xn=ze.uniforms;if(ve.useProgram(In.program)&&(fs=!0,un=!0,hr=!0),J.id!==y&&(y=J.id,un=!0),fs||x!==C){ve.buffers.depth.getReversed()?(F.copy(C.projectionMatrix),d0(F),f0(F),Mt.setValue(U,"projectionMatrix",F)):Mt.setValue(U,"projectionMatrix",C.projectionMatrix),Mt.setValue(U,"viewMatrix",C.matrixWorldInverse);let bi=Mt.map.cameraPosition;bi!==void 0&&bi.setValue(U,Z.setFromMatrixPosition(C.matrixWorld)),xe.logarithmicDepthBuffer&&Mt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Mt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,un=!0,hr=!0)}if(X.isSkinnedMesh){Mt.setOptional(U,X,"bindMatrix"),Mt.setOptional(U,X,"bindMatrixInverse");let Mn=X.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Mt.setValue(U,"boneTexture",Mn.boneTexture,L))}X.isBatchedMesh&&(Mt.setOptional(U,X,"batchingTexture"),Mt.setValue(U,"batchingTexture",X._matricesTexture,L),Mt.setOptional(U,X,"batchingIdTexture"),Mt.setValue(U,"batchingIdTexture",X._indirectTexture,L),Mt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&Mt.setValue(U,"batchingColorTexture",X._colorsTexture,L));let ur=K.morphAttributes;if((ur.position!==void 0||ur.normal!==void 0||ur.color!==void 0)&&Xe.update(X,K,In),(un||ze.receiveShadow!==X.receiveShadow)&&(ze.receiveShadow=X.receiveShadow,Mt.setValue(U,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Xn.envMap.value=Oe,Xn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(Xn.envMapIntensity.value=W.environmentIntensity),un&&(Mt.setValue(U,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&sm(Xn,hr),Me&&J.fog===!0&&Se.refreshFogUniforms(Xn,Me),Se.refreshMaterialUniforms(Xn,J,k,ee,p.state.transmissionRenderTarget[C.id]),Os.upload(U,mu(ze),Xn,L)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Os.upload(U,mu(ze),Xn,L),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Mt.setValue(U,"center",X.center),Mt.setValue(U,"modelViewMatrix",X.modelViewMatrix),Mt.setValue(U,"normalMatrix",X.normalMatrix),Mt.setValue(U,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Mn=J.uniformsGroups;for(let bi=0,Ei=Mn.length;bi<Ei;bi++){let _u=Mn[bi];O.update(_u,In),O.bind(_u,In)}}return In}function sm(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function rm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,W,K){Ae.get(C.texture).__webglTexture=W,Ae.get(C.depthTexture).__webglTexture=K;let J=Ae.get(C);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,W){let K=Ae.get(C);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,K=0){T=C,S=W,w=K;let J=!0,X=null,Me=!1,Pe=!1;if(C){let Oe=Ae.get(C);if(Oe.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(Oe.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Oe.__hasExternalTextures)L.rebindTextures(C,Ae.get(C.texture).__webglTexture,Ae.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Be=C.depthTexture;if(Oe.__boundDepthTexture!==Be){if(Be!==null&&Ae.has(Be)&&(C.width!==Be.image.width||C.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}let Ze=C.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Pe=!0);let Ke=Ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[W])?X=Ke[W][K]:X=Ke[W],Me=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?X=Ae.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?X=Ke[K]:X=Ke,A.copy(C.viewport),I.copy(C.scissor),D=C.scissorTest}else A.copy(he).multiplyScalar(k).floor(),I.copy(Ee).multiplyScalar(k).floor(),D=Re;if(ve.bindFramebuffer(U.FRAMEBUFFER,X)&&J&&ve.drawBuffers(C,X),ve.viewport(A),ve.scissor(I),ve.setScissorTest(D),Me){let Oe=Ae.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Oe.__webglTexture,K)}else if(Pe){let Oe=Ae.get(C.texture),Ze=W||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.__webglTexture,K||0,Ze)}y=-1},this.readRenderTargetPixels=function(C,W,K,J,X,Me,Pe){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe){ve.bindFramebuffer(U.FRAMEBUFFER,Fe);try{let Oe=C.texture,Ze=Oe.format,Ke=Oe.type;if(!xe.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-J&&K>=0&&K<=C.height-X&&U.readPixels(W,K,J,X,ye.convert(Ze),ye.convert(Ke),Me)}finally{let Oe=T!==null?Ae.get(T).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,W,K,J,X,Me,Pe){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe){let Oe=C.texture,Ze=Oe.format,Ke=Oe.type;if(!xe.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=C.width-J&&K>=0&&K<=C.height-X){ve.bindFramebuffer(U.FRAMEBUFFER,Fe);let Be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.bufferData(U.PIXEL_PACK_BUFFER,Me.byteLength,U.STREAM_READ),U.readPixels(W,K,J,X,ye.convert(Ze),ye.convert(Ke),0);let st=T!==null?Ae.get(T).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,st);let _t=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await u0(U,_t,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Me),U.deleteBuffer(Be),U.deleteSync(_t),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,W=null,K=0){C.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1]);let J=Math.pow(2,-K),X=Math.floor(C.image.width*J),Me=Math.floor(C.image.height*J),Pe=W!==null?W.x:0,Fe=W!==null?W.y:0;L.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Pe,Fe,X,Me),ve.unbindTexture()},this.copyTextureToTexture=function(C,W,K=null,J=null,X=0){C.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,C=arguments[1],W=arguments[2],X=arguments[3]||0,K=null);let Me,Pe,Fe,Oe,Ze,Ke,Be,st,_t,yt=C.isCompressedTexture?C.mipmaps[X]:C.image;K!==null?(Me=K.max.x-K.min.x,Pe=K.max.y-K.min.y,Fe=K.isBox3?K.max.z-K.min.z:1,Oe=K.min.x,Ze=K.min.y,Ke=K.isBox3?K.min.z:0):(Me=yt.width,Pe=yt.height,Fe=yt.depth||1,Oe=0,Ze=0,Ke=0),J!==null?(Be=J.x,st=J.y,_t=J.z):(Be=0,st=0,_t=0);let nn=ye.convert(W.format),ot=ye.convert(W.type),ze;W.isData3DTexture?(L.setTexture3D(W,0),ze=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(L.setTexture2DArray(W,0),ze=U.TEXTURE_2D_ARRAY):(L.setTexture2D(W,0),ze=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let ii=U.getParameter(U.UNPACK_ROW_LENGTH),at=U.getParameter(U.UNPACK_IMAGE_HEIGHT),In=U.getParameter(U.UNPACK_SKIP_PIXELS),fs=U.getParameter(U.UNPACK_SKIP_ROWS),un=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,yt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Oe),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ke);let hr=C.isDataArrayTexture||C.isData3DTexture,Mt=W.isDataArrayTexture||W.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Xn=Ae.get(C),ur=Ae.get(W),Mn=Ae.get(Xn.__renderTarget),bi=Ae.get(ur.__renderTarget);ve.bindFramebuffer(U.READ_FRAMEBUFFER,Mn.__webglFramebuffer),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let Ei=0;Ei<Fe;Ei++)hr&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(C).__webglTexture,X,Ke+Ei),C.isDepthTexture?(Mt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(W).__webglTexture,X,_t+Ei),U.blitFramebuffer(Oe,Ze,Me,Pe,Be,st,Me,Pe,U.DEPTH_BUFFER_BIT,U.NEAREST)):Mt?U.copyTexSubImage3D(ze,X,Be,st,_t+Ei,Oe,Ze,Me,Pe):U.copyTexSubImage2D(ze,X,Be,st,_t+Ei,Oe,Ze,Me,Pe);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Mt?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(ze,X,Be,st,_t,Me,Pe,Fe,nn,ot,yt.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(ze,X,Be,st,_t,Me,Pe,Fe,nn,yt.data):U.texSubImage3D(ze,X,Be,st,_t,Me,Pe,Fe,nn,ot,yt):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,X,Be,st,Me,Pe,nn,ot,yt.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,X,Be,st,yt.width,yt.height,nn,yt.data):U.texSubImage2D(U.TEXTURE_2D,X,Be,st,Me,Pe,nn,ot,yt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ii),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,at),U.pixelStorei(U.UNPACK_SKIP_PIXELS,In),U.pixelStorei(U.UNPACK_SKIP_ROWS,fs),U.pixelStorei(U.UNPACK_SKIP_IMAGES,un),X===0&&W.generateMipmaps&&U.generateMipmap(ze),ve.unbindTexture()},this.copyTextureToTexture3D=function(C,W,K=null,J=null,X=0){return C.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,C=arguments[2],W=arguments[3],X=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,W,K,J,X)},this.initRenderTarget=function(C){Ae.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),ve.unbindTexture()},this.resetState=function(){S=0,w=0,T=null,ve.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}},sa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ra=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},kc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sc,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jt=new P,oa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Fn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bn=class extends _i{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gr=new P,Cs=new P,Ps=new P,Is=new ne,_r=new ne,sf=new je,Io=new P,vr=new P,Lo=new P,vd=new ne,Ll=new ne,yd=new ne,Jn=class extends Ct{constructor(e=new Bn){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new kc(t,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new oa(i,3,0,!1)),Rs.setAttribute("uv",new oa(i,2,3,!1))}this.geometry=Rs,this.material=e,this.center=new ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),sf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Ps.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Do(Io.set(-.5,-.5,0),Ps,o,Cs,s,r),Do(vr.set(.5,-.5,0),Ps,o,Cs,s,r),Do(Lo.set(.5,.5,0),Ps,o,Cs,s,r),vd.set(0,0),Ll.set(1,0),yd.set(1,1);let a=e.ray.intersectTriangle(Io,vr,Lo,!1,gr);if(a===null&&(Do(vr.set(-.5,.5,0),Ps,o,Cs,s,r),Ll.set(0,1),a=e.ray.intersectTriangle(Io,Lo,vr,!1,gr),a===null))return;let l=e.ray.origin.distanceTo(gr);l<e.near||l>e.far||t.push({distance:l,point:gr.clone(),uv:Li.getInterpolation(gr,Io,vr,Lo,vd,Ll,yd,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Hc=class extends rn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=pn,h=pn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},aa=class extends it{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new je,Md=new je,Uo=[],xd=new gi,o1=new je,yr=new we,Mr=new Fi,qs=class extends we{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new aa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,o1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ls),xd.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ls),Mr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(i),e.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Md.multiplyMatrices(i,Ls),yr.matrixWorld=Md,yr.raycast(e,Uo);for(let o=0,a=Uo.length;o<a;o++){let l=Uo[o];l.instanceId=r,l.object=this,t.push(l)}Uo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hc(new Float32Array(s*this.count),s,this.count,gh,Yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},zc=class extends _i{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sd=new je,Vc=new ns,No=new Fi,Fo=new P,jn=class extends Ct{constructor(e=new rt,t=new zc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;Sd.copy(s).invert(),Vc.copy(e.ray).applyMatrix4(Sd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);Fo.fromBufferAttribute(u,m),bd(Fo,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Fo.fromBufferAttribute(u,g),bd(Fo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};kn=class extends rn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ne:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new P,s=[],r=[],o=[],a=new P,l=new je;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ur=class extends En{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ne){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gc=class extends Ur{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Oo=new P,Dl=new Sh,Ul=new Sh,Nl=new Sh,Yt=class extends En{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Oo.subVectors(s[0],s[1]).add(s[0]),c=Oo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Dl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Ul.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Nl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ul.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Nl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Dl.calc(l),Ul.calc(l),Nl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};la=class extends En{constructor(e=new ne,t=new ne,i=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ne){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wc=class extends En{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y),Rr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends En{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends En{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends En{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ar(e,s.x,r.x,o.x),Ar(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends En{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ar(e,s.x,r.x,o.x),Ar(e,s.y,r.y,o.y),Ar(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Ed(a,l.x,c.x,h.x,u.x),Ed(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},fa=Object.freeze({__proto__:null,ArcCurve:Gc,CatmullRomCurve3:Yt,CubicBezierCurve:la,CubicBezierCurve3:Wc,EllipseCurve:Ur,LineCurve:ca,LineCurve3:Nr,QuadraticBezierCurve:ha,QuadraticBezierCurve3:ua,SplineCurve:da}),Xc=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fa[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new fa[s.type]().fromJSON(s))}return this}},pa=class extends Xc{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ca(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ha(this.currentPoint.clone(),new ne(e,t),new ne(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new la(this.currentPoint.clone(),new ne(e,t),new ne(i,s),new ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new da(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Ur(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},is=class n extends rt{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Dt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new P,d=new ne,f=new P,g=new P,_=new P,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let b=0;b<=t;b++){let M=i+b*h*s,v=Math.sin(M),E=Math.cos(M);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*E,o.push(u.x,u.y,u.z),d.x=b/t,d.y=S/(e.length-1),a.push(d.x,d.y);let w=l[3*S+0]*v,T=l[3*S+1],y=l[3*S+0]*E;c.push(w,T,y)}}for(let b=0;b<t;b++)for(let M=0;M<e.length-1;M++){let v=M+b*e.length,E=v,S=v+e.length,w=v+e.length+1,T=v+1;r.push(E,S,T),r.push(w,T,S)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},vi=class n extends rt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class n extends rt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=i/2,p=0;b(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2));function b(){let v=new P,E=new P,S=0,w=(t-e)/i;for(let T=0;T<=r;T++){let y=[],x=T/r,A=x*(t-e)+e;for(let I=0;I<=s;I++){let D=I/s,N=D*l+a,H=Math.sin(N),z=Math.cos(N);E.x=A*H,E.y=-x*i+m,E.z=A*z,u.push(E.x,E.y,E.z),v.set(H,w,z).normalize(),d.push(v.x,v.y,v.z),f.push(D,1-x),y.push(g++)}_.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){let x=_[y][T],A=_[y+1][T],I=_[y+1][T+1],D=_[y][T+1];(e>0||y!==0)&&(h.push(x,A,D),S+=3),(t>0||y!==r-1)&&(h.push(A,I,D),S+=3)}c.addGroup(p,S,0),p+=S}function M(v){let E=g,S=new ne,w=new P,T=0,y=v===!0?e:t,x=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;let A=g;for(let I=0;I<=s;I++){let N=I/s*l+a,H=Math.cos(N),z=Math.sin(N);w.x=y*z,w.y=m*x,w.z=y*H,u.push(w.x,w.y,w.z),d.push(0,x,0),S.x=H*.5+.5,S.y=z*.5*x+.5,f.push(S.x,S.y),g++}for(let I=0;I<s;I++){let D=E+I,N=A+I;v===!0?h.push(N,N+1,D):h.push(N+1,N,D),T+=3}c.addGroup(p,T,v===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hn=class n extends bt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oi=class extends pa{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new pa().fromJSON(s))}return this}},p1={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=rf(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=y1(n,e,r,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)u=n[g],d=n[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Fr(r,o,t,a,l,f,0),o}};Ni=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];wd(e),Ad(i,e);let o=e.length;t.forEach(wd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ad(i,t[l]);let a=p1.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Ys=class n extends rt{constructor(e=new Oi([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:I1,M,v=!1,E,S,w,T;p&&(M=p.getSpacedPoints(h),v=!0,d=!1,E=p.computeFrenetFrames(h,!1),S=new P,w=new P,T=new P),d||(m=0,f=0,g=0,_=0);let y=a.extractPoints(c),x=y.shape,A=y.holes;if(!Ni.isClockWise(x)){x=x.reverse();for(let q=0,oe=A.length;q<oe;q++){let U=A[q];Ni.isClockWise(U)&&(A[q]=U.reverse())}}let D=Ni.triangulateShape(x,A),N=x;for(let q=0,oe=A.length;q<oe;q++){let U=A[q];x=x.concat(U)}function H(q,oe,U){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(oe,U)}let z=x.length,ee=D.length;function k(q,oe,U){let ce,ue,xe,ve=q.x-oe.x,Ue=q.y-oe.y,Ae=U.x-q.x,L=U.y-q.y,R=ve*ve+Ue*Ue,Y=ve*L-Ue*Ae;if(Math.abs(Y)>Number.EPSILON){let le=Math.sqrt(R),fe=Math.sqrt(Ae*Ae+L*L),ae=oe.x-Ue/le,De=oe.y+ve/le,Se=U.x-L/fe,Ce=U.y+Ae/fe,Qe=((Se-ae)*L-(Ce-De)*Ae)/(ve*L-Ue*Ae);ce=ae+ve*Qe-q.x,ue=De+Ue*Qe-q.y;let pe=ce*ce+ue*ue;if(pe<=2)return new ne(ce,ue);xe=Math.sqrt(pe/2)}else{let le=!1;ve>Number.EPSILON?Ae>Number.EPSILON&&(le=!0):ve<-Number.EPSILON?Ae<-Number.EPSILON&&(le=!0):Math.sign(Ue)===Math.sign(L)&&(le=!0),le?(ce=-Ue,ue=ve,xe=Math.sqrt(R)):(ce=ve,ue=Ue,xe=Math.sqrt(R/2))}return new ne(ce/xe,ue/xe)}let $=[];for(let q=0,oe=N.length,U=oe-1,ce=q+1;q<oe;q++,U++,ce++)U===oe&&(U=0),ce===oe&&(ce=0),$[q]=k(N[q],N[U],N[ce]);let re=[],he,Ee=$.concat();for(let q=0,oe=A.length;q<oe;q++){let U=A[q];he=[];for(let ce=0,ue=U.length,xe=ue-1,ve=ce+1;ce<ue;ce++,xe++,ve++)xe===ue&&(xe=0),ve===ue&&(ve=0),he[ce]=k(U[ce],U[xe],U[ve]);re.push(he),Ee=Ee.concat(he)}for(let q=0;q<m;q++){let oe=q/m,U=f*Math.cos(oe*Math.PI/2),ce=g*Math.sin(oe*Math.PI/2)+_;for(let ue=0,xe=N.length;ue<xe;ue++){let ve=H(N[ue],$[ue],ce);F(ve.x,ve.y,-U)}for(let ue=0,xe=A.length;ue<xe;ue++){let ve=A[ue];he=re[ue];for(let Ue=0,Ae=ve.length;Ue<Ae;Ue++){let L=H(ve[Ue],he[Ue],ce);F(L.x,L.y,-U)}}}let Re=g+_;for(let q=0;q<z;q++){let oe=d?H(x[q],Ee[q],Re):x[q];v?(w.copy(E.normals[0]).multiplyScalar(oe.x),S.copy(E.binormals[0]).multiplyScalar(oe.y),T.copy(M[0]).add(w).add(S),F(T.x,T.y,T.z)):F(oe.x,oe.y,0)}for(let q=1;q<=h;q++)for(let oe=0;oe<z;oe++){let U=d?H(x[oe],Ee[oe],Re):x[oe];v?(w.copy(E.normals[q]).multiplyScalar(U.x),S.copy(E.binormals[q]).multiplyScalar(U.y),T.copy(M[q]).add(w).add(S),F(T.x,T.y,T.z)):F(U.x,U.y,u/h*q)}for(let q=m-1;q>=0;q--){let oe=q/m,U=f*Math.cos(oe*Math.PI/2),ce=g*Math.sin(oe*Math.PI/2)+_;for(let ue=0,xe=N.length;ue<xe;ue++){let ve=H(N[ue],$[ue],ce);F(ve.x,ve.y,u+U)}for(let ue=0,xe=A.length;ue<xe;ue++){let ve=A[ue];he=re[ue];for(let Ue=0,Ae=ve.length;Ue<Ae;Ue++){let L=H(ve[Ue],he[Ue],ce);v?F(L.x,L.y+M[h-1].y,M[h-1].x+U):F(L.x,L.y,u+U)}}}te(),B();function te(){let q=s.length/3;if(d){let oe=0,U=z*oe;for(let ce=0;ce<ee;ce++){let ue=D[ce];V(ue[2]+U,ue[1]+U,ue[0]+U)}oe=h+m*2,U=z*oe;for(let ce=0;ce<ee;ce++){let ue=D[ce];V(ue[0]+U,ue[1]+U,ue[2]+U)}}else{for(let oe=0;oe<ee;oe++){let U=D[oe];V(U[2],U[1],U[0])}for(let oe=0;oe<ee;oe++){let U=D[oe];V(U[0]+z*h,U[1]+z*h,U[2]+z*h)}}i.addGroup(q,s.length/3-q,0)}function B(){let q=s.length/3,oe=0;G(N,oe),oe+=N.length;for(let U=0,ce=A.length;U<ce;U++){let ue=A[U];G(ue,oe),oe+=ue.length}i.addGroup(q,s.length/3-q,1)}function G(q,oe){let U=q.length;for(;--U>=0;){let ce=U,ue=U-1;ue<0&&(ue=q.length-1);for(let xe=0,ve=h+m*2;xe<ve;xe++){let Ue=z*xe,Ae=z*(xe+1),L=oe+ce+Ue,R=oe+ue+Ue,Y=oe+ue+Ae,le=oe+ce+Ae;Z(L,R,Y,le)}}}function F(q,oe,U){l.push(q),l.push(oe),l.push(U)}function V(q,oe,U){se(q),se(oe),se(U);let ce=s.length/3,ue=b.generateTopUV(i,s,ce-3,ce-2,ce-1);_e(ue[0]),_e(ue[1]),_e(ue[2])}function Z(q,oe,U,ce){se(q),se(oe),se(ce),se(oe),se(U),se(ce);let ue=s.length/3,xe=b.generateSideWallUV(i,s,ue-6,ue-3,ue-2,ue-1);_e(xe[0]),_e(xe[1]),_e(xe[3]),_e(xe[1]),_e(xe[2]),_e(xe[3])}function se(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function _e(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return L1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fa[s.type]().fromJSON(s)),new n(i,e.options)}},I1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ne(r,o),new ne(a,l),new ne(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ne(o,1-l),new ne(c,1-u),new ne(d,1-g),new ne(_,1-p)]:[new ne(a,1-l),new ne(h,1-u),new ne(f,1-g),new ne(m,1-p)]}};ma=class n extends rt{constructor(e=new Oi([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;Ni.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];Ni.isClockWise(b)===!0&&(g[m]=b.reverse())}let _=Ni.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];f=f.concat(b)}for(let m=0,p=f.length;m<p;m++){let b=f[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=_.length;m<p;m++){let b=_[m],M=b[0]+u,v=b[1]+u,E=b[2]+u;i.push(M,v,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return D1(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};vt=class n extends rt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let b=[],M=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let S=E/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(S+v,1-M),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let M=h[p][b+1],v=h[p][b],E=h[p+1][b],S=h[p+1][b+1];(p!==0||o>0)&&f.push(M,v,S),(p!==i-1||l<Math.PI)&&f.push(v,E,S)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Pt=class n extends rt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},yi=class n extends rt{constructor(e=new ua(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new ne,h=new P,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2));function _(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),b(),p()}function m(M){h=e.getPointAt(M/t,h);let v=o.normals[M],E=o.binormals[M];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,T=Math.sin(w),y=-Math.cos(w);l.x=y*v.x+T*E.x,l.y=y*v.y+T*E.y,l.z=y*v.z+T*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let E=(s+1)*(M-1)+(v-1),S=(s+1)*M+(v-1),w=(s+1)*M+v,T=(s+1)*(M-1)+v;g.push(E,S,T),g.push(S,w,T)}}function b(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)c.x=M/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new fa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ga=class extends pt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},qe=class extends _i{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qd,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_a=class extends qe{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};Zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zc=class extends Zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bu:r=e,a=2*t-i;break;case Eu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bu:o=e,l=2*i-t;break;case Eu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+b*o[c+E]+M*o[l+E]+v*o[u+E];return r}},$c=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Kc=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ho(t,this.TimeBufferType),this.values=Ho(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ho(e.times,Array),values:Ho(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yo:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&U1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=xc;rs=class extends zn{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Yo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;Jc=class extends zn{};Jc.prototype.ValueTypeName="color";jc=class extends zn{};jc.prototype.ValueTypeName="number";Qc=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},va=class extends zn{InterpolantFactoryMethodLinear(e){return new Qc(this.times,this.values,this.getValueSize(),e)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;os=class extends zn{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Yo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;eh=class extends zn{};eh.prototype.ValueTypeName="vector";th=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},N1=new th,nh=class{constructor(e){this.manager=e!==void 0?e:N1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};nh.DEFAULT_MATERIAL_NAME="__DEFAULT";kr=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ya=class extends kr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fl=new je,Rd=new P,Cd=new P,Ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rd),Cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cd),t.updateMatrixWorld(),Fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pd=new je,xr=new P,Ol=new P,ih=class extends Ma{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),xr.setFromMatrixPosition(e.matrixWorld),i.position.copy(xr),Ol.copy(i.position),Ol.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ol),i.updateMatrixWorld(),s.makeTranslation(-xr.x,-xr.y,-xr.z),Pd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pd)}},Bi=class extends kr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},sh=class extends Ma{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},$s=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Id(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Id();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};bh="\\[\\]\\.:\\/",F1=new RegExp("["+bh+"]","g"),Eh="[^"+bh+"]",O1="[^"+bh.replace("\\.","")+"]",B1=/((?:WC+[\/:])*)/.source.replace("WC",Eh),k1=/(WCOD+)?/.source.replace("WCOD",O1),H1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),z1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),V1=new RegExp("^"+B1+k1+H1+z1+"$"),G1=["material","materials","bones","map"],rh=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F1,"")}static parseTrackName(e){let t=V1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);G1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=rh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];uS=new Float32Array(1),Ld=new je,xa=class{constructor(e,t,i=0,s=1/0){this.ray=new ns(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ld.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ld),this}intersectObject(e,t=!0,i=[]){return oh(e,this,i,t),i.sort(Dd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)oh(e[s],this,i,t);return i.sort(Dd),i}};zr=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Sa=class extends mi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ah}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ah)});function X1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function q1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Y1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hf),this.state=mt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Z1(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case as.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=mt.DOLLY;break;case as.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=mt.ROTATE}break;case as.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(wh)}function $1(n){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function K1(n){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(n.preventDefault(),this.dispatchEvent(wh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(hf))}function J1(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function j1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ls.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=mt.TOUCH_ROTATE;break;case ls.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case ls.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=mt.TOUCH_DOLLY_PAN;break;case ls.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(wh)}function Q1(n){switch(this._trackPointer(n),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=mt.NONE}}function eM(n){this.enabled!==!1&&n.preventDefault()}function tM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var lf,wh,hf,Aa,cf,W1,Bt,ln,mt,Th,Ra,uf=It(()=>{an();lf={type:"change"},wh={type:"start"},hf={type:"end"},Aa=new ns,cf=new Nn,W1=Math.cos(70*on.DEG2RAD),Bt=new P,ln=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Th=1e-6,Ra=class extends Sa{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:as.ROTATE,MIDDLE:as.DOLLY,RIGHT:as.PAN},this.touches={ONE:ls.ROTATE,TWO:ls.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new gn,this._lastTargetPosition=new P,this._quat=new gn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zr,this._sphericalDelta=new zr,this._scale=1,this._panOffset=new P,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new P,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=q1.bind(this),this._onPointerDown=X1.bind(this),this._onPointerUp=Y1.bind(this),this._onContextMenu=eM.bind(this),this._onMouseWheel=K1.bind(this),this._onKeyDown=J1.bind(this),this._onTouchStart=j1.bind(this),this._onTouchMove=Q1.bind(this),this._onMouseDown=Z1.bind(this),this._onMouseMove=$1.bind(this),this._interceptControlDown=tM.bind(this),this._interceptControlUp=nM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(lf),this.update(),this.state=mt.NONE}update(e=null){let t=this.object.position;Bt.copy(t).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ln:i>Math.PI&&(i-=ln),s<-Math.PI?s+=ln:s>Math.PI&&(s-=ln),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Bt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Aa.origin.copy(this.object.position),Aa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Aa.direction))<W1?this.object.lookAt(this.target):(cf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Aa.intersectPlane(cf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Th||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Th||this._lastTargetPosition.distanceToSquared(this.target)>Th?(this.dispatchEvent(lf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ln/60*this.autoRotateSpeed*e:ln/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bt.setFromMatrixColumn(t,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,t){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(t,1):(Bt.setFromMatrixColumn(t,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Bt.copy(s).sub(this.target);let r=Bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});var Ca,Ah=It(()=>{Ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var vn,iM,Rh,sM,Hi,js=It(()=>{an();vn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iM=new Ws(-1,1,1,-1,0,1),Rh=class extends rt{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},sM=new Rh,Hi=class{constructor(e){this._mesh=new we(sM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Pa,df=It(()=>{an();js();Pa=class extends vn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ki.clone(e.uniforms),this.material=new pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Hi(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Xr,Ia,Ch=It(()=>{js();Xr=class extends vn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ia=class extends vn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Qs,ff=It(()=>{an();Ah();df();Ch();Ch();Qs=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ne);this._width=i.width,this._height=i.height,t=new Xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pa(Ca),this.copyPass.material.blending=Zn,this.clock=new $s}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xr!==void 0&&(o instanceof Xr?i=!0:o instanceof Ia&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var La,pf=It(()=>{an();js();La=class extends vn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ke}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}});var mf,gf=It(()=>{an();mf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var er,_f=It(()=>{an();js();Ah();gf();er=class n extends vn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ne(e.x,e.y):new ne(256,256),this.clearColor=new ke(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xt(r,o,{type:_n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Xt(r,o,{type:_n});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Xt(r,o,{type:_n});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=mf;this.highPassUniforms=ki.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ne(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ca;this.copyUniforms=ki.clone(h.uniforms),this.blendMaterial=new pt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Wt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ke,this.oldClearAlpha=1,this.basic=new en,this.fsQuad=new Hi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ne(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new pt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new pt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};er.BlurDirectionX=new ne(1,0);er.BlurDirectionY=new ne(0,1)});var vf,yf=It(()=>{vf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var Da,Mf=It(()=>{an();js();yf();Da=class extends vn{constructor(){super();let e=vf;this.uniforms=ki.clone(e.uniforms),this.material=new ga({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Hi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ch?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});function zi(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new kn(i);return s.colorSpace=At,s}function nr(n="255,236,170",e=128){return zi(e,e,(t,i)=>{let s=t.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);s.addColorStop(0,`rgba(${n},0.85)`),s.addColorStop(.35,`rgba(${n},0.28)`),s.addColorStop(1,`rgba(${n},0)`),t.fillStyle=s,t.fillRect(0,0,i,i)})}function oM(n,e=256){return zi(e,e,(t,i)=>{let s=t.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);s.addColorStop(0,`rgba(${n},0.9)`),s.addColorStop(.2,`rgba(${n},0.42)`),s.addColorStop(.5,`rgba(${n},0.14)`),s.addColorStop(1,`rgba(${n},0)`),t.fillStyle=s,t.fillRect(0,0,i,i)})}function aM(){return zi(64,64,n=>{let e=n.createRadialGradient(32,32,0,32,32,30);e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.5,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.beginPath(),n.arc(32,32,30,0,Math.PI*2),n.fill()})}function et(n){let e=new ke(n);return[e.r,e.g,e.b]}function ge(n,e,t,i=0,s=0,r=0,o=1,a=1,l=1,c=0,h=0,u=0,d=null,f=null,g=null,_=null){tr.position.set(i,s,r),tr.rotation.set(c,h,u),tr.scale.set(o,a,l),tr.updateMatrix(),_&&tr.matrix.premultiply(_),n.add(e,tr.matrix,t,d,f,g)}function hM(n,e){let t=new vt(70,32,20),i=new pt({side:Vt,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new ke(e.skyTop)},uMid:{value:new ke(e.skyMid)},uHor:{value:new ke(e.skyHorizon)},uWarm:{value:new ke(e.skyWarm)},uWarmMix:{value:e.skyWarmMix},uBand:{value:e.skyBand||.17},uFlash:{value:new P(0,0,0)}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),s=new we(t,i);return s.renderOrder=-10,n.add(s),s}function uM(n,e,t){let s=new Float32Array(2100),r=new Float32Array(700),o=new Float32Array(700),a=new Float32Array(700*3);for(let u=0;u<700;u++){let d=t()*Math.PI*2,f=Math.acos(t()*.85+.08),g=62;s[u*3]=g*Math.sin(f)*Math.cos(d),s[u*3+1]=g*Math.cos(f),s[u*3+2]=g*Math.sin(f)*Math.sin(d),r[u]=t()*Math.PI*2,o[u]=.5+t()*1.4;let m=e.goldStarRatio>0&&t()<e.goldStarRatio?e.starGold:e.starCool,p=.9+t()*.2;a[u*3]=m[0]*p,a[u*3+1]=m[1]*p,a[u*3+2]=m[2]*p}let l=new rt;l.setAttribute("position",new it(s,3)),l.setAttribute("aPhase",new it(r,1)),l.setAttribute("aSize",new it(o,1)),l.setAttribute("aColor",new it(a,3));let c=new pt({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:Fa},vertexShader:`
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
      }`}),h=new jn(l,c);return n.add(h),h}function dM(n,e){let t=new Rt,i=new we(new vt(e.moonR,24,24),new en({color:e.moonColor,fog:!1}));t.add(i);let s=new Jn(new Bn({map:oM(e.moonHalo,256),transparent:!0,blending:Wt,depthWrite:!1,fog:!1,opacity:.95}));s.scale.setScalar(e.moonHaloScale),t.add(s);let r=e.moonPosNarrow&&innerWidth/innerHeight<.75?e.moonPosNarrow:e.moonPos;return t.position.set(r[0],r[1],r[2]),n.add(t),t}function fM(n,e,t,i){let s=new qe({color:t.ground,roughness:1,metalness:0}),r=new we(new vi(62,56),s);r.rotation.x=-Math.PI/2,r.receiveShadow=!!e.shadows,n.add(r);let o=zi(256,256,(c,h)=>{let u=c.createRadialGradient(h/2,h/2,0,h/2,h/2,h/2);u.addColorStop(0,t.glowStops[0]),u.addColorStop(.42,t.glowStops[1]),u.addColorStop(1,t.glowStops[2]),c.fillStyle=u,c.fillRect(0,0,h,h)}),a=new we(new bn(10,10),new en({map:o,transparent:!0,blending:Wt,depthWrite:!1,opacity:t.glowOpacity,fog:!1}));a.rotation.x=-Math.PI/2,a.position.y=.02,a.renderOrder=1,n.add(a);let l=null;if(e.sparkle){let h=new Float32Array(780),u=new Float32Array(260);for(let _=0;_<260;_++){let m=2+i()*14,p=i()*Math.PI*2;h[_*3]=Math.cos(p)*m,h[_*3+1]=.02+i()*.03,h[_*3+2]=Math.sin(p)*m,u[_]=i()*Math.PI*2}let d=new rt;d.setAttribute("position",new it(h,3)),d.setAttribute("aPhase",new it(u,1));let f=new pt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uTime:Fa,uColor:{value:new P(t.sparkle[0],t.sparkle[1],t.sparkle[2])}},vertexShader:`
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
        }`}),g=new jn(d,f);n.add(g),l=f}return{ground:r,sparkles:l,glow:a}}function pM(n,e,t,i){let s=e.snowCount||480,r=new Float32Array(s*3),o=new Float32Array(s),a=new Float32Array(s*3),l=new Float32Array(s),c=[[.85,.1,.06],[.95,.52,.14],[.95,.28,.42]];for(let f=0;f<s;f++){r[f*3]=(i()-.5)*44,r[f*3+1]=i()*13,r[f*3+2]=(i()-.5)*44,o[f]=i()*1e3;let g=t.confetti>0&&i()<t.confetti;l[f]=g?1:0;let _=g?c[Math.floor(i()*c.length)]:t.snowTint;a[f*3]=_[0],a[f*3+1]=_[1],a[f*3+2]=_[2]}let h=new rt;h.setAttribute("position",new it(r,3)),h.setAttribute("aSeed",new it(o,1)),h.setAttribute("aTint",new it(a,3)),h.setAttribute("aKind",new it(l,1));let u=new pt({transparent:!0,depthWrite:!1,blending:Di,uniforms:{uTime:Fa,uMap:{value:aM()},uSize:{value:e.snowSize||11},uOpacity:{value:t.snowOpacity}},vertexShader:`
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
      }`}),d=new jn(h,u);return d.frustumCulled=!1,n.add(d),u}function mM(n,e,t,i,s){let r=new yn,o=i==="festive",a=new vt(1,14,10),l=new vt(1,8,6),c=new qt(1,1,1),h=new bt(1,1,1,8),u=new Pt(1,.24,6,16),d=et(15988479),f=et(2105386),g=et(15238703),_=et(s&&s.red?s.red:13777452),m=et(11085600),p=et(15777123),b=et(16774623),M=et(5913122),v=new je().compose(new P(4.4,0,-3.6),new gn().setFromAxisAngle(new P(0,1,0),-.2),new P(1,1,1)),E=(A,I,D,N,H,z,ee,k,$=0,re=0,he=0)=>ge(r,A,I,D,N,H,z,ee,k,$,re,he,null,null,null,v);if(E(a,d,0,.5,0,.53,.5,.53),E(a,d,0,1.14,0,.37,.36,.37),E(a,d,0,1.64,0,.255,.25,.255),E(l,f,-.09,1.72,.215,.032,.036,.02),E(l,f,.09,1.72,.215,.032,.036,.02),E(new Hn(.045,.2,10),g,0,1.65,.33,1,1,1,Math.PI/2,0,0),E(l,f,0,1.28,.335,.034,.034,.02),E(l,f,0,1.1,.345,.034,.034,.02),E(u,_,0,1.43,0,.21,.21,.24,Math.PI/2,0,0),E(c,_,.17,1.25,.2,.1,.34,.055,0,0,.25),!o)E(h,_,0,1.95,0,.16,.24,.16),E(u,b,0,1.86,0,.185,.185,.185,Math.PI/2,0,0),E(l,b,0,2.09,0,.06,.06,.06),E(h,M,-.46,1.56,0,.02,.62,.02,0,0,1.2),E(h,M,.46,1.56,0,.02,.62,.02,0,0,-1.2);else{let A=new vt(.3,14,8,0,Math.PI*2,0,Math.PI*.44);E(A,_,0,1.72,0,1.05,1,1.05),E(u,b,0,1.785,0,.285,.285,.3,Math.PI/2,0,0),E(l,_,-.145,2,-.02,.085,.09,.06),E(l,_,.145,2,-.02,.085,.09,.06),E(l,p,-.145,2,.04,.048,.052,.03),E(l,p,.145,2,.04,.048,.052,.03),E(c,p,0,1.928,.246,.12,.022,.02,-.55,0,0),E(c,p,0,1.9,.263,.12,.022,.02,-.55,0,0),E(c,p,0,1.87,.28,.12,.022,.02,-.55,0,0),E(c,p,0,1.9,.264,.022,.075,.02,-.55,0,0),E(h,M,.44,1.56,.02,.02,.42,.02,0,0,-1.15),E(h,_,.655,1.29,.05,.008,.76,.008,0,0,.05);for(let I=0;I<6;I++){let D=1.56-I*.115,N=I%2===0?1:-1,H=.655+N*.05,z=N*.34;E(h,_,H,D,.05,.03,.1,.03,0,0,z),E(h,p,H-N*.018,D+.048,.05,.033,.016,.033,0,0,z),E(h,p,H+N*.018,D-.048,.05,.033,.016,.033,0,0,z)}}let S=(A,I)=>{let D=A/I*Math.PI*2+.45+(t()-.5)*.45,N=(o?3.55:1.96)+t()*(o?.35:.55);return{x:Math.cos(D)*N,z:Math.sin(D)*N,ry:t()*Math.PI}},w=(A,I,D,N,H,z,ee,k=1.06)=>{let $=N;ge(r,c,z,A,H/2,I,N,H,$,0,D,0),ge(r,c,z,A,H+.01,I,N*k,.06,$*k,0,D,0);let re=Math.cos(D),he=Math.sin(D);ge(r,c,ee,A,H/2,I,N*1.03,H*1.01,N*.16,0,D,0),ge(r,c,ee,A,H/2,I,N*.16,H*1.01,$*1.03,0,D,0),ge(r,l,ee,A-he*N*.16,H+.1,I-re*N*.16,N*.17,.055,N*.1,0,D,.35),ge(r,l,ee,A+he*N*.16,H+.1,I+re*N*.16,N*.17,.055,N*.1,0,D,-.35),ge(r,l,ee,A,H+.11,I,N*.07,.06,N*.07,0,D,0)};if(o){let A=[[et(14697262),p],[et(11085600),p],[et(14263361),m],[et(16774623),_]];for(let D=0;D<4;D++){let N=S(D,7),H=.36+t()*.22,z=.26+t()*.18;w(N.x,N.z,N.ry,H,z,A[D][0],A[D][1])}[[2.35,2.85,.55,-.12],[2.12,3.05,.62,.1],[1.88,3.25,.68,-.06]].forEach(([D,N,H,z],ee)=>{let $=.3+ee*.015;ge(r,c,_,D,$/2+.02,N,.22,$,.024,0,H,z),ge(r,c,p,D,$-.062,N,.22*.92,.02,.03,0,H,z),ge(r,c,et(16771504),D,$-.062,N,.22*.92,.008,.033,0,H,z),ge(r,h,p,D,$-.062,N,.042,.03,.042,Math.PI/2,H,0)})}else{let A=[[et(13120042),b],[et(3107642),p],[et(14263361),m],[et(15853263),_],[et(11085600),p],[et(3104634),b]];for(let I=0;I<6;I++){let D=S(I,6),N=.34+t()*.26,H=.24+t()*.22;w(D.x,D.z,D.ry,N,H,A[I][0],A[I][1])}}let T=new qe({vertexColors:!0,roughness:.82,metalness:.04}),y=new Rt,x=new we(r.build(),T);if(y.add(x),o){let D=new we(new qt(.48,.42,.48),new qe({map:gM(),roughness:.5,metalness:.1}));D.position.set(1.35,.42/2+.02,2.95),D.rotation.y=.55,y.add(D)}return n.add(y),y}function gM(){return zi(512,512,(n,e)=>{let t=n.createLinearGradient(0,0,0,e);t.addColorStop(0,"#d43a28"),t.addColorStop(1,"#a92720"),n.fillStyle=t,n.fillRect(0,0,e,e),n.strokeStyle="#f0bd63",n.lineWidth=18,n.strokeRect(26,26,e-52,e-52),n.fillStyle="rgba(240,189,99,0.92)",n.fillRect(e*.44,0,e*.12,e),n.fillRect(0,e*.44,e,e*.12);let i=n.createLinearGradient(0,e*.22,0,e*.78);i.addColorStop(0,"#fff3cf"),i.addColorStop(.5,"#f6c96e"),i.addColorStop(1,"#c08a2c"),n.font=`bold ${Math.round(e*.46)}px "ZCOOL KuaiLe","STKaiti","KaiTi","SimSun",serif`,n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(70,14,10,0.6)",n.fillText("\u798F",e/2+6,e*.55+8),n.fillStyle=i,n.fillText("\u798F",e/2,e*.55)})}function _M(n,e,t,i,s){let r=i.fireworks,o=Math.max(60,Math.min(150,e.fireworksCount||(e.tier==="refined"||e.shadows||e.toneMapping==="agx"?132:100))),a=Math.max(3,Math.floor(r.pool/o)),l=a*o,c=new Float32Array(l).fill(-1e3),h=new Float32Array(l*3),u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Float32Array(l);for(let T=0;T<l;T++)f[T]=t();let g=new rt,_=(T,y)=>{let x=new it(T,y);return x.setUsage(Zd),x};g.setAttribute("position",_(new Float32Array(l*3),3)),g.setAttribute("aBirth",_(c,1)),g.setAttribute("aOrigin",_(h,3)),g.setAttribute("aVel",_(u,3)),g.setAttribute("aColor",_(d,3)),g.setAttribute("aSeed",_(f,1));let m=new pt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uTime:{value:0},uLife:{value:r.life},uGrav:{value:r.grav},uSize:{value:1.05}},vertexShader:`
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
      }`}),p=new jn(g,m);p.frustumCulled=!1,n.add(p);let b={r:0,g:0,b:0,amt:0},M=1.25+t()*.8,v=0,E=0;function S(T){let y=v*o;v=(v+1)%a;let x=-2.2+(t()-.5)*1.05,A=9.5+t()*4.5,I=Math.cos(x)*A,D=Math.sin(x)*A,N=3.2+t()*3.6,H=r.colors[E++%r.colors.length],z=2.3+t()*1,ee=T;for(let k=0;k<o;k++){let $=y+k,re=t()*2-1,he=t()*Math.PI*2,Ee=Math.sqrt(Math.max(0,1-re*re)),Re=z*(.52+.48*Math.sqrt(t()));h[$*3]=I,h[$*3+1]=N,h[$*3+2]=D,u[$*3]=Ee*Math.cos(he)*Re,u[$*3+1]=re*Re*.94+.12,u[$*3+2]=Ee*Math.sin(he)*Re;let te=.84+t()*.32;d[$*3]=H[0]*te,d[$*3+1]=H[1]*te,d[$*3+2]=H[2]*te,c[$]=ee+t()*.12,f[$]=t()}g.attributes.aBirth.needsUpdate=!0,g.attributes.aOrigin.needsUpdate=!0,g.attributes.aVel.needsUpdate=!0,g.attributes.aColor.needsUpdate=!0,g.attributes.aSeed.needsUpdate=!0,b.r=H[0],b.g=H[1],b.b=H[2],b.amt=.34}function w(T,y){m.uniforms.uTime.value=T,T>=M&&(S(T),M=T+3.6+t()*3.4),b.amt>.001&&(b.amt*=Math.exp(-(y||.016)*3.2),b.amt<.004&&(b.amt=0)),s&&s.uniforms.uFlash.value.set(b.r*b.amt,b.g*b.amt,b.b*b.amt)}return{update:w,launch:S,points:p,mat:m}}function MM(){return zi(512,160,(n,e,t)=>{n.clearRect(0,0,e,t);let i=(o,a,l,c,h)=>{if(n.beginPath(),n.roundRect){n.roundRect(o,a,l,c,h);return}n.moveTo(o+h,a),n.arcTo(o+l,a,o+l,a+c,h),n.arcTo(o+l,a+c,o,a+c,h),n.arcTo(o,a+c,o,a,h),n.arcTo(o,a,o+l,a,h),n.closePath()};i(8,8,e-16,t-16,22);let s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#c7352b"),s.addColorStop(.5,"#a92720"),s.addColorStop(1,"#7a1a16"),n.fillStyle=s,n.fill(),n.lineWidth=9,n.strokeStyle="#f0bd63",n.stroke(),i(19,19,e-38,t-38,14),n.lineWidth=2.5,n.strokeStyle="rgba(255,232,176,0.72)",n.stroke();let r=n.createLinearGradient(0,t*.22,0,t*.82);r.addColorStop(0,"#fff6d6"),r.addColorStop(.45,"#f6c96e"),r.addColorStop(1,"#bf8729"),n.font=`bold ${Math.round(t*.54)}px "ZCOOL KuaiLe","STKaiti","KaiTi","SimSun",serif`,n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(56,12,8,0.6)",n.fillText("\u65B0\u5E74\u5FEB\u4E50",e/2+4,t*.53+5),n.fillStyle=r,n.fillText("\u65B0\u5E74\u5FEB\u4E50",e/2,t*.53),n.lineWidth=2,n.strokeStyle="rgba(255,246,214,0.7)",n.strokeText("\u65B0\u5E74\u5FEB\u4E50",e/2,t*.53),n.fillStyle="#f0bd63";for(let o of[40,e-40])n.beginPath(),n.arc(o,t/2,6.5,0,Math.PI*2),n.fill()})}function xM(n,e,t){let i=typeof e=="function"?e:Math.random,s=Ph.back,r=Ph.span,o=Ph.R+.16,a=s-r/2-.09,l=s+r/2+.09,c=new yn,h=new qt(1,1,1),u=new vt(1,8,6),d=et(5913124),f=et(6964520),g=et(9396796),_=et(8148019),m=et(15777123),p=25,b=[];for(let k=0;k<p;k++){let $=k/(p-1),re=a+$*(l-a),Ee=1.72+.24*Math.cos(($-.5)*Math.PI*.92)+i()*.1,Re=.105+i()*.035,te=o+(i()-.5)*.02;ge(c,h,k%2?g:_,Math.sin(re)*te,.03+Ee/2,Math.cos(re)*te,Re,Ee,.048,0,re,0),b.push({a:re,h:Ee})}for(let k of[0,.5,1]){let $=a+k*(l-a);ge(c,h,d,Math.sin($)*(o+.03),1.13,Math.cos($)*(o+.03),.12,2.26,.12,0,$,0),ge(c,u,m,Math.sin($)*(o+.03),2.31,Math.cos($)*(o+.03),.055,.07,.055)}let M=12;for(let k of[.58,1.74])for(let $=0;$<M;$++){let re=a+$/M*(l-a),he=a+($+1)/M*(l-a),Ee=(re+he)/2,Re=o-.036,te=2*Re*Math.sin((he-re)/2)+.014;ge(c,h,f,Math.sin(Ee)*Re,k,Math.cos(Ee)*Re,te,.075,.032,0,Ee,0)}for(let k of t||[]){if(!k)continue;let $=+k[0],re=+k[1],he=+k[2];if(!isFinite($)||!isFinite(re)||!isFinite(he))continue;let Ee=Math.hypot($,he)||1,Re=(o-.05)/Ee;ge(c,u,m,$*Re,re,he*Re,.03,.03,.03)}u.dispose();let v=new Rt;v.name="blessing-wall";let E=new qe({vertexColors:!0,roughness:.86,metalness:.04}),S=new we(c.build(),E);v.add(S);let w=new we(new bn(1.26,.4),new en({map:MM(),transparent:!0,alphaTest:.05,side:mn}));w.position.set(Math.sin(s)*(o-.055),2.2,Math.cos(s)*(o-.055)),w.rotation.y=s+Math.PI,v.add(w),n.add(v);let T=30,y=10,x=T+y,A=new Float32Array(x*3),I=new Float32Array(x*3),D=new Float32Array(x),N=[[1,.78,.42],[1,.43,.26]];for(let k=0;k<x;k++){let $,re;if(k<T){let Re=k/(T-1);$=a+Re*(l-a),re=.03+b[Math.min(p-1,Math.round(Re*(p-1)))].h+.055}else{let Re=k-T;$=Re%2===0?a:l,re=1.86-Math.floor(Re/2)*.34}let he=o-.05;A[k*3]=Math.sin($)*he,A[k*3+1]=re,A[k*3+2]=Math.cos($)*he;let Ee=N[k%2];I[k*3]=Ee[0],I[k*3+1]=Ee[1],I[k*3+2]=Ee[2],D[k]=i()*Math.PI*2}let H=new rt;H.setAttribute("position",new it(A,3)),H.setAttribute("aColor",new it(I,3)),H.setAttribute("aPhase",new it(D,1));let z=new pt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uTime:Fa,uPix:{value:1}},vertexShader:`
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
      }`}),ee=new jn(H,z);return ee.frustumCulled=!1,v.add(ee),{group:v,wall:S,banner:w,lights:ee,material:E,lightsMat:z}}function Ef(n,e,t,i={}){let s=typeof t=="function"?t:Math.random,o=(typeof i=="string"?i:i&&i.theme)||e&&e.theme||"tree",a=rM[o==="festive"?"festive":"tree"],l=o==="festive";n.fog&&n.fog.color&&n.fog.color.setHex(a.fog);let c=hM(n,a),h=uM(n,a,s),u=dM(n,a),d=fM(n,e||{},a,s),f=pM(n,e||{},a,s),g=mM(n,e||{},s,l?"festive":"tree",a),_=l?_M(n,e||{},s,a,c.material):null,m=null;if(l){let p=i&&typeof i=="object"?i:{},b=Array.isArray(p.wallSpots)?p.wallSpots:typeof window!="undefined"&&Array.isArray(window.__NY_WALL_SPOTS)?window.__NY_WALL_SPOTS:[];m=xM(n,s,b)}return{stars:h,snow:f,ground:d.ground,glow:d.glow,sparkles:d.sparkles,sky:c,moon:u,props:g,fireworks:_,wall:m,theme:l?"festive":"tree",palette:a}}var rM,Fa,lM,xf,Sf,Ua,Na,bf,tr,yn,cM,vM,yM,Ph,Oa=It(()=>{an();rM={tree:{skyTop:461606,skyMid:2239068,skyHorizon:8088232,skyWarm:16764828,skyWarmMix:.32,skyBand:.17,fog:1843520,ground:9676494,glowStops:["rgba(255,216,164,0.55)","rgba(110,124,208,0.22)","rgba(0,0,0,0)"],glowOpacity:.55,sparkle:[1,1,1],starCool:[.92,.95,1],starGold:[1,.82,.48],goldStarRatio:0,moonColor:16774102,moonHalo:"255,238,200",moonHaloScale:15,moonR:2.2,moonPos:[-24,20,-34],snowTint:[.96,.98,1],snowOpacity:.32,confetti:0,red:13777452,fireworks:null},festive:{skyTop:1378321,skyMid:2756376,skyHorizon:8268595,skyWarm:14176300,skyWarmMix:.24,skyBand:.11,fog:2822425,ground:12031672,glowStops:["rgba(255,178,76,0.92)","rgba(224,67,46,0.55)","rgba(0,0,0,0)"],glowOpacity:.98,sparkle:[1,.8,.46],starCool:[1,.92,.8],starGold:[1,.78,.42],goldStarRatio:.3,moonColor:14852170,moonHalo:"255,190,104",moonHaloScale:17,moonR:2.6,moonPos:[-17.4,10.2,-58.6],moonPosNarrow:[-26,12,-40],snowTint:[1,.95,.9],snowOpacity:.3,confetti:.16,red:14697262,fireworks:{pool:900,life:1.1,grav:1.45,colors:[[1,.72,.34],[1,.3,.18],[1,.46,.62]]}}},Fa={value:0};lM=[1,1,1],xf=[0,0,0],Sf=[0,0,0,0],Ua=new P,Na=new P,bf=new $e,tr=new Ct;yn=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[],this.glw=[],this.swy=[],this.idx=[],this.count=0}_push(e,t,i,s,r,o,a,l,c,h,u){this.pos.push(e,t,i),this.nor.push(s,r,o),this.uv.push(a,l),this.col.push(c[0],c[1],c[2]),this.glw.push(h[0],h[1],h[2]),this.swy.push(u[0],u[1],u[2],u[3])}add(e,t,i,s,r,o){let a=e.attributes.position,l=e.attributes.normal,c=e.attributes.uv,h=i||lM,u=r||xf,d=o||Sf,f=t||cM;bf.getNormalMatrix(f);let g=this.count;for(let _=0;_<a.count;_++){Ua.fromBufferAttribute(a,_).applyMatrix4(f);let m=0,p=1,b=0;l&&(Na.fromBufferAttribute(l,_).applyMatrix3(bf).normalize(),m=Na.x,p=Na.y,b=Na.z);let M=c?c.getX(_):.5,v=c?c.getY(_):.5;s&&(M=s.u0+M*s.W,v=s.v0+v*s.H),this._push(Ua.x,Ua.y,Ua.z,m,p,b,M,v,h,u,d)}if(e.index)for(let _=0;_<e.index.count;_++)this.idx.push(g+e.index.getX(_));else for(let _=0;_<a.count;_++)this.idx.push(g+_);return this.count+=a.count,this}quad(e,t,i,s,r,o,a,l,c,h,u){let d=this.count,f=u?r.u0+r.W:r.u0,g=u?r.u0:r.u0+r.W,_=r.v0,m=r.v0+r.H,p=c||xf,b=h||Sf,M=l||new P().subVectors(t,e).cross(new P().subVectors(s,e)).normalize();return this._push(e.x,e.y,e.z,M.x,M.y,M.z,f,_,o,p,b),this._push(t.x,t.y,t.z,M.x,M.y,M.z,g,_,o,p,b),this._push(i.x,i.y,i.z,M.x,M.y,M.z,g,m,a,p,b),this._push(s.x,s.y,s.z,M.x,M.y,M.z,f,m,a,p,b),this.idx.push(d,d+1,d+2,d,d+2,d+3),this.count+=4,this}build(){let e=new rt;return e.setAttribute("position",new We(this.pos,3)),e.setAttribute("normal",new We(this.nor,3)),e.setAttribute("uv",new We(this.uv,2)),e.setAttribute("color",new We(this.col,3)),e.setAttribute("aGlow",new We(this.glw,3)),e.setAttribute("aSway",new We(this.swy,4)),e.setIndex(this.idx),e.computeBoundingSphere(),e}get triangles(){return this.idx.length/3}},cM=new je;vM=typeof innerWidth=="number"&&innerHeight>0&&innerWidth/innerHeight<.75,yM=vM?-.42:-.8,Ph={back:Math.atan2(4.6,6.3)+Math.PI+yM,R:4.35,span:.92}});function Nh(n){return n/(xi-1)}function ka(n){return Gn.yBase+Nh(n)*Gn.height}function SM(n){return Gn.yBase+n*Gn.height}function sr(n){return Gn.radiusMax*Math.pow(1-n,.92)+.14}function Cf(n){let e=on.clamp((n-Gn.yBase)/Gn.height,0,1);return sr(e)}function Lf(n){return n?n.tier==="refined"||n.quality==="refined"||n.q==="refined"?!0:n.tier==="balanced"||n.quality==="balanced"||n.q==="balanced"?!1:n.toneMapping==="agx"?!0:!!n.shadows||(n.needlesPerBranch||0)>300:!1}function ir(n,e,t,i){let s=n?n[e]:void 0;return typeof s=="number"?s:Lf(n)?i:t}function Df(n,e){return((typeof n=="string"?n:n&&n.theme)||e&&e.theme||"tree")==="festive"?"festive":"tree"}function bM(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Zr(n,e,t,i,s){n.beginPath(),n.ellipse?n.ellipse(e,t,i,s,0,0,Math.PI*2):n.arc(e,t,Math.max(i,s),0,Math.PI*2),n.fill()}function Lh(n,e,t,i,s){let r=cn,o=e+r*.5,a=t+r*.055,l=t+r*.975,c=s.pal,h=_=>o+Math.sin(_*2.6+.4)*r*s.bend*(.4+_*.6),u=_=>l+(a-l)*_,d=_=>r*s.w*.5*Math.pow(Math.sin(Math.PI*Math.min(1,.1+_*.9)),.78),f=Math.atan2(a-l,h(1)-h(0));n.save(),n.beginPath(),n.rect(e,t,r,r),n.clip(),n.fillStyle=c[0],n.beginPath(),n.moveTo(h(0),l),n.quadraticCurveTo(o-r*s.w*.56,t+r*.52,h(1),a),n.quadraticCurveTo(o+r*s.w*.56,t+r*.52,h(0),l),n.fill();let g=[{k:.5,len:1,wd:3.3,col:c[0],a:.95},{k:.32,len:.8,wd:2.5,col:c[1],a:.96},{k:.22,len:.58,wd:1.8,col:c[2],a:.96}];n.lineCap="round";for(let _ of g){n.strokeStyle=_.col,n.globalAlpha=_.a;let m=Math.round(s.n*_.k);for(let p=0;p<m;p++){let b=.03+Math.pow(i(),.85)*.93,M=i()<.5?-1:1,v=h(b),E=u(b),S=d(b)*_.len*(.72+i()*.5);if(S<3)continue;let w=f+M*(.62+i()*.72),T=v+Math.cos(w)*S,y=E+Math.sin(w)*S,x=v+Math.cos(w-M*.22)*S*.52,A=E+Math.sin(w-M*.22)*S*.52;n.lineWidth=_.wd*(.55+i()*.7),n.beginPath(),n.moveTo(v,E),n.quadraticCurveTo(x,A,T,y),n.stroke()}}n.globalAlpha=.95,n.strokeStyle="#3b2a18",n.lineWidth=r*.026,n.beginPath(),n.moveTo(h(0),l),n.quadraticCurveTo(o,(l+a)*.5,h(1),a),n.stroke(),n.strokeStyle=s.frost?"#cfe3ee":c[3];for(let _=0;_<30;_++){let m=.56+i()*.42,p=i()<.5?-1:1,b=h(m),M=u(m),v=d(m)*(.5+i()*.48),E=f+p*(.34+i()*.78);n.globalAlpha=.86,n.lineWidth=1.5+i()*1.1,n.beginPath(),n.moveTo(b,M),n.lineTo(b+Math.cos(E)*v,M+Math.sin(E)*v),n.stroke()}if(n.globalAlpha=1,n.fillStyle=c[2],n.beginPath(),n.arc(h(1),a+4,r*.021,0,Math.PI*2),n.fill(),s.frost){n.fillStyle="rgba(236,246,255,0.9)";for(let _=0;_<14;_++){let m=i();n.beginPath(),n.arc(h(m)+(i()-.5)*d(m)*.8,u(m),1.6+i()*2.2,0,Math.PI*2),n.fill()}}if(s.snow){let _=8+Math.floor(i()*4);for(let m=0;m<_;m++){let p=.1+i()*.84,b=i()<.5?-1:1,M=d(p),v=h(p)+b*M*(.18+i()*.5),E=u(p)-M*.1+(i()-.5)*12,S=10+i()*13,w=5.5+i()*5.5;n.fillStyle="rgba(146,172,218,0.75)",Zr(n,v,E+w*.55,S,w*.9),n.fillStyle="rgba(246,250,255,0.98)",Zr(n,v,E,S,w*.82),n.fillStyle="rgba(255,255,255,0.95)",Zr(n,v-S*.22,E-w*.28,S*.5,w*.42)}n.fillStyle="rgba(146,172,218,0.62)",Zr(n,h(1),a+15,13,5),n.fillStyle="rgba(246,250,255,0.98)",Zr(n,h(1),a+8,15,9)}n.restore()}function EM(n,e,t,i){let s=cn;n.save(),n.beginPath(),n.rect(e,t,s,s),n.clip(),n.fillStyle="#6d4a2e",n.fillRect(e,t,s,s);for(let r=0;r<40;r++){let o=e+i()*s,a=4+i()*14,l=30+i()*130,c=t+i()*s,h=40+i()*48;n.fillStyle=`rgba(${h+34},${h+10},${h-12},${.25+i()*.3})`,n.beginPath(),n.ellipse?n.ellipse(o,c,a,l/2,(i()-.5)*.16,0,Math.PI*2):n.arc(o,c,a,0,Math.PI*2),n.fill()}for(let r=0;r<16;r++){n.strokeStyle=`rgba(46,28,16,${.4+i()*.3})`,n.lineWidth=2+i()*3.5;let o=e+i()*s;n.beginPath(),n.moveTo(o,t);for(let a=0;a<=s;a+=26)o+=(i()-.5)*12,n.lineTo(o,t+a);n.stroke()}n.restore()}function TM(n,e,t){let i=cn,s=e+i/2,r=t+i/2,o=n.createRadialGradient(s,r,0,s,r,i*.5);o.addColorStop(0,"rgba(255,246,222,1)"),o.addColorStop(.28,"rgba(255,206,128,1)"),o.addColorStop(.43,"rgba(255,142,68,0.97)"),o.addColorStop(.5,"rgba(255,120,50,0)"),n.fillStyle=o,n.beginPath(),n.arc(s,r,i*.5,0,Math.PI*2),n.fill()}function wM(){let n=document.createElement("canvas");n.width=Uh,n.height=Uh;let e=n.getContext("2d"),t=bM(5359525),i=o=>[o%Vi*cn,(o/Vi|0)*cn];[{pal:0,w:.92,bend:.05,n:150},{pal:1,w:1.04,bend:.1,n:160},{pal:2,w:.8,bend:.04,n:140},{pal:3,w:.96,bend:.14,n:150},{pal:4,w:.88,bend:.06,n:170},{pal:5,w:.9,bend:.08,n:150},{pal:0,w:.94,bend:.08,n:140,snow:!0},{pal:2,w:.82,bend:.05,n:130,snow:!0},{pal:1,w:1,bend:.12,n:140,snow:!0},{pal:4,w:.88,bend:.06,n:135,snow:!0}].forEach((o,a)=>{let[l,c]=i(a);Lh(e,l,c,t,{...o,pal:Ih[o.pal]})});{let[o,a]=i(nt.BARK);EM(e,o,a,t)}{let[o,a]=i(nt.PLAIN);e.fillStyle="#ffffff",e.fillRect(o,a,cn,cn);let l=e.createLinearGradient(0,a,0,a+cn);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(1,"rgba(190,196,220,0.3)"),e.fillStyle=l,e.fillRect(o,a,cn,cn)}{let[o,a]=i(nt.GLOW);TM(e,o,a)}{let[o,a]=i(nt.DEEP);e.fillStyle="#1b3a2c",e.fillRect(o,a,cn,cn);for(let l=0;l<90;l++)e.fillStyle=`rgba(${8+t()*16},${26+t()*26},${18+t()*18},0.5)`,e.beginPath(),e.arc(o+t()*cn,a+t()*cn,3+t()*8,0,Math.PI*2),e.fill()}{let[o,a]=i(nt.BOUGH);Lh(e,o,a,t,{pal:Ih[1],w:1.06,bend:.16,n:175})}{let[o,a]=i(nt.FROST);Lh(e,o,a,t,{pal:Ih[5],w:.88,bend:.06,n:150,frost:!0})}let r=new kn(n);return r.colorSpace=At,r.wrapS=r.wrapT=hi,r.generateMipmaps=!0,r.minFilter=ui,r.magFilter=Sn,r}function Nf(){return Dh||(Dh=wM()),Dh}function Ff(n){return n.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 aGlow;
varying vec3 vGlow;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vGlow = aGlow;`),e.fragmentShader=`varying vec3 vGlow;
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += vGlow;`)},n}function AM(n,e){let t=new qe({map:n,alphaTest:.42,roughness:.84,metalness:0,vertexColors:!0,side:e?sn:mn});return Ff(t)}function hs(n,e,t,i){let s=n.computeFrenetFrames(e,!1),r=[],o=[],a=[],l=[];for(let h=0;h<=e;h++){let u=h/e,d=n.getPointAt(Math.min(u,1)),f=s.normals[h],g=s.binormals[h],_=i(u);for(let m=0;m<=t;m++){let p=m/t*Math.PI*2,b=Math.sin(p),M=-Math.cos(p),v=M*f.x+b*g.x,E=M*f.y+b*g.y,S=M*f.z+b*g.z,w=Math.hypot(v,E,S)||1;r.push(d.x+_*v/w,d.y+_*E/w,d.z+_*S/w),o.push(v/w,E/w,S/w),l.push(u,m/t)}}for(let h=1;h<=e;h++)for(let u=1;u<=t;u++){let d=(t+1)*(h-1)+(u-1),f=(t+1)*h+(u-1),g=(t+1)*h+u,_=(t+1)*(h-1)+u;a.push(d,f,_,f,g,_)}let c=new rt;return c.setAttribute("position",new We(r,3)),c.setAttribute("normal",new We(o,3)),c.setAttribute("uv",new We(l,2)),c.setIndex(a),c}function RM(n,e,t,i){let s=n.getPointAt(e),r=n.getTangentAt(e),o=new P(-r.z,0,r.x).normalize();t()<.5&&o.negate();let a=o.multiplyScalar(.85).addScaledVector(r,.45).addScaledVector($r,-.3).normalize(),l=s.clone().addScaledVector(a,i*.5).addScaledVector($r,-i*.08),c=s.clone().addScaledVector(a,i).addScaledVector($r,-i*.28),h=new P(a.x,0,a.z).normalize();return{curve:new Yt([s.clone(),l,c]),len:i,rad:h}}function CM(n,e,t,i,s){let r=Math.max(4,Math.round(ir(e,"boardsPerBranch",10,16))),o=Math.max(2,Math.round(ir(e,"sideBoards",4,6))),a=ir(e,"snowLoad",i.snowLoad[0],i.snowLoad[1]),l=i.foliageDark,c=i.foliageLite,h=Mi,u=[],d=[],f=v=>{let E=.48+.28*(1-v);return[.82*E,.75*E,.68*E]},g=[nt.GREEN,nt.GREEN+1,nt.GREEN+2,nt.GREEN+3,nt.GREEN+4,nt.GREEN+5,nt.BOUGH,nt.FROST],_=(v,E,S,w,T,y)=>{Tn.copy(E).multiplyScalar(.26+t()*.42).addScaledVector(S,.42+t()*.5).addScaledVector($r,.3+t()*.5).normalize();let x=t()*Math.PI;Vn.crossVectors(Tn,$r),Vn.lengthSq()<1e-5?Vn.set(1,0,0):Vn.normalize(),Vn.applyAxisAngle(Tn,x);let A=(.25+t()*.13)*T,I=A*(.76+t()*.26),D=v.x-Tn.x*.035,N=v.y-Tn.y*.035,H=v.z-Tn.z*.035;qr.set(D-Vn.x*I*.5,N-Vn.y*I*.5,H-Vn.z*I*.5),Yr.set(D+Vn.x*I*.5,N+Vn.y*I*.5,H+Vn.z*I*.5),Tf.set(qr.x+Tn.x*A,qr.y+Tn.y*A,qr.z+Tn.z*A),wf.set(Yr.x+Tn.x*A,Yr.y+Tn.y*A,Yr.z+Tn.z*A);let ee=t()<a*(.35+.75*w)*y?nt.SNOW+Math.floor(t()*4):g[Math.floor(t()*g.length)],k=.86+t()*.26,$=[l[0]*k*.92,l[1]*k*.98,l[2]*k*.94],re=[c[0]*k,c[1]*k,c[2]*k*.95];n.quad(qr,Yr,wf,Tf,h[ee],$,re,null,null,null,t()<.5)},m=[];for(let v=0;v<=5;v++){let E=v/5*Gn.trunkTop;m.push(new P(Math.sin(E*.9)*.045,E,Math.cos(E*.7)*.04))}let p=hs(new Yt(m),8,8,v=>.27-v*.2);n.add(p,cs,[.92,.84,.78],h[nt.BARK]),p.dispose();let b=new vt(1,12,6,0,Math.PI*2,0,Math.PI/2);ge(n,b,[.86,.9,.97],0,.02,0,.6,.28,.6,0,0,0,h[nt.PLAIN]),b.dispose();for(let v=0;v<xi;v++){let E=Nh(v),S=ka(v),w=sr(E),T=Math.round(5+w*4.8),y=t()*Math.PI*2+v*.7,x=[];for(let A=0;A<T;A++){let I=y+A/T*Math.PI*2+(t()-.5)*.4,D=new P(Math.cos(I),0,Math.sin(I)),N=w*.13,H=w*(.84+t()*.16),z=Math.min(H*(.18+t()*.1),S-.28),ee=D.clone().multiplyScalar(N).setY(S),k=D.clone().multiplyScalar(N+H*.36).setY(S+H*.1),$=D.clone().multiplyScalar(N+H*.74).setY(S+H*.05-z*.45),re=D.clone().multiplyScalar(N+H).setY(S-z),he=new Yt([ee,k,$,re]),Ee=.032*(.6+.4*(1-E)),Re=hs(he,4,4,Z=>Ee*(1-Z*.72));n.add(Re,cs,f(E),h[nt.BARK]),Re.dispose();let te=Math.max(4,Math.round(r*(.64+.36*(1-E)))),B=.74+.3*(1-E);for(let Z=0;Z<te;Z++){let se=Math.min(1,.12+.86*((Z+t())/te));_(he.getPointAt(se),he.getTangentAt(se),Af.set(D.x,0,D.z),se,B,1)}if(_(he.getPointAt(1),he.getTangentAt(1),D,1,B*.92,1.25),_(he.getPointAt(.97),he.getTangentAt(.97),D,1,B*.8,1.2),t()<.82){let Z=t()<.42?2:1;for(let se=0;se<Z;se++){let _e=.42+se*.24+t()*.08,q=RM(he,_e,t,H*(.3+t()*.12)),oe=hs(q.curve,3,3,U=>Ee*.62*(1-U*.72));n.add(oe,cs,f(E),h[nt.BARK]),oe.dispose();for(let U=0;U<o;U++){let ce=Math.min(1,.2+.8*((U+t())/o));_(q.curve.getPointAt(ce),q.curve.getTangentAt(ce),q.rad,ce,B*.84,1.1)}_(q.curve.getPointAt(1),q.curve.getTangentAt(1),q.rad,1,B*.76,1.25)}}let G=.72+t()*.2,F=he.getPointAt(G),V={x:F.x,y:F.y,z:F.z,r:Math.hypot(F.x,F.z),ang:I,dir:D.clone(),tier:v,t:E};x.push(V),d.push(V)}u.push({t:E,y:S,maxR:w*1.07,anchors:x,angleOfs:y})}let M=SM(1);for(let v=0;v<8;v++){let E=v/8*Math.PI*2+t()*.6,S=.5+t()*.35,w=Math.cos(E),T=Math.sin(E),y=new P(w*.02,M-.24,T*.02),x=new P(w*.14*S,M-.06,T*.14*S),A=new P(w*.1,M+.22+t()*.08,T*.1),I=new Yt([y,x,A]),D=hs(I,3,3,H=>.018*(1-H*.6));n.add(D,cs,f(1),h[nt.BARK]),D.dispose();let N=Af.set(w,0,T);_(I.getPointAt(.5),I.getTangentAt(.5),N,.7,.7,1.3),_(I.getPointAt(.85),I.getTangentAt(.85),N,.95,.64,1.35),_(A,I.getTangentAt(1),N,1,.58,1.4)}return{tierData:u,anchors:d,boardsMain:r,boardsSide:o,snowLoad:a,hi:s}}function PM(n){let e=new yn,t=Math.max(3,Math.round(ir(n,"shellLayers",6,12))),i=Gn.height/(xi-1),s=new Ct;for(let r=0;r<t;r++){let o=r/(t-1),a=.03+o*.9,l=sr(a)*.8,c=ka(a)-i*.55,h=new Hn(l,i*2.35,10,1,!0);s.position.set(0,c,0),s.rotation.set(0,r*.62,0),s.scale.set(1,1,1),s.updateMatrix();let u=.42+o*.36;e.add(h,s.matrix,[u,u,u],Mi[nt.DEEP]),h.dispose()}return e.build()}function IM(){let n=new yn,e=Kr,t=[.24,.03,.02],i=new bt(.2,.27,.24,6,1,!0);ge(n,i,e,0,1,0),i.dispose();let s=new Pt(.12,.045,3,6);ge(n,s,e,0,1.22,0),s.dispose();let r=new bt(.035,.035,.46,4,1,!0);return ge(n,r,t,0,1.5,0),r.dispose(),n.build()}function LM(n,e,t,i){let s=Math.max(0,Math.floor(ir(n,"baubles",14,22))),r=new Rt,o=i.filter(S=>S.tier>=1&&S.tier<=xi-3);for(let S=o.length-1;S>0;S--){let w=Math.floor(e()*(S+1)),T=o[S];o[S]=o[w],o[w]=T}let a=[],l=[],c=[et(t.glaze[0]),et(t.glaze[1])];for(let S=0;S<s&&o.length;S++){let w=o[S%o.length],T=.095+e()*.055,y=w.x+w.dir.x*(.07+e()*.05),x=w.z+w.dir.z*(.07+e()*.05),A=w.y-T*.95-.04,I=e(),D={x:y,y:A,z:x,rad:T,rot:e()*Math.PI*2};I<.42?(D.c=c[0],a.push(D)):I<.72?(D.c=c[1],a.push(D)):l.push(D)}let h=a.concat(l),u=new vt(1,9,7),d=IM(),f=new qe({color:16777215,roughness:.2,metalness:.08,emissive:t.ballEmissive,emissiveIntensity:t.ballEmissiveIntensity}),g=new qe({color:t.gold,roughness:.24,metalness:.92,emissive:3809800,emissiveIntensity:.55}),_=new qe({vertexColors:!0,roughness:.45,metalness:.6}),m=new qs(u,f,Math.max(1,a.length)),p=new qs(u,g,Math.max(1,l.length)),b=new qs(d,_,Math.max(1,h.length));m.count=a.length,p.count=l.length,b.count=h.length;let M=new Ct,v=new ke,E=(S,w,T)=>{M.position.set(T.x,T.y,T.z),M.rotation.set(0,T.rot,0),M.scale.setScalar(T.rad),M.updateMatrix(),S.setMatrixAt(w,M.matrix)};return a.forEach((S,w)=>{E(m,w,S),v.setRGB(S.c[0],S.c[1],S.c[2]),m.setColorAt(w,v)}),l.forEach((S,w)=>E(p,w,S)),h.forEach((S,w)=>E(b,w,S)),m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),p.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,r.add(m,p,b),r}function DM(n,e,t){let i=Math.max(16,Math.floor(ir(n,"lights",120,200))),s=new Float32Array(i*3),r=new Float32Array(i*3),o=new Float32Array(i),a=t.lights;for(let d=0;d<i;d++){let f=Math.min(xi-1,Math.floor(d/i*xi)),g=Nh(f),_=d*2.399963+e()*.5,p=sr(g)*(1+e()*.12)+.05;s[d*3]=Math.cos(_)*p,s[d*3+1]=ka(f)+.05+(e()-.5)*.16-(f>=xi-1?.08:0),s[d*3+2]=Math.sin(_)*p;let b=a[Math.floor(e()*a.length)],M=.85+e()*.3;r[d*3]=b[0]*M,r[d*3+1]=b[1]*M,r[d*3+2]=b[2]*M,o[d]=e()*Math.PI*2}let l=new rt;l.setAttribute("position",new it(s,3)),l.setAttribute("aColor",new it(r,3)),l.setAttribute("aPhase",new it(o,1));let c=new pt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uTime:If,uPix:{value:1}},vertexShader:`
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
      }`}),h=new jn(l,c);h.frustumCulled=!1;let u=[];if(!n||n.innerLights!==0){let d=new Bi(t.innerLight,2.4,4.6,2);d.position.set(0,1.75,.15),u.push(d)}return{mat:c,warmLights:u,points:h}}function UM(n,e,t){let i=new Oi;for(let s=0;s<n*2;s++){let r=s%2===0?e:t,o=s/(n*2)*Math.PI*2-Math.PI/2,a=Math.cos(o)*r,l=Math.sin(o)*r;s===0?i.moveTo(a,l):i.lineTo(a,l)}return i.closePath(),i}function NM(){return FM((n,e)=>{let t=n.createRadialGradient(e*.5,e*.52,e*.05,e*.5,e*.5,e*.56);t.addColorStop(0,"#c0281f"),t.addColorStop(.55,"#9c1f1a"),t.addColorStop(1,"#6f1614"),n.fillStyle=t,n.fillRect(0,0,e,e),n.save(),n.translate(e/2,e/2);for(let s=0;s<24;s++){n.rotate(Math.PI*2/24);let r=n.createLinearGradient(0,0,0,-e*.52);r.addColorStop(0,"rgba(255,214,130,0.34)"),r.addColorStop(1,"rgba(255,214,130,0)"),n.fillStyle=r,n.beginPath(),n.moveTo(-7,0),n.lineTo(7,0),n.lineTo(0,-e*.52),n.closePath(),n.fill()}n.restore(),n.strokeStyle="#f0bd63",n.lineWidth=12,n.beginPath(),n.arc(e/2,e/2,e*.4,0,Math.PI*2),n.stroke(),n.strokeStyle="rgba(255,229,160,0.85)",n.lineWidth=3,n.beginPath(),n.arc(e/2,e/2,e*.355,0,Math.PI*2),n.stroke();let i=n.createLinearGradient(0,e*.24,0,e*.78);i.addColorStop(0,"#fff3cf"),i.addColorStop(.45,"#f6c96e"),i.addColorStop(1,"#b97a24"),n.font=`bold ${Math.round(e*.52)}px "ZCOOL KuaiLe","STKaiti","KaiTi","SimSun",serif`,n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(60,12,8,0.55)",n.fillText("\u798F",e/2+5,e*.52+7),n.fillStyle=i,n.fillText("\u798F",e/2,e*.52),n.lineWidth=3,n.strokeStyle="rgba(255,244,210,0.9)",n.strokeText("\u798F",e/2,e*.52)})}function FM(n){let e=document.createElement("canvas");e.width=512,e.height=512,n(e.getContext("2d"),512);let t=new kn(e);return t.colorSpace=At,t}function OM(n,e,t){let i=e==="festive",s=Gn.yBase+Gn.height+.52+(i?.16:0),r=i?.44:.36,o=new Ys(UM(5,r,r*.42),{depth:i?.07:.06,bevelEnabled:!0,bevelThickness:i?.022:.02,bevelSize:i?.026:.02,bevelSegments:2});o.center();let a,l=null;if(i){let d=o.attributes.position,f=o.attributes.uv,g=r*2.24;for(let m=0;m<f.count;m++){let p=d.getZ(m)<-.02;f.setXY(m,(p?-1:1)*(d.getX(m)/g)+.5,d.getY(m)/g+.5)}let _=NM();a=new qe({map:_,metalness:.55,roughness:.32,emissive:16757575,emissiveIntensity:.38,emissiveMap:_}),l=new qe({color:15777123,metalness:.9,roughness:.25,emissive:12745246,emissiveIntensity:.7})}else a=new qe({color:16767370,metalness:.7,roughness:.22,emissive:16758848,emissiveIntensity:1.1});let c=new we(o,l?[a,l]:a);c.position.y=s,c.rotation.y=Math.atan2(6.1,8.38);let h=new Jn(new Bn({map:nr(t.starHalo,256),transparent:!0,blending:Wt,depthWrite:!1,opacity:t.haloOpacity}));h.scale.setScalar(t.haloScale),h.position.y=s;let u=new Bi(t.starLight,3.6,6,2);return u.position.y=s,{star:c,halo:h,yTop:s,light:u}}function BM(n){return[[.001,-1.06],[.34,-1.04],[.62,-.84],[.86,-.5],[.98,-.12],[1,.22],[.9,.62],[.62,.92],[.36,1.1],[.001,1.12]].map(([t,i])=>new ne(t*n,i*n))}function kM(){let n=[[.001,-.09],[.11,-.09],[.19,-.03],[.165,.05],[.1,.02],[.1,.1],[.05,.15],[.001,.16]].map(([e,t])=>new ne(e,t));return new is(n,8)}function Rf(n,e,t,i,s){let{x:r,y:o,z:a}=t,l=.13,c=new Nr(new P(r,o,a),new P(r,o-l,a)),h=hs(c,1,3,()=>.007);n.add(h,cs,Pf,Mi[nt.PLAIN],null,[r,o,a,s]),h.dispose();let u=o-l-i*1.16,d=[r,o,a,s],f=new is(BM(i),9);ge(e,f,[.62,.03,.018],r,u,a,1,1,1,0,s*2.2,0,null,[.34,.05,.015],d),f.dispose();let g=new bt(i*.36,i*.44,i*.3,8);ge(e,g,Kr,r,u+i*1.2,a,1,1,1,0,0,0,null,[.16,.06,.015],d),g.dispose();let _=new bt(i*.42,i*.34,i*.24,8);ge(e,_,Kr,r,u-i*1.14,a,1,1,1,0,0,0,null,[.16,.06,.015],d),_.dispose();let m=new Hn(i*.2,i*.8,5);ge(e,m,Kr,r,u-i*1.72,a,1,1,1,0,0,0,null,[.14,.05,.012],d),m.dispose()}function HM(n,e,t,i,s){let r=new yn,o=t()*Math.PI*2;for(let d=0;d<6;d++){let f=.42+d*.078,g=Math.round(f*(xi-1)),_=o+d*2.399963,m=sr(f)*1.02+.06,p=new P(Math.cos(_)*m,ka(g)+.02,Math.sin(_)*m);Rf(n,r,p,.15+t()*.05,.6+t()*1.6)}[o+.9,o+.9+Math.PI].forEach(d=>{let f=Math.cos(d),g=Math.sin(d),_=sr(.48)*1.05+.05,m=new Yt([new P(f*.09,4.04,g*.09),new P(f*.42,3.66,g*.42),new P(f*.86,3.16,g*.86),new P(f*_,2.3,g*_)]),p=hs(m,12,3,()=>.011);n.add(p,cs,Pf,Mi[nt.PLAIN]),p.dispose(),[.3,.72].forEach(b=>{Rf(n,r,m.getPointAt(b),.125+t()*.04,.6+t()*1.6)})});let a=kM(),l=s.filter(d=>d.tier>=2&&d.tier<=xi-4),c=3+(t()<.5?1:0);for(let d=0;d<c&&l.length;d++){let f=l[Math.floor(t()*l.length)],g=.075+t()*.02;ge(r,a,Kr,f.x+f.dir.x*.14,f.y-.09,f.z+f.dir.z*.14,g,g,g,0,t()*Math.PI*2,.15,null,[.34,.2,.05],[f.x,f.y,f.z,.2+t()*1.4])}a.dispose();let h=new qe({vertexColors:!0,roughness:.5,metalness:.2,emissive:11872788,emissiveIntensity:.26,side:sn});return h.onBeforeCompile=d=>{d.uniforms.uTime=If,d.vertexShader=`uniform float uTime;
attribute vec4 aSway;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       float swayOn = step(0.001, aSway.w);
       float hang = max(0.0, aSway.y - transformed.y) * swayOn;
       transformed.x += (sin(uTime * 1.35 + aSway.w) * 0.16 + sin(uTime * 2.3 + aSway.w * 2.0) * 0.025) * hang;
       transformed.z += cos(uTime * 1.05 + aSway.w * 1.3) * 0.10 * hang;`)},{mesh:new we(r.build(),h),lampMat:h}}function Of(n,e,t,i={}){let s=typeof t=="function"?t:Math.random,r=e||{},o=Df(i,r),a=Uf[o],l=Lf(r),c=Nf();c.anisotropy=Math.max(1,r.aniso||(l?8:4));let h=new Rt;h.name="blessing-tree",n.add(h);let u=new yn,d=CM(u,r,s,a,l),f=null;o==="festive"&&(f=HM(u,r,s,a,d.anchors));let g=AM(c,!0),_=new we(u.build(),g);_.castShadow=!!r.shadows,h.add(_);let m=new qe({map:c,vertexColors:!0,side:Vt,roughness:1,metalness:0}),p=new we(PM(r),m);p.castShadow=!!r.shadows,h.add(p),h.add(LM(r,s,a,d.anchors));let b=DM(r,s,a);h.add(b.points),b.warmLights.forEach(v=>h.add(v));let M=OM(s,o,a);return h.add(M.star,M.halo,M.light),f&&h.add(f.mesh),{group:h,tierData:d.tierData,lights:b,star:M,needleMat:g,theme:o,anchors:d.anchors,materials:{foliageMat:g,shellMat:m,lampMat:f?f.lampMat:null}}}function zM(n){return Ba||(Ba=new qe({map:n,alphaTest:.42,side:mn,roughness:.9,metalness:0,vertexColors:!0}),Ff(Ba)),Ba}function Bf(n,e,t,i=48,s={}){let r=typeof t=="function"?t:Math.random,o=s,a=i;typeof o=="string"&&(o={theme:o}),typeof a=="string"&&(o={...o||{},theme:a},a=48),o=o||{};let l=Df(o,null),c=Uf[l==="festive"?"festive":"tree"],h=Nf(),u=new yn,d=l==="festive"?.55:.68,f=[d*.86,d*.94,d*.9],g=[d*1.16,d*1.26,d*1.16],_=hs(new Yt([new P(0,0,0),new P(.015,.34,0)]),2,4,A=>.085-A*.05);u.add(_,cs,[d,d*.9,d*.8],Mi[nt.BARK]),_.dispose();let m=1.72,p=.56,b=new Hn(p,m,8,1,!1);ge(u,b,[d*.72,d*.86,d*.84],0,.34+m/2,0,1,1,1,0,0,0,Mi[nt.DEEP]),b.dispose();let M=typeof a=="number"&&a>0?a:48,v=Math.max(4,Math.min(7,Math.round(o.boards||M/12))),E=[nt.GREEN,nt.GREEN+1,nt.GREEN+2,nt.GREEN+3,nt.GREEN+4,nt.GREEN+5,nt.BOUGH,nt.FROST];for(let A=0;A<v;A++){let I=A/Math.max(1,v-1),D=A/v*Math.PI*2+(r()-.5)*.7,N=Math.cos(D),H=Math.sin(D),z=2.02-I*1.42,ee=.3+I*.42,k=new P(N*Math.sin(ee),Math.cos(ee),H*Math.sin(ee)).normalize(),$=.62+I*.52,re=$*(.72+r()*.16),he=new P(-H,0,N),Ee=new P(N*.06,z,H*.06),Re=Ee.clone().addScaledVector(he,-re/2),te=Ee.clone().addScaledVector(he,re/2),B=Re.clone().addScaledVector(k,$),G=te.clone().addScaledVector(k,$),F=E[Math.floor(r()*E.length)];I<.5&&r()<.62&&(F=nt.SNOW+Math.floor(r()*4));let V=Mi[F],Z=r()<.5;u.quad(Re,te,G,B,V,f,g,null,null,null,Z),u.quad(te,Re,B,G,V,f,g,null,null,null,Z);let se=new P().crossVectors(k,he).normalize(),_e=Ee.clone().addScaledVector(se,-re*.5),q=Ee.clone().addScaledVector(se,re*.5),oe=_e.clone().addScaledVector(k,$),U=q.clone().addScaledVector(k,$);u.quad(_e,q,U,oe,V,f,g,null,null,null,!Z),u.quad(q,_e,oe,U,V,f,g,null,null,null,!Z)}let S=1+(r()<.6?1:0),w=Mi[nt.GLOW],T=c.miniGlow;for(let A=0;A<S;A++){let I=.6+A*1.75+(r()-.5)*.9,D=Math.cos(I),N=Math.sin(I),H=.19+r()*.05,z=new P(D*(.52+r()*.1),1.28-A*.42+r()*.1,N*(.52+r()*.1)),ee=new P(-N,0,D),k=new P(D*.25,1,N*.25).normalize(),$=z.clone().addScaledVector(ee,-H/2).addScaledVector(k,-H/2),re=z.clone().addScaledVector(ee,H/2).addScaledVector(k,-H/2),he=$.clone().addScaledVector(k,H),Ee=re.clone().addScaledVector(k,H),Re=c.miniDot;u.quad($,re,Ee,he,w,Re,Re,null,T,null,!1),u.quad(re,$,he,Ee,w,Re,Re,null,T,null,!1)}let y=new we(u.build(),zM(h)),x=new Rt;return x.add(y),x}var Gn,xi,$r,cs,qr,Yr,Tf,wf,Tn,Vn,Af,Pf,Kr,If,Uf,Uh,Vi,cn,nt,Mi,Ih,Dh,Ba,Fh=It(()=>{an();Oa();Gn={yBase:.5,height:3.6,radiusMax:1.55,trunkTop:4},xi=14;$r=new P(0,1,0),cs=new je,qr=new P,Yr=new P,Tf=new P,wf=new P,Tn=new P,Vn=new P,Af=new P,Pf=[.52,.035,.02],Kr=[.86,.52,.14],If={value:0};Uf={tree:{snowLoad:[.2,.44],foliageDark:[.74,.8,.74],foliageLite:[1.1,1.16,1.04],lights:[[1,.84,.58],[1,.44,.34],[1,.74,.42],[.66,.92,.72],[.62,.8,1]],glaze:[14170412,15985884],gold:15250766,ballEmissive:0,ballEmissiveIntensity:0,innerLight:16761722,starLight:16765056,starHalo:"255,214,140",haloScale:1.9,haloOpacity:.8,miniGlow:[1.15,.82,.38],miniDot:[1,.84,.55]},festive:{snowLoad:[.14,.32],foliageDark:[.68,.68,.6],foliageLite:[1.06,1.02,.88],lights:[[1,.78,.42],[1,.43,.26],[1,.64,.36]],glaze:[14697262,16774623],gold:15777123,ballEmissive:16730654,ballEmissiveIntensity:.16,innerLight:16756838,starLight:16761712,starHalo:"255,196,110",haloScale:2.35,haloOpacity:.86,miniGlow:[1.9,.2,.06],miniDot:[.85,.12,.06]}},Uh=1024,Vi=4,cn=Uh/Vi,nt={GREEN:0,SNOW:6,BARK:10,PLAIN:11,GLOW:12,DEEP:13,BOUGH:14,FROST:15},Mi=[];for(let n=0;n<Vi*Vi;n++){let e=n%Vi,t=n/Vi|0,i=1/Vi;Mi.push({u0:e*i,v0:1-(t+1)*i,W:i,H:i})}Ih=[["#123a24","#1c5331","#2a7444","#58a262"],["#0f3322","#184b2f","#246a40","#4b9259"],["#163f2a","#225c38","#347f4b","#6cb06f"],["#10362a","#1a5039","#286e4b","#52996b"],["#1a3a22","#28522f","#3a7040","#73a257"],["#0e3130","#174b45","#25685c","#519a86"]];Dh=null;Ba=null});function Qr(n){return new je().makeRotationY(n)}function WM(n,e,t,i,s,r,o,a,l){let c=Qr(e*Math.PI/2),h=10,u=6,d=[],f=[],g=(b,M)=>{let v=t+(i-t)*M,E=(2*b-1)*v,S=t+(i-t)*M,w=Math.pow(Math.abs(2*b-1),3),T=s+(r-s)*M+o*w*(1-M*.75);return new P(E,T,S)};for(let b=0;b<=u;b++)for(let M=0;M<=h;M++){let v=g(M/h,b/u).applyMatrix4(c);d.push(v.x,v.y,v.z)}for(let b=0;b<u;b++)for(let M=0;M<h;M++){let v=b*(h+1)+M,E=v+1,S=v+h+1,w=S+1;f.push(v,E,S,E,w,S)}let _=new rt;_.setAttribute("position",new We(d,3)),_.setIndex(f),_.computeVertexNormals(),n.add(_,za,l),_.dispose();for(let b=0;b<a;b++){let v=(2*((b+.5)/a)-1)*t,E=Math.abs(v)<=i?1:(t-Math.abs(v))/(t-i);if(E<=.06)continue;let S=Math.pow(Math.abs(v)/t,3),w=[];for(let y=0;y<=6;y++){let x=y/6*E,A=t+(i-t)*x,I=s+(r-s)*x+o*S*(1-x*.75)+.016;w.push(new P(v,I,A).applyMatrix4(c))}let T=new yi(new Yt(w),7,.015,5,!1);n.add(T,za,b%2?gt:hn),T.dispose()}let m=new bt(.028,.028,.022,8);for(let b=0;b<a+1;b++){let M=b/a,v=g(M,0);v.y+=.006,v.z+=.024;let E=new je().makeTranslation(v.x,v.y,v.z).multiply(c).multiply(new je().makeRotationX(Math.PI/2));n.add(m,E,gt)}m.dispose();let p=t/1.88;for(let b of[-1,1]){let M=g(b<0?0:1,0),v=new P(b*.2*p,.16*p,.1*p),E=new Yt([M.clone(),M.clone().add(new P(v.x*.55,v.y*.42,v.z*.55)),M.clone().add(v)]),S=new yi(E,8,.03*p,6,!1);n.add(S,c,gt),S.dispose();let w=M.clone().add(v).applyMatrix4(c);ge(n,new vt(1,8,6),gt,w.x,w.y,w.z,.048*p,.065*p,.048*p)}}function zf(n,e,t,i,s,r,o){let a=Qr(e*Math.PI/2),l=(_,m)=>{let p=t*(1-m),b=(2*_-1)*p,M=t*(1-m),v=Math.pow(Math.abs(2*_-1),3),E=i+(s-i)*m+r*v*(1-m);return new P(b,E,M)},c=8,h=6,u=[],d=[];for(let _=0;_<=h;_++)for(let m=0;m<=c;m++){let p=l(m/c,_/h).applyMatrix4(a);u.push(p.x,p.y,p.z)}for(let _=0;_<h;_++)for(let m=0;m<c;m++){let p=_*(c+1)+m,b=p+1,M=p+c+1,v=M+1;d.push(p,b,M,b,v,M)}let f=new rt;f.setAttribute("position",new We(u,3)),f.setIndex(d),f.computeVertexNormals(),n.add(f,za,Hf),f.dispose();for(let _=0;_<o;_++){let m=(_+.5)/o,p=[];for(let M=0;M<=6;M++){let v=l(m,M/6);v.y+=.016,p.push(v.applyMatrix4(a))}let b=new yi(new Yt(p),7,.015,5,!1);n.add(b,za,_%2?gt:hn),b.dispose()}let g=t/1.5;for(let _ of[-1,1]){let m=l(_<0?0:1,0),p=new P(_*.17*g,.13*g,.08*g),b=new Yt([m.clone(),m.clone().add(new P(p.x*.55,p.y*.4,p.z*.55)),m.clone().add(p)]),M=new yi(b,8,.027*g,6,!1);n.add(M,a,gt),M.dispose();let v=m.clone().add(p).applyMatrix4(a);ge(n,new vt(1,8,6),gt,v.x,v.y,v.z,.044*g,.06*g,.044*g)}}function Bh(n,e,t,i,s=.13){let r=new vt(1,12,8),o=new bt(1,1,1,8);ge(n,r,Va,e,t,i,s,s*1.18,s);for(let a=0;a<4;a++){let l=a*Math.PI/4;ge(n,new Pt(s*1.02,.005,4,12,Math.PI),gt,e,t,i,1,1.18,1,0,l,Math.PI/2)}ge(n,o,gt,e,t+s*1.12,i,s*.52,.026,s*.52),ge(n,o,gt,e,t-s*1.12,i,s*.48,.026,s*.48),ge(n,o,gt,e,t+s*1.35,i,.006,s*.42,.006),ge(n,o,Va,e,t-s*1.38,i,.012,s*.42,.012),ge(n,new Hn(1,1,6),gt,e,t-s*1.68,i,s*.18,s*.34,s*.18),r.dispose(),o.dispose()}function kf(n,e=512,t=160,i=""){return zi(e,t,(s,r,o)=>{s.clearRect(0,0,r,o);let a=(h,u,d,f,g)=>{if(s.beginPath(),s.roundRect){s.roundRect(h,u,d,f,g);return}s.moveTo(h+g,u),s.arcTo(h+d,u,h+d,u+f,g),s.arcTo(h+d,u+f,h,u+f,g),s.arcTo(h,u+f,h,u,g),s.arcTo(h,u,h+d,u,g),s.closePath()};a(6,6,r-12,o-12,16);let l=s.createLinearGradient(0,0,0,o);l.addColorStop(0,"#c7352b"),l.addColorStop(.55,"#9e231c"),l.addColorStop(1,"#741613"),s.fillStyle=l,s.fill(),s.lineWidth=8,s.strokeStyle="#f0bd63",s.stroke(),a(17,17,r-34,o-34,10),s.lineWidth=2,s.strokeStyle="rgba(255,232,176,0.7)",s.stroke();let c=s.createLinearGradient(0,o*.18,0,o*.82);c.addColorStop(0,"#fff6d6"),c.addColorStop(.45,"#f6c96e"),c.addColorStop(1,"#bf8729"),s.textAlign="center",s.textBaseline="middle",s.font=`bold ${Math.round(o*(i?.44:.56))}px "ZCOOL KuaiLe","STKaiti","KaiTi","SimSun",serif`,s.fillStyle="rgba(50,10,8,0.6)",s.fillText(n,r/2+4,o*(i?.44:.52)+4),s.fillStyle=c,s.fillText(n,r/2,o*(i?.44:.52)),s.lineWidth=1.6,s.strokeStyle="rgba(255,246,214,0.7)",s.strokeText(n,r/2,o*(i?.44:.52)),i&&(s.font=`600 ${Math.round(o*.16)}px "PingFang SC","Microsoft YaHei",sans-serif`,s.fillStyle="#f6d69b",s.fillText(i,r/2,o*.8)),s.fillStyle="#f0bd63";for(let h of[34,r-34])s.beginPath(),s.arc(h,o/2,5,0,Math.PI*2),s.fill()})}function XM(n,e){let t=[],i=(r,o,a,l=0,c=1)=>{let h=new P(r,o,a).applyAxisAngle(Oh,n);t.push({x:+h.x.toFixed(3),y:+h.y.toFixed(3),z:+h.z.toFixed(3),ry:n+l,priority:c,phase:e()*Math.PI*2,speed:.85+e()*.6,amp:.045+e()*.035})};i(-.92,1.72,1.42,0,0),i(.92,1.72,1.42,0,0),i(-1.48,1.62,1.42,0,0),i(1.48,1.62,1.42,0,0),i(-1.42,2.4,1.76,0,0),i(1.42,2.4,1.76,0,0),i(-.92,2.42,1.76,0,0),i(.92,2.42,1.76,0,0),i(-2.2,1.92,1.76,0,0),i(2.2,1.92,1.76,0,0),i(-1.62,3.62,1.4,0,0),i(1.62,3.62,1.4,0,0);for(let r=0;r<4;r++){let o=r*Math.PI/2;for(let a of[-1.42,-.92,.92,1.42]){let l=new P(a,2.4+(Math.abs(a)>1?.04:0),1.76).applyAxisAngle(Oh,o);i(l.x,l.y,l.z,o,r===0?1:2)}}for(let r=0;r<4;r++){let o=r*Math.PI/2;for(let a of[-.9,0,.9]){let l=new P(a,3.62,1.4).applyAxisAngle(Oh,o);i(l.x,l.y,l.z,o,r===0?1:2)}}for(let r of[-1,1])i(r*2.55,2.02,1.3,r*.25,1),i(r*2.55,2.02,.6,r*.25,2),i(r*2.55,2.02,-.1,r*.25,2),i(r*2.05,1.56,-1.35,r*Math.PI/2,2);for(let r=0;r<12;r++){let o=Math.PI*.45+r/11*Math.PI*1.1,a=new P(Math.sin(o)*2.05,1.35+r%3*.24,Math.cos(o)*2.05);i(a.x,a.y,a.z,o,3)}let s=[];for(let r of t.sort((o,a)=>o.priority-a.priority)){if(s.length>=VM)break;s.some(o=>Math.hypot(o.x-r.x,o.y-r.y,o.z-r.z)<.42)||s.push(r)}return s}function Vf(n,e,t,i={}){let s=typeof t=="function"?t:Math.random,o=e&&(e.tier==="refined"||e.shadows)||!1?11:8,a=new Rt;a.name="new-year-bell-tower",a.rotation.y=jr;let l=new yn,c=new qt(1,1,1),h=new bt(1,1,1,12),u=new vt(1,12,8);ge(l,c,Ha,0,.1,0,3.92,.2,3.92),ge(l,c,Gi,0,.29,0,3.48,.18,3.48),ge(l,c,Ha,0,.47,0,3.08,.18,3.08),ge(l,c,Gi,0,.57,0,2.96,.04,2.96);for(let E of[.2,.38,.56])ge(l,c,hn,0,E,0,3.55,.014,3.55);for(let E=0;E<3;E++){let S=.19*(3-E);ge(l,c,Gi,0,S/2,1.96+E*.22,1.42,S,.24),ge(l,c,hn,0,S+.005,1.96+E*.22,1.44,.012,.03)}for(let E=0;E<4;E++){let S=Qr(E*Math.PI/2);for(let w=-3;w<=3;w++){let T=w*.56;if(E===0&&Math.abs(T)<.8)continue;let y=new P(T,0,1.86).applyMatrix4(S);ge(l,c,Gi,y.x,.72,y.z,.48,.24,.06,0,E*Math.PI/2,0),ge(l,c,Ha,y.x,.84,y.z,.5,.03,.08,0,E*Math.PI/2,0)}for(let w of[-1.86,-.84,.84,1.86]){let T=new P(w,0,1.86).applyMatrix4(S);ge(l,h,Gi,T.x,.8,T.z,.055,.44,.055),ge(l,u,gt,T.x,1.05,T.z,.062,.07,.062)}}for(let E of[-1,1])for(let S of[-1,1]){let w=E*1.14,T=S*1.14;ge(l,h,Gi,w,.63,T,.15,.08,.15),ge(l,h,Jr,w,1.46,T,.105,1.66,.105),ge(l,h,hn,w,2.28,T,.13,.05,.13)}ge(l,c,Si,0,1.42,-1.06,2.2,1.66,.1),ge(l,c,Si,-1.06,1.42,0,.1,1.66,2.2),ge(l,c,Si,1.06,1.42,0,.1,1.66,2.2);for(let E of[-1,1]){ge(l,c,Si,E*.82,1.42,1.06,.54,1.66,.1);for(let S of[.92,1.26,1.6,1.94])ge(l,c,hn,E*.82,S,1.115,.46,.018,.018);for(let S of[-.15,0,.15])ge(l,c,hn,E*.82+S,1.42,1.115,.014,1.52,.018)}for(let E of[-1,1]){ge(l,c,GM,E*.255,1.36,.99,.49,1.52,.08);for(let S=0;S<3;S++)for(let w=0;w<3;w++)ge(l,u,gt,E*(.13+w*.12),1.02+S*.32,1.035,.018,.018,.008);ge(l,new Pt(.045,.009,6,12),gt,E*.07,1.34,1.045)}ge(l,c,hn,0,2.14,1.07,1.18,.06,.13);for(let E of[-1,1])for(let S of[.98,1.34,1.7,2.02])ge(l,c,hn,E*1.115,S,0,.018,.018,1.92);for(let E=0;E<4;E++){let S=Qr(E*Math.PI/2),w=new P(0,2.26,1.16).applyMatrix4(S);ge(l,c,Si,w.x,w.y,w.z,2.68,.16,.14,0,E*Math.PI/2,0);let T=new P(0,2.26,1.24).applyMatrix4(S);ge(l,c,gt,T.x,T.y,T.z,2.54,.028,.015,0,E*Math.PI/2,0);for(let y of[-1.02,-.58,-.14,.3,.74,1.1]){let x=new P(y,2.37,1.22).applyMatrix4(S);ge(l,c,hn,x.x,x.y,x.z,.16,.075,.16,0,E*Math.PI/2,0),ge(l,c,Jr,x.x,x.y+.055,x.z,.24,.045,.2,0,E*Math.PI/2,0)}}for(let E=0;E<4;E++)WM(l,E,1.88,1.16,2.45,2.88,.18,o,Hf);for(let E of[-1,1])for(let S of[-1,1])Bh(l,E*1.84,2.2,S*1.84,.135);let d=new we(new bn(1.42,.42),new qe({map:kf("\u65B0\u5E74\u5FEB\u4E50",512,160),roughness:.48,metalness:.16,transparent:!0,alphaTest:.05}));d.position.set(0,1.96,1.27),d.userData.shadowCaster=!0;for(let E of[-1,1])for(let S of[-1,1])ge(l,h,Jr,E*.86,3.26,S*.86,.085,.86,.085),ge(l,h,hn,E*.86,3.69,S*.86,.105,.045,.105);for(let E=0;E<4;E++){let S=Qr(E*Math.PI/2),w=new P(0,3,.94).applyMatrix4(S);ge(l,c,Si,w.x,w.y,w.z,1.82,.22,.055,0,E*Math.PI/2,0);let T=new P(0,3.12,.94).applyMatrix4(S);ge(l,c,gt,T.x,T.y,T.z,1.84,.025,.065,0,E*Math.PI/2,0);for(let y of[-.86,-.3,.3,.86]){let x=new P(y,3.04,.94).applyMatrix4(S);ge(l,h,hn,x.x,x.y,x.z,.03,.3,.03)}}ge(l,c,Si,0,3.64,0,1.9,.11,.14);let f=[new ne(.04,.66),new ne(.09,.63),new ne(.1,.58),new ne(.16,.55),new ne(.2,.48),new ne(.23,.36),new ne(.26,.2),new ne(.31,.04),new ne(.33,0),new ne(.28,0),new ne(.25,.05)],g=new we(new is(f,24),new qe({color:12751429,metalness:.78,roughness:.34,side:sn}));g.position.set(0,2.96,.12),g.userData.shadowCaster=!0;for(let[E,S]of[[.08,.32],[.28,.25],[.5,.19]])ge(l,new Pt(S,.012,6,24),gt,0,2.96+E,.12,1,1,1,Math.PI/2);ge(l,new Pt(.06,.018,8,16),gt,0,3.63,.12),ge(l,u,hn,0,2.92,.12,.05,.07,.05),ge(l,c,Va,0,2.66,.24,.06,.52,.015,0,0,.12),ge(l,c,gt,0,2.41,.27,.09,.03,.02,0,0,.12);let _=new we(new bn(.26,.13),new qe({map:kf("\u8FCE\u65B0",256,128),roughness:.4,metalness:.25,transparent:!0,alphaTest:.05}));_.position.set(0,3.34,.4);for(let E=0;E<4;E++)zf(l,E,1.5,3.74,4.5,.16,o-1);ge(l,h,hn,0,4.51,0,.18,.06,.18),ge(l,u,gt,0,4.63,0,.14,.16,.14),ge(l,u,gt,0,4.79,0,.085,.1,.085),ge(l,new Hn(.045,.2,10),gt,0,4.94,0);let m=new Jn(new Bn({map:nr("255,205,120",128),transparent:!0,blending:Wt,depthWrite:!1,opacity:.72}));m.position.set(0,4.78,0),m.scale.setScalar(1.25),a.add(m);let p=new Bi(16763271,2.4,9,1.6);p.position.set(0,2.4,2.3),a.add(p);let b=new Bi(16751196,1,7,1.8);b.position.set(0,3.9,1.5),a.add(b);for(let E of[-1,1]){let S=[[E*2.58,1.85],[E*2.88,-.15]];for(let[D,N]of S)ge(l,h,Gi,D,.07,N,.13,.14,.13),ge(l,h,Jr,D,1.15,N,.075,2.1,.075),ge(l,h,gt,D,2.22,N,.095,.05,.095),Bh(l,D,2.44,N,.12);let[w,T]=S[0],[y,x]=S[1],A=Math.hypot(y-w,x-T),I=Math.atan2(y-w,x-T);ge(l,c,Si,(w+y)/2,2.12,(T+x)/2,.055,.055,A,0,I,0);for(let D=1;D<=3;D++){let N=D/4;Bh(l,w+(y-w)*N,1.92,T+(x-T)*N,.085)}}let M=new we(l.build(),new qe({vertexColors:!0,roughness:.66,metalness:.16}));M.userData.shadowCaster=!0,a.add(M,d,g,_),n.add(a);let v=XM(jr,s);try{window.__NY_LANDMARK_SPOTS=v}catch{}return{group:a,body:M,plaque:d,bell:g,halo:m,lamp:p,rotY:jr,spots:v,shadowCasters:[M,d,g,_],lights:null,star:null,theme:"festive"}}function Gf(n,e={}){let t=typeof n=="function"?n:Math.random,i=new yn,s=new qt(1,1,1),r=new bt(1,1,1,8),o=new vt(1,8,6);ge(i,s,Ha,0,.08,0,1.05,.16,1.05),ge(i,s,Gi,0,.22,0,.92,.12,.92);for(let c of[-1,1])for(let h of[-1,1])ge(i,r,Jr,c*.32,.78,h*.32,.04,1,.04);ge(i,s,Si,0,.78,0,.66,.96,.66),ge(i,s,gt,0,1.28,0,.78,.06,.78);for(let c=0;c<4;c++)zf(i,c,.62,1.32,1.82,.08,5);ge(i,o,gt,0,1.9,0,.08,.1,.08);for(let c of[-1,1])for(let h of[-1,1])ge(i,o,Va,c*.48,1.16,h*.48,.075,.09,.075),ge(i,r,gt,c*.48,1.25,h*.48,.035,.02,.035);let a=new we(i.build(),new qe({vertexColors:!0,roughness:.7,metalness:.14})),l=new Rt;return l.rotation.y=t()*Math.PI*2,l.add(a),l}var Oh,za,jr,VM,Gi,Ha,Jr,Si,Va,gt,hn,Hf,YS,GM,Wf=It(()=>{an();Oa();Oh=new P(0,1,0),za=new je,jr=Math.atan2(6.1,8.38),VM=42,Gi=et(15064267),Ha=et(13221288),Jr=et(11938594),Si=et(9379096),Va=et(14697262),gt=et(15777123),hn=et(12618284),Hf=et(8864290),YS=et(11041594),GM=et(5911328)});function tn(){let n=typeof performance!="undefined"&&performance.now?performance.now():Date.now();if(kh&&n-Xf<400)return kh;let e=null;try{typeof document!="undefined"&&typeof getComputedStyle=="function"&&(e=getComputedStyle(document.documentElement))}catch{e=null}let t={};for(let[i,s]of qM){let r="";if(e)try{r=(e.getPropertyValue("--ny-"+s)||"").trim()}catch{r=""}t[i]=r||YM[i]}return kh=t,Xf=n,t}function sp(n){return n==="lantern"||n==="santa"?"lantern":n==="fu"||n==="bell"?"fu":n==="letter"||n==="card"?"letter":""}function io(n){let e=n&&n.text!=null?String(n.text).trim():"",t=n&&n.nickname!=null?String(n.nickname).trim():"";return{text:e||ZM,nickname:t||$M,hidden:!!(n&&n.hidden)}}function kt(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function JM(n,e,t){let i=e.length;n.beginPath();for(let s=0;s<i;s++){let r=e[(s-1+i)%i],o=e[s],a=e[(s+1)%i],l=r[0]-o[0],c=r[1]-o[1],h=a[0]-o[0],u=a[1]-o[1],d=Math.hypot(l,c)||1,f=Math.hypot(h,u)||1,g=o[0]+l/d*t,_=o[1]+c/d*t,m=o[0]+h/f*t,p=o[1]+u/f*t;s===0?n.moveTo(g,_):n.lineTo(g,_),n.quadraticCurveTo(o[0],o[1],m,p)}n.closePath()}function Qn(n,e,t,i=1){n.save(),n.translate(e,t),n.scale(i,i),n.fillStyle="#8a6a3a",n.strokeStyle="#8a6a3a",n.lineWidth=4,n.beginPath(),n.arc(0,-6,7,Math.PI,0),n.stroke(),kt(n,-10,-6,20,16,4),n.fill(),n.restore()}function rp(n,e,t,i){let s=tn();n.save(),kt(n,8,8,e-16,t-16,i);let r=n.createLinearGradient(0,0,0,t);r.addColorStop(0,s.cream),r.addColorStop(1,"#ffedcd"),n.fillStyle=r,n.fill(),n.lineWidth=8,n.strokeStyle=s.redDeep,n.stroke(),kt(n,20,20,e-40,t-40,Math.max(4,i-10)),n.lineWidth=2.5,n.strokeStyle="rgba(240,189,99,0.6)",n.stroke(),n.restore()}function op(n,e,t,i){let s=tn();n.save(),n.translate(e,t);let r=i/100;n.fillStyle="#3a2418";for(let o of[-1,1])n.beginPath(),n.arc(o*50*r,-72*r,25*r,0,Math.PI*2),n.fill();n.fillStyle="#ffe3c4",n.beginPath(),n.arc(0,4*r,84*r,0,Math.PI*2),n.fill(),n.fillStyle="#3a2418",n.beginPath(),n.moveTo(-82*r,-16*r),n.quadraticCurveTo(-66*r,-94*r,0,-94*r),n.quadraticCurveTo(66*r,-94*r,82*r,-16*r),n.quadraticCurveTo(44*r,-44*r,0,-48*r),n.quadraticCurveTo(-44*r,-44*r,-82*r,-16*r),n.fill(),n.fillStyle=s.red;for(let o of[-1,1])n.beginPath(),n.arc(o*50*r,-52*r,10*r,0,Math.PI*2),n.fill();n.fillStyle="rgba(240,120,110,0.5)";for(let o of[-1,1])n.beginPath(),n.arc(o*54*r,32*r,17*r,0,Math.PI*2),n.fill();n.strokeStyle="#3a2418",n.lineWidth=8*r,n.lineCap="round";for(let o of[-1,1])n.beginPath(),n.arc(o*34*r,6*r,17*r,Math.PI*1.12,Math.PI*1.88),n.stroke();n.fillStyle=s.red,n.beginPath(),n.arc(0,-18*r,7*r,0,Math.PI*2),n.fill(),n.strokeStyle="#c0382b",n.lineWidth=7*r,n.beginPath(),n.arc(0,36*r,24*r,Math.PI*.18,Math.PI*.82),n.stroke(),n.restore()}function jM(n,e,t,i,s,r){let o=tn();n.save(),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.clip();let a=n.createRadialGradient(e,t,i*.08,e,t,i);if(a.addColorStop(0,"#fff1d0"),a.addColorStop(.5,o.glow),a.addColorStop(1,o.red),n.fillStyle=a,n.fillRect(e-i,t-i,i*2,i*2),r){let l=Math.max(i*2/r.width,i*2/r.height),c=r.width*l,h=r.height*l;n.drawImage(r,e-c/2,t-h/2,c,h)}else op(n,e,t+i*.05,i*.84);n.restore(),n.save(),n.lineWidth=Math.max(2,i*.075),n.strokeStyle=o.gold,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.stroke(),n.restore()}function ap(n,e,t,i,s,r){let o=tn(),a=126*i,l=100*i,c=n.createRadialGradient(e,t,l*.55,e,t,a*1.42);c.addColorStop(0,"rgba(255,186,104,0.30)"),c.addColorStop(.6,"rgba(255,170,90,0.10)"),c.addColorStop(1,"rgba(255,170,90,0)"),n.fillStyle=c,n.beginPath(),n.arc(e,t,a*1.42,0,Math.PI*2),n.fill(),n.strokeStyle=o.gold,n.lineWidth=10*i,n.lineCap="round",n.beginPath(),n.arc(e,t-l-50*i,16*i,0,Math.PI*2),n.stroke();let h=n.createLinearGradient(0,t-l-34*i,0,t-l-4*i);h.addColorStop(0,"#ffe7ad"),h.addColorStop(.55,o.gold),h.addColorStop(1,"#c8933c"),n.fillStyle=h,kt(n,e-62*i,t-l-32*i,124*i,28*i,8*i),n.fill();let u=n.createRadialGradient(e-a*.28,t-l*.32,a*.08,e,t,a*1.1);u.addColorStop(0,"#ff6a45"),u.addColorStop(.42,o.red),u.addColorStop(1,"#8f1e18"),n.fillStyle=u,n.beginPath(),n.ellipse(e,t,a,l,0,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.ellipse(e,t,a,l,0,0,Math.PI*2),n.clip(),n.strokeStyle="rgba(96,16,12,0.42)",n.lineWidth=6*i;for(let g of[-.62,.62])n.beginPath(),n.ellipse(e,t,Math.abs(a*g),l,0,0,Math.PI*2),n.stroke();let d=n.createLinearGradient(0,t,0,t+l);d.addColorStop(0,"rgba(60,8,8,0)"),d.addColorStop(1,"rgba(60,8,8,0.38)"),n.fillStyle=d,n.fillRect(e-a,t,a*2,l),n.strokeStyle="rgba(255,236,200,0.5)",n.lineWidth=8*i,n.beginPath(),n.ellipse(e,t,a*.86,l*.86,0,Math.PI*1.08,Math.PI*1.42),n.stroke(),n.restore(),jM(n,e,t,66*i,s,r),n.fillStyle=h,kt(n,e-52*i,t+l-4*i,104*i,26*i,8*i),n.fill(),n.strokeStyle=o.gold,n.lineWidth=6*i,n.lineCap="round";let f=t+l+18*i;for(let g=-3;g<=3;g++)n.beginPath(),n.moveTo(e+g*5*i,f),n.quadraticCurveTo(e+g*9*i,f+32*i,e+g*15*i,f+62*i),n.stroke();n.fillStyle=o.gold,n.beginPath(),n.arc(e,f+4*i,11*i,0,Math.PI*2),n.fill()}function lp(n,e,t,i){let s=tn();n.save(),n.translate(e,t),n.fillStyle=s.gold;for(let r=0;r<5;r++){let o=Math.PI*2*r/5-Math.PI/2;n.beginPath(),n.arc(Math.cos(o)*i*.85,Math.sin(o)*i*.85,i*.62,0,Math.PI*2),n.fill()}n.fillStyle=s.redDeep,n.beginPath(),n.arc(0,0,i*.42,0,Math.PI*2),n.fill(),n.restore()}function cp(n,e,t,i){let s=tn();n.save(),n.textAlign="center",n.textBaseline="middle",n.font=`bold ${i}px ${ar}`,n.fillStyle="rgba(90,18,14,0.6)",n.fillText("\u798F",e+3,t+6);let r=n.createLinearGradient(0,t-i*.55,0,t+i*.55);r.addColorStop(0,"#fff2c4"),r.addColorStop(.45,s.gold),r.addColorStop(1,"#c08a34"),n.fillStyle=r,n.fillText("\u798F",e,t),n.restore()}function QM(n,e,t,i,s=0){let r=tn();n.save(),n.translate(e,t),n.rotate(s),n.fillStyle=r.gold,n.beginPath(),n.arc(0,5,7,0,Math.PI*2),n.fill(),n.strokeStyle=r.redDeep,n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(0,12),n.lineTo(0,22),n.stroke(),n.strokeStyle=r.gold,n.lineWidth=5;for(let o of[-7,0,7])n.beginPath(),n.moveTo(0,22),n.quadraticCurveTo(o*.5,22+i*.55,o,22+i),n.stroke();n.restore()}function hp(n,e,t,i,s){let r=tn();n.save(),n.fillStyle=r.cream,n.beginPath(),n.arc(e,t,i+8,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.clip();let o=n.createRadialGradient(e,t,i*.1,e,t,i);if(o.addColorStop(0,"#fff1d0"),o.addColorStop(1,r.glow),n.fillStyle=o,n.fillRect(e-i,t-i,i*2,i*2),s){let a=Math.max(i*2/s.width,i*2/s.height),l=s.width*a,c=s.height*a;n.drawImage(s,e-l/2,t-c/2,l,c)}else op(n,e,t+i*.02,i*.82);n.restore(),n.save(),n.lineWidth=6,n.strokeStyle=r.gold,n.beginPath(),n.arc(e,t,i+4,0,Math.PI*2),n.stroke(),n.lineWidth=4,n.strokeStyle=r.redDeep,n.beginPath(),n.arc(e,t,i-1,0,Math.PI*2),n.stroke(),n.restore()}function Yf(n,e,t,i,s,r){n.save(),n.translate(e,t),n.strokeStyle=s,n.fillStyle=s,n.lineCap="round",n.lineWidth=4;for(let o=0;o<r;o++){let a=Math.PI*2*o/r+.2,l=i*.34,c=i*(o%2?.84:1);n.beginPath(),n.moveTo(Math.cos(a)*l,Math.sin(a)*l),n.lineTo(Math.cos(a)*c,Math.sin(a)*c),n.stroke(),n.beginPath(),n.arc(Math.cos(a)*c,Math.sin(a)*c,4.5,0,Math.PI*2),n.fill()}n.beginPath(),n.arc(0,0,5,0,Math.PI*2),n.fill(),n.restore()}function ex(n,e,t,i){let s=tn();n.save(),n.fillStyle=s.redDeep;for(let[o,a,l]of[[0,0,1],[-.72,.2,.55],[.66,-.26,.5],[.3,.74,.46]])n.beginPath(),n.arc(e+o*i,t+a*i,i*l,0,Math.PI*2),n.fill();let r=n.createRadialGradient(e-i*.3,t-i*.35,i*.1,e,t,i);r.addColorStop(0,"#e8553c"),r.addColorStop(.6,s.red),r.addColorStop(1,s.redDeep),n.fillStyle=r,n.beginPath(),n.arc(e,t,i*.86,0,Math.PI*2),n.fill(),n.lineWidth=3.5,n.strokeStyle=s.gold,n.beginPath(),n.arc(e,t,i*.66,0,Math.PI*2),n.stroke(),n.fillStyle=s.gold,n.textAlign="center",n.textBaseline="middle",n.font=`bold ${Math.round(i*.78)}px ${ar}`,n.fillText("\u798F",e,t+2),n.strokeStyle="rgba(255,255,255,0.32)",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.arc(e,t,i*.8,Math.PI*1.1,Math.PI*1.45),n.stroke(),n.restore()}function up(n,e,t,i,s){let r=tn(),o=io(i),a=e/512,l=t/a;n.clearRect(0,0,e,t),n.save(),n.scale(a,a),rp(n,512,l,40);let c=256,h=l/2+4;n.strokeStyle=r.red,n.lineWidth=7,n.lineCap="round",n.beginPath(),n.moveTo(c,30),n.quadraticCurveTo(c+5,(30+h-162)/2,c,h-162),n.stroke(),ap(n,c,h,1,i,s),o.hidden&&Qn(n,72,76,2.2),n.restore()}function dp(n,e,t,i,s){let r=tn(),o=io(i),a=e/512,l=t/a;n.clearRect(0,0,e,t),n.save(),n.scale(a,a),rp(n,512,l,40);let c=256,h=l/2+6,u=218;n.strokeStyle=r.red,n.lineWidth=7,n.lineCap="round",n.beginPath(),n.moveTo(c,30),n.lineTo(c,h-u/2-28),n.stroke(),n.strokeStyle=r.gold,n.lineWidth=9,n.beginPath(),n.arc(c,h-u/2-12,15,0,Math.PI*2),n.stroke(),kt(n,c-u/2,h-u/2,u,u,36);let d=n.createLinearGradient(c-u/2,h-u/2,c+u/2,h+u/2);d.addColorStop(0,"#ef5a3a"),d.addColorStop(.45,r.red),d.addColorStop(1,r.redDeep),n.fillStyle=d,n.fill(),n.lineWidth=10,n.strokeStyle=r.gold,n.stroke(),kt(n,c-u/2+18,h-u/2+18,u-36,u-36,24),n.lineWidth=3,n.strokeStyle="rgba(255,226,156,0.75)",n.stroke();for(let[f,g]of[[-1,-1],[1,-1],[1,1],[-1,1]])lp(n,c+f*(u/2-26),h+g*(u/2-26),11);cp(n,c,h+2,140);for(let f of[-1,1])QM(n,c+f*28,h+u/2+2,52,f*.08);hp(n,c+74,h+74,38,s),o.hidden&&Qn(n,72,76,2.2),n.restore()}function Wa(n,e,t,i,s){let r=tn(),o=io(i),a=Math.min(e/512,t/640),l=(e-512*a)/2,c=(t-640*a)/2;n.clearRect(0,0,e,t),n.save(),n.translate(l,c),n.scale(a,a),kt(n,10,10,492,620,34);let h=n.createLinearGradient(0,0,500,640);h.addColorStop(0,"#fffaf0"),h.addColorStop(1,r.cream),n.fillStyle=h,n.fill(),n.lineWidth=8,n.strokeStyle=r.redDeep,n.stroke(),kt(n,28,28,456,584,22),n.lineWidth=2.5,n.strokeStyle="rgba(240,189,99,0.6)",n.stroke(),n.strokeStyle="rgba(169,39,32,0.10)",n.lineWidth=2;for(let f=220;f<=470;f+=42)n.beginPath(),n.moveTo(70,f),n.lineTo(442,f),n.stroke();if(n.save(),n.translate(256,46),n.rotate(-.05),n.globalAlpha=.92,n.fillStyle=r.red,n.fillRect(-92,-21,184,42),n.globalAlpha=1,n.fillStyle="rgba(255,255,255,0.28)",n.fillRect(-92,-9,184,6),n.fillRect(-92,6,184,6),n.restore(),Yf(n,150,150,44,r.gold,8),Yf(n,372,140,30,r.red,7),n.save(),n.translate(256,148),JM(n,[[0,-42],[42,0],[0,42],[-42,0]],8),n.fillStyle="rgba(224,67,46,0.12)",n.fill(),n.lineWidth=4,n.strokeStyle=r.red,n.stroke(),n.fillStyle=r.red,n.textAlign="center",n.textBaseline="middle",n.font=`bold 46px ${ar}`,n.fillText("\u798F",0,3),n.restore(),s){n.save(),n.beginPath(),n.arc(440,88,40,0,Math.PI*2),n.clip();let f=Math.max(80/s.width,80/s.height),g=s.width*f,_=s.height*f;n.drawImage(s,440-g/2,88-_/2,g,_),n.restore(),n.lineWidth=5,n.strokeStyle=r.gold,n.beginPath(),n.arc(440,88,40,0,Math.PI*2),n.stroke()}let u=o.text,d=u.slice(0,7)+(u.length>7?"\u2026":"");n.fillStyle="#7a4128",n.textAlign="center",n.textBaseline="middle",n.font=`bold 48px ${ar}`,n.fillText(d,256,330),n.fillStyle="#a3613f",n.font=`36px ${ar}`,n.textAlign="right",n.fillText(`\u2014 ${o.nickname}`,456,470),ex(n,112,548,46),o.hidden&&Qn(n,66,72,2.2),n.restore()}function Zf(n,e,t,i,s){let r=tn(),o=io(i);n.clearRect(0,0,e,t),n.save(),n.scale(e/512,t/512);let a=256,l=256,c=n.createRadialGradient(a-70,l-90,30,a,l,270);c.addColorStop(0,"#91231c"),c.addColorStop(.62,"#6a1713"),c.addColorStop(1,"#3f0d0c"),n.fillStyle=c,n.beginPath(),n.arc(a,l,258,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(a,l,256,0,Math.PI*2),n.clip();let h=n.createRadialGradient(a,l,170,a,l,256);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,0.36)"),n.fillStyle=h,n.fillRect(0,0,512,512),n.restore(),ap(n,a,l+10,1.2,i,s),n.lineWidth=10,n.strokeStyle=r.gold,n.beginPath(),n.arc(a,l,246,0,Math.PI*2),n.stroke(),n.lineWidth=3,n.strokeStyle="rgba(255,226,156,0.6)",n.beginPath(),n.arc(a,l,231,0,Math.PI*2),n.stroke(),o.hidden&&Qn(n,96,104,2.2),n.restore()}function $f(n,e,t,i,s){let r=tn(),o=io(i);n.clearRect(0,0,e,t),n.save(),n.scale(e/512,t/512);let a=n.createLinearGradient(0,0,512,512);a.addColorStop(0,"#ef5a3a"),a.addColorStop(.45,r.red),a.addColorStop(1,r.redDeep),n.fillStyle=a,n.fillRect(0,0,512,512),n.strokeStyle="rgba(120,24,16,0.16)",n.lineWidth=3;for(let l=0;l<6;l++){let c=50+l*80;n.beginPath(),n.moveTo(0,c),n.bezierCurveTo(140,c-16,360,c+18,512,c-6),n.stroke()}kt(n,20,20,472,472,56),n.lineWidth=11,n.strokeStyle=r.gold,n.stroke(),kt(n,42,42,428,428,40),n.lineWidth=3,n.strokeStyle="rgba(255,226,156,0.7)",n.stroke();for(let[l,c]of[[72,72],[440,72],[72,440],[440,440]])lp(n,l,c,16);cp(n,256,250,280),hp(n,408,408,56,s),o.hidden&&Qn(n,368,96,2.2),n.restore()}function tx(n,e,t){let i=tn();n.clearRect(0,0,e,t),n.save(),n.scale(e/512,t/512);let s=n.createLinearGradient(0,0,512,512);s.addColorStop(0,"#8a1f19"),s.addColorStop(1,"#5f1411"),n.fillStyle=s,n.fillRect(0,0,512,512),kt(n,22,22,468,468,54),n.lineWidth=6,n.strokeStyle="rgba(240,189,99,0.32)",n.stroke(),n.beginPath(),n.arc(256,256,168,0,Math.PI*2),n.lineWidth=3,n.strokeStyle="rgba(240,189,99,0.2)",n.stroke(),n.fillStyle="rgba(240,189,99,0.18)",n.textAlign="center",n.textBaseline="middle",n.font=`bold 250px ${ar}`,n.fillText("\u798F",256,262),n.restore()}function us(n,e,t,i,s,r){let o=document.createElement("canvas");o.width=n,o.height=e,t(o.getContext("2d"),n,e,i,r);let a=new kn(o);return a.colorSpace=At,a.anisotropy=s,{tex:a,canvas:o}}function no(n,e=.6){return new qe({color:n,roughness:e,metalness:.05})}function rr(n=.32){return new qe({color:ix,metalness:.85,roughness:n})}function or(n=.55){return new qe({color:nx,roughness:n,metalness:.05})}function Wh(n){if(!n||!n.startsWith("u_"))return Promise.resolve(null);if(Hh.has(n))return Hh.get(n);let e=fetch("/api/avatar?id="+encodeURIComponent(n)).then(t=>{if(!t.ok)throw new Error("avatar load fail");return t.blob()}).then(t=>new Promise((i,s)=>{let r=URL.createObjectURL(t),o=new Image;o.onload=()=>i(o),o.onerror=s,o.src=r})).catch(()=>null);return Hh.set(n,e),e}function fp(n,e,t,i){let s=(e||"").trim();if(s.length<=i)return[s];let r=[],o="";for(let a of s)if(n.measureText(o+a).width>t||o.length>=i){if(r.push(o),o=a,r.length>=2)break}else o+=a;return r.length<2&&o&&r.push(o),r}function pp(n,e,t,i){n.save(),n.translate(e,t);let s=i/100;n.fillStyle="#fdfaf4";for(let[r,o,a]of[[-52,58,34],[0,72,40],[52,58,34],[-30,44,30],[30,44,30]])n.beginPath(),n.arc(r*s,o*s,a*s,0,Math.PI*2),n.fill();n.fillStyle="#ffe0c2",n.beginPath(),n.arc(0,8*s,62*s,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff";for(let[r,o,a]of[[-44,62,30],[-14,74,34],[16,74,34],[44,62,30],[-30,52,26],[30,52,26],[0,58,28]])n.beginPath(),n.arc(r*s,o*s,a*s,0,Math.PI*2),n.fill();n.fillStyle="rgba(245,150,140,0.55)",n.beginPath(),n.arc(-40*s,26*s,13*s,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(40*s,26*s,13*s,0,Math.PI*2),n.fill(),n.fillStyle="#33261c",n.beginPath(),n.arc(-20*s,-6*s,7*s,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(20*s,-6*s,7*s,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(-18*s,-9*s,2.4*s,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(22*s,-9*s,2.4*s,0,Math.PI*2),n.fill(),n.fillStyle="#f0976c",n.beginPath(),n.arc(0,16*s,12*s,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.4)",n.beginPath(),n.arc(-3*s,12*s,4*s,0,Math.PI*2),n.fill(),n.fillStyle="#d8453f",n.beginPath(),n.moveTo(-66*s,-34*s),n.quadraticCurveTo(-58*s,-96*s,6*s,-98*s),n.quadraticCurveTo(62*s,-96*s,78*s,-30*s),n.quadraticCurveTo(40*s,-52*s,-66*s,-34*s),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.moveTo(-70*s,-30*s),n.quadraticCurveTo(0,-54*s,82*s,-26*s),n.quadraticCurveTo(60*s,-14*s,0,-20*s),n.quadraticCurveTo(-40*s,-16*s,-70*s,-30*s),n.fill(),n.beginPath(),n.arc(84*s,-24*s,15*s,0,Math.PI*2),n.fill(),n.restore()}function mp(n,e,t,i,s){n.clearRect(0,0,e,t),kt(n,6,6,e-12,t-12,44);let r=n.createLinearGradient(0,0,0,t);r.addColorStop(0,"#fff8ea"),r.addColorStop(1,"#ffeed6"),n.fillStyle=r,n.fill(),n.lineWidth=7,n.strokeStyle="#d8453f",n.stroke(),n.save(),kt(n,6,6,e-12,120,44),n.clip(),n.fillStyle="#d8453f",n.fillRect(6,6,e-12,130),n.restore(),n.fillStyle="#d8453f";for(let c=30;c<e-20;c+=46)n.beginPath(),n.arc(c,126,21,0,Math.PI*2),n.fill();n.fillStyle="rgba(255,255,255,0.5)";for(let c=30;c<e-20;c+=46)n.beginPath(),n.arc(c,40,7,0,Math.PI*2),n.fill();let o=e/2,a=t/2-6;s?(n.save(),n.beginPath(),n.arc(o,a,132,0,Math.PI*2),n.clip(),n.drawImage(s,o-132,a-132,264,264),n.restore(),n.lineWidth=8,n.strokeStyle="#e2b556",n.beginPath(),n.arc(o,a,132,0,Math.PI*2),n.stroke()):pp(n,o,a,122),n.fillStyle="#7a4a32",n.textAlign="center",n.font="bold 42px 'ZCOOL KuaiLe','PingFang SC','Microsoft YaHei',sans-serif",fp(n,i.text,e-100,9).forEach((c,h)=>n.fillText(c,e/2,t-138+h*54)),n.fillStyle="#b0794f",n.font="30px 'ZCOOL KuaiLe','PingFang SC',sans-serif",n.textAlign="right",n.fillText(`\u2014 ${i.nickname}`,e-40,t-36),i.hidden&&Qn(n,e-46,52)}function gp(n,e,t,i,s){n.clearRect(0,0,e,t),kt(n,5,5,e-10,t-10,40);let r=n.createLinearGradient(0,0,e,t);r.addColorStop(0,"#fffdf6"),r.addColorStop(1,"#fff0e2"),n.fillStyle=r,n.fill(),n.setLineDash([12,9]),n.lineWidth=5,n.strokeStyle="#d9a86c",kt(n,20,20,e-40,t-40,26),n.stroke(),n.setLineDash([]),n.save(),n.translate(e/2,28),n.rotate(-.06),n.fillStyle="rgba(255,178,200,0.85)",n.fillRect(-80,-22,160,44),n.fillStyle="rgba(255,255,255,0.5)",n.fillRect(-80,-8,160,6),n.fillRect(-80,8,160,6),n.restore();let o=e/2,a=t/2-26;n.save(),n.translate(o,a),n.fillStyle="#8a5a34",n.fillRect(-14,62,28,26);let l=["#2e7d3e","#37904b","#41a458"];for(let u=0;u<3;u++){n.fillStyle=l[u];let d=-70+u*34,f=34+u*26,g=d+52;n.beginPath(),n.moveTo(0,d),n.lineTo(f,g);for(let _=f;_>=-f;_-=18)n.quadraticCurveTo(_-9,g+10,_-18,g);n.closePath(),n.fill()}[["#e85a5a",-26,-18],["#f2c14e",24,4],["#6aa9e8",-16,26],["#e88aab",30,40],["#f2f2f0",-34,34]].forEach(([u,d,f])=>{n.fillStyle=u,n.beginPath(),n.arc(d,f,8,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.5)",n.beginPath(),n.arc(d-2.5,f-2.5,3,0,Math.PI*2),n.fill()}),n.fillStyle="#f2c14e",n.beginPath();for(let u=0;u<10;u++){let d=u%2===0?16:7,f=u/10*Math.PI*2-Math.PI/2,g=Math.cos(f)*d,_=Math.sin(f)*d-84;u===0?n.moveTo(g,_):n.lineTo(g,_)}n.closePath(),n.fill(),n.fillStyle="rgba(210,225,255,0.9)";for(let[u,d,f]of[[-90,-60,6],[88,-40,5],[-80,20,5],[92,30,6],[0,-110,5]])n.beginPath(),n.arc(u,d,f,0,Math.PI*2),n.fill();n.restore(),s&&(n.save(),n.beginPath(),n.arc(e-92,108,46,0,Math.PI*2),n.clip(),n.drawImage(s,e-138,62,92,92),n.restore(),n.lineWidth=6,n.strokeStyle="#e2b556",n.beginPath(),n.arc(e-92,108,46,0,Math.PI*2),n.stroke()),n.fillStyle="#6b4632",n.textAlign="center",n.font="bold 42px 'ZCOOL KuaiLe','PingFang SC','Microsoft YaHei',sans-serif",fp(n,i.text,e-110,9).forEach((u,d)=>n.fillText(u,e/2,t-132+d*54)),n.fillStyle="#b0794f",n.font="30px 'ZCOOL KuaiLe','PingFang SC',sans-serif",n.textAlign="right",n.fillText(`\u2014 ${i.nickname}`,e-38,t-34),i.hidden&&Qn(n,e-44,54)}function Jf(n,e,t,i,s){n.clearRect(0,0,e,t);let r=e/2,o=t/2+6,a=Math.min(e,t)/2-26;if(n.strokeStyle="#e2b556",n.lineWidth=10,n.beginPath(),n.arc(r,o-a-4,20,0,Math.PI*2),n.stroke(),n.save(),n.beginPath(),n.arc(r,o,a,0,Math.PI*2),n.clip(),s){let l=Math.max(a*2/s.width,a*2/s.height),c=s.width*l,h=s.height*l;n.drawImage(s,r-c/2,o-h/2,c,h)}else pp(n,r,o-6,a*1.04);n.fillStyle="rgba(255,255,255,0.16)",n.beginPath(),n.arc(r,o+a*.62,a*.9,0,Math.PI*2),n.fill(),n.restore(),n.lineWidth=14,n.strokeStyle="#d8453f",n.beginPath(),n.arc(r,o,a+7,0,Math.PI*2),n.stroke(),n.lineWidth=5,n.strokeStyle="#e2b556",n.beginPath(),n.arc(r,o,a+18,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(255,255,255,0.85)";for(let[l,c,h]of[[-a*.8,-a*.95,8],[a*.72,-a*1.05,6],[a*.95,a*.55,6],[-a*.98,a*.5,5]])n.beginPath(),n.arc(r+l,o+c,h,0,Math.PI*2),n.fill();i&&i.hidden&&Qn(n,r+a*.72,o-a*.72)}function jf(n,e,t,i,s){n.clearRect(0,0,e,t),kt(n,5,5,e-10,t-10,40);let r=n.createLinearGradient(0,0,e,t);r.addColorStop(0,"#fffdf6"),r.addColorStop(1,"#fff0e2"),n.fillStyle=r,n.fill(),n.setLineDash([10,8]),n.lineWidth=5,n.strokeStyle="#d9a86c",kt(n,18,18,e-36,t-36,26),n.stroke(),n.setLineDash([]),s&&(n.save(),n.beginPath(),n.arc(e-86,92,44,0,Math.PI*2),n.clip(),n.drawImage(s,e-130,48,88,88),n.restore(),n.lineWidth=6,n.strokeStyle="#e2b556",n.beginPath(),n.arc(e-86,92,44,0,Math.PI*2),n.stroke());let o=e/2,a=t/2-10;n.save(),n.translate(o,a),n.fillStyle="#8a5a34",n.fillRect(-12,52,24,22);let l=["#2e7d3e","#37904b","#41a458"];for(let u=0;u<3;u++){n.fillStyle=l[u];let d=-62+u*30,f=30+u*23,g=d+46;n.beginPath(),n.moveTo(0,d),n.lineTo(f,g);for(let _=f;_>=-f;_-=16)n.quadraticCurveTo(_-8,g+9,_-16,g);n.closePath(),n.fill()}[["#e85a5a",-22,-14],["#f2c14e",20,6],["#6aa9e8",-14,24],["#e88aab",26,36]].forEach(([u,d,f])=>{n.fillStyle=u,n.beginPath(),n.arc(d,f,7,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.5)",n.beginPath(),n.arc(d-2,f-2,2.5,0,Math.PI*2),n.fill()}),n.fillStyle="#f2c14e",n.beginPath();for(let u=0;u<10;u++){let d=u%2===0?14:6,f=u/10*Math.PI*2-Math.PI/2,g=Math.cos(f)*d,_=Math.sin(f)*d-74;u===0?n.moveTo(g,_):n.lineTo(g,_)}n.closePath(),n.fill(),n.restore(),n.fillStyle="#6b4632",n.textAlign="center",n.font="36px 'ZCOOL KuaiLe','PingFang SC','Microsoft YaHei',sans-serif";let h=(i.text||"").slice(0,7);n.fillText(h+((i.text||"").length>7?"\u2026":""),e/2,t-84),n.fillStyle="#b0794f",n.font="28px 'ZCOOL KuaiLe','PingFang SC',sans-serif",n.fillText(i.nickname,e/2,t-40),i&&i.hidden&&Qn(n,e-44,52)}function _p(n,e,t,i){n.clearRect(0,0,e,t);let s=e/2,r=t/2-2,o=Math.min(e,t)*.32;n.strokeStyle="#c98a4b",n.lineWidth=5,n.beginPath(),n.moveTo(s,r-o-44),n.lineTo(s,r-o-12),n.stroke(),n.fillStyle="#e2b556",kt(n,s-16,r-o-18,32,22,6),n.fill(),n.strokeStyle="#e2b556",n.lineWidth=6,n.beginPath(),n.arc(s,r-o-26,11,0,Math.PI*2),n.stroke();let a=n.createRadialGradient(s-o*.35,r-o*.4,o*.1,s,r,o);a.addColorStop(0,"#f26358"),a.addColorStop(.55,"#d0362f"),a.addColorStop(1,"#a52620"),n.fillStyle=a,n.beginPath(),n.arc(s,r,o,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(120,20,16,0.85)",n.lineWidth=4,n.beginPath(),n.arc(s,r,o*.92,Math.PI*.15,Math.PI*.85),n.stroke(),n.fillStyle="#e2b556",n.beginPath(),n.arc(s,r+o*.9,o*.16,0,Math.PI*2),n.fill(),n.fillStyle="#8a6a2a",n.beginPath(),n.arc(s,r+o*1.08,o*.1,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(255,255,255,0.95)",n.lineWidth=5,n.lineCap="round";let l=s,c=r-o*.38,h=o*.32;for(let u=0;u<6;u++){let d=Math.PI/3*u;n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(d)*h,c+Math.sin(d)*h),n.stroke();let f=l+Math.cos(d)*h*.6,g=c+Math.sin(d)*h*.6;for(let _ of[-.55,.55])n.beginPath(),n.moveTo(f,g),n.lineTo(f+Math.cos(d+_)*h*.26,g+Math.sin(d+_)*h*.26),n.stroke()}i&&i.hidden&&Qn(n,e-40,48)}function rx(n,e,t,i){n.clearRect(0,0,e,t);let s=e/2,r=t/2-10,o=e*.3;n.strokeStyle="rgba(255,255,255,0.95)",n.lineWidth=e*.035,n.lineCap="round";for(let a=0;a<6;a++){let l=Math.PI/3*a;n.beginPath(),n.moveTo(s,r),n.lineTo(s+Math.cos(l)*o,r+Math.sin(l)*o),n.stroke();let c=s+Math.cos(l)*o*.62,h=r+Math.sin(l)*o*.62;for(let u of[-.5,.5])n.beginPath(),n.moveTo(c,h),n.lineTo(c+Math.cos(l+u)*o*.24,h+Math.sin(l+u)*o*.24),n.stroke()}n.beginPath(),n.arc(s,r,e*.05,0,Math.PI*2),n.fillStyle="rgba(255,255,255,0.95)",n.fill()}function ox(n,e,t,i){let s=new Rt,r,o=null;if(n==="bell"){let a=new vt(Jt,26,20),l=new _a({color:13645359,metalness:.12,roughness:.14,clearcoat:1,clearcoatRoughness:.08,emissive:4854288,emissiveIntensity:.25}),c=new we(a,l),h=new we(new Pt(Jt*.985,Jt*.035,8,30),new qe({color:9313560,roughness:.4}));h.rotation.x=Math.PI/2-.35;let u=new we(new bt(Jt*.34,Jt*.4,Jt*.42,12),new qe({color:14857558,metalness:.9,roughness:.25}));u.position.y=Jt*.96;let d=new we(new Pt(Jt*.16,Jt*.045,8,16),new qe({color:14857558,metalness:.9,roughness:.25}));d.position.y=Jt*1.24;let f=new we(new bt(Jt*.14,Jt*.14,Jt*.12,10),new qe({color:14857558,metalness:.85,roughness:.3}));f.position.y=-Jt*.94;let g=new we(new bn(.11,.11),new en({map:us(256,256,rx,e,t).tex,transparent:!0}));g.position.set(0,Jt*.28,Jt*.94),g.rotation.x=-.28,s.add(c,h,u,d,f,g),r=c}else if(n==="santa"){let{tex:a,canvas:l}=us(512,512,Jf,e,t,i),c=new qe({map:a,roughness:.72,metalness:0}),h=no(16248023),u=new we(new vi(Ga,40),c),d=new we(new vi(Ga,40),h);d.rotation.y=Math.PI,d.position.z=-.011;let f=new we(new Pt(Ga,.016,10,44),new qe({color:14173503,roughness:.4})),g=new we(new vt(.045,12,10),new qe({color:14173503,roughness:.35}));g.position.y=Ga+.028,s.add(u,d,f,g),r=u,o=_=>{Jf(l.getContext("2d"),512,512,e,_),a.needsUpdate=!0}}else{let{tex:a,canvas:l}=us(512,640,jf,e,t,i),c=new qe({map:a,roughness:.75,metalness:0}),h=no(15260093),u=no(16248023),d=new qt(ax,lx,.02),f=new we(d,[h,h,h,h,c,u]);s.add(f),r=f,o=g=>{jf(l.getContext("2d"),512,640,e,g),a.needsUpdate=!0}}return r.userData.isCard=!0,{grp:s,hitMesh:r,repaint:o}}function tp(n,e,t){let i=new Oi,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.absarc(s+n-t,r+t,t,-Math.PI/2,0,!1),i.lineTo(s+n,r+e-t),i.absarc(s+n-t,r+e-t,t,0,Math.PI/2,!1),i.lineTo(s+t,r+e),i.absarc(s+t,r+e-t,t,Math.PI/2,Math.PI,!1),i.lineTo(s,r+t),i.absarc(s+t,r+t,t,Math.PI,Math.PI*1.5,!1),i}function hx(n,e,t){let i=new ma(n,8),s=i.attributes.position,r=i.attributes.uv;for(let o=0;o<r.count;o++)r.setXY(o,s.getX(o)/e+.5,s.getY(o)/t+.5);return r.needsUpdate=!0,i}function Vh(n,e,t=0,i=.0055){let s=new Yt([new P(0,n,t),new P(.006,(n+e)/2,t*.5),new P(0,e,0)]);return new we(new yi(s,6,i,6,!1),or())}function ux(n,e,t,i){if(n==="santa"||n==="bell"||n==="card")return ox(n,e,t,i);let s=sp(n)||"lantern",r=new Rt,o,a=null;if(s==="lantern"){let{tex:l,canvas:c}=us(512,512,Zf,e,t,i),h=new qe({map:l,roughness:.55,metalness:0,emissive:new ke(sx),emissiveMap:l,emissiveIntensity:.3}),u=new we(new vi(eo,44),h),d=new we(new vi(eo,44),new qe({color:9313560,roughness:.6,metalness:.1}));d.rotation.y=Math.PI,d.position.z=-.012;let f=new we(new Pt(eo,.016,10,48),rr(.3));f.position.z=-.004;let g=new we(new Pt(.02,.006,8,18),rr(.3));g.position.set(0,eo+.032,-.004);let _=Vh(eo+.045,to.lantern,-.004),m=new we(new Pt(.015,.0045,6,12),or());m.position.set(0,to.lantern-.028,.002),m.scale.set(1,1.25,.7),r.add(u,d,f,g,_,m),o=u,a=p=>{Zf(c.getContext("2d"),512,512,e,p),l.needsUpdate=!0}}else if(s==="fu"){let{tex:l,canvas:c}=us(512,512,$f,e,t,i),h=us(512,512,tx,null,t,null).tex,u=tp(Wi,Wi,Qf),d=new Ys(u,{depth:.016,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:6});d.translate(0,0,-.008);let f=new we(d,new qe({color:Kf,roughness:.62,metalness:.12})),g=Wi-.006,_=hx(tp(g,g,Qf-.003),g,g),m=new we(_,new qe({map:l,roughness:.5,metalness:.15,emissive:new ke(16756832),emissiveMap:l,emissiveIntensity:.22}));m.position.z=.0125;let p=new we(_,new qe({map:h,roughness:.7,metalness:.1}));p.rotation.y=Math.PI,p.position.z=-.0125;let b=new we(new Pt(.02,.006,8,18),rr(.3));b.position.set(0,Wi/2+.024,0);let M=Vh(Wi/2+.04,to.fu),v=new we(new Pt(.018,.0045,6,4),or());v.position.set(0,.205,.004),v.rotation.z=Math.PI/4,v.scale.set(1,1.15,.6);let E=new we(new vt(.0075,8,8),rr(.35));E.position.set(0,.205,.007);let S=[];for(let w of[-1,1]){let T=new we(new vt(.009,8,8),or());T.position.set(w*.04,-Wi/2-.008,0);let y=new we(new bt(.0035,.0035,.028,6),or());y.position.set(w*.04,-Wi/2-.024,0);let x=new we(new bt(.006,.015,.062,8),rr(.4));x.position.set(w*.04,-Wi/2-.069,0),S.push(T,y,x)}r.add(f,m,p,b,M,v,E,...S),o=m,a=w=>{$f(c.getContext("2d"),512,512,e,w),l.needsUpdate=!0}}else{let{tex:l,canvas:c}=us(512,640,Wa,e,t,i),h=new qe({map:l,roughness:.78,metalness:0}),u=no(15127214,.85),d=no(15983298,.85),f=new we(new qt(zh,ep,.012),[u,u,u,u,h,d]),g=ep/2+.008,_=new qe({color:Kf,roughness:.5,metalness:.1}),m=rr(.3),p=new bt(.016,.016,zh+.05,14),b=new vt(.019,10,8);for(let y of[-1,1]){let x=new we(p,_);x.rotation.z=Math.PI/2,x.position.set(0,y*g,0),r.add(x);for(let A of[-1,1]){let I=new we(b,m);I.position.set(A*(zh/2+.025),y*g,0),r.add(I)}}let M=new we(new Pt(.023,.005,6,16),or());M.rotation.y=Math.PI/2,M.position.set(0,g,0);let v=Vh(g+.026,to.letter),E=new qe({color:14198346,metalness:.8,roughness:.32}),S=new we(new Pt(.007,.0028,6,12),E);S.position.set(0,-g-.014,0);let w=new we(new vt(.019,12,10),E);w.position.set(0,-.199,0);let T=new we(new vt(.006,8,6),E);T.position.set(0,-.221,0),r.add(f,M,v,S,w,T),o=f,a=y=>{Wa(c.getContext("2d"),512,640,e,y),l.needsUpdate=!0}}return o.userData.isCard=!0,{grp:r,hitMesh:o,repaint:a}}function px(n){let e=[],t=(r,o)=>{let a=Cf(o)*1.19+.22+n()*.04;e.push({x:Math.cos(r)*a,y:o,z:Math.sin(r)*a,ang:r,phase:n()*Math.PI*2,speed:.9+n()*.7,amp:.05+n()*.04})};for(let r=0;r<ip;r++){let o=r%2?1:-1,a=np+o*(.18+.155*Math.floor(r/2))+(n()-.5)*.06;t(a,fx[r])}let i=Gh-ip,s=dx+.1;for(let r=0;r<i;r++){let o=(r+.5)/i,a=np+s+o*(Math.PI*2-2*s)+(n()-.5)*.08,l=r*.61803%1;t(a,1+l*2.35)}return e}function mx(){let n=null;try{n=typeof window!="undefined"?window.__NY_WALL_SPOTS:null}catch{n=null}if(!Array.isArray(n))return[];let e=[];for(let t of n){if(!t)continue;let i,s,r,o;if(Array.isArray(t))i=t[0],s=t[1],r=t[2],o=t[3];else if(typeof t=="object")i=t.x,s=t.y,r=t.z,o=t.ry!=null?t.ry:t.ang!=null?t.ang:t.rotY;else continue;if(i=Number(i),s=Number(s),r=Number(r),!isFinite(i)||!isFinite(s)||!isFinite(r))continue;i=on.clamp(i,-20,20),s=on.clamp(s,.25,12),r=on.clamp(r,-20,20);let a=o==null?NaN:Number(o);e.push({x:i,y:s,z:r,ry:isFinite(a)?a:null})}return e}function gx(){let n=null;try{n=typeof window!="undefined"?window.__NY_LANDMARK_SPOTS:null}catch{n=null}if(!Array.isArray(n))return[];let e=[];for(let t of n){if(!t||typeof t!="object")continue;let i=Number(t.x),s=Number(t.y),r=Number(t.z);if(!isFinite(i)||!isFinite(s)||!isFinite(r))continue;let o=t.ry==null?null:Number(t.ry);e.push({x:on.clamp(i,-20,20),y:on.clamp(s,.25,12),z:on.clamp(r,-20,20),ry:isFinite(o)?o:null,ang:Math.atan2(r,i),phase:isFinite(Number(t.phase))?Number(t.phase):0,speed:isFinite(Number(t.speed))?Number(t.speed):1.1,amp:isFinite(Number(t.amp))?Number(t.amp):.05})}return e}var Gh,qM,YM,kh,Xf,ar,ZM,$M,qf,KM,nx,Kf,ix,sx,Hh,eo,Wi,Qf,zh,ep,Ga,Jt,ax,lx,to,cx,np,ip,dx,fx,Xa,Xh=It(()=>{an();Fh();Gh=42,qM=[["night","night"],["ink","ink"],["horizon","horizon"],["red","red"],["redDeep","red-deep"],["gold","gold"],["glow","glow"],["cream","cream"],["text","text"],["textDim","text-dim"]],YM={night:"#2b1119",ink:"#1a0a10",horizon:"#7e2b33",red:"#e0432e",redDeep:"#a92720",gold:"#f0bd63",glow:"#ffc987",cream:"#fff5df",text:"#fcf0d8",textDim:"#d7b39c"},kh=null,Xf=-1e9;ar="'ZCOOL KuaiLe','PingFang SC','Microsoft YaHei',sans-serif",ZM="\u65B0\u5E74\u5FEB\u4E50 \u4E07\u4E8B\u987A\u610F",$M="\u5C0F\u661F",qf=["lantern","fu","letter"],KM=["santa","bell","card"];nx=14697262,Kf=11085600,ix=15777123,sx=16763271;Hh=new Map;eo=.165,Wi=.23,Qf=.045,zh=.24,ep=.3,Ga=.19,Jt=.12,ax=.3,lx=.4,to={lantern:.32,fu:.26,letter:.3,santa:.14,bell:.11,card:.18},cx=1.4;np=Math.atan2(8.38,6.1),ip=12,dx=.95,fx=[2.45,1.45,3.05,2.05,1.15,2.75,1.75,3.25,2.25,1.35,2.9,1.9];Xa=class{constructor(e,t,i,s,r){this.scene=e,this.Q=t,this.rng=i,this.camera=s||null;let o=t&&t.theme==="festive"?gx():[];this.slots=o.length?o:px(i),this.cards=[],this.hovered=null,this.types=qf.slice(),this._wallCursor=0,this.wallOn=!!(r&&r.wall)}_wallSpots(){return this.wallOn?mx():[]}setTypes(e){let t=qf.concat(KM),i=Array.isArray(e)?e.filter(s=>t.includes(s)):[];return i.length&&(this.types=i),this}_resolveOrn(e,t){let i=e&&e.type;if(i&&this.types.includes(i))return i;let s=sp(i);return s||this.types[t%this.types.length]}_attach(e,t,i){let s=this.cards.length;if(s>=Gh)return null;let r=this.slots[s],o=i&&i.orn||this._resolveOrn(e,s),a=i?i.wall:void 0;if(a===void 0&&(a=null,o==="letter")){let g=this._wallSpots();this._wallCursor<g.length&&(a=g[this._wallCursor++])}let l=ux(o,e,this.Q.aniso,null),c=l.grp,h=new Rt;h.add(c);let u=to[o]||.28;c.position.y=-u;let d=new Rt;a?(d.position.set(a.x,a.y,a.z),d.rotation.y=a.ry!==null?a.ry:Math.atan2(-a.x,-a.z),d.rotation.x=(this.rng()-.5)*.04,d.rotation.z=(this.rng()-.5)*.04,h.scale.setScalar(cx)):(d.position.set(r.x,r.y,r.z),d.rotation.y=r.ry!=null?r.ry:Math.PI/2-r.ang,d.rotation.x=(this.rng()-.5)*.14,d.rotation.z=(this.rng()-.5)*.1),d.add(h),this.scene.add(d),l.hitMesh.userData.item=e;let f={item:e,orn:o,pivot:d,sway:h,grp:c,hitMesh:l.hitMesh,slot:r,wall:a,homeY:d.position.y,spawnT:t?0:1,repaint:l.repaint};return this.cards.push(f),e&&e.avatar&&e.avatar.startsWith("u_")&&Wh(e.avatar).then(g=>{g&&f.repaint&&f.repaint(g)}),f}setBlessings(e){this.clear();let t=(e||[]).slice(0,Gh),i=t.map((o,a)=>this._resolveOrn(o,a)),s=this._wallSpots(),r=0;t.forEach((o,a)=>{let l=i[a]==="letter"&&r<s.length?s[r++]:null;this._attach(o,!1,{orn:i[a],wall:l})}),this._wallCursor=r}addBlessing(e){return this._attach(e,!0)}clear(){this.cards.forEach(e=>{this.scene.remove(e.pivot),e.pivot.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(s=>{s.map&&s.map.dispose(),s.emissiveMap&&s.emissiveMap!==s.map&&s.emissiveMap.dispose(),s.dispose()})})}),this.cards=[],this.hovered=null,this._wallCursor=0}update(e,t){for(let i of this.cards){let{slot:s,sway:r,pivot:o}=i;if(this.camera&&i.orn==="lantern"&&!i.wall&&(o.rotation.y=Math.atan2(this.camera.position.x-s.x,this.camera.position.z-s.z)),r.rotation.z=Math.sin(e*s.speed+s.phase)*s.amp*.55,r.rotation.x=Math.sin(e*s.speed*.7+s.phase*1.4)*s.amp*.25,i.spawnT<1){i.spawnT=Math.min(1,i.spawnT+t*1.6);let a=i.spawnT,l=a<.8?.2+1.15*a:1.12-.12*(a-.8)/.2;o.scale.setScalar(Math.max(.001,l)),o.position.y=i.homeY+(1-Math.min(1,a*1.4))*.55}else o.scale.x!==1&&this.hovered!==i&&(o.scale.setScalar(1),o.position.y=i.homeY)}}setHover(e){this.hovered!==e&&(this.hovered&&this.hovered.pivot.scale.setScalar(1),this.hovered=e,e&&e.pivot.scale.setScalar(1.12))}raycast(e){let t=this.cards.map(s=>s.hitMesh),i=e.intersectObjects(t,!1);return i.length&&this.cards.find(s=>s.hitMesh===i[0].object)||null}}});var vp,yp,Mp,qa,qh,xp,Ya,so,Yh=It(()=>{vp=["\u{1F3EE}","\u2728","\u{1F9E8}","\u{1F386}","\u{1F387}","\u{1F9E7}","\u{1F389}","\u{1F38A}","\u{1F95F}","\u{1F351}","\u{1F34A}","\u{1F361}","\u{1F381}","\u{1F48C}","\u{1F56F}\uFE0F","\u2744\uFE0F","\u2B50","\u{1F31F}","\u26C4","\u{1F9F8}","\u{1F43B}","\u{1F430}","\u{1F431}","\u{1F98A}","\u{1F43C}","\u{1F308}","\u{1F496}","\u{1F970}","\u{1F618}","\u{1F917}","\u{1F60A}","\u{1F604}","\u{1F973}","\u{1F929}","\u{1F60C}","\u{1F3B5}","\u{1F388}","\u2764\uFE0F","\u{1F495}","\u{1FAF6}","\u{1F64F}","\u{1F319}","\u{1F338}","\u{1F340}","\u{1F942}","\u{1F36C}","\u{1F36A}","\u2615","\u{1F4F8}","\u{1F9E3}"],yp=["(\u0E51\u2022\u0300\u3142\u2022\u0301)\u0648\u2727","\u30FD(\u30FB\u2200\u30FB)\u30CE","(\uFF61\u2665\u203F\u2665\uFF61)","\u10E6\u309D\u25E1\u2579)\u30CE\u2661","(\uFF3E\u25BD\uFF3E)","(\u3063\u02D8\u03C9\u02D8\u03C2)","\u30FE(\uFF3E\u25BD\uFF3E)\u30CE","(\uFFE3\u25BD\uFFE3)\u30CE","(\u0E51\xB4\u3142`\u0E51)","(\uA20D\u1D17\uA20D)","(\u0E51\u02C3\u0335\u1D17\u02C2\u0335)\u0648","\u0669(\u0E51\u275B\u1D17\u275B\u0E51)\u06F6","\u0669(\u02CA\u15DC\u02CB*)\u0648","\u30FD(\u2267\u25BD\u2266)\u30CE","(\uFF89\xB4\u30EE`)\uFF89*:\uFF65\uFF9F\u2727","(\u2267\u2207\u2266)\uFF89"],Mp=["\u65B0\u7684\u4E00\u5E74\uFF0C\u4F60\u6700\u60F3\u5B9E\u73B0\u7684\u5C0F\u5FC3\u613F\u662F\u4EC0\u4E48\uFF1F","\u60F3\u5BF9\u559C\u6B22\u7684\u4EBA\u8BF4\u7684\u7B2C\u4E00\u53E5\u65B0\u5E74\u795D\u798F\u662F\uFF1F","\u4ECA\u5E74\u6700\u60F3\u548C\u8C01\u4E00\u8D77\u8DE8\u5E74\u5012\u6570\u5440\uFF1F","\u6700\u671F\u5F85\u65B0\u5E74\u7B2C\u4E00\u987F\u5403\u5230\u7684\u54EA\u4E00\u53E3\uFF1F","\u60F3\u5BF9\u4E00\u5E74\u540E\u7684\u81EA\u5DF1\u7ACB\u4E2A\u4EC0\u4E48\u5C0F\u76EE\u6807\uFF1F","\u8FC7\u53BB\u4E00\u5E74\u6700\u6CBB\u6108\u4F60\u7684\u77AC\u95F4\u662F\u54EA\u4E00\u5E55\uFF1F","\u65B0\u5E74\u7B2C\u4E00\u5929\uFF0C\u4F60\u6700\u60F3\u6536\u5230\u8C01\u7684\u795D\u798F\uFF1F","\u5982\u679C\u70DF\u82B1\u80FD\u66FF\u4F60\u5B9E\u73B0\u4E00\u4E2A\u613F\u671B\uFF0C\u4F60\u8BB8\u4EC0\u4E48\uFF1F","\u4ECA\u5E74\u4F60\u6084\u6084\u5B8C\u6210\u4E86\u54EA\u4EF6\u4E86\u4E0D\u8D77\u7684\u5C0F\u4E8B\uFF1F","\u65B0\u7684\u4E00\u5E74\uFF0C\u60F3\u628A\u300E\u5E73\u5B89\u559C\u4E50\u300F\u9001\u7ED9\u8C01\u5440\uFF1F"],qa=["\u{1F43B}","\u{1F430}","\u{1F431}","\u{1F98A}","\u{1F43C}","\u{1F438}","\u{1F427}","\u26C4","\u{1F31F}","\u2744\uFE0F","\u{1F380}","\u{1F370}","\u{1F3EE}","\u{1F9E7}"],qh={"\u{1F43B}":"#f6c9a0","\u{1F430}":"#fbdde4","\u{1F431}":"#f5d9b5","\u{1F98A}":"#f9c48f","\u{1F43C}":"#e3e6ea","\u{1F438}":"#cdeab8","\u{1F427}":"#cfd8e6","\u26C4":"#dff0fa","\u{1F31F}":"#ffe9a8","\u2744\uFE0F":"#d8ecff","\u{1F380}":"#ffd3e2","\u{1F370}":"#ffe0d1","\u{1F3EE}":"#ffe2b4","\u{1F9E7}":"#ffd0bd"},xp=[{id:"lantern",label:"\u706F\u7B3C\u724C",emoji:"\u{1F3EE}",desc:"\u5706\u9F13\u9F13\u7684\u5C0F\u706F\u7B3C\uFF0C\u6696\u5149\u4ECE\u91CC\u900F\u51FA"},{id:"fu",label:"\u798F\u724C",emoji:"\u{1F9E7}",desc:"\u70EB\u91D1\u798F\u5B57\u5C0F\u6728\u724C\uFF0C\u597D\u8FD0\u6302\u4E0A\u95E8"},{id:"letter",label:"\u5FC3\u613F\u7B3A",emoji:"\u{1F48C}",desc:"\u628A\u65B0\u5E74\u5FC3\u613F\u5199\u8FDB\u4FE1\u7B3A\u91CC"}],Ya=[{id:"santa",label:"\u5723\u8BDE\u8001\u4EBA",emoji:"\u{1F385}",desc:"\u7EA2\u5E3D\u7ED2\u7ED2\u7684\u8001\u670B\u53CB"},{id:"bell",label:"\u5C0F\u7EA2\u94C3\u94DB",emoji:"\u{1F514}",desc:"\u6447\u4E00\u6447\u5C31\u6709\u597D\u8FD0"},{id:"card",label:"\u6E29\u6696\u8D3A\u5361",emoji:"\u{1F48C}",desc:"\u628A\u60F3\u8BF4\u7684\u8BDD\u88C5\u8FDB\u53BB"}],so="\u5C0F\u661F\u7684\u5723\u8BDE\u6811"});function Ep(n){return String(n).padStart(2,"0")}function _x(n){let e=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(n||"").trim());if(!e)return null;let t=+e[1],i=+e[2],s=+e[3],r=new Date(t,i-1,s);return r.getFullYear()!==t||r.getMonth()!==i-1||r.getDate()!==s?null:{year:t,month:i,day:s}}function vx(){let n=new Date;return{year:n.getFullYear(),month:n.getMonth()+1,day:n.getDate()}}function Cp({month:n,day:e}){let t=n*100+e,i=Sp.month*100+Sp.day,s=bp.month*100+bp.day;return i>s?t>=i||t<=s:t>=i&&t<=s}function yx(){try{return localStorage.getItem(ro)}catch{return null}}function Mx(){try{if(localStorage.getItem(Zh)===$h)return;localStorage.removeItem(ro),localStorage.setItem(Zh,$h)}catch{}}function Pp(){let n=null;try{n=_x(new URLSearchParams(location.search).get("date"))}catch{}return n?{date:n,source:"url-date"}:{date:vx(),source:"local-date"}}function xx(){Mx();let n=Pp(),e=n.date,t=Cp(e),i=yx(),s=i===Tp,r=i===wp,o=s?"tree":r||t?"festive":"tree";return{mode:o,isFestive:o==="festive",seasonal:t,manualTree:s,manualFestive:r,source:n.source,date:`${e.year}-${Ep(e.month)}-${Ep(e.day)}`,ornaments:Ap.slice(),labels:{...Rp},copy:ct,look:Za[o]}}function Kh(n){try{localStorage.setItem(Zh,$h),n==="tree"?localStorage.setItem(ro,Tp):Cp(Pp().date)?localStorage.removeItem(ro):localStorage.setItem(ro,wp)}catch{}location.reload()}var Sp,bp,ro,Tp,wp,Ap,Rp,ct,Za,Zh,$h,Ve,Jh=It(()=>{Sp={month:12,day:26},bp={month:1,day:6},ro="ct_view",Tp="tree",wp="festive",Ap=["lantern","fu","letter"],Rp={lantern:"\u706F\u7B3C\u724C",fu:"\u798F\u724C",letter:"\u5FC3\u613F\u7B3A"},ct={festive:{titleSuffix:"\u7684\u65B0\u5E74\u949F\u697C",sub:"\u70DF\u706B\u5411\u6696\uFF0C\u65B0\u5C81\u53EF\u671F\uFF0C\u6302\u4E2A\u65B0\u5E74\u613F\u671B\u5427 \u2728",hint:"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u4E00\u70B9\u5C0F\u6302\u4EF6",blessBtn:"\u6302\u4E2A\u795D\u798F \u{1F9E7}",themeBtn:"\u{1F384} \u5723\u8BDE\u6811",themeBtnTip:"\u5207\u6362\u56DE\u5723\u8BDE\u6811",wallTitle:"\u5FC3\u613F\u6728\u724C",wallSub:"\u6765\u770B\u770B\u5927\u5BB6\u6302\u5728\u6728\u724C\u5899\u4E0A\u7684\u795D\u798F",posterTitle:"\u6765\u7ED9\u6211\u7684\u65B0\u5E74\u949F\u697C",posterBig:"\u6302\u4E2A\u795D\u798F\u5427",posterPill:"\u{1F3EE} \u6302\u4E0A\u4F60\u7684\u613F\u671B\uFF0C\u65B0\u5E74\u4E00\u8D77\u70B9\u4EAE",posterBoxHas:"\u65B0\u5E74\u949F\u697C\u7559\u8A00\u7BB1 \xB7 \u949F\u697C\u5DF2\u7ECF\u6709 {n} \u6761\u795D\u798F",posterBoxEmpty:"\u65B0\u5E74\u949F\u697C\u7559\u8A00\u7BB1 \xB7 \u7B49\u4F60\u7684\u7B2C\u4E00\u6761\u795D\u798F",submitOk:"\u6302\u597D\u5566\uFF01\u4F60\u7684\u795D\u798F\u5DF2\u7ECF\u6302\u4E0A\u949F\u697C\u5566 \u{1F3EE}",submitDup:"\u8FD9\u53E5\u8BDD\u5DF2\u7ECF\u5728\u949F\u697C\u4E0A\u5566\uFF0C\u53BB\u6A90\u4E0B\u627E\u627E\u5427 \u{1F3EE}",submitOkRefresh:"\u6302\u597D\u5566\uFF01\u5237\u65B0\u4E00\u4E0B\u5C31\u80FD\u5728\u949F\u697C\u4E0A\u770B\u5230 \u{1F3EE}",mapTitle:"\u65B0\u5E74\u949F\u697C\u7FA4\u5C9B \u{1F5FA}\uFE0F",applyBtn:"\u{1F331} \u7533\u8BF7\u6211\u7684\u949F\u697C",applyTitle:"\u7533\u8BF7\u6211\u7684\u65B0\u5E74\u949F\u697C \u{1F331}",applySub:"\u586B\u5199\u4EE5\u4E0B\u4FE1\u606F\uFF0C\u4E3B\u4EBA\u5BA1\u6838\u901A\u8FC7\u540E\uFF0C\u4F60\u5C31\u4F1A\u62E5\u6709\u4E00\u5EA7\u81EA\u5DF1\u7684\u65B0\u5E74\u949F\u697C\uFF0C\u5E76\u83B7\u5F97\u4E13\u5C5E\u7BA1\u7406\u94FE\u63A5\u548C\u5BC6\u7801\u3002",favicon:"\u{1F3EE}",loader:"\u6B63\u5728\u70B9\u4EAE\u65B0\u5E74\u949F\u697C\u2026",modeTitle:"\u9009\u4E00\u79CD\u770B\u6CD5\u5427 \u{1F3EE}",activityOff:"\u{1F319} \u6D3B\u52A8\u6682\u65F6\u6CA1\u6709\u5F00\u542F\uFF0C\u5148\u770B\u770B\u949F\u697C\u5427",onlyHang:"\u{1F4CE} \u8FD9\u5EA7\u949F\u697C\u53EA\u63A5\u53D7\u795D\u798F\u6302\u8F7D\uFF0C\u5B8C\u6574\u795D\u798F\u8BF7\u524D\u5F80 ",onlyHangToast:"\u8FD9\u5EA7\u949F\u697C\u53EA\u63A5\u53D7\u795D\u798F\u6302\u8F7D\uFF0C\u5B8C\u6574\u795D\u798F\u8BF7\u524D\u5F80\u67E5\u770B\u9875\u9762 \u{1F4CE}",pwdTitle:"\u8FD9\u5EA7\u949F\u697C\u8BBE\u7F6E\u4E86\u67E5\u770B\u5BC6\u7801 \u{1F510}",pwdErr:"\u5BC6\u7801\u4E0D\u5BF9\u54E6\uFF0C\u95EE\u95EE\u949F\u697C\u4E3B\u4EBA\u5427 \u{1F648}",hiddenTip:"\u52FE\u9009\u540E\u8FD9\u6761\u4F1A\u53D8\u6210\u5C0F\u79D8\u5BC6\uFF0C\u53EA\u6709\u949F\u697C\u4E3B\u4EBA\u80FD\u770B\u5230",lockOther:"\u{1F512} \u8FD9\u662F TA \u7684\u5C0F\u79D8\u5BC6\uFF0C\u53EA\u6709\u949F\u697C\u4E3B\u4EBA\u80FD\u770B\u5230",homeTitle:"\u56DE\u5230\u4E3B\u949F\u697C",homeIcon:"\u{1F3EE}",applyReasonPh:"\u60F3\u628A\u8FD9\u5EA7\u949F\u697C\u7528\u5728\u54EA\u91CC\uFF1F",islandBadge:n=>`\u7FA4\u5C9B\u5730\u56FE \xB7 ${n} \u5EA7\u522B\u4EBA\u7684\u65B0\u5E74\u949F\u697C`,backHomeMeta:"\u70B9\u8FD9\u91CC\u56DE\u4E3B\u949F\u697C",bootFail1:"\u949F\u697C\u6CA1\u70B9\u4EAE\u6210\u529F\uFF0C\u70B9\u4E00\u4E0B\u5237\u65B0\u8BD5\u8BD5 \u{1F504}",bootFail2:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u753B\u4E0D\u51FA 3D \u949F\u697C \u{1F319} \u6362\u4E2A\u6D4F\u89C8\u5668\u6216\u6253\u5F00\u786C\u4EF6\u52A0\u901F\u518D\u8BD5\u8BD5"},tree:{sub:"\u6302\u4E0A\u4F60\u7684\u795D\u798F \u2728",hint:"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u4E00\u70B9\u5C0F\u6302\u4EF6",blessBtn:"\u6302\u4E2A\u795D\u798F \u{1F381}",themeBtn:"\u{1F3EE} \u65B0\u5E74\u949F\u697C",themeBtnTip:"\u5207\u5230\u65B0\u5E74\u949F\u697C",emptySub:"\u8FD9\u68F5\u6811\u8FD8\u7A7A\u7740\uFF0C\u6302\u4E0A\u7B2C\u4E00\u4EFD\u795D\u798F\u5427 \u{1F381}",failSub:"\u5148\u8F6C\u4E00\u8F6C\u8FD9\u68F5\u6811\u5427 \u2728",submitOk:"\u6302\u597D\u5566\uFF01\u4F60\u7684\u795D\u798F\u5DF2\u7ECF\u5728\u6811\u4E0A\u4E86 \u{1F384}",submitDup:"\u8FD9\u53E5\u8BDD\u5DF2\u7ECF\u5728\u6811\u4E0A\u5566\uFF0C\u53BB\u6811\u8FB9\u627E\u627E\u5427 \u{1F384}",submitOkRefresh:"\u6302\u597D\u5566\uFF01\u5237\u65B0\u4E00\u4E0B\u5C31\u80FD\u5728\u6811\u4E0A\u770B\u5230 \u{1F384}",mapTitle:"\u5723\u8BDE\u6811\u7FA4\u5C9B \u{1F5FA}\uFE0F",applyBtn:"\u{1F331} \u7533\u8BF7\u6211\u7684\u5723\u8BDE\u6811",applyTitle:"\u7533\u8BF7\u6211\u7684\u5723\u8BDE\u6811 \u{1F331}",applySub:"\u586B\u5199\u4EE5\u4E0B\u4FE1\u606F\uFF0C\u6811\u4E3B\u4EBA\u5BA1\u6838\u901A\u8FC7\u540E\uFF0C\u4F60\u5C31\u4F1A\u62E5\u6709\u4E00\u68F5\u81EA\u5DF1\u7684\u5723\u8BDE\u6811\uFF0C\u5E76\u83B7\u5F97\u4E13\u5C5E\u7BA1\u7406\u94FE\u63A5\u548C\u5BC6\u7801\u3002",favicon:"\u{1F384}",loader:"\u6B63\u5728\u70B9\u4EAE\u5C0F\u6811\u2026",modeTitle:"\u9009\u4E00\u79CD\u770B\u6CD5\u5427 \u{1F384}",activityOff:"\u{1F319} \u6D3B\u52A8\u6682\u65F6\u6CA1\u6709\u5F00\u542F\uFF0C\u5148\u770B\u770B\u6811\u5427",onlyHang:"\u{1F4CE} \u8FD9\u68F5\u6811\u53EA\u63A5\u53D7\u795D\u798F\u6302\u8F7D\uFF0C\u5B8C\u6574\u795D\u798F\u8BF7\u524D\u5F80 ",onlyHangToast:"\u8FD9\u68F5\u6811\u53EA\u63A5\u53D7\u795D\u798F\u6302\u8F7D\uFF0C\u5B8C\u6574\u795D\u798F\u8BF7\u524D\u5F80\u67E5\u770B\u9875\u9762 \u{1F4CE}",pwdTitle:"\u8FD9\u68F5\u6811\u8BBE\u7F6E\u4E86\u67E5\u770B\u5BC6\u7801 \u{1F510}",pwdErr:"\u5BC6\u7801\u4E0D\u5BF9\u54E6\uFF0C\u95EE\u95EE\u6811\u4E3B\u4EBA\u5427 \u{1F648}",hiddenTip:"\u52FE\u9009\u540E\u8FD9\u6761\u4F1A\u53D8\u6210\u5C0F\u79D8\u5BC6\uFF0C\u53EA\u6709\u6811\u4E3B\u4EBA\u80FD\u770B\u5230",lockOther:"\u{1F512} \u8FD9\u662F TA \u7684\u5C0F\u79D8\u5BC6\uFF0C\u53EA\u6709\u6811\u4E3B\u4EBA\u80FD\u770B\u5230",homeTitle:"\u56DE\u5230\u4E3B\u6811",homeIcon:"\u{1F332}",applyReasonPh:"\u60F3\u628A\u8FD9\u68F5\u6811\u7528\u5728\u54EA\u91CC\uFF1F",islandBadge:n=>`\u7FA4\u5C9B\u5730\u56FE \xB7 ${n} \u68F5\u522B\u4EBA\u7684\u5723\u8BDE\u6811`,backHomeMeta:"\u70B9\u8FD9\u91CC\u56DE\u4E3B\u6811",bootFail1:"\u5C0F\u6811\u6CA1\u70B9\u4EAE\u6210\u529F\uFF0C\u70B9\u4E00\u4E0B\u5237\u65B0\u8BD5\u8BD5 \u{1F504}",bootFail2:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u753B\u4E0D\u51FA 3D \u5C0F\u6811 \u{1F319} \u6362\u4E2A\u6D4F\u89C8\u5668\u6216\u6253\u5F00\u786C\u4EF6\u52A0\u901F\u518D\u8BD5\u8BD5"}},Za={tree:{fog:{color:1843520,near:11,far:40},exposure:.72,hemi:{sky:9413593,ground:3484710,intensity:.24},key:{color:14082293,intensity:.9},fill:{color:7176920,intensity:.6},ibl:{stops:[[0,"#04060f"],[.42,"#0e1228"],[.62,"#1e1c38"],[.72,"#342c44"],[.82,"#1a1626"],[1,"#0c0a16"]],moon:{x:280,y:130,r0:10,r1:150,rgb:"255,240,210",a:.5},horizon:{x:700,y:370,r0:20,r1:220,rgb:"255,190,120",a:.35}}},festive:{fog:{color:2822425,near:11,far:40},exposure:.74,hemi:{sky:16763271,ground:4856610,intensity:.34},key:{color:16765601,intensity:1},fill:{color:14697262,intensity:.42},ibl:{stops:[[0,"#1a0a10"],[.4,"#2b1119"],[.58,"#451720"],[.68,"#63212a"],[.78,"#7e2b33"],[.86,"#40141b"],[1,"#1a0a10"]],moon:{x:280,y:130,r0:12,r1:190,rgb:"255,201,135",a:.62},horizon:{x:700,y:370,r0:24,r1:260,rgb:"240,189,99",a:.5}}}};Zh="ct_view_ver",$h="2";Ve=xx();typeof document!="undefined"&&(document.documentElement.dataset.nyMode=Ve.mode);typeof window!="undefined"&&(window.__NY_THEME={mode:Ve.mode,ornaments:Ap.slice(),labels:{...Rp}})});function dt(n,e=2600){let t=Ge("#toast");t.textContent=n,t.classList.add("show"),clearTimeout(Ip),Ip=setTimeout(()=>t.classList.remove("show"),e)}function Sx(n){return Qh[n]?Qh[n]:jh[n]?jh[n]:Ve.isFestive?jh.letter:Qh.card}function Np(n,e,t,i,s,r){let o=Math.min(window.devicePixelRatio||1,2);n.width=s*o,n.height=r*o,n.style.width=s+"px",n.style.height=r+"px";let a=n.getContext("2d");a.scale(o,o),a.clearRect(0,0,s,r);let l=Sx(e);a.save(),a.scale(s/512,s/512),l.h===512&&a.translate(0,64),l.paint(a,l.w,l.h,t,i),a.restore()}function Fp(n,e){let t=Ve.isFestive?{text:"\u65B0\u5E74\u5FEB\u4E50 \u4E07\u4E8B\u987A\u610F",nickname:"\u5C0F\u661F",hidden:!1}:{text:"\u5723\u8BDE\u5FEB\u4E50 \u5E73\u5B89\u559C\u4E50",nickname:"\u5C0F\u96EA",hidden:!1};Np(n,e,e==="fu"?null:t,null,bx,Ex)}function Op(n){let e=Ge("#modeOverlay");function t(){e.classList.add("show")}Ge("#modeBalanced").addEventListener("click",()=>n.onMode("balanced")),Ge("#modeRefined").addEventListener("click",()=>n.onMode("refined")),Ge("#btnMode").addEventListener("click",()=>{localStorage.removeItem("ct_mode"),t(),setTimeout(()=>dt("\u9009\u62E9\u540E\u9875\u9762\u4F1A\u5237\u65B0\u4E00\u6B21\u54E6"),900)}),Ge("#btnMusic").addEventListener("click",()=>{Ge("#btnMusic").textContent=Tx.toggle()?"\u{1F514}":"\u{1F3B5}"}),Ge("#btnBless").addEventListener("click",()=>{if(document.body.classList.contains("activity-off")){dt((Ve.isFestive?ct.festive:ct.tree).activityOff.replace(/^🌙\s*/,"")+" \u{1F319}");return}Lp()}),Ge("#blessClose").addEventListener("click",Bp),Ge("#detailClose").addEventListener("click",()=>Ge("#detailModal").classList.remove("show"));let i=Ge("#mapModal");Ge("#mapClose").addEventListener("click",()=>i.classList.remove("show")),i.addEventListener("click",o=>{if(o.target===i){i.classList.remove("show");return}let a=o.target.closest("[data-href]");a&&(location.href=a.dataset.href)});let s=Ge("#posterModal");return Ge("#posterClose").addEventListener("click",()=>s.classList.remove("show")),s.addEventListener("click",o=>{o.target===s&&s.classList.remove("show")}),Ge("#posterSave").addEventListener("click",Fx),Rx(n),Ax(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{document.querySelectorAll(".card-pick").forEach(o=>{Fp(o.querySelector("canvas"),o.dataset.type)})}),new URLSearchParams(location.search).get("ui")==="bless"&&setTimeout(()=>Lp(),600),{showMode:t,toast:dt,hideLoader:Px,initApply:Ix,showPwdGate:Lx,openMap:Dx,showIslandTip:Ux,openPoster:Nx}}function Ax(){let n=Array.from(document.querySelectorAll(".card-pick"));n.forEach((e,t)=>{let i=$a[t%$a.length];e.dataset.type=i.id;let s=e.querySelector("span");s&&(s.textContent=i.label),e.title=i.desc||""}),n.forEach(e=>{Fp(e.querySelector("canvas"),e.dataset.type),e.addEventListener("click",()=>{Ut.type=e.dataset.type,document.querySelectorAll(".card-pick").forEach(t=>t.classList.toggle("active",t===e))})})}function Lp(){Ge("#blessModal").classList.add("show"),document.querySelectorAll(".card-pick").forEach(n=>{n.classList.toggle("active",n.dataset.type===Ut.type)})}function Bp(){Ge("#blessModal").classList.remove("show")}function Rx(n){Ut.avatar=qa[Math.floor(Math.random()*qa.length)],Ut.type=Up,Ut.uploadDataUrl=null;let e=Ge("#blessModal"),t=e&&e.querySelector("h2");t&&(t.textContent=eu.pickTitle);let i=Ge("#blessSubmit");i&&(i.textContent=eu.submit);let s=Ge("#emojiPanel");vp.forEach(h=>{let u=document.createElement("button");u.className="emoji-item",u.type="button",u.textContent=h,u.addEventListener("click",()=>Dp(Ge("#blessText"),h)),s.appendChild(u)});let r=Ge("#stickerPanel");yp.forEach(h=>{let u=document.createElement("button");u.className="sticker-item",u.type="button",u.textContent=h,u.addEventListener("click",()=>Dp(Ge("#blessText")," "+h+" ")),r.appendChild(u)});let o=Ge("#questionRow");(Ve.isFestive?Mp:wx).forEach(h=>{let u=document.createElement("button");u.className="q-chip",u.type="button",u.textContent=h,u.addEventListener("click",()=>{Ut.question===h?(Ut.question="",u.classList.remove("active")):(Ut.question=h,o.querySelectorAll(".q-chip").forEach(d=>d.classList.remove("active")),u.classList.add("active"))}),o.appendChild(u)});let a=Ge("#avatarRow");qa.forEach(h=>{let u=document.createElement("button");u.className="avatar-item"+(h===Ut.avatar?" active":""),u.type="button",u.textContent=h,u.style.background=qh[h]||"#eee",u.addEventListener("click",()=>{Ut.avatar=h,Ut.uploadDataUrl=null,a.querySelectorAll(".avatar-item").forEach(d=>d.classList.remove("active")),u.classList.add("active")}),a.appendChild(u)});let l=document.createElement("button");l.className="avatar-item avatar-upload",l.type="button",l.textContent="\uFF0B",l.title="\u4E0A\u4F20\u5934\u50CF",l.addEventListener("click",()=>Ge("#avatarFile").click()),a.appendChild(l),Ge("#avatarFile").addEventListener("change",h=>{let u=h.target.files&&h.target.files[0];if(!u)return;if(u.size>8*1024*1024){dt("\u56FE\u7247\u592A\u5927\u5566\uFF0C\u6362\u4E00\u5F20\u5C0F\u4E00\u70B9\u7684 \u{1F648}");return}let d=new FileReader;d.onload=()=>{let f=new Image;f.onload=()=>{let _=document.createElement("canvas");_.width=96,_.height=96;let m=_.getContext("2d"),p=Math.max(96/f.width,96/f.height),b=f.width*p,M=f.height*p;m.drawImage(f,(96-b)/2,(96-M)/2,b,M),Ut.uploadDataUrl=_.toDataURL("image/jpeg",.85),l.style.backgroundImage=`url(${Ut.uploadDataUrl})`,l.classList.add("has-img","active"),a.querySelectorAll(".avatar-item:not(.avatar-upload)").forEach(v=>v.classList.remove("active")),dt("\u5934\u50CF\u597D\u5566\uFF0C\u6302\u795D\u798F\u65F6\u4F1A\u7528\u4E0A \u2728")},f.src=d.result},d.readAsDataURL(u),h.target.value=""}),Ge("#btnEmoji").addEventListener("click",h=>{h.stopPropagation(),Ge("#emojiPanel").classList.toggle("show"),Ge("#stickerPanel").classList.remove("show")}),Ge("#btnSticker").addEventListener("click",h=>{h.stopPropagation(),Ge("#stickerPanel").classList.toggle("show"),Ge("#emojiPanel").classList.remove("show")}),document.addEventListener("click",h=>{!h.target.closest("#emojiPanel")&&!h.target.closest("#btnEmoji")&&Ge("#emojiPanel").classList.remove("show"),!h.target.closest("#stickerPanel")&&!h.target.closest("#btnSticker")&&Ge("#stickerPanel").classList.remove("show")});let c=Ge("#blessText");c.addEventListener("input",()=>{Ge("#charCount").textContent=`${c.value.length}/120`}),Ge("#hiddenCheck").addEventListener("change",h=>{Ut.hidden=h.target.checked}),Ge("#blessSubmit").addEventListener("click",async()=>{let h=Ge("#blessText").value.trim(),u=Ge("#blessNick").value.trim();if(!h){dt("\u5199\u70B9\u4EC0\u4E48\u518D\u6302\u4E0A\u53BB\u561B \u270D\uFE0F");return}if(!u){dt("\u7559\u4E0B\u4F60\u7684\u540D\u5B57\u5427 \u{1F43E}");return}let d=Ge("#blessSubmit");d.disabled=!0,d.textContent="\u6302\u4E0A\u53BB\u4E2D\u2026";let f=!1;try{let g=Ut.avatar;if(Ut.uploadDataUrl)if(typeof n.uploadAvatar=="function"){let _=await n.uploadAvatar(Ut.uploadDataUrl);_&&_.id?g=_.id:dt("\u5934\u50CF\u4E0A\u4F20\u5931\u8D25\uFF0C\u5148\u7528\u5C0F\u52A8\u7269\u5934\u50CF\u5427 \u{1F43B}")}else dt("\u5934\u50CF\u4E0A\u4F20\u5931\u8D25\uFF0C\u5148\u7528\u5C0F\u52A8\u7269\u5934\u50CF\u5427 \u{1F43B}");f=await n.onSubmit({type:Ut.type,text:h.slice(0,120),question:Ut.question||null,nickname:u.slice(0,16),avatar:g,hidden:Ut.hidden})}catch(g){console.warn("\u63D0\u4EA4\u5F02\u5E38:",g),dt("\u51FA\u4E86\u70B9\u5C0F\u72B6\u51B5\uFF0C\u518D\u8BD5\u4E00\u6B21\u5427 \u{1F64F}"),f=!1}finally{d.disabled=!1,d.textContent=eu.submit}f&&(Ge("#blessText").value="",Ge("#charCount").textContent="0/120",Bp())})}function Dp(n,e){let t=n.selectionStart||n.value.length,i=n.selectionEnd||n.value.length;n.value=n.value.slice(0,t)+e+n.value.slice(i),n.selectionStart=n.selectionEnd=t+e.length,n.focus(),n.dispatchEvent(new Event("input"))}function kp(n,e={}){let t=Ge("#detailModal"),i=Ge("#detailCard"),s=200,r=250,o=Ge("#detailSub");o&&(e.wall?(o.textContent="\u5FC3\u613F\u6728\u724C \xB7 \u6765\u770B\u770B\u5927\u5BB6\u6302\u5728\u5899\u4E0A\u7684\u795D\u798F",o.style.display="block"):(o.style.display="none",o.textContent=""));let a=d=>Np(i,n.type,n,d,s,r);a(null),n.avatar&&n.avatar.startsWith("u_")&&Wh(n.avatar).then(d=>{d&&a(d)});let l=Ge("#detailText");l.textContent=n.text,l.style.maxHeight="32vh",l.style.overflowY="auto",Ge("#detailNick").textContent=`${n.nickname}`;let c=Ge("#detailAvatar");n.avatar&&n.avatar.startsWith("u_")?(c.innerHTML=`<img src="/api/avatar?id=${encodeURIComponent(n.avatar)}" alt="">`,c.classList.add("is-img")):(c.textContent=n.avatar||"\u26C4",c.style.background=qh[n.avatar]||"#eee",c.classList.remove("is-img")),Ge("#detailTime").textContent=Cx(n.ts);let h=Ge("#detailQuestion");n.question?(h.textContent="\u{1F4AD} "+n.question,h.style.display=""):h.style.display="none";let u=Ge("#detailLock");n.hidden?(u.textContent=e.isAdmin?"\u{1F512} \u5C0F\u79D8\u5BC6 \xB7 \u53EA\u6709\u4F60\u80FD\u770B\u5230":(Ve.isFestive?ct.festive:ct.tree).lockOther,u.style.display=""):u.style.display="none",t.classList.add("show")}function Cx(n){if(!n)return"";let e=new Date(n),t=i=>String(i).padStart(2,"0");return`${e.getMonth()+1}\u6708${e.getDate()}\u65E5 ${t(e.getHours())}:${t(e.getMinutes())}`}function Px(){let n=document.getElementById("bootLoader");n&&(n.classList.add("hide"),setTimeout(()=>n.remove(),800))}function Ix(n){let e=document.getElementById("btnApply");e&&(e.addEventListener("click",()=>{document.getElementById("applyModal").classList.add("show")}),document.getElementById("applyClose").addEventListener("click",()=>{document.getElementById("applyModal").classList.remove("show")}),document.getElementById("applySubmit").addEventListener("click",async()=>{let t=document.getElementById("applyName").value.trim(),i=document.getElementById("applyContact").value.trim(),s=document.getElementById("applyReason").value.trim();if(!t){dt("\u5199\u4E0B\u4F60\u7684\u540D\u5B57\u5427 \u{1F331}");return}if(!i){dt("\u7559\u4E2A\u8054\u7CFB\u65B9\u5F0F\uFF0C\u65B9\u4FBF\u901A\u77E5\u4F60 \u{1F4EE}");return}if(!s){dt(Ve.isFestive?"\u8BF4\u8BF4\u662F\u60F3\u628A\u795D\u798F\u5899\u7528\u5728\u54EA\u91CC\u5440 \u{1F3EE}":"\u8BF4\u8BF4\u662F\u60F3\u628A\u8FD9\u68F5\u6811\u7528\u5728\u54EA\u91CC\u5440 \u{1F384}");return}let r=document.getElementById("applySubmit");r.disabled=!0,r.textContent="\u6295\u9012\u4E2D\u2026";let o=!1;try{o=await n({name:t,contact:i,reason:s,theme:Ve.mode}),o&&document.getElementById("applyModal").classList.remove("show")}catch{dt("\u51FA\u4E86\u70B9\u5C0F\u72B6\u51B5\uFF0C\u518D\u8BD5\u4E00\u6B21\u5427 \u{1F64F}")}finally{r.disabled=!1,r.textContent="\u63D0\u4EA4\u7533\u8BF7 \u{1F48C}"}}))}function Lx(n){let e=document.getElementById("pwdGate");if(!e)return;e.classList.add("show");let t=async()=>{let i=document.getElementById("treePwd").value;if(!i)return;let s=document.getElementById("treePwdGo");s.disabled=!0,s.textContent="\u9A8C\u8BC1\u4E2D\u2026";let r=await n(i);s.disabled=!1,s.textContent="\u8FDB\u5165",r||(document.getElementById("treePwdErr").textContent=(Ve.isFestive?ct.festive:ct.tree).pwdErr)};document.getElementById("treePwdGo").addEventListener("click",t),document.getElementById("treePwd").addEventListener("keydown",i=>{i.key==="Enter"&&t()})}function Dx({islands:n,current:e,canApply:t}){let i=document.getElementById("mapModal"),s=document.getElementById("mapBoard");if(!i||!s)return;let r=e&&e.slug||"",o=(n||[]).filter(u=>u.slug!==r).sort((u,d)=>(d.blessings||0)-(u.blessings||0)||String(u.title).localeCompare(String(d.title),"zh")),a=Ve.isFestive,l=({title:u,meta:d,href:f,current:g,lock:_})=>{let m=document.createElement(f!==void 0?"button":"div");m.className="map-node"+(g?" current":""),f!==void 0&&(m.type="button",m.dataset.href=f);let p=document.createElement("span");p.className="map-tree",p.textContent=g?a?"\u{1F3EE}":"\u{1F332}":a?"\u{1F9E7}":"\u{1F384}";let b=document.createElement("b");b.className="map-name",b.textContent=u||(a?"\u795D\u798F\u5899":"\u5723\u8BDE\u6811");let M=document.createElement("small");if(M.className="map-meta",M.textContent=d,m.append(p,b,M),_){let v=document.createElement("span");v.className="map-lock",v.textContent="\u{1F510}",m.append(v)}return m};if(s.innerHTML="",s.appendChild(l({title:e&&e.title||(a?"\u6211\u7684\u65B0\u5E74\u795D\u798F\u5899":"\u4F60\u7684\u5723\u8BDE\u6811"),meta:"\u4F60\u5728\u8FD9\u91CC",current:!0})),o.forEach(u=>{s.appendChild(l({title:u.title,meta:u.meta||`by ${u.owner||"\u795E\u79D8\u4EBA"} \xB7 ${u.blessings||0} \u6761\u795D\u798F`,href:u.href||"/t/"+u.slug,lock:u.needPassword}))}),!o.length){let u=document.createElement("p");u.className="map-empty",u.innerHTML=a?"\u8FD8\u6CA1\u6709\u522B\u7684\u795D\u798F\u5899\u5165\u9A7B\u7FA4\u5C9B \u{1F3DD}\uFE0F<br>\u628A\u94FE\u63A5\u53D1\u7ED9\u670B\u53CB\uFF0C\u6216\u6279\u51C6\u4E00\u4EFD\u7533\u8BF7\uFF0C\u4ED6\u4EEC\u7684\u795D\u798F\u5899\u5C31\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC":"\u8FD8\u6CA1\u6709\u522B\u7684\u5723\u8BDE\u6811\u5165\u9A7B\u7FA4\u5C9B \u{1F3DD}\uFE0F<br>\u628A\u94FE\u63A5\u53D1\u7ED9\u670B\u53CB\uFF0C\u6216\u6279\u51C6\u4E00\u4EFD\u7533\u8BF7\uFF0C\u4ED6\u4EEC\u7684\u6811\u5C31\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC",s.appendChild(u)}let c=document.getElementById("mapSub");c&&(c.textContent=o.length?a?`\u5171 ${o.length} \u9762\u522B\u4EBA\u7684\u795D\u798F\u5899\uFF0C\u70B9\u4E00\u9762\u5C31\u53BB\u4E32\u95E8 \u2728`:`\u5171 ${o.length} \u68F5\u522B\u4EBA\u7684\u6811\uFF0C\u70B9\u4E00\u68F5\u5C31\u53BB\u4E32\u95E8 \u2728`:"\u7FA4\u5C9B\u8FD8\u5728\u7B49\u7B2C\u4E00\u4F4D\u5BA2\u4EBA");let h=document.getElementById("btnApply");h&&(h.textContent=(a?ct.festive:ct.tree).applyBtn,h.style.display=t?"":"none"),i.classList.add("show")}function Ux(n,e=0,t=0){let i=document.getElementById("islandTip");if(!i)return;if(!n){i.classList.remove("show");return}let s=Ve.isFestive?"\u795D\u798F\u5899":"\u5723\u8BDE\u6811";i.textContent=`\u{1F3DD}\uFE0F ${n.title||s} \xB7 \u70B9\u51FB\u524D\u5F80`;let r=i.offsetWidth||160;i.style.left=Math.max(8,Math.min(e+16,innerWidth-r-12))+"px",i.style.top=Math.min(t+18,innerHeight-52)+"px",i.classList.add("show")}function Nx(){let n=document.getElementById("posterModal");n&&n.classList.add("show")}function Fx(){let n=document.getElementById("posterCanvas");if(!n||!n.width)return;let t=(document.documentElement.dataset.nyMode==="festive"?"\u65B0\u5E74\u795D\u798F\u5899\u6D77\u62A5":"\u5723\u8BDE\u6811\u6D77\u62A5")+".png",i=()=>dt("\u6D77\u62A5\u5DF2\u4FDD\u5B58\uFF0C\u53BB\u76F8\u518C\u770B\u770B \u{1F3AB}");try{if(n.toBlob)n.toBlob(s=>{if(!s){dt("\u4FDD\u5B58\u5931\u8D25\uFF0C\u957F\u6309\u56FE\u7247\u8BD5\u8BD5 \u{1F648}");return}let r=document.createElement("a");r.href=URL.createObjectURL(s),r.download=t,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),4e3),i()},"image/png");else{let s=document.createElement("a");s.href=n.toDataURL("image/png"),s.download=t,s.click(),i()}}catch{dt("\u4FDD\u5B58\u5931\u8D25\uFF0C\u957F\u6309\u56FE\u7247\u8BD5\u8BD5 \u{1F648}")}}var Ge,$a,Up,Ip,jh,Qh,bx,Ex,tu,Tx,Ut,eu,wx,Hp=It(()=>{Yh();Xh();Jh();Ge=n=>document.querySelector(n),$a=Ve.isFestive?xp:Ya,Up=$a[0]&&$a[0].id||"lantern",Ip=null;jh={lantern:{paint:up,w:512,h:512},fu:{paint:dp,w:512,h:512},letter:{paint:Wa,w:512,h:640}},Qh={santa:{paint:mp,w:512,h:640},bell:{paint:_p,w:512,h:640},card:{paint:gp,w:512,h:640}};bx=120,Ex=150;tu=class{constructor(){il(this,"notes",[["E5",1],["E5",1],["E5",2],["E5",1],["E5",1],["E5",2],["E5",1],["G5",1],["C5",1.5],["D5",.5],["E5",4],["F5",1],["F5",1],["F5",1.5],["F5",.5],["F5",1],["E5",1],["E5",1],["E5",.5],["E5",.5],["E5",1],["D5",1],["D5",1],["E5",1],["D5",2],["G5",2],["G5",1]]);il(this,"freq",{E5:659.25,G5:783.99,C5:523.25,D5:587.33,F5:698.46});this.on=!1,this.ctx=null,this.timer=null}_play(){if(!this.on)return;let e=this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext));e.state==="suspended"&&e.resume();let t=.42,i=e.currentTime+.1;this.notes.forEach(([s,r])=>{let o=r*t,a=this.freq[s];this._bell(e,a,i,o),i+=o}),this.timer=setTimeout(()=>this._play(),(i-e.currentTime)*1e3+1200)}_bell(e,t,i,s){[[1,.5],[2,.16],[2.99,.06]].forEach(([r,o])=>{let a=e.createOscillator(),l=e.createGain();a.type="sine",a.frequency.value=t*r,l.gain.setValueAtTime(0,i),l.gain.linearRampToValueAtTime(o*.16,i+.012),l.gain.exponentialRampToValueAtTime(1e-4,i+Math.min(s*1.4,1.5)),a.connect(l).connect(e.destination),a.start(i),a.stop(i+Math.min(s*1.4,1.6))})}toggle(){return this.on=!this.on,this.on?(this._play(),dt("\u{1F3B5} \u5C0F\u94C3\u94DB\u54CD\u8D77\u6765\u5566~")):clearTimeout(this.timer),this.on}},Tx=new tu,Ut={type:Up,question:"",avatar:"",hidden:!1,uploadDataUrl:null},eu=Ve.isFestive?{pickTitle:"\u6311\u4E00\u4E2A\u65B0\u5E74\u6302\u4EF6 \u{1F3EE}",submit:"\u6302\u4E0A\u795D\u798F\u5899 \u{1F3EE}"}:{pickTitle:"\u6311\u4E00\u5F20\u5723\u8BDE\u6302\u4EF6 \u{1F384}",submit:"\u6302\u4E0A\u5723\u8BDE\u6811 \u{1F384}"},wx=["\u4ECA\u5E74\u5723\u8BDE\u8282\uFF0C\u4F60\u6700\u60F3\u548C\u8C01\u4E00\u8D77\u8FC7\uFF1F","\u5723\u8BDE\u889C\u91CC\u6700\u60F3\u6536\u5230\u4EC0\u4E48\u5C0F\u793C\u7269\uFF1F","\u4F60\u8BB0\u5FC6\u91CC\u6700\u6696\u7684\u4E00\u4E2A\u5723\u8BDE\u8282\u662F\u4EC0\u4E48\u6837\u7684\uFF1F","\u5E73\u5B89\u591C\u51C6\u5907\u8BB8\u4E00\u4E2A\u4EC0\u4E48\u613F\u671B\uFF1F","\u4ECA\u5E74\u6700\u60F3\u5BF9 TA \u8BF4\u7684\u4E00\u53E5\u5723\u8BDE\u795D\u798F\u662F\uFF1F","\u5723\u8BDE\u6811\u4E0B\u4F60\u6700\u60F3\u62C6\u5230\u54EA\u4E00\u4EFD\u60CA\u559C\uFF1F","\u8FD9\u4E2A\u51AC\u5929\uFF0C\u54EA\u4EF6\u5C0F\u4E8B\u8BA9\u4F60\u89C9\u5F97\u88AB\u6CBB\u6108\u4E86\uFF1F","\u5982\u679C\u53EF\u4EE5\u548C\u5723\u8BDE\u8001\u4EBA\u8981\u4E00\u6837\u4E1C\u897F\uFF0C\u4F60\u9009\u4EC0\u4E48\uFF1F","\u4ECA\u5E74\u4F60\u6700\u60F3\u611F\u8C22\u7684\u4EBA\u662F\u8C01\uFF1F","\u65B0\u7684\u4E00\u5E74\uFF0C\u60F3\u9001\u7ED9\u81EA\u5DF1\u4E00\u53E5\u4EC0\u4E48\u8BDD\uFF1F"]});async function Et(n,e={}){let t=new AbortController,i=setTimeout(()=>t.abort(),25e3);try{let s=await fetch(n,{headers:{"Content-Type":"application/json"},credentials:"same-origin",signal:t.signal,...e}),r=await s.json().catch(()=>({}));if(!s.ok)throw new Error(r.error||s.status);return r}catch(s){return{ok:!1,error:s.name==="AbortError"?"timeout":s.message||"network"}}finally{clearTimeout(i)}}var Ka,wn,zp=It(()=>{Ka=(n,e)=>n+(n.includes("?")?"&":"?")+"theme="+encodeURIComponent(e||"tree"),wn={get:n=>Et(n),post:(n,e)=>Et(n,{method:"POST",body:JSON.stringify(e)}),config:()=>Et("/api/config"),visit:()=>Et("/api/visit",{method:"POST"}),islands:n=>Et(Ka("/api/islands",n)),blessings:n=>Et(Ka("/api/blessings",n)),createBlessing:n=>Et("/api/blessings",{method:"POST",body:JSON.stringify(n)}),uploadAvatar:n=>Et("/api/avatar",{method:"POST",body:JSON.stringify({dataUrl:n})}),apply:n=>Et("/api/apply",{method:"POST",body:JSON.stringify(n)}),login:n=>Et("/api/admin/login",{method:"POST",body:JSON.stringify({password:n})}),logout:()=>Et("/api/admin/logout",{method:"POST"}),me:()=>Et("/api/admin/me"),overview:n=>Et(Ka("/api/admin/overview",n)),saveSettings:n=>Et("/api/admin/settings",{method:"PUT",body:JSON.stringify(n)}),deleteBlessing:n=>Et("/api/admin/blessing?id="+encodeURIComponent(n),{method:"DELETE"}),approve:n=>Et("/api/admin/approve",{method:"POST",body:JSON.stringify({appId:n})}),reject:n=>Et("/api/admin/reject",{method:"POST",body:JSON.stringify({appId:n})}),deleteTree:n=>Et("/api/admin/tree?slug="+encodeURIComponent(n),{method:"DELETE"}),treeConfig:n=>Et(`/api/t/${n}/config`),treeVerify:(n,e)=>Et(`/api/t/${n}/verify`,{method:"POST",body:JSON.stringify({password:e})}),treeLogin:(n,e)=>Et(`/api/t/${n}/admin/login`,{method:"POST",body:JSON.stringify({password:e})}),treeOverview:(n,e)=>Et(Ka(`/api/t/${n}/admin/overview`,e)),treeSaveSettings:(n,e)=>Et(`/api/t/${n}/admin/settings`,{method:"PUT",body:JSON.stringify(e)}),treeDeleteBlessing:(n,e)=>Et(`/api/t/${n}/admin/blessing?id=`+encodeURIComponent(e),{method:"DELETE"})}});var Xp=vu((Gp,Wp)=>{var Vp=function(){var n=function(b,M){var v=236,E=17,S=b,w=t[M],T=null,y=0,x=null,A=[],I={},D=function(B,G){y=S*4+17,T=function(F){for(var V=new Array(F),Z=0;Z<F;Z+=1){V[Z]=new Array(F);for(var se=0;se<F;se+=1)V[Z][se]=null}return V}(y),N(0,0),N(y-7,0),N(0,y-7),ee(),z(),$(B,G),S>=7&&k(B),x==null&&(x=Ee(S,w,A)),re(x,G)},N=function(B,G){for(var F=-1;F<=7;F+=1)if(!(B+F<=-1||y<=B+F))for(var V=-1;V<=7;V+=1)G+V<=-1||y<=G+V||(0<=F&&F<=6&&(V==0||V==6)||0<=V&&V<=6&&(F==0||F==6)||2<=F&&F<=4&&2<=V&&V<=4?T[B+F][G+V]=!0:T[B+F][G+V]=!1)},H=function(){for(var B=0,G=0,F=0;F<8;F+=1){D(!0,F);var V=s.getLostPoint(I);(F==0||B>V)&&(B=V,G=F)}return G},z=function(){for(var B=8;B<y-8;B+=1)T[B][6]==null&&(T[B][6]=B%2==0);for(var G=8;G<y-8;G+=1)T[6][G]==null&&(T[6][G]=G%2==0)},ee=function(){for(var B=s.getPatternPosition(S),G=0;G<B.length;G+=1)for(var F=0;F<B.length;F+=1){var V=B[G],Z=B[F];if(T[V][Z]==null)for(var se=-2;se<=2;se+=1)for(var _e=-2;_e<=2;_e+=1)se==-2||se==2||_e==-2||_e==2||se==0&&_e==0?T[V+se][Z+_e]=!0:T[V+se][Z+_e]=!1}},k=function(B){for(var G=s.getBCHTypeNumber(S),F=0;F<18;F+=1){var V=!B&&(G>>F&1)==1;T[Math.floor(F/3)][F%3+y-8-3]=V}for(var F=0;F<18;F+=1){var V=!B&&(G>>F&1)==1;T[F%3+y-8-3][Math.floor(F/3)]=V}},$=function(B,G){for(var F=w<<3|G,V=s.getBCHTypeInfo(F),Z=0;Z<15;Z+=1){var se=!B&&(V>>Z&1)==1;Z<6?T[Z][8]=se:Z<8?T[Z+1][8]=se:T[y-15+Z][8]=se}for(var Z=0;Z<15;Z+=1){var se=!B&&(V>>Z&1)==1;Z<8?T[8][y-Z-1]=se:Z<9?T[8][15-Z-1+1]=se:T[8][15-Z-1]=se}T[y-8][8]=!B},re=function(B,G){for(var F=-1,V=y-1,Z=7,se=0,_e=s.getMaskFunction(G),q=y-1;q>0;q-=2)for(q==6&&(q-=1);;){for(var oe=0;oe<2;oe+=1)if(T[V][q-oe]==null){var U=!1;se<B.length&&(U=(B[se]>>>Z&1)==1);var ce=_e(V,q-oe);ce&&(U=!U),T[V][q-oe]=U,Z-=1,Z==-1&&(se+=1,Z=7)}if(V+=F,V<0||y<=V){V-=F,F=-F;break}}},he=function(B,G){for(var F=0,V=0,Z=0,se=new Array(G.length),_e=new Array(G.length),q=0;q<G.length;q+=1){var oe=G[q].dataCount,U=G[q].totalCount-oe;V=Math.max(V,oe),Z=Math.max(Z,U),se[q]=new Array(oe);for(var ce=0;ce<se[q].length;ce+=1)se[q][ce]=255&B.getBuffer()[ce+F];F+=oe;var ue=s.getErrorCorrectPolynomial(U),xe=o(se[q],ue.getLength()-1),ve=xe.mod(ue);_e[q]=new Array(ue.getLength()-1);for(var ce=0;ce<_e[q].length;ce+=1){var Ue=ce+ve.getLength()-_e[q].length;_e[q][ce]=Ue>=0?ve.getAt(Ue):0}}for(var Ae=0,ce=0;ce<G.length;ce+=1)Ae+=G[ce].totalCount;for(var L=new Array(Ae),R=0,ce=0;ce<V;ce+=1)for(var q=0;q<G.length;q+=1)ce<se[q].length&&(L[R]=se[q][ce],R+=1);for(var ce=0;ce<Z;ce+=1)for(var q=0;q<G.length;q+=1)ce<_e[q].length&&(L[R]=_e[q][ce],R+=1);return L},Ee=function(B,G,F){for(var V=a.getRSBlocks(B,G),Z=l(),se=0;se<F.length;se+=1){var _e=F[se];Z.put(_e.getMode(),4),Z.put(_e.getLength(),s.getLengthInBits(_e.getMode(),B)),_e.write(Z)}for(var q=0,se=0;se<V.length;se+=1)q+=V[se].dataCount;if(Z.getLengthInBits()>q*8)throw"code length overflow. ("+Z.getLengthInBits()+">"+q*8+")";for(Z.getLengthInBits()+4<=q*8&&Z.put(0,4);Z.getLengthInBits()%8!=0;)Z.putBit(!1);for(;!(Z.getLengthInBits()>=q*8||(Z.put(v,8),Z.getLengthInBits()>=q*8));)Z.put(E,8);return he(Z,V)};I.addData=function(B,G){G=G||"Byte";var F=null;switch(G){case"Numeric":F=c(B);break;case"Alphanumeric":F=h(B);break;case"Byte":F=u(B);break;case"Kanji":F=d(B);break;default:throw"mode:"+G}A.push(F),x=null},I.isDark=function(B,G){if(B<0||y<=B||G<0||y<=G)throw B+","+G;return T[B][G]},I.getModuleCount=function(){return y},I.make=function(){if(S<1){for(var B=1;B<40;B++){for(var G=a.getRSBlocks(B,w),F=l(),V=0;V<A.length;V++){var Z=A[V];F.put(Z.getMode(),4),F.put(Z.getLength(),s.getLengthInBits(Z.getMode(),B)),Z.write(F)}for(var se=0,V=0;V<G.length;V++)se+=G[V].dataCount;if(F.getLengthInBits()<=se*8)break}S=B}D(!1,H())},I.createTableTag=function(B,G){B=B||2,G=typeof G=="undefined"?B*4:G;var F="";F+='<table style="',F+=" border-width: 0px; border-style: none;",F+=" border-collapse: collapse;",F+=" padding: 0px; margin: "+G+"px;",F+='">',F+="<tbody>";for(var V=0;V<I.getModuleCount();V+=1){F+="<tr>";for(var Z=0;Z<I.getModuleCount();Z+=1)F+='<td style="',F+=" border-width: 0px; border-style: none;",F+=" border-collapse: collapse;",F+=" padding: 0px; margin: 0px;",F+=" width: "+B+"px;",F+=" height: "+B+"px;",F+=" background-color: ",F+=I.isDark(V,Z)?"#000000":"#ffffff",F+=";",F+='"/>';F+="</tr>"}return F+="</tbody>",F+="</table>",F},I.createSvgTag=function(B,G,F,V){var Z={};typeof arguments[0]=="object"&&(Z=arguments[0],B=Z.cellSize,G=Z.margin,F=Z.alt,V=Z.title),B=B||2,G=typeof G=="undefined"?B*4:G,F=typeof F=="string"?{text:F}:F||{},F.text=F.text||null,F.id=F.text?F.id||"qrcode-description":null,V=typeof V=="string"?{text:V}:V||{},V.text=V.text||null,V.id=V.text?V.id||"qrcode-title":null;var se=I.getModuleCount()*B+G*2,_e,q,oe,U,ce="",ue;for(ue="l"+B+",0 0,"+B+" -"+B+",0 0,-"+B+"z ",ce+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',ce+=Z.scalable?"":' width="'+se+'px" height="'+se+'px"',ce+=' viewBox="0 0 '+se+" "+se+'" ',ce+=' preserveAspectRatio="xMinYMin meet"',ce+=V.text||F.text?' role="img" aria-labelledby="'+Re([V.id,F.id].join(" ").trim())+'"':"",ce+=">",ce+=V.text?'<title id="'+Re(V.id)+'">'+Re(V.text)+"</title>":"",ce+=F.text?'<description id="'+Re(F.id)+'">'+Re(F.text)+"</description>":"",ce+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',ce+='<path d="',oe=0;oe<I.getModuleCount();oe+=1)for(U=oe*B+G,_e=0;_e<I.getModuleCount();_e+=1)I.isDark(oe,_e)&&(q=_e*B+G,ce+="M"+q+","+U+ue);return ce+='" stroke="transparent" fill="black"/>',ce+="</svg>",ce},I.createDataURL=function(B,G){B=B||2,G=typeof G=="undefined"?B*4:G;var F=I.getModuleCount()*B+G*2,V=G,Z=F-G;return p(F,F,function(se,_e){if(V<=se&&se<Z&&V<=_e&&_e<Z){var q=Math.floor((se-V)/B),oe=Math.floor((_e-V)/B);return I.isDark(oe,q)?0:1}else return 1})},I.createImgTag=function(B,G,F){B=B||2,G=typeof G=="undefined"?B*4:G;var V=I.getModuleCount()*B+G*2,Z="";return Z+="<img",Z+=' src="',Z+=I.createDataURL(B,G),Z+='"',Z+=' width="',Z+=V,Z+='"',Z+=' height="',Z+=V,Z+='"',F&&(Z+=' alt="',Z+=Re(F),Z+='"'),Z+="/>",Z};var Re=function(B){for(var G="",F=0;F<B.length;F+=1){var V=B.charAt(F);switch(V){case"<":G+="&lt;";break;case">":G+="&gt;";break;case"&":G+="&amp;";break;case'"':G+="&quot;";break;default:G+=V;break}}return G},te=function(B){var G=1;B=typeof B=="undefined"?G*2:B;var F=I.getModuleCount()*G+B*2,V=B,Z=F-B,se,_e,q,oe,U,ce={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},ue={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},xe="";for(se=0;se<F;se+=2){for(q=Math.floor((se-V)/G),oe=Math.floor((se+1-V)/G),_e=0;_e<F;_e+=1)U="\u2588",V<=_e&&_e<Z&&V<=se&&se<Z&&I.isDark(q,Math.floor((_e-V)/G))&&(U=" "),V<=_e&&_e<Z&&V<=se+1&&se+1<Z&&I.isDark(oe,Math.floor((_e-V)/G))?U+=" ":U+="\u2588",xe+=B<1&&se+1>=Z?ue[U]:ce[U];xe+=`
`}return F%2&&B>0?xe.substring(0,xe.length-F-1)+Array(F+1).join("\u2580"):xe.substring(0,xe.length-1)};return I.createASCII=function(B,G){if(B=B||1,B<2)return te(G);B-=1,G=typeof G=="undefined"?B*2:G;var F=I.getModuleCount()*B+G*2,V=G,Z=F-G,se,_e,q,oe,U=Array(B+1).join("\u2588\u2588"),ce=Array(B+1).join("  "),ue="",xe="";for(se=0;se<F;se+=1){for(q=Math.floor((se-V)/B),xe="",_e=0;_e<F;_e+=1)oe=1,V<=_e&&_e<Z&&V<=se&&se<Z&&I.isDark(q,Math.floor((_e-V)/B))&&(oe=0),xe+=oe?U:ce;for(q=0;q<B;q+=1)ue+=xe+`
`}return ue.substring(0,ue.length-1)},I.renderTo2dContext=function(B,G){G=G||2;for(var F=I.getModuleCount(),V=0;V<F;V++)for(var Z=0;Z<F;Z++)B.fillStyle=I.isDark(V,Z)?"black":"white",B.fillRect(V*G,Z*G,G,G)},I};n.stringToBytesFuncs={default:function(b){for(var M=[],v=0;v<b.length;v+=1){var E=b.charCodeAt(v);M.push(E&255)}return M}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(b,M){var v=function(){for(var S=_(b),w=function(){var z=S.read();if(z==-1)throw"eof";return z},T=0,y={};;){var x=S.read();if(x==-1)break;var A=w(),I=w(),D=w(),N=String.fromCharCode(x<<8|A),H=I<<8|D;y[N]=H,T+=1}if(T!=M)throw T+" != "+M;return y}(),E=63;return function(S){for(var w=[],T=0;T<S.length;T+=1){var y=S.charCodeAt(T);if(y<128)w.push(y);else{var x=v[S.charAt(T)];typeof x=="number"?(x&255)==x?w.push(x):(w.push(x>>>8),w.push(x&255)):w.push(E)}}return w}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=function(){var b=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],M=1335,v=7973,E=21522,S={},w=function(T){for(var y=0;T!=0;)y+=1,T>>>=1;return y};return S.getBCHTypeInfo=function(T){for(var y=T<<10;w(y)-w(M)>=0;)y^=M<<w(y)-w(M);return(T<<10|y)^E},S.getBCHTypeNumber=function(T){for(var y=T<<12;w(y)-w(v)>=0;)y^=v<<w(y)-w(v);return T<<12|y},S.getPatternPosition=function(T){return b[T-1]},S.getMaskFunction=function(T){switch(T){case i.PATTERN000:return function(y,x){return(y+x)%2==0};case i.PATTERN001:return function(y,x){return y%2==0};case i.PATTERN010:return function(y,x){return x%3==0};case i.PATTERN011:return function(y,x){return(y+x)%3==0};case i.PATTERN100:return function(y,x){return(Math.floor(y/2)+Math.floor(x/3))%2==0};case i.PATTERN101:return function(y,x){return y*x%2+y*x%3==0};case i.PATTERN110:return function(y,x){return(y*x%2+y*x%3)%2==0};case i.PATTERN111:return function(y,x){return(y*x%3+(y+x)%2)%2==0};default:throw"bad maskPattern:"+T}},S.getErrorCorrectPolynomial=function(T){for(var y=o([1],0),x=0;x<T;x+=1)y=y.multiply(o([1,r.gexp(x)],0));return y},S.getLengthInBits=function(T,y){if(1<=y&&y<10)switch(T){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+T}else if(y<27)switch(T){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+T}else if(y<41)switch(T){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+T}else throw"type:"+y},S.getLostPoint=function(T){for(var y=T.getModuleCount(),x=0,A=0;A<y;A+=1)for(var I=0;I<y;I+=1){for(var D=0,N=T.isDark(A,I),H=-1;H<=1;H+=1)if(!(A+H<0||y<=A+H))for(var z=-1;z<=1;z+=1)I+z<0||y<=I+z||H==0&&z==0||N==T.isDark(A+H,I+z)&&(D+=1);D>5&&(x+=3+D-5)}for(var A=0;A<y-1;A+=1)for(var I=0;I<y-1;I+=1){var ee=0;T.isDark(A,I)&&(ee+=1),T.isDark(A+1,I)&&(ee+=1),T.isDark(A,I+1)&&(ee+=1),T.isDark(A+1,I+1)&&(ee+=1),(ee==0||ee==4)&&(x+=3)}for(var A=0;A<y;A+=1)for(var I=0;I<y-6;I+=1)T.isDark(A,I)&&!T.isDark(A,I+1)&&T.isDark(A,I+2)&&T.isDark(A,I+3)&&T.isDark(A,I+4)&&!T.isDark(A,I+5)&&T.isDark(A,I+6)&&(x+=40);for(var I=0;I<y;I+=1)for(var A=0;A<y-6;A+=1)T.isDark(A,I)&&!T.isDark(A+1,I)&&T.isDark(A+2,I)&&T.isDark(A+3,I)&&T.isDark(A+4,I)&&!T.isDark(A+5,I)&&T.isDark(A+6,I)&&(x+=40);for(var k=0,I=0;I<y;I+=1)for(var A=0;A<y;A+=1)T.isDark(A,I)&&(k+=1);var $=Math.abs(100*k/y/y-50)/5;return x+=$*10,x},S}(),r=function(){for(var b=new Array(256),M=new Array(256),v=0;v<8;v+=1)b[v]=1<<v;for(var v=8;v<256;v+=1)b[v]=b[v-4]^b[v-5]^b[v-6]^b[v-8];for(var v=0;v<255;v+=1)M[b[v]]=v;var E={};return E.glog=function(S){if(S<1)throw"glog("+S+")";return M[S]},E.gexp=function(S){for(;S<0;)S+=255;for(;S>=256;)S-=255;return b[S]},E}();function o(b,M){if(typeof b.length=="undefined")throw b.length+"/"+M;var v=function(){for(var S=0;S<b.length&&b[S]==0;)S+=1;for(var w=new Array(b.length-S+M),T=0;T<b.length-S;T+=1)w[T]=b[T+S];return w}(),E={};return E.getAt=function(S){return v[S]},E.getLength=function(){return v.length},E.multiply=function(S){for(var w=new Array(E.getLength()+S.getLength()-1),T=0;T<E.getLength();T+=1)for(var y=0;y<S.getLength();y+=1)w[T+y]^=r.gexp(r.glog(E.getAt(T))+r.glog(S.getAt(y)));return o(w,0)},E.mod=function(S){if(E.getLength()-S.getLength()<0)return E;for(var w=r.glog(E.getAt(0))-r.glog(S.getAt(0)),T=new Array(E.getLength()),y=0;y<E.getLength();y+=1)T[y]=E.getAt(y);for(var y=0;y<S.getLength();y+=1)T[y]^=r.gexp(r.glog(S.getAt(y))+w);return o(T,0).mod(S)},E}var a=function(){var b=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],M=function(S,w){var T={};return T.totalCount=S,T.dataCount=w,T},v={},E=function(S,w){switch(w){case t.L:return b[(S-1)*4+0];case t.M:return b[(S-1)*4+1];case t.Q:return b[(S-1)*4+2];case t.H:return b[(S-1)*4+3];default:return}};return v.getRSBlocks=function(S,w){var T=E(S,w);if(typeof T=="undefined")throw"bad rs block @ typeNumber:"+S+"/errorCorrectionLevel:"+w;for(var y=T.length/3,x=[],A=0;A<y;A+=1)for(var I=T[A*3+0],D=T[A*3+1],N=T[A*3+2],H=0;H<I;H+=1)x.push(M(D,N));return x},v}(),l=function(){var b=[],M=0,v={};return v.getBuffer=function(){return b},v.getAt=function(E){var S=Math.floor(E/8);return(b[S]>>>7-E%8&1)==1},v.put=function(E,S){for(var w=0;w<S;w+=1)v.putBit((E>>>S-w-1&1)==1)},v.getLengthInBits=function(){return M},v.putBit=function(E){var S=Math.floor(M/8);b.length<=S&&b.push(0),E&&(b[S]|=128>>>M%8),M+=1},v},c=function(b){var M=e.MODE_NUMBER,v=b,E={};E.getMode=function(){return M},E.getLength=function(T){return v.length},E.write=function(T){for(var y=v,x=0;x+2<y.length;)T.put(S(y.substring(x,x+3)),10),x+=3;x<y.length&&(y.length-x==1?T.put(S(y.substring(x,x+1)),4):y.length-x==2&&T.put(S(y.substring(x,x+2)),7))};var S=function(T){for(var y=0,x=0;x<T.length;x+=1)y=y*10+w(T.charAt(x));return y},w=function(T){if("0"<=T&&T<="9")return T.charCodeAt(0)-48;throw"illegal char :"+T};return E},h=function(b){var M=e.MODE_ALPHA_NUM,v=b,E={};E.getMode=function(){return M},E.getLength=function(w){return v.length},E.write=function(w){for(var T=v,y=0;y+1<T.length;)w.put(S(T.charAt(y))*45+S(T.charAt(y+1)),11),y+=2;y<T.length&&w.put(S(T.charAt(y)),6)};var S=function(w){if("0"<=w&&w<="9")return w.charCodeAt(0)-48;if("A"<=w&&w<="Z")return w.charCodeAt(0)-65+10;switch(w){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+w}};return E},u=function(b){var M=e.MODE_8BIT_BYTE,v=b,E=n.stringToBytes(b),S={};return S.getMode=function(){return M},S.getLength=function(w){return E.length},S.write=function(w){for(var T=0;T<E.length;T+=1)w.put(E[T],8)},S},d=function(b){var M=e.MODE_KANJI,v=b,E=n.stringToBytesFuncs.SJIS;if(!E)throw"sjis not supported.";(function(T,y){var x=E(T);if(x.length!=2||(x[0]<<8|x[1])!=y)throw"sjis not supported."})("\u53CB",38726);var S=E(b),w={};return w.getMode=function(){return M},w.getLength=function(T){return~~(S.length/2)},w.write=function(T){for(var y=S,x=0;x+1<y.length;){var A=(255&y[x])<<8|255&y[x+1];if(33088<=A&&A<=40956)A-=33088;else if(57408<=A&&A<=60351)A-=49472;else throw"illegal char at "+(x+1)+"/"+A;A=(A>>>8&255)*192+(A&255),T.put(A,13),x+=2}if(x<y.length)throw"illegal char at "+(x+1)},w},f=function(){var b=[],M={};return M.writeByte=function(v){b.push(v&255)},M.writeShort=function(v){M.writeByte(v),M.writeByte(v>>>8)},M.writeBytes=function(v,E,S){E=E||0,S=S||v.length;for(var w=0;w<S;w+=1)M.writeByte(v[w+E])},M.writeString=function(v){for(var E=0;E<v.length;E+=1)M.writeByte(v.charCodeAt(E))},M.toByteArray=function(){return b},M.toString=function(){var v="";v+="[";for(var E=0;E<b.length;E+=1)E>0&&(v+=","),v+=b[E];return v+="]",v},M},g=function(){var b=0,M=0,v=0,E="",S={},w=function(y){E+=String.fromCharCode(T(y&63))},T=function(y){if(!(y<0)){if(y<26)return 65+y;if(y<52)return 97+(y-26);if(y<62)return 48+(y-52);if(y==62)return 43;if(y==63)return 47}throw"n:"+y};return S.writeByte=function(y){for(b=b<<8|y&255,M+=8,v+=1;M>=6;)w(b>>>M-6),M-=6},S.flush=function(){if(M>0&&(w(b<<6-M),b=0,M=0),v%3!=0)for(var y=3-v%3,x=0;x<y;x+=1)E+="="},S.toString=function(){return E},S},_=function(b){var M=b,v=0,E=0,S=0,w={};w.read=function(){for(;S<8;){if(v>=M.length){if(S==0)return-1;throw"unexpected end of file./"+S}var y=M.charAt(v);if(v+=1,y=="=")return S=0,-1;if(y.match(/^\s$/))continue;E=E<<6|T(y.charCodeAt(0)),S+=6}var x=E>>>S-8&255;return S-=8,x};var T=function(y){if(65<=y&&y<=90)return y-65;if(97<=y&&y<=122)return y-97+26;if(48<=y&&y<=57)return y-48+52;if(y==43)return 62;if(y==47)return 63;throw"c:"+y};return w},m=function(b,M){var v=b,E=M,S=new Array(b*M),w={};w.setPixel=function(A,I,D){S[I*v+A]=D},w.write=function(A){A.writeString("GIF87a"),A.writeShort(v),A.writeShort(E),A.writeByte(128),A.writeByte(0),A.writeByte(0),A.writeByte(0),A.writeByte(0),A.writeByte(0),A.writeByte(255),A.writeByte(255),A.writeByte(255),A.writeString(","),A.writeShort(0),A.writeShort(0),A.writeShort(v),A.writeShort(E),A.writeByte(0);var I=2,D=y(I);A.writeByte(I);for(var N=0;D.length-N>255;)A.writeByte(255),A.writeBytes(D,N,255),N+=255;A.writeByte(D.length-N),A.writeBytes(D,N,D.length-N),A.writeByte(0),A.writeString(";")};var T=function(A){var I=A,D=0,N=0,H={};return H.write=function(z,ee){if(z>>>ee)throw"length over";for(;D+ee>=8;)I.writeByte(255&(z<<D|N)),ee-=8-D,z>>>=8-D,N=0,D=0;N=z<<D|N,D=D+ee},H.flush=function(){D>0&&I.writeByte(N)},H},y=function(A){for(var I=1<<A,D=(1<<A)+1,N=A+1,H=x(),z=0;z<I;z+=1)H.add(String.fromCharCode(z));H.add(String.fromCharCode(I)),H.add(String.fromCharCode(D));var ee=f(),k=T(ee);k.write(I,N);var $=0,re=String.fromCharCode(S[$]);for($+=1;$<S.length;){var he=String.fromCharCode(S[$]);$+=1,H.contains(re+he)?re=re+he:(k.write(H.indexOf(re),N),H.size()<4095&&(H.size()==1<<N&&(N+=1),H.add(re+he)),re=he)}return k.write(H.indexOf(re),N),k.write(D,N),k.flush(),ee.toByteArray()},x=function(){var A={},I=0,D={};return D.add=function(N){if(D.contains(N))throw"dup key:"+N;A[N]=I,I+=1},D.size=function(){return I},D.indexOf=function(N){return A[N]},D.contains=function(N){return typeof A[N]!="undefined"},D};return w},p=function(b,M,v){for(var E=m(b,M),S=0;S<M;S+=1)for(var w=0;w<b;w+=1)E.setPixel(w,S,v(w,S));var T=f();E.write(T);for(var y=g(),x=T.toByteArray(),A=0;A<x.length;A+=1)y.writeByte(x[A]);return y.flush(),"data:image/gif;base64,"+y};return n}();(function(){Vp.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var i=[],s=0;s<t.length;s++){var r=t.charCodeAt(s);r<128?i.push(r):r<2048?i.push(192|r>>6,128|r&63):r<55296||r>=57344?i.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|t.charCodeAt(s)&1023),i.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return i}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof Gp=="object"&&(Wp.exports=n())})(function(){return Vp})});function ei(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function Ox(n){return new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n})}function Bx(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function kx(n,e){let t=n.createLinearGradient(0,0,0,Ja);for(let[r,o]of e.sky)t.addColorStop(r,o);n.fillStyle=t,n.fillRect(0,0,Tt,Ja);let i=Bx(e.starSeed);for(let r=0;r<180;r++){let o=i()*Tt,a=i()*Ja*.92,l=.6+i()*2;n.globalAlpha=.22+i()*.62,n.fillStyle=i()<e.starWarmRate?e.starWarm:e.starCool,n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill()}n.globalAlpha=1;let s=n.createRadialGradient(Tt/2,700,60,Tt/2,700,560);s.addColorStop(0,e.halo),s.addColorStop(1,e.haloEnd),n.fillStyle=s,n.fillRect(0,260,Tt,1100)}function Yp(n,e,t,i,s,r){n.save(),n.globalAlpha=r,n.strokeStyle=s,n.fillStyle=s,n.lineWidth=3.5,n.lineCap="round";let o=16;for(let a=0;a<o;a++){let l=a/o*Math.PI*2+.18,c=i*(.62+.3*(a*7%5)/5);n.beginPath(),n.moveTo(e+Math.cos(l)*i*.3,t+Math.sin(l)*i*.3),n.lineTo(e+Math.cos(l)*c,t+Math.sin(l)*c),n.stroke(),n.beginPath(),n.arc(e+Math.cos(l)*(c+5),t+Math.sin(l)*(c+5),2.6,0,Math.PI*2),n.fill()}n.beginPath(),n.arc(e,t,i*.08,0,Math.PI*2),n.fill(),n.restore()}function Zp(n,e,t,i,s){let r=i*.9,o=i*.34,a=t-s-o*.55,l=t+s-o*.45;n.strokeStyle="#a92720",n.lineWidth=Math.max(2.5,i*.07),n.beginPath(),n.moveTo(e,0),n.lineTo(e,a+2),n.stroke();let c=n.createRadialGradient(e,t,i*.15,e,t,i*2.4);c.addColorStop(0,"rgba(255,201,135,0.4)"),c.addColorStop(1,"rgba(255,201,135,0)"),n.fillStyle=c,n.beginPath(),n.arc(e,t,i*2.4,0,Math.PI*2),n.fill();let h=n.createRadialGradient(e-i*.22,t-s*.28,i*.12,e,t,s*1.08);h.addColorStop(0,"#ff9966"),h.addColorStop(.42,"#e0432e"),h.addColorStop(1,"#a92720"),n.fillStyle=h,n.beginPath(),n.ellipse(e,t,i,s,0,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(112,20,18,0.5)",n.lineWidth=Math.max(1.5,i*.05);for(let d of[.38,.72])n.beginPath(),n.ellipse(e,t,i*d,s,0,0,Math.PI*2),n.stroke();n.fillStyle="#f0bd63",ei(n,e-r/2,a,r,o,o*.32),n.fill(),n.fillStyle="#d99b45",ei(n,e-r/2,l,r,o,o*.32),n.fill();let u=l+o;n.strokeStyle="#f0bd63",n.lineWidth=Math.max(2.5,i*.06),n.lineCap="round";for(let d=0;d<5;d++){let f=d/4-.5;n.beginPath(),n.moveTo(e+f*i*.24,u),n.lineTo(e+f*i*.62,u+s*.72),n.stroke()}n.fillStyle="#f0bd63",n.beginPath(),n.arc(e,u,i*.13,0,Math.PI*2),n.fill()}function Hx(n){let s=n.createRadialGradient(886,242,14.4,886,242,115.2);s.addColorStop(0,"rgba(255,201,135,0.5)"),s.addColorStop(.45,"rgba(255,201,135,0.18)"),s.addColorStop(1,"rgba(255,201,135,0)"),n.fillStyle=s,n.beginPath(),n.arc(886,242,36*3.2,0,Math.PI*2),n.fill();let r=n.createRadialGradient(886-36*.3,242-36*.3,36*.12,886,242,36);r.addColorStop(0,"#fff6d8"),r.addColorStop(.65,"#ffd98a"),r.addColorStop(1,"#f0bd63"),n.fillStyle=r,n.beginPath(),n.arc(886,242,36,0,Math.PI*2),n.fill(),Yp(n,196,402,56,"#f0bd63",.85),Yp(n,888,412,50,"#ff9fb8",.8),Zp(n,98,252,54,56),Zp(n,986,214,44,46)}async function zx(n,e,t,i,s){let r=await Ox(e),o=Math.max(Tt/r.width,i/r.height),a=r.width*o,l=r.height*o;n.drawImage(r,(Tt-a)/2,t+(i-l)/2,a,l);let c=n.createLinearGradient(0,t,0,t+i*.2);c.addColorStop(0,s.treeFadeTop),c.addColorStop(1,s.treeFadeTopEnd),n.fillStyle=c,n.fillRect(0,t,Tt,i*.2);let h=n.createLinearGradient(0,t+i*.72,0,t+i);h.addColorStop(0,s.treeFadeBottom),h.addColorStop(1,s.treeFadeBottomEnd),n.fillStyle=h,n.fillRect(0,t+i*.72,Tt,i*.28);let u=n.createLinearGradient(0,0,Tt*.14,0);u.addColorStop(0,s.treeFadeSide),u.addColorStop(1,s.treeFadeSideEnd),n.fillStyle=u,n.fillRect(0,t,Tt*.14,i);let d=n.createLinearGradient(Tt,0,Tt*.86,0);d.addColorStop(0,s.treeFadeSide),d.addColorStop(1,s.treeFadeSideEnd),n.fillStyle=d,n.fillRect(Tt*.86,t,Tt*.14,i)}function Vx(n,e,t,i){n.font=`600 34px ${An}`;let s=n.measureText(t).width,r=Math.min(Tt-120,s+118),o=64,a=(Tt-r)/2;ei(n,a,e-o/2,r,o,o/2),n.fillStyle=i.badgeBg,n.fill(),n.strokeStyle=i.badgeStroke,n.lineWidth=2,n.stroke(),n.save(),n.beginPath(),n.arc(a+40,e,23,0,Math.PI*2),n.fillStyle=i.badgeIconBg,n.fill(),n.font=`28px ${An}`,n.textAlign="center",n.textBaseline="middle",n.fillStyle=i.badgeIconInk,n.fillText(i.badgeIcon,a+40,e+1),n.restore(),n.font=`600 34px ${An}`,n.textAlign="left",n.textBaseline="middle",n.fillStyle=i.badgeText,n.fillText(t,a+76,e+1,r-100)}function Gx(n,e,t,i){n.font=`28px ${An}`;let r=n.measureText(t).width+76,o=62,a=(Tt-r)/2;ei(n,a,e-o/2,r,o,o/2),n.fillStyle=i.pillBg,n.fill(),n.strokeStyle=i.pillStroke,n.lineWidth=2,n.stroke(),n.textAlign="center",n.textBaseline="middle",n.fillStyle=i.pillInk,n.fillText(t,Tt/2,e+1)}function Wx(n,e,t,i,s,r){let o=(0,$p.default)(0,"M");o.addData(e),o.make();let a=o.getModuleCount(),l=14;ei(n,t-l,i-l,s+l*2,s+l*2,18),n.fillStyle="#ffffff",n.fill();let c=s/a;n.fillStyle=r.qrInk;for(let f=0;f<a;f++)for(let g=0;g<a;g++)o.isDark(f,g)&&n.fillRect(t+g*c,i+f*c,Math.ceil(c),Math.ceil(c));let h=s*.24,u=t+s/2,d=i+s/2;ei(n,u-h/2,d-h/2,h,h,h*.28),n.fillStyle="#ffffff",n.fill(),n.font=`${Math.round(h*.72)}px ${An}`,n.textAlign="center",n.textBaseline="middle",n.fillText(r.qrIcon,u,d+1)}function Xx(n,e){let t=e>0?`\u{1F3EE} \u5DF2\u6709 ${e} \u6761\u795D\u798F`:"\u{1F3EE} \u7B49\u4F60\u6765\u6302\u7B2C\u4E00\u6761\u795D\u798F";n.font=`600 27px ${An}`;let s=n.measureText(t).width+56,r=50,o=Tt-54-s,a=1378-r/2;n.save(),n.shadowColor="rgba(26,10,16,0.4)",n.shadowBlur=14,n.shadowOffsetY=5,ei(n,o,a,s,r,r/2);let l=n.createLinearGradient(o,a,o,a+r);l.addColorStop(0,"#e0432e"),l.addColorStop(1,"#a92720"),n.fillStyle=l,n.fill(),n.restore(),ei(n,o,a,s,r,r/2),n.strokeStyle="rgba(255,213,132,0.85)",n.lineWidth=2.5,n.stroke(),n.fillStyle="#fff5df",n.textAlign="center",n.textBaseline="middle",n.fillText(t,o+s/2,a+r/2+1)}function qx(n,{name:e,url:t,blessings:i,th:s}){let a=Tt-108,l=212;n.save(),n.shadowColor="rgba(0,0,0,0.35)",n.shadowBlur=30,n.shadowOffsetY=10,ei(n,54,1378,a,l,30),n.fillStyle=s.cardBg,n.fill(),n.restore(),s.cardStroke&&(ei(n,54,1378,a,l,30),n.strokeStyle=s.cardStroke,n.lineWidth=3,n.stroke()),Wx(n,t,100,1410,148,s);let c=290,h=54+a-c-34;n.textAlign="left",n.textBaseline="alphabetic";let u=`\u957F\u6309\u8BC6\u522B\uFF0C\u7ED9${e}\u6302\u4E2A\u795D\u798F`,d=36;for(n.font=`700 ${d}px ${An}`;n.measureText(u).width>h&&d>24;)d-=2,n.font=`700 ${d}px ${An}`;n.fillStyle=s.cardLine,n.fillText(u,c,1454),n.font=`26px ${An}`,n.fillStyle=s.cardSub,n.fillText(s.subText(i),c,1504),n.font=`23px ${An}`,n.fillStyle=s.cardUrl;let f=String(t||"").replace(/^https?:\/\//,"");n.fillText(f,c,1550,h)}async function Kp(n,e={}){document.fonts&&document.fonts.ready&&await document.fonts.ready;let i=(e.mode||document.documentElement.dataset.nyMode||"festive")==="tree"?qp.tree:qp.festive;n.width=Tt,n.height=Ja;let s=n.getContext("2d");if(s.textBaseline="alphabetic",kx(s,i),i.decor&&i.decor(s),e.treeImage)try{await zx(s,e.treeImage,470,1080,i)}catch(l){console.warn("\u6D77\u62A5\u6811\u56FE\u7ED8\u5236\u5931\u8D25:",l)}let r=String(e.name||"").replace(/\s*的(?:圣诞树|新年祝福墙|新年钟楼)$/,"").trim()||"\u6211";Vx(s,112,r,i),s.textAlign="center",s.textBaseline="alphabetic",s.font=`600 62px ${An}`,s.fillStyle=i.titleMainInk,s.shadowColor=i.titleMainShadow,s.shadowBlur=18,s.fillText(i.titleMain,Tt/2,258);let o=s.createLinearGradient(0,300,0,420);o.addColorStop(0,i.titleGold[0]),o.addColorStop(.5,i.titleGold[1]),o.addColorStop(1,i.titleGold[2]),s.font=`700 112px ${An}`,s.fillStyle=o,s.shadowColor=i.titleGoldGlow,s.shadowBlur=26,s.fillText("\u6302\u4E2A\u795D\u798F\u5427",Tt/2,392),s.shadowColor="transparent",s.shadowBlur=0,Gx(s,448,i.pill,i);let a=e.blessings||0;qx(s,{name:r,url:e.url,blessings:a,th:i}),i.countBadge&&Xx(s,a)}var $p,Tt,Ja,An,qp,Jp=It(()=>{$p=fm(Xp()),Tt=1080,Ja=1620,An='"ZCOOL KuaiLe", "PingFang SC", "Microsoft YaHei", sans-serif';qp={tree:{sky:[[0,"#05081a"],[.4,"#0c1330"],[.72,"#1a2042"],[1,"#262a4a"]],starSeed:20261225,starWarm:"#ffe6b0",starCool:"#dfe8ff",starWarmRate:.22,halo:"rgba(240,195,108,0.16)",haloEnd:"rgba(240,195,108,0)",decor:null,treeFadeTop:"rgba(10,16,40,0.95)",treeFadeTopEnd:"rgba(10,16,40,0)",treeFadeBottom:"rgba(24,26,58,0)",treeFadeBottomEnd:"rgba(24,26,58,0.95)",treeFadeSide:"rgba(8,12,32,0.75)",treeFadeSideEnd:"rgba(8,12,32,0)",badgeIcon:"\u{1F384}",badgeBg:"rgba(16,22,48,0.72)",badgeStroke:"rgba(240,195,108,0.35)",badgeIconBg:"rgba(240,195,108,0.16)",badgeIconInk:"#ffe6b0",badgeText:"#fff6e6",titleMain:"\u6765\u7ED9\u6211\u7684\u5723\u8BDE\u6811",titleMainInk:"#fff6e6",titleMainShadow:"rgba(0,0,0,0.45)",titleGold:["#fff0c4","#f0c36c","#d9a24c"],titleGoldGlow:"rgba(240,195,108,0.45)",pill:"\u{1F381} \u6302\u4E0A\u4F60\u7684\u795D\u798F\uFF0C\u5723\u8BDE\u4E00\u8D77\u62C6\u5F00",pillBg:"rgba(12,18,42,0.6)",pillStroke:"rgba(255,224,168,0.28)",pillInk:"#ffe9c0",cardBg:"#fdf4e3",cardStroke:null,cardLine:"#3b2a18",cardSub:"#8d7a60",cardUrl:"#b39c7c",qrInk:"#101528",qrIcon:"\u{1F384}",subText:n=>n>0?`\u5723\u8BDE\u6811\u7559\u8A00\u7BB1 \xB7 \u6811\u4E0A\u5DF2\u7ECF\u6709 ${n} \u6761\u795D\u798F`:"\u5723\u8BDE\u6811\u7559\u8A00\u7BB1 \xB7 \u7B49\u4F60\u7684\u7B2C\u4E00\u6761\u795D\u798F",countBadge:!1},festive:{sky:[[0,"#1a0a10"],[.3,"#2b1119"],[.55,"#4a1c26"],[.78,"#7e2b33"],[.9,"#5c2028"],[1,"#34121a"]],starSeed:20270101,starWarm:"#ffd98a",starCool:"#fff5df",starWarmRate:.3,halo:"rgba(255,201,135,0.2)",haloEnd:"rgba(255,201,135,0)",decor:Hx,treeFadeTop:"rgba(42,17,24,0.95)",treeFadeTopEnd:"rgba(42,17,24,0)",treeFadeBottom:"rgba(69,27,35,0)",treeFadeBottomEnd:"rgba(69,27,35,0.95)",treeFadeSide:"rgba(26,10,16,0.75)",treeFadeSideEnd:"rgba(26,10,16,0)",badgeIcon:"\u{1F3EE}",badgeBg:"rgba(43,21,27,0.72)",badgeStroke:"rgba(255,213,132,0.35)",badgeIconBg:"rgba(255,201,135,0.16)",badgeIconInk:"#ffc987",badgeText:"#fff5df",titleMain:"\u6765\u7ED9\u6211\u7684\u65B0\u5E74\u949F\u697C",titleMainInk:"#fff5df",titleMainShadow:"rgba(26,10,16,0.5)",titleGold:["#fff3cf","#f0bd63","#d99b45"],titleGoldGlow:"rgba(255,201,135,0.5)",pill:"\u{1F3EE} \u6302\u4E0A\u4F60\u7684\u613F\u671B\uFF0C\u65B0\u5E74\u4E00\u8D77\u70B9\u4EAE",pillBg:"rgba(26,10,16,0.62)",pillStroke:"rgba(255,213,132,0.3)",pillInk:"#ffdca6",cardBg:"#fff5df",cardStroke:"rgba(169,39,32,0.32)",cardLine:"#5a1f18",cardSub:"#9c5741",cardUrl:"#bf9077",qrInk:"#2b1119",qrIcon:"\u{1F3EE}",subText:n=>n>0?`\u65B0\u5E74\u949F\u697C\u7559\u8A00\u7BB1 \xB7 \u949F\u697C\u5DF2\u7ECF\u6709 ${n} \u6761\u795D\u798F`:"\u65B0\u5E74\u949F\u697C\u7559\u8A00\u7BB1 \xB7 \u7B49\u4F60\u7684\u7B2C\u4E00\u6761\u795D\u798F",countBadge:!0}}});var cS=vu(()=>{an();uf();ff();pf();_f();Mf();Oa();Fh();Wf();Xh();Hp();zp();Jp();Yh();Jh();var Nt=n=>document.querySelector(n),Rn=Ve.look||Za[Ve.mode]||Za.tree,Yx={balanced:{tier:"balanced",antialias:!0,maxPixelRatio:1.5,pixelRatio:Math.min(window.devicePixelRatio||1,1.5),toneMapping:"aces",envInt:.5,postfx:!0,bloom:!0,bloomStrength:.22,bloomRadius:.75,bloomThreshold:.9,msaa:4,shadowTier:0,shadows:!1,shadowMapSize:0,shadowRadius:4,boardsPerBranch:10,sideBoards:4,shellLayers:6,baubles:14,lights:120,innerLights:1,aniso:4,snowCount:480,snowSize:11,sparkle:!1,miniTrees:!0,miniBoards:4,fireworksCount:100},refined:{tier:"refined",antialias:!0,maxPixelRatio:1.75,pixelRatio:Math.min(window.devicePixelRatio||1,1.75),toneMapping:"agx",envInt:.55,postfx:!0,bloom:!0,bloomStrength:.28,bloomRadius:.75,bloomThreshold:.9,msaa:4,shadowTier:2,shadows:!0,shadowMapSize:2048,shadowRadius:4,boardsPerBranch:16,sideBoards:6,shellLayers:12,baubles:22,lights:200,innerLights:1,aniso:8,snowCount:520,snowSize:11,sparkle:!0,miniTrees:!0,miniBoards:5,fireworksCount:140}},jp={0:0,1:1024,2:2048};function nu(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Zx=typeof innerWidth=="number"&&innerHeight>0&&innerWidth/innerHeight<.75,$x=Zx?-.42:-.8;function Kx(n=12){let e=[],t=Math.atan2(4.6,6.3)+Math.PI+$x,i=4.35,s=.92;for(let r=0;r<n;r++){let o=n>1?r/(n-1):.5,a=t+(o-.5)*s,l=1.18+r%2*.38,c=+(Math.sin(a)*i).toFixed(3),h=+(Math.cos(a)*i).toFixed(3),u=+Math.atan2(6.1-c,8.38-h).toFixed(3);e.push([c,l,h,u])}return e}window.__NY_WALL_SPOTS=[];try{window.__NY_WALL_SPOTS=Kx()}catch(n){console.warn("\u795D\u798F\u5899\u6302\u70B9\u751F\u6210\u5931\u8D25:",n)}function Jx(n,e){let t=new Xs(n),i=document.createElement("canvas");i.width=1024,i.height=512;let s=i.getContext("2d"),r=s.createLinearGradient(0,0,0,512);e.ibl.stops.forEach(([c,h])=>r.addColorStop(c,h)),s.fillStyle=r,s.fillRect(0,0,1024,512);let o=({x:c,y:h,r0:u,r1:d,rgb:f,a:g})=>{let _=s.createRadialGradient(c,h,u,c,h,d);_.addColorStop(0,`rgba(${f},${g})`),_.addColorStop(1,`rgba(${f},0)`),s.fillStyle=_,s.fillRect(0,0,1024,512)};o(e.ibl.moon),o(e.ibl.horizon);let a=new kn(i);a.mapping=Cr,a.colorSpace=At;let l=t.fromEquirectangular(a).texture;return t.dispose(),a.dispose(),l}function jx(n,e,t){let i=new Set,s=r=>{r&&r.isObject3D&&i.add(r)};if(e&&(Array.isArray(e.shadowCasters)?e.shadowCasters.forEach(s):e.shadowCasters&&s(e.shadowCasters)),n.traverse(r=>{r.isMesh&&r.userData&&r.userData.shadowCaster===!0&&i.add(r)}),!i.size&&e&&e.group){let r=e.materials||{};(r.foliageMat||r.shellMat)&&e.group.traverse(o=>{o.isMesh&&!o.isInstancedMesh&&(o.material===r.foliageMat||o.material===r.shellMat)&&i.add(o)}),i.size||e.group.traverse(o=>{o.isMesh&&!o.isInstancedMesh&&i.add(o)})}return n.traverse(r=>{(r.isMesh||r.isInstancedMesh)&&(r.castShadow=i.has(r))}),t&&t.ground&&t.ground.traverse&&t.ground.traverse(r=>{r.isMesh&&(r.receiveShadow=!0,r.castShadow=!1)}),i}function ja(n,e){n&&n.uniforms&&n.uniforms.uTime&&(n.uniforms.uTime.value=e)}function Qx(n){return(String(n||"").replace(/\s*(的圣诞树|的祝福墙|的新年祝福墙|的新年钟楼)$/,"").trim()||"\u5C0F\u661F")+"\u7684\u65B0\u5E74\u949F\u697C"}function eS(n){return(String(n||"").replace(/\s*(的圣诞树|的祝福墙|的新年祝福墙|的新年钟楼)$/,"").trim()||"\u5C0F\u661F")+"\u7684\u5723\u8BDE\u6811"}function oo(n){return Ve.isFestive?Qx(n):eS(n)}function tS(){let n=Ve.isFestive?ct.festive:ct.tree,e=document.getElementById("treeTitle");e&&(e.textContent=oo(so)),document.title=e?e.textContent:document.title;let t=document.getElementById("treeSub");t&&Ve.isFestive&&(t.textContent=ct.festive.sub);let i=document.querySelector('link[rel="icon"]');i&&n.favicon&&i.getAttribute("href").startsWith("data:")&&i.setAttribute("href","data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>"+n.favicon+"</text></svg>");let s=document.getElementById("mapTitle");s&&(s.textContent=n.mapTitle);let r=document.getElementById("applyTitle");r&&(r.textContent=n.applyTitle);let o=document.getElementById("applySub");o&&(o.textContent=n.applySub);let a=document.getElementById("btnApply");a&&(a.textContent=n.applyBtn);let l=(g,_)=>{let m=document.getElementById(g);m&&_&&(m.textContent=_)};l("activityOff",n.activityOff),l("onlyHangPrefix",n.onlyHang),l("bootLoaderText",n.loader),l("pwdGateTitle",n.pwdTitle),l("modeTitle",n.modeTitle),l("hiddenTip",n.hiddenTip);let c=document.getElementById("applyReason");c&&n.applyReasonPh&&c.setAttribute("placeholder",n.applyReasonPh);let h=document.getElementById("btnHome");h&&(h.title=n.homeTitle,h.textContent=n.homeIcon);let u=document.getElementById("btnTheme");u||(u=document.createElement("button"),u.id="btnTheme",u.type="button",u.className="chip theme-chip",u.style.cssText="position:fixed;top:18px;right:74px;z-index:7;width:auto;height:38px;padding:0 14px;border-radius:999px;font-size:13px;line-height:1;white-space:nowrap;",document.body.appendChild(u)),u.textContent=n.themeBtn,u.title=n.themeBtnTip,u.setAttribute("aria-label",n.themeBtnTip),u.addEventListener("click",()=>{if(u.dataset.switching)return;let g=Ve.isFestive?"tree":"festive";try{sessionStorage.setItem("ct_skip_intro","1")}catch{}if(typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){Kh(g);return}u.dataset.switching="1";let m=document.getElementById("themeWash");m||(m=document.createElement("div"),m.id="themeWash",document.body.appendChild(m));try{let p=u.getBoundingClientRect();m.style.setProperty("--wash-x",p.left+p.width/2+"px"),m.style.setProperty("--wash-y",p.top+p.height/2+"px")}catch{}requestAnimationFrame(()=>m.classList.add("show")),setTimeout(()=>Kh(g),560)});let d=document.getElementById("hint");d&&(d.textContent=n.hint);let f=document.getElementById("btnBless");f&&(f.textContent=n.blessBtn)}var ds=null,Qa=null,su=null,lr=new URLSearchParams(location.search),nS=lr.get("quality")||lr.get("mode"),iS=(()=>{try{return localStorage.getItem("ct_mode")}catch{return null}})(),sS=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||""),Qp=location.pathname.match(/^\/t\/([a-z0-9-]+)\/?$/),Gt=Qp?Qp[1]:null,cr=Gt?`/api/t/${Gt}`:"/api",rS={activity_disabled:"\u6D3B\u52A8\u6682\u65F6\u6CA1\u6709\u5F00\u542F\u54E6 \u{1F319}",duplicate:"\u8FD9\u53E5\u8BDD\u521A\u521A\u5DF2\u7ECF\u6302\u4E0A\u53BB\u5566\uFF0C\u6362\u4E2A\u8BF4\u6CD5\u518D\u6302\u4E00\u6B21\u5427 \u270D\uFE0F",bad_request:"\u8FD8\u5DEE\u4E00\u70B9\u5185\u5BB9\uFF0C\u68C0\u67E5\u4E00\u4E0B\u518D\u63D0\u4EA4\u5427 \u270D\uFE0F",too_large:"\u5934\u50CF\u592A\u5927\u5566\uFF0C\u6362\u4E00\u5F20\u5C0F\u4E00\u70B9\u7684 \u{1F648}"},Cn=Op({onMode(n){localStorage.setItem("ct_mode",n),location.reload()},uploadAvatar:n=>wn.uploadAvatar(n),onSubmit:async n=>{let e=Ve.isFestive?ct.festive:ct.tree,t=await wn.post(cr+"/blessings",{...n,theme:Ve.mode});if(t&&t.error==="duplicate")return dt(e.submitDup,3200),!0;if(t&&t.item){if(ds){try{ds.cards.addBlessing(t.item),ds.items.push(t.item),cu=ds.items.length,su&&su(t.item)}catch(i){console.warn("3D \u6302\u5361\u5F02\u5E38\uFF08\u795D\u798F\u5DF2\u4FDD\u5B58\uFF0C\u5237\u65B0\u540E\u53EF\u89C1\uFF09:",i)}dt(Qa?"\u6302\u597D\u5566\uFF01\u8BB0\u5F97\u524D\u5F80\u67E5\u770B\u9875\u9762\u770B\u770B\u5B83 \u{1F4CE}":e.submitOk)}else dt(e.submitOkRefresh,3200);return!0}return dt(rS[t&&t.error]||"\u7F51\u7EDC\u4E0D\u592A\u987A\u7545\uFF0C\u518D\u8BD5\u4E00\u6B21\u5427 \u2601\uFE0F"),!1}});tS();var Wn=[],ti=null,el=null,ru=null,ou=null,au=null,cu=0;function nm(){return wn.islands(Ve.mode).then(n=>{if(!n||!Array.isArray(n.islands))return Wn;Wn.length=0,Wn.push(...n.islands.filter(i=>i.slug!==Gt).map(i=>({...i,title:oo(i.title)})));let e=Nt("#btnMap");e.dataset.n=String(Wn.length);let t=Ve.isFestive?ct.festive:ct.tree;return e.title=Wn.length?t.islandBadge(Wn.length):"\u7FA4\u5C9B\u5730\u56FE",ou&&ou(),Wn}).catch(()=>Wn)}function em(){return{islands:Gt?[{slug:"",href:"/",title:ru?oo(ru):Ve.isFestive?"\u4E3B\u65B0\u5E74\u949F\u697C":"\u4E3B\u5723\u8BDE\u6811",meta:(Ve.isFestive?ct.festive:ct.tree).backHomeMeta,owner:"",blessings:0,needPassword:!1},...Wn]:Wn,current:{slug:Gt,title:ti&&oo(ti)},canApply:!Gt}}var oS=nm();Gt&&wn.get("/api/config").then(n=>{n&&n.name&&(ru=n.name)});Nt("#btnMap").addEventListener("click",async()=>{if(Cn.showIslandTip(null),Gt&&!ti){let n=await wn.get(cr+"/config");n&&(n.title||n.name)&&(ti=n.title||n.name)}Cn.openMap(em()),nm().then(()=>Cn.openMap(em()))});var iu=!1;Nt("#btnPoster").addEventListener("click",async()=>{if(iu)return;iu=!0;let n=Nt("#btnPoster");n.disabled=!0;try{if(Gt&&!ti){let i=await wn.get(cr+"/config");i&&(i.title||i.name)&&(ti=i.title||i.name,el=i.owner||el)}let e=au?au():null,t=(el||ti||so).replace(/\s*(的圣诞树|的新年祝福墙|的新年钟楼|的祝福墙)$/,"");await Kp(Nt("#posterCanvas"),{treeImage:e,name:t||"\u6211",title:ti||so,url:location.origin+(Gt?"/t/"+Gt:"/"),blessings:cu,mode:Ve.mode}),Cn.openPoster()}catch(e){console.warn("\u6D77\u62A5\u751F\u6210\u5931\u8D25:",e),dt("\u6D77\u62A5\u6CA1\u751F\u6210\u51FA\u6765\uFF0C\u518D\u8BD5\u4E00\u6B21\u5427 \u{1F648}")}finally{iu=!1,n.disabled=!1}});var tm=nS||iS;!tm&&!sS?Cn.showMode():(aS((tm||"balanced")==="refined"?"refined":"balanced").catch(e=>{console.error("\u542F\u52A8\u5931\u8D25:",e),lu((Ve.isFestive?ct.festive:ct.tree).bootFail1)}),setTimeout(()=>{["done","failed","no-webgl","pwd-gate"].includes(window.__bootStage)||lu("\u52A0\u8F7D\u6709\u70B9\u6162\uFF0C\u70B9\u4E00\u4E0B\u5237\u65B0\u8BD5\u8BD5 \u{1F504}")},9e3));function lu(n,e="failed"){window.__bootStage=e;let t=document.getElementById("bootLoader");if(!t){dt(n,6e3);return}t.classList.remove("hide");let i=t.querySelector("p");i&&(i.textContent=n),t.style.cursor="pointer",t.addEventListener("click",()=>location.reload(),{once:!0})}async function aS(n){if(window.__bootStage="start",!lS()){window.__bootStage="no-webgl",lu((Ve.isFestive?ct.festive:ct.tree).bootFail2,"no-webgl");return}let e={...Yx[n]};e.theme=Ve.mode,e.tier=n,e.shadows=!!e.shadows&&(jp[e.shadowTier]||0)>0,e.shadowMapSize=e.shadows?jp[e.shadowTier]||e.shadowMapSize||2048:0,window.__bootStage="renderer";let t=document.getElementById("scene"),i=new ia({canvas:t,antialias:e.antialias,alpha:!1,powerPreference:"high-performance"});i.setPixelRatio(e.pixelRatio),i.setSize(innerWidth,innerHeight);let s=Math.min(window.devicePixelRatio||1,e.maxPixelRatio),r=Math.min(e.pixelRatio,s),o="";function a(){try{let ie=i.getContext(),ye=ie.getExtension("WEBGL_debug_renderer_info");return o=ye?String(ie.getParameter(ye.UNMASKED_RENDERER_WEBGL)):"",/swiftshader|llvmpipe|software|basic render/i.test(o)}catch{return!1}}let l=a();window.__glInfo={renderer:o,softGL:l,theme:Ve.mode,quality:n},l&&(i.setPixelRatio(1),r=1,e.msaa=0,e.shadows=!1,e.shadowTier=0,e.shadowMapSize=0,e.postfx=!1,e.bloom=!1),window.__NY_QUALITY=e,i.outputColorSpace=At,i.toneMapping=e.toneMapping==="agx"?Gr:Vr,i.toneMappingExposure=Rn.exposure,e.shadows&&(i.shadowMap.enabled=!0,i.shadowMap.type=lh,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0);let c=new ra;c.fog=new sa(Rn.fog.color,Rn.fog.near,Rn.fog.far);let h=new Kt(45,innerWidth/innerHeight,.05,160),u=innerWidth/innerHeight<.75,d=u?new P(5.4,3.1,7.42):new P(6.1,3.86,8.38),f=u?new P(0,2.22,0):new P(0,2.4,0);h.position.set(9.5,5.2,11.5),h.lookAt(f);let g=new Ra(h,i.domElement);g.target.copy(f),g.enableDamping=!0,g.dampingFactor=.08,g.enablePan=!1,g.minDistance=1.15,g.maxDistance=14,g.minPolarAngle=.14,g.maxPolarAngle=1.52,g.rotateSpeed=.85,g.enabled=!1,c.environment=Jx(i,Rn),c.environmentIntensity=e.envInt;let _=new ya(Rn.hemi.sky,Rn.hemi.ground,Rn.hemi.intensity);c.add(_);let m=new Hr(Rn.key.color,Rn.key.intensity);m.position.set(6,9,5),e.shadows&&(m.castShadow=!0,m.shadow.mapSize.set(e.shadowMapSize,e.shadowMapSize),m.shadow.camera.left=-7,m.shadow.camera.right=7,m.shadow.camera.top=7,m.shadow.camera.bottom=-7,m.shadow.camera.far=25,m.shadow.bias=-2e-4,m.shadow.normalBias=.02,m.shadow.radius=e.shadowRadius,m.shadow.camera.updateProjectionMatrix()),c.add(m);let p=new Hr(Rn.fill.color,Rn.fill.intensity);p.position.set(-8,11,-6),c.add(p),window.__bootStage="env";let b=nu(20261225),M=nu(20261226),v=nu(20261225),E=Ef(c,e,b,{theme:Ve.mode,wallSpots:window.__NY_WALL_SPOTS})||{};window.__bootStage="tree-build";let S=Ve.isFestive?Vf(c,e,M,{theme:Ve.mode}):null,w=S?{}:Of(c,e,M,{theme:Ve.mode})||{};window.__bootStage="cards";let T=new Xa(c,e,v,h,{wall:!!(E&&E.wall),landmark:S}),y=Ve.isFestive?Ve.ornaments.slice():Ya.map(ie=>ie.id);typeof T.setTypes=="function"?T.setTypes(y):Ve.isFestive&&console.warn("CardSystem.setTypes \u672A\u5B9E\u73B0\uFF0Cfestive \u6682\u7528\u9ED8\u8BA4\u6302\u4EF6"),ds={cards:T},Object.defineProperty(ds,"items",{get:()=>re}),window.__app=ds,window.__bootStage="mini-trees";let x=[];if(e.miniTrees&&!E.forest&&!w.forest){let ie=w.needleMat||new qe({roughness:.9,metalness:.05,color:16777215}),ye=new qe({color:4862240,roughness:1});[[-5.5,0,-7,1.15],[-8.5,0,-4,.9],[6.5,0,-8,1.2],[9,0,-2.5,.85],[-4,0,-10,1.05],[4,0,-11,1],[11,0,-6,.95],[-9,0,-8.5,.8]].forEach(([O,me,j,Q])=>{let de=Ve.isFestive?Gf(M,{boards:e.miniBoards}):Bf(ie,ye,M,e.miniBoards,{theme:Ve.mode,boards:e.miniBoards});de.scale.setScalar(Q),de.position.set(O,me,j),Ve.isFestive||(de.rotation.y=M()*Math.PI*2),c.add(de),x.push(de)})}e.shadows&&jx(c,S||w,E);let A=[],I=[],D=new we(Ve.isFestive?new qt(3.4,4.6,3.4):new bt(.32,1.52,3.9,10),new en({visible:!1}));Ve.isFestive?(D.rotation.y=jr,D.position.y=2.3):D.position.y=2.35,c.add(D);let N=[D];function H(){A.forEach(ie=>{ie.parent&&ie.parent.remove(ie)}),I.forEach(ie=>{ie.parent&&ie.parent.remove(ie)}),A.length=0,I.length=0,Wn.slice(0,x.length).forEach((ie,ye)=>{let Ne=x[ye],O=new Jn(new Bn({map:nr(Ve.isFestive?"255,201,135":"180,220,255",128),transparent:!0,blending:Wt,depthWrite:!1,opacity:.85}));O.scale.setScalar(.5),O.position.set(0,Ve.isFestive?2.15:2.7,0),O.userData.island=ie,Ne.add(O),I.push(O);let me=new we(new bt(.9,.9,Ve.isFestive?2.2:3.4,8),new en({visible:!1}));me.position.set(0,Ve.isFestive?1.1:1.7,0),me.userData.island=ie,Ne.add(me),A.push(me)}),N=[D,...A]}oS.then(()=>{x.length&&H()}),ou=()=>{x.length&&H()};let z=null,ee=null;function k(){z&&(z.setPixelRatio(r),z.setSize(innerWidth,innerHeight),ee&&ee.setSize(innerWidth*r*.55,innerHeight*r*.55))}function $(ie){ie=Math.max(1,Math.min(s,Math.round(ie*100)/100)),!(Math.abs(ie-r)<.02)&&(r=ie,i.setPixelRatio(r),z?k():i.setSize(innerWidth,innerHeight))}if(e.postfx&&e.bloom){try{if(e.msaa&&!l){let ie=new Xt(2,2,{samples:e.msaa,type:_n});z=new Qs(i,ie)}else z=new Qs(i)}catch(ie){console.warn("MSAA render target unavailable, fallback:",ie),z=new Qs(i)}z.addPass(new La(c,h)),ee=new er(new ne(innerWidth,innerHeight),e.bloomStrength,e.bloomRadius,e.bloomThreshold),z.addPass(ee),z.addPass(new Da),k()}window.__bootStage="postfx";let re=[],he=!1;function Ee(){if(!T)return null;let ie=1080,ye=i.getPixelRatio(),Ne=i.getSize(new ne),O=h.aspect,me=h.fov,j=h.position.clone(),Q=h.quaternion.clone();try{return i.setPixelRatio(1),i.setSize(ie,ie,!1),h.aspect=1,h.fov=42,Ve.isFestive?(h.position.set(3.5,2.9,7.5),h.lookAt(0,2.15,0)):(h.position.set(2.35,2.3,6.7),h.lookAt(0,1.95,0)),h.updateProjectionMatrix(),z?(z.setPixelRatio(1),z.setSize(ie,ie),ee&&ee.setSize(ie*.55,ie*.55),z.render()):i.render(c,h),i.domElement.toDataURL("image/png")}catch(de){return console.warn("\u6D77\u62A5\u622A\u56FE\u5931\u8D25:",de),null}finally{i.setPixelRatio(ye),i.setSize(Ne.x,Ne.y,!1),h.aspect=O,h.fov=me,h.position.copy(j),h.quaternion.copy(Q),h.updateProjectionMatrix(),z&&k()}}au=Ee,Cn.hideLoader(),Gt?(Nt("#btnHome").style.display="",Nt("#btnHome").addEventListener("click",()=>{location.href="/"})):Cn.initApply(async ie=>{let ye=await wn.post("/api/apply",ie);return ye&&ye.ok?(dt("\u7533\u8BF7\u5DF2\u63D0\u4EA4\uFF0C\u7B49\u5F85\u5BA1\u6838 \u2728 \u90AE\u4EF6\u5DF2\u5BC4\u51FA"),!0):(dt(ye&&ye.error==="too_many"?"\u7533\u8BF7\u592A\u9891\u7E41\u5566\uFF0C\u660E\u5929\u518D\u8BD5 \u{1F319}":ye&&ye.error==="bad_contact"?"\u8054\u7CFB\u65B9\u5F0F\u683C\u5F0F\u4E0D\u592A\u5BF9\u54E6":"\u63D0\u4EA4\u5931\u8D25\uFF0C\u518D\u8BD5\u4E00\u6B21\u5427 \u2601\uFE0F"),!1)}),Re(),te();async function Re(){let ie=await wn.get(cr+"/config");if(Gt&&ie&&ie.needPassword&&!sessionStorage.getItem("ct_view_"+Gt)){Cn.showPwdGate(async O=>{let me=await wn.post(cr+"/verify",{password:O});return me&&me.ok?(sessionStorage.setItem("ct_view_"+Gt,"1"),location.reload(),!0):!1}),window.__bootStage="pwd-gate",Nt("#bootLoader").classList.add("hide");return}let ye=ie&&ie.title||ie&&ie.name||so;ti=ye,el=ie&&ie.owner||null;let Ne=oo(ye);if(document.title=Ne,Nt("#treeTitle").textContent=Ne,Ve.isFestive){let O=Nt("#treeSub");O&&(O.textContent=ct.festive.sub)}ie&&ie.enabled===!1&&(document.body.classList.add("activity-off"),Nt("#activityOff").style.display=""),Gt&&ie&&ie.onlyHangUrl&&(Qa=ie.onlyHangUrl,Nt("#onlyHangLink").href=Qa,Nt("#onlyHangBar").style.display="")}async function te(){let ie=await wn.get(cr+"/blessings?theme="+encodeURIComponent(Ve.mode));ie&&ie.items?(re=ie.items,cu=re.length,he=re.some(ye=>ye.hidden),T.setBlessings(re.filter(ye=>!ye.hidden||he))):Nt("#treeSub").textContent=Ve.isFestive?ct.festive.sub:ct.tree.failSub,re.length===0&&(Ve.isFestive||(Nt("#treeSub").textContent=ct.tree.emptySub))}Gt||wn.visit();let B=new xa,G=new ne,F=null,V=null,Z=0,se=!1;function _e(ie,ye){return G.set(ie/innerWidth*2-1,-(ye/innerHeight)*2+1),B.setFromCamera(G,h),T.raycast(B)}function q(ie,ye){G.set(ie/innerWidth*2-1,-(ye/innerHeight)*2+1),B.setFromCamera(G,h);let Ne=B.intersectObjects(N,!1);return!Ne.length||Ne[0].object===D?null:Ne[0].object.userData.island||null}i.domElement.addEventListener("pointerdown",ie=>{F={x:ie.clientX,y:ie.clientY,t:performance.now()}}),i.domElement.addEventListener("pointerup",ie=>{if(!F)return;let ye=ie.clientX-F.x,Ne=ie.clientY-F.y,O=performance.now()-F.t;if(F=null,Math.hypot(ye,Ne)>9||O>700)return;let me=q(ie.clientX,ie.clientY);if(me){Cn.showIslandTip(null),dt(`\u6B63\u5728\u524D\u5F80\u300C${me.title}\u300D\u2026`,1200),location.href="/t/"+me.slug;return}let j=_e(ie.clientX,ie.clientY);j?(U(j),Qa?dt((Ve.isFestive?ct.festive:ct.tree).onlyHangToast):kp(j.item,{isAdmin:he,wall:!!j.wall})):(Nt("#detailModal").classList.remove("show"),ce())}),i.domElement.addEventListener("pointermove",ie=>{se=!0,Y.x=ie.clientX,Y.y=ie.clientY}),i.domElement.addEventListener("pointerleave",()=>Cn.showIslandTip(null)),Nt("#detailClose").addEventListener("click",()=>ce()),Nt("#detailModal").addEventListener("click",ie=>{ie.target===Nt("#detailModal")&&(Nt("#detailModal").classList.remove("show"),ce())});function oe(ie){let ye=T.cards.find(Ne=>Ne.item===ie);ye&&U(ye)}su=oe;function U(ie){let ye=new P;ie.pivot.getWorldPosition(ye);let Ne=h.position.clone(),O=g.target.clone(),me=new P().subVectors(h.position,ye).normalize(),j=1.45,Q=ye.clone(),de=ye.clone().addScaledVector(me,j);de.y=Math.max(ye.y+.1,Math.min(de.y,ye.y+.9)),(!V||!V.prevP)&&(V={prevP:Ne,prevT:O}),V.returning=!1,ue(de,Q,.9)}function ce(){if(!V||!V.prevP)return;let ie=V.prevP.clone(),ye=V.prevT.clone();ue(ie,ye,.9),V.returning=!0}function ue(ie,ye,Ne){V=V||{},V.tween={t:0,dur:Ne,fromP:h.position.clone(),toP:ie.clone(),fromT:g.target.clone(),toT:ye.clone()},g.enabled=!1}let xe=lr.has("shot"),ve=!1;try{ve=sessionStorage.getItem("ct_skip_intro")==="1",ve&&sessionStorage.removeItem("ct_skip_intro")}catch{ve=!1}let Ue={t:0,dur:xe||ve?0:2.4,fromP:h.position.clone()};if(xe){let ie=parseFloat(lr.get("az")||"35"),ye=parseFloat(lr.get("el")||"16"),Ne=parseFloat(lr.get("dist")||"8.4"),O=on.degToRad(90-ye),me=on.degToRad(ie);h.position.setFromSphericalCoords(Ne,O,me).add(f),h.lookAt(f),g.enabled=!0}else ve&&(h.position.copy(d),h.lookAt(f),g.target.copy(f),g.enabled=!0);let Ae=new $s,L=new P,R=new P,Y={x:-999,y:-999},le=ie=>ie<.5?4*ie*ie*ie:1-Math.pow(-2*ie+2,3)/2,fe=ie=>1-Math.pow(1-ie,3),ae=0,De=0,Se=0,Ce=0,Qe=0,pe=0,Ie=S?S.halo:w.star&&w.star.halo,He=Ie&&Ie.material?Ie.material:null,Xe=He&&typeof He.opacity=="number"?He.opacity:.8;function Le(ie){if(xe&&ae>=4)return;requestAnimationFrame(Le);let ye=ie||performance.now();if(ye-De<15.5)return;De=ye;let Ne=Math.min(Ae.getDelta(),.1),O=Ae.elapsedTime;if(!xe&&!l&&Ne<.05&&(Se+=Ne,Ce++,Se>1.2)){let Q=Se/Ce*1e3;Q>21?$(r-.15):pe<5.5&&Q<18&&$(r+.1),Se=0,Ce=0}e.shadows&&Qe++%2===0&&(i.shadowMap.needsUpdate=!0),ja(S?S.lights:w.lights&&w.lights.mat,O),ja(E.snow,O),ja(E.stars&&(E.stars.material||E.stars),O),ja(E.sparkles&&(E.sparkles.material||E.sparkles),O),E.fireworks&&typeof E.fireworks.update=="function"&&E.fireworks.update(O,Ne),S?(He&&(He.opacity=Math.max(0,Math.min(1,Xe+Math.sin(O*1.8)*.14))),S.bell&&(S.bell.rotation.z=Math.sin(O*.6)*.012)):w.star&&w.star.star&&(w.star.star.rotation.y+=Ne*.6,He&&(He.opacity=Math.max(0,Math.min(1,Xe+Math.sin(O*1.8)*.14)))),T.update(O,Ne);for(let Q=0;Q<I.length;Q++){let de=I[Q];de&&de.material&&(de.position.y=2.7+Math.sin(O*1.6+Q)*.12,de.material.opacity=.55+Math.sin(O*2.1+Q*1.3)*.25)}if(Ue.t<Ue.dur){Ue.t+=Ne;let Q=fe(Math.min(1,Ue.t/Ue.dur));L.lerpVectors(Ue.fromP,d,Q),h.position.copy(L),h.lookAt(f),Ue.t>=Ue.dur&&(g.enabled=!0,g.target.copy(f))}else if(V&&V.tween){let Q=V.tween;Q.t+=Ne;let de=le(Math.min(1,Q.t/Q.dur));h.position.lerpVectors(Q.fromP,Q.toP,de),g.target.lerpVectors(Q.fromT,Q.toT,de),Q.t>=Q.dur&&(V.tween=null,g.enabled=!0,V.returning&&(V=null))}else g.update();if(Z-=Ne,g.enabled&&se&&Z<=0){Z=.1,se=!1;let Q=_e(Y.x,Y.y);T.setHover(Q);let de=Q?null:q(Y.x,Y.y);Cn.showIslandTip(de,Y.x,Y.y),i.domElement.style.cursor=Q||de?"pointer":""}let me=performance.now();z?z.render():i.render(c,h);let j=performance.now()-me;if(pe=pe?pe*.9+j*.1:j,ae++,xe&&ae===4){try{let de=i.getContext();console.log("[DBG] drawingBuffer:",de.drawingBufferWidth,"x",de.drawingBufferHeight);let Te=document.createElement("canvas");Te.width=32,Te.height=32;let Ye=Te.getContext("2d");Ye.drawImage(i.domElement,0,0,32,32);let xt=[...Ye.getImageData(16,16,1,1).data],Ht=[...Ye.getImageData(8,24,1,1).data];console.log("[DBG] centerPixel:",xt.join(",")," lowerPixel:",Ht.join(","))}catch(de){console.log("[DBG] probe fail:",de.message)}let Q=new P;console.log("[DBG] theme:",Ve.mode,"quality:",JSON.stringify(window.__NY_QUALITY)),console.log("[DBG] render:",JSON.stringify(i.info.render)),console.log("[DBG] cam:",h.position.toArray().map(de=>de.toFixed(2)).join(","),"target:",g.target.toArray().map(de=>de.toFixed(2)).join(",")),console.log("[DBG] sceneChildren:",c.children.length,"cards:",T.cards.length,"treePos:",w.group?w.group.position.toArray().join(","):"none"),w.group&&w.group.traverse(de=>{de.isMesh&&(de.getWorldPosition(Q),console.log("[DBG] mesh:",de.type,"worldY:",Q.y.toFixed(2),"visible:",de.visible))})}}if(Le(),addEventListener("resize",()=>{h.aspect=innerWidth/innerHeight,h.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight),k()}),window.__bootStage="app-ready",Cn.hideLoader(),Gt){let ie=document.getElementById("btnHome");ie&&(ie.style.display="")}window.__bootStage="done"}function lS(){try{let n=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(n.getContext("webgl2")||n.getContext("webgl")))}catch{return!1}}});export default cS();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
