import{F as e,et as t,n,nt as r,z as i}from"./framework.Cruk7xEX.js";var a=`precision highp float;
precision highp int;
uniform vec3 iResolution;
uniform float iTime;
uniform float iTimeDelta;
uniform int iFrame;
uniform vec4 iMouse;
uniform vec4 iDate;

attribute vec4 aPosition;

varying vec4 v_iResolution_iMouse_iDate[3];
varying float iChannelTime[4];
varying vec3 iChannelResolution[4];

void main() {
    gl_Position = aPosition;

    v_iResolution_iMouse_iDate[0] = vec4(iResolution,iTime);
    v_iResolution_iMouse_iDate[1] = vec4(iMouse.xyz,iTimeDelta);
    v_iResolution_iMouse_iDate[2] = iDate;
    iChannelTime[0] = iTime;
    iChannelTime[1] = iTime;
    iChannelTime[2] = iTime;
    iChannelTime[3] = iTime;
    iChannelResolution[0] = iResolution;
    iChannelResolution[1] = iResolution;
    iChannelResolution[2] = iResolution;
    iChannelResolution[3] = iResolution;
}`,o=window.requestAnimationFrame||window.mozRequestAnimationFrame||window.webkitRequestAnimationFrame||window.msRequestAnimationFrame,s=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame,c=86400,l=class{_paused;canvas;canvasRect;gl;programStore;_readyResolve;ready=new Promise(e=>{this._readyResolve=e});onUpdate;iResolution;iTime;iTimeDelta;iFrame;iDate;iMouse;vertexBuffer;vertShader;initTime;timer;_commonCode=``;get commonCode(){return this._commonCode}set commonCode(e){this._commonCode!==e&&(this._commonCode=e,this.programStore&&Object.keys(this.programStore).forEach(e=>{this.updateProgram(e)}))}EXT_FLOAT;EXT_LOD=null;EXT_DERIVATIVES=null;initVertex(){this.vertexBuffer=this.gl.createBuffer(),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuffer),this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),this.gl.STATIC_DRAW)}get paused(){return this._paused}set paused(e){this._paused=e,s(this.timer),e||this.autoRender()}constructor(e=!1){this._paused=e}init(e,t,n){this.canvas=e,this.canvasRect=t,this.commonCode=n,this.gl=e.getContext(`webgl`,{alpha:!0}),this.setExtension(),this.initVertex(),this.iResolution=[this.gl.drawingBufferWidth,this.gl.drawingBufferHeight,0],this.iMouse=[0,0,0,0],this.resetTime(),this.gl.clearColor(0,0,0,0),this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,!0),this.gl.enable(this.gl.BLEND),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.initVertShader(),this.setSize(),this.event(),this.paused||this.autoRender(),this._readyResolve()}setExtension(){let e=this.gl.getExtension(`OES_texture_half_float`);this.EXT_FLOAT=e&&e.HALF_FLOAT_OES||this.gl.UNSIGNED_BYTE,this.gl.getExtension(`OES_texture_half_float_linear`),this.EXT_DERIVATIVES=this.gl.getExtension(`OES_standard_derivatives`),this.EXT_LOD=this.gl.getExtension(`EXT_shader_texture_lod`)}setSize(){this.gl.viewport(0,0,this.iResolution[0],this.iResolution[1])}resetTime(){this.iTime=this.iTimeDelta=this.iFrame=0;let e=new Date;this.initTime=e.getTime()/1e3,this.iDate=[e.getFullYear(),e.getMonth(),e.getDate(),this.initTime/1e3%c]}event(){let e=e=>{this.iMouse[0]=(e.pageX-this.canvasRect.left)*this.gl.drawingBufferWidth/this.canvasRect.width,this.iMouse[1]=(this.canvasRect.height-(e.pageY-this.canvasRect.top))*this.gl.drawingBufferHeight/this.canvasRect.height};this.canvas.addEventListener(`touchstart`,t=>{this.iMouse[2]=this.iMouse[3]=1,e(t.touches[0])},!1),this.canvas.addEventListener(`mousedown`,t=>{this.iMouse[2]=this.iMouse[3]=1,e(t)},!1),this.canvas.addEventListener(`touchmove`,t=>{t.stopPropagation(),t.preventDefault(),e(t.touches[0])},!1),this.canvas.addEventListener(`mousemove`,e,!1),this.canvas.addEventListener(`touchend`,()=>{this.iMouse[2]=this.iMouse[3]=0},!1),this.canvas.addEventListener(`mouseup`,()=>{this.iMouse[2]=this.iMouse[3]=0},!1)}autoRender(){let e=new Date,t=e.getTime()/1e3,n=t-this.initTime;this.iTimeDelta=n-this.iTime,this.iTime=n,this.iDate=[e.getFullYear(),e.getMonth(),e.getDate(),t%c],this.iFrame++,this.render(),this.timer=o(()=>{this.autoRender()})}render(){Object.keys(this.programStore).forEach(e=>{let t=this.programStore[e],n=t.program;if(!n)return;this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,t.frameBuffer||null),e!==`main`&&([t.frameTexture,t.cacheTexture]=[t.cacheTexture,t.frameTexture],this.gl.bindTexture(this.gl.TEXTURE_2D,t.frameTexture),this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER,this.gl.COLOR_ATTACHMENT0,this.gl.TEXTURE_2D,t.frameTexture,0)),this.gl.useProgram(n),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuffer);let r=t.defaultLocation.aPosition;this.gl.vertexAttribPointer(r,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(r),this.gl.uniform3fv(t.defaultLocation.iResolution,this.iResolution),this.gl.uniform1f(t.defaultLocation.iTime,this.iTime),this.gl.uniform1f(t.defaultLocation.iTimeDelta,this.iTimeDelta),this.gl.uniform1i(t.defaultLocation.iFrame,this.iFrame),this.gl.uniform4fv(t.defaultLocation.iMouse,this.iMouse),this.gl.uniform4fv(t.defaultLocation.iDate,this.iDate),Object.values(t.uniform).forEach(e=>{switch(e.type){case`int`:this.gl.uniform1i(e.id,e.value);break;case`float`:this.gl.uniform1f(e.id,e.value);break;case`vec2`:this.gl.uniform2fv(e.id,e.value);break;case`vec3`:this.gl.uniform3fv(e.id,e.value);break;case`vec4`:this.gl.uniform4fv(e.id,e.value);break;case`mat2`:this.gl.uniformMatrix2fv(e.id,!1,e.value);break;case`mat3`:this.gl.uniformMatrix3fv(e.id,!1,e.value);break;case`mat4`:this.gl.uniformMatrix4fv(e.id,!1,e.value);break;case`sampler2D`:if(e.textureData){let t=e.textureData;if(this.gl.activeTexture(this.gl.TEXTURE0+t.id),this.gl.uniform1i(e.id,t.id),t.image)this.gl.bindTexture(this.gl.TEXTURE_2D,t.texture),t.image instanceof HTMLImageElement||this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,t.image);else if(this.programStore[e.value]){let n=[this.gl.CLAMP_TO_EDGE,this.gl.REPEAT,this.gl.MIRRORED_REPEAT],r=this.programStore[e.value].cacheTexture;this.gl.bindTexture(this.gl.TEXTURE_2D,r),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,n[t.repeatX]),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,n[t.repeatY])}}break;case`samplerCube`:if(e.textureData){let t=e.textureData;if(this.gl.activeTexture(this.gl.TEXTURE0+t.id),this.gl.uniform1i(e.id,t.id),this.gl.bindTexture(this.gl.TEXTURE_CUBE_MAP,t.texture),t.imageCube){let e={front:this.gl.TEXTURE_CUBE_MAP_POSITIVE_Z,back:this.gl.TEXTURE_CUBE_MAP_NEGATIVE_Z,left:this.gl.TEXTURE_CUBE_MAP_POSITIVE_X,right:this.gl.TEXTURE_CUBE_MAP_NEGATIVE_X,top:this.gl.TEXTURE_CUBE_MAP_NEGATIVE_Y,bottom:this.gl.TEXTURE_CUBE_MAP_POSITIVE_Y};Object.keys(t.imageCube).forEach(n=>{let r=t.imageCube[n],i=e[n];r&&!(r instanceof HTMLImageElement)&&this.gl.texImage2D(i,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,r)})}}}}),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}),this.onUpdate&&this.onUpdate()}destroy(){s(this.timer),Object.values(this.programStore).forEach(e=>{this.gl.deleteProgram(e.program),this.gl.deleteShader(e.fragShader),e.fragShader=null,e.program=null}),this.programStore=null,this.gl.deleteBuffer(this.vertexBuffer),this.vertexBuffer=null,this.gl.deleteShader(this.vertShader),this.vertexBuffer=null,this.canvas.style.display=`none`;let e=this.gl.getExtension(`WEBGL_lose_context`);e&&e.loseContext()}initUniform(e,t,n,r,i,a){let o=this.programStore[e].uniform;if(o[t])throw Error(`Multiple registration uniform: ${t}`);o[t]={id:null,type:n,value:r},n===`sampler2D`&&(o[t].textureData={id:this.programStore[e].textureLen++,texture:null,repeatX:i,repeatY:a}),n===`samplerCube`&&(o[t].textureData={id:this.programStore[e].textureLen++,texture:null,repeatX:0,repeatY:0})}initTexture(e,t,n,r,i,a,o,s){this.gl.useProgram(e),this.gl.activeTexture(this.gl.TEXTURE0+r),this.gl.bindTexture(i,t),this.gl.texImage2D(a,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,n);let c=n.naturalWidth||n.videoWidth||n.width,l=n.naturalHeight||n.videoHeight||n.height;!(c&c-1)&&!(l&l-1)?this.gl.generateMipmap(i):this.gl.texParameteri(i,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(i,this.gl.TEXTURE_WRAP_S,o),this.gl.texParameteri(i,this.gl.TEXTURE_WRAP_T,s)}setUniform(e,t,n,r,i){let a=this.programStore[e];if(!a.program)return;let o=a.uniform[t];if(o.value=n,this.gl.useProgram(a.program),o.id===null&&(o.id=this.gl.getUniformLocation(a.program,t)),o.type===`sampler2D`){let e=o.textureData,t=[this.gl.CLAMP_TO_EDGE,this.gl.REPEAT,this.gl.MIRRORED_REPEAT];e.texture||=this.gl.createTexture(),typeof o.value==`string`&&o.value.search(/\.(jpg|png)$|^data\:image/)>=0?(!e.image||(e.image.src||``).indexOf(o.value)<0)&&(e.image=new Image,e.image.crossOrigin=`anonymous`,e.image.onload=()=>{r!==void 0&&(e.repeatX=r),i!==void 0&&(e.repeatY=i),this.initTexture(a.program,e.texture,e.image,e.id,this.gl.TEXTURE_2D,this.gl.TEXTURE_2D,t[e.repeatX],t[e.repeatY])},e.image.src=o.value):o.value instanceof HTMLElement&&(e.image=n,r!==void 0&&(e.repeatX=r),i!==void 0&&(e.repeatY=i),this.initTexture(a.program,e.texture,e.image,e.id,this.gl.TEXTURE_2D,this.gl.TEXTURE_2D,t[e.repeatX],t[e.repeatY])),r!==void 0&&i!==void 0&&(e.repeatX!==r||e.repeatY!==i)&&(e.repeatX=r,e.repeatY=i,this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,t[e.repeatX]),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,t[e.repeatY]))}if(o.type===`samplerCube`){let e=[this.gl.CLAMP_TO_EDGE,this.gl.REPEAT,this.gl.MIRRORED_REPEAT],t={front:this.gl.TEXTURE_CUBE_MAP_POSITIVE_Z,back:this.gl.TEXTURE_CUBE_MAP_NEGATIVE_Z,left:this.gl.TEXTURE_CUBE_MAP_POSITIVE_X,right:this.gl.TEXTURE_CUBE_MAP_NEGATIVE_X,top:this.gl.TEXTURE_CUBE_MAP_NEGATIVE_Y,bottom:this.gl.TEXTURE_CUBE_MAP_POSITIVE_Y},n=o.textureData;n.texture||=this.gl.createTexture(),n.imageCube||={front:null,back:null,left:null,right:null,top:null,bottom:null},Object.keys(n.imageCube).forEach(r=>{if(typeof o.value[r]==`string`){let i=new Image;n.imageCube[r]=i,i.crossOrigin=`anonymous`,i.onload=()=>{this.initTexture(a.program,n.texture,i,n.id,this.gl.TEXTURE_CUBE_MAP,t[r],e[n.repeatX],e[n.repeatY])},i.src=o.value[r]}else{n.imageCube[r]=o.value[r];let i=n.imageCube[r];this.initTexture(a.program,n.texture,i,n.id,this.gl.TEXTURE_CUBE_MAP,t[r],e[n.repeatX],e[n.repeatY])}})}}initProgram(e,t){if(this.programStore||={},this.programStore[e])throw Error(`Multiple registration program: ${e}`);this.programStore[e]={uniform:{},defaultLocation:{iResolution:null,iTime:null,iTimeDelta:null,iFrame:null,iMouse:null,iDate:null,aPosition:null},fragShader:null,fragCode:t,program:null,textureLen:0}}initVertShader(){if(this.vertShader&&this.gl.deleteShader(this.vertShader),this.vertShader=this.gl.createShader(this.gl.VERTEX_SHADER),this.gl.shaderSource(this.vertShader,a),this.gl.compileShader(this.vertShader),!this.gl.getShaderParameter(this.vertShader,this.gl.COMPILE_STATUS)){let e=1,t=this.vertShader;console.warn((e+`	|`+this.gl.getShaderSource(t)).replace(/\n/g,()=>`
${++e}	|`)),console.error(Error(`VertShaderError: 
	${this.gl.getShaderInfoLog(this.vertShader)}
`))}}initFragShader(e){let t=this.programStore[e];t.fragShader&&this.gl.deleteShader(t.fragShader),t.fragShader=this.gl.createShader(this.gl.FRAGMENT_SHADER);let n=this.initFragCode(t);if(this.gl.shaderSource(t.fragShader,n),this.gl.compileShader(t.fragShader),!this.gl.getShaderParameter(t.fragShader,this.gl.COMPILE_STATUS)){let n=1,r=t.fragShader;console.warn((n+`	|`+this.gl.getShaderSource(r)).replace(/\n/g,()=>`
${++n}	|`)),console.error(Error(`fragShaderError(${e}): 
	${this.gl.getShaderInfoLog(t.fragShader)}`))}}initFragCode(e){let t=(this.commonCode||``)+`
`+e.fragCode;t=t.replace(/precision[a-zA-Z0-9 ]+;|uniform[^;];/g,``);let n=``;Object.keys(e.uniform).forEach(t=>{n+=`uniform ${e.uniform[t].type} ${t};
`});let r=``;return this.EXT_DERIVATIVES&&(r+=`#ifdef GL_OES_standard_derivatives
    #extension GL_OES_standard_derivatives : enable
#endif
`),this.EXT_LOD&&(r+=`#extension GL_EXT_shader_texture_lod : enable
`),(t=r+`
precision highp float;
precision highp int;
uniform int iFrame;
varying vec4 v_iResolution_iMouse_iDate[3];
varying float iChannelTime[4];
varying vec3 iChannelResolution[4];

#define v_iResolution v_iResolution_iMouse_iDate[0]
#define v_iMouse v_iResolution_iMouse_iDate[1]
#define v_iDate v_iResolution_iMouse_iDate[2]
#define iResolution v_iResolution.xyz
#define iTime v_iResolution.w
#define iTimeDelta v_iMouse.w
#define iMouse v_iMouse.xyzz
#define iDate v_iDate

//webGL2 type
#define uint int
#define uvec2 ivec2
#define uvec3 ivec3
#define uvec4 ivec4

//math function
#define round(x) floor(x + 0.5)
float trunc( float x, float n ) { return floor(x*n)/n; }
mat3 transpose(mat3 m) { return mat3(m[0].x, m[1].x, m[2].x, m[0].y, m[1].y, m[2].y, m[0].z, m[1].z, m[2].z); }
float determinant( in mat2 m ) { return m[0][0]*m[1][1] - m[0][1]*m[1][0]; }
float determinant( mat4 m ) { float b00 = m[0][0] * m[1][1] - m[0][1] * m[1][0], b01 = m[0][0] * m[1][2] - m[0][2] * m[1][0], b02 = m[0][0] * m[1][3] - m[0][3] * m[1][0], b03 = m[0][1] * m[1][2] - m[0][2] * m[1][1], b04 = m[0][1] * m[1][3] - m[0][3] * m[1][1], b05 = m[0][2] * m[1][3] - m[0][3] * m[1][2], b06 = m[2][0] * m[3][1] - m[2][1] * m[3][0], b07 = m[2][0] * m[3][2] - m[2][2] * m[3][0], b08 = m[2][0] * m[3][3] - m[2][3] * m[3][0], b09 = m[2][1] * m[3][2] - m[2][2] * m[3][1], b10 = m[2][1] * m[3][3] - m[2][3] * m[3][1], b11 = m[2][2] * m[3][3] - m[2][3] * m[3][2];  return b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;}
mat2 inverse(mat2 m) { float det = determinant(m); return mat2(m[1][1], -m[0][1], -m[1][0], m[0][0]) / det; }
mat4 inverse(mat4 m ) { float inv0 = m[1].y*m[2].z*m[3].w - m[1].y*m[2].w*m[3].z - m[2].y*m[1].z*m[3].w + m[2].y*m[1].w*m[3].z + m[3].y*m[1].z*m[2].w - m[3].y*m[1].w*m[2].z; float inv4 = -m[1].x*m[2].z*m[3].w + m[1].x*m[2].w*m[3].z + m[2].x*m[1].z*m[3].w - m[2].x*m[1].w*m[3].z - m[3].x*m[1].z*m[2].w + m[3].x*m[1].w*m[2].z; float inv8 = m[1].x*m[2].y*m[3].w - m[1].x*m[2].w*m[3].y - m[2].x  * m[1].y * m[3].w + m[2].x  * m[1].w * m[3].y + m[3].x * m[1].y * m[2].w - m[3].x * m[1].w * m[2].y; float inv12 = -m[1].x  * m[2].y * m[3].z + m[1].x  * m[2].z * m[3].y +m[2].x  * m[1].y * m[3].z - m[2].x  * m[1].z * m[3].y - m[3].x * m[1].y * m[2].z + m[3].x * m[1].z * m[2].y; float inv1 = -m[0].y*m[2].z * m[3].w + m[0].y*m[2].w * m[3].z + m[2].y  * m[0].z * m[3].w - m[2].y  * m[0].w * m[3].z - m[3].y * m[0].z * m[2].w + m[3].y * m[0].w * m[2].z; float inv5 = m[0].x  * m[2].z * m[3].w - m[0].x  * m[2].w * m[3].z - m[2].x  * m[0].z * m[3].w + m[2].x  * m[0].w * m[3].z + m[3].x * m[0].z * m[2].w - m[3].x * m[0].w * m[2].z; float inv9 = -m[0].x  * m[2].y * m[3].w +  m[0].x  * m[2].w * m[3].y + m[2].x  * m[0].y * m[3].w - m[2].x  * m[0].w * m[3].y - m[3].x * m[0].y * m[2].w + m[3].x * m[0].w * m[2].y; float inv13 = m[0].x  * m[2].y * m[3].z - m[0].x  * m[2].z * m[3].y - m[2].x  * m[0].y * m[3].z + m[2].x  * m[0].z * m[3].y + m[3].x * m[0].y * m[2].z - m[3].x * m[0].z * m[2].y; float inv2 = m[0].y  * m[1].z * m[3].w - m[0].y  * m[1].w * m[3].z - m[1].y  * m[0].z * m[3].w + m[1].y  * m[0].w * m[3].z + m[3].y * m[0].z * m[1].w - m[3].y * m[0].w * m[1].z; float inv6 = -m[0].x  * m[1].z * m[3].w + m[0].x  * m[1].w * m[3].z + m[1].x  * m[0].z * m[3].w - m[1].x  * m[0].w * m[3].z - m[3].x * m[0].z * m[1].w + m[3].x * m[0].w * m[1].z; float inv10 = m[0].x  * m[1].y * m[3].w - m[0].x  * m[1].w * m[3].y - m[1].x  * m[0].y * m[3].w + m[1].x  * m[0].w * m[3].y + m[3].x * m[0].y * m[1].w - m[3].x * m[0].w * m[1].y; float inv14 = -m[0].x  * m[1].y * m[3].z + m[0].x  * m[1].z * m[3].y + m[1].x  * m[0].y * m[3].z - m[1].x  * m[0].z * m[3].y - m[3].x * m[0].y * m[1].z + m[3].x * m[0].z * m[1].y; float inv3 = -m[0].y * m[1].z * m[2].w + m[0].y * m[1].w * m[2].z + m[1].y * m[0].z * m[2].w - m[1].y * m[0].w * m[2].z - m[2].y * m[0].z * m[1].w + m[2].y * m[0].w * m[1].z; float inv7 = m[0].x * m[1].z * m[2].w - m[0].x * m[1].w * m[2].z - m[1].x * m[0].z * m[2].w + m[1].x * m[0].w * m[2].z + m[2].x * m[0].z * m[1].w - m[2].x * m[0].w * m[1].z; float inv11 = -m[0].x * m[1].y * m[2].w + m[0].x * m[1].w * m[2].y + m[1].x * m[0].y * m[2].w - m[1].x * m[0].w * m[2].y - m[2].x * m[0].y * m[1].w + m[2].x * m[0].w * m[1].y; float inv15 = m[0].x * m[1].y * m[2].z - m[0].x * m[1].z * m[2].y - m[1].x * m[0].y * m[2].z + m[1].x * m[0].z * m[2].y + m[2].x * m[0].y * m[1].z - m[2].x * m[0].z * m[1].y; float det = m[0].x * inv0 + m[0].y * inv4 + m[0].z * inv8 + m[0].w * inv12; det = 1.0 / det; return det*mat4( inv0, inv1, inv2, inv3,inv4, inv5, inv6, inv7,inv8, inv9, inv10, inv11,inv12, inv13, inv14, inv15);}
float sinh(float x)  { return (exp(x)-exp(-x))/2.; }
float cosh(float x)  { return (exp(x)+exp(-x))/2.; }
float tanh(float x)  { return sinh(x)/cosh(x); }
float coth(float x)  { return cosh(x)/sinh(x); }
float sech(float x)  { return 1./cosh(x); }
float csch(float x)  { return 1./sinh(x); }
float asinh(float x) { return    log(x+sqrt(x*x+1.)); }
float acosh(float x) { return    log(x+sqrt(x*x-1.)); }
float atanh(float x) { return .5*log((1.+x)/(1.-x)); }
float acoth(float x) { return .5*log((x+1.)/(x-1.)); }
float asech(float x) { return    log((1.+sqrt(1.-x*x))/x); }
float acsch(float x) { return    log((1.+sqrt(1.+x*x))/x); }

//texture function
vec4 texture(sampler2D sampler, vec2 coord, float bias){
    return texture2D(sampler, coord, bias);
}
vec4 texture(sampler2D sampler, vec2 coord){
    return texture2D(sampler, coord);
}
vec4 texture(sampler2D sampler, vec3 coord, float bias){
    return texture(sampler, coord.xy, bias);
}
vec4 texture(sampler2D sampler, vec3 coord){
    return texture(sampler, coord.xy);
}
vec4 texture(samplerCube sampler, vec3 coord, float bias){
    return textureCube(sampler, -coord, bias);
}
vec4 texture(samplerCube sampler, vec3 coord){
    return textureCube(sampler, -coord);
}
`+(this.EXT_LOD?`
#define textureLod texture2DLodEXT
#define textureGrad texture2DGradEXT
vec4 texelFetch(sampler2D sampler, ivec2 coord, int bias){
    return textureLod(sampler, vec2(coord)/iResolution.xy, float(bias));
}

`:``)+n+t).search(/void\s+main\s*\(/)<0&&(t+=`

void main(){
    gl_FragColor = vec4(1);
    mainImage(gl_FragColor, gl_FragCoord.xy);
}
`),t}async updateProgram(e,t){await this.ready;let n=this.programStore[e];n.program&&this.gl.deleteProgram(n.program),t&&(n.fragCode=t),this.initFragShader(e);let r=this.gl.createProgram();if(n.program=r,this.gl.attachShader(r,this.vertShader),this.gl.attachShader(r,n.fragShader),this.gl.linkProgram(r),!this.gl.getProgramParameter(r,this.gl.LINK_STATUS))throw Error(`ProgramError(${e}): 
	${this.gl.getProgramInfoLog(r)}`);e!=`main`&&(n.frameTexture=this.gl.createTexture(),this.gl.bindTexture(this.gl.TEXTURE_2D,n.frameTexture),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.iResolution[0],this.iResolution[1],0,this.gl.RGBA,this.EXT_FLOAT,null),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.NEAREST),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.NEAREST),n.cacheTexture=this.gl.createTexture(),this.gl.bindTexture(this.gl.TEXTURE_2D,n.cacheTexture),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.iResolution[0],this.iResolution[1],0,this.gl.RGBA,this.EXT_FLOAT,null),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.NEAREST),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.NEAREST),n.frameBuffer=this.gl.createFramebuffer(),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,n.frameBuffer)),Object.keys(n.uniform).forEach(t=>{let r=n.uniform[t];n.program&&(this.gl.useProgram(n.program),r.id=this.gl.getUniformLocation(n.program,t),this.setUniform(e,t,n.uniform[t].value))}),Object.keys(n.defaultLocation).forEach(e=>{e===`aPosition`?n.defaultLocation[e]=this.gl.getAttribLocation(r,e):n.defaultLocation[e]=this.gl.getUniformLocation(r,e)})}},u=i({emits:[`update`],provide(){return{glContext:this.glContext}},props:{paused:{type:Boolean,default:!1},width:{type:[String,Number],default:null},height:{type:[String,Number],default:null},code:{type:String,default:``}},watch:{code(e){this.glContext.commonCode=e},paused(e){this.glContext.paused=e}},data(){return{canvasRect:null,glContext:new l(this.paused)}},methods:{setSize(){let e=this.$refs.canvas,t=e.parentElement;e.width=(isNaN(+this.width)?``:+this.width)||t.clientWidth,e.height=(isNaN(+this.height)?``:+this.height)||t.clientHeight,this.canvasRect=e.getBoundingClientRect();let n=this.glContext;n.init(e,this.canvasRect,this.code),n.onUpdate=()=>{this.$emit(`update`,{iResolution:[...n.iResolution],iTime:n.iTime,iTimeDelta:n.iTimeDelta,iFrame:n.iFrame,iMouse:[...n.iMouse],iDate:[...n.iDate]})}}},mounted(){this.setSize()},unmounted(){this.glContext.destroy()}}),d={ref:`canvas`},f=n(u,[[`render`,function(n,i,a,o,s,c){return t(),e(`canvas`,d,[r(n.$slots,`default`,{},void 0,!0)],512)}],[`__scopeId`,`data-v-976c30f3`]]),p=i({inject:[`glContext`],props:{name:{type:String,default:`main`},code:{type:String,default:``}},data(){return{timer:null}},created(){this.glContext.initProgram(this.name,this.code),this.updateProgram()},watch:{code(e){this.updateProgram(e)}},methods:{registerUniform(e){clearTimeout(this.timer),e.type.indexOf(`sampler`)>=0?this.glContext.initUniform(this.name,e.name,e.type,e.value,e._repeatX,e._repeatY):this.glContext.initUniform(this.name,e.name,e.type,e.value),this.updateProgram()},updateProgram(e){this.timer=setTimeout(()=>{this.glContext.updateProgram(this.name,e)},0)},setUniform(e){e.type.indexOf(`sampler`)>=0?this.glContext.setUniform(this.name,e.name,e.value,e._repeatX,e._repeatY):this.glContext.setUniform(this.name,e.name,e.value)}}}),m=n(p,[[`render`,function(e,t,n,i,a,o){return r(e.$slots,`default`)}]]),h={name:`GLUniform`,props:[`name`],watch:{value(e){if(this.type===`samplerCube`){let t=[`front`,`back`,`left`,`right`,`top`,`bottom`],n=JSON.stringify(t);if(Object.keys(e).sort().join(`|`).indexOf(t.sort().join(`|`))<0)throw Error(`
Type ${this.type}(${this.name}) value must contain:
	${n}
`)}this.$parent.setUniform(this)}},created(){this.$parent.registerUniform(this)}},g={name:`GlInt`,mixins:[h],render:()=>null,props:{value:{type:Number,default:0}},data(){return{type:`int`}}},_={name:`GlFloat`,mixins:[h],render:()=>null,props:{value:{type:Number,default:0}},data(){return{type:`float`}}},v={name:`GlVec2`,mixins:[h],render:()=>null,props:{value:{type:Array,default:[0,0]}},data(){return{type:`vec2`}}},y={name:`GlVec3`,mixins:[h],render:()=>null,props:{value:{type:Array,default:[0,0,0]}},data(){return{type:`vec3`}}},b={name:`GlVec4`,mixins:[h],render:()=>null,props:{value:{type:Array,default:[0,0,0,0]}},data(){return{type:`vec4`}}},x={name:`GlMat2`,mixins:[h],render:()=>null,props:{value:{type:Array,default:[0,0,0,0]}},data(){return{type:`mat2`}}},S={name:`GlMat3`,mixins:[h],render:()=>null,props:{value:{type:Array,default:[0,0,0,0,0,0,0,0,0]}},data(){return{type:`mat3`}}},C={name:`GlMat4`,mixins:[h],render:()=>null,props:{value:{type:Array,default:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},data(){return{type:`mat4`}}},w={name:`GlTexture`,mixins:[h],render:()=>null,props:{repeat:{type:Number,default:-1},repeatX:{type:Number,default:0},repeatY:{type:Number,default:0},value:{default:``}},computed:{type(){return typeof this.value==`string`||this.value instanceof HTMLElement?`sampler2D`:`samplerCube`},_repeatX(){let e=this.repeatX;return this.repeat>=0&&(e=this.repeat),Math.max(0,Math.min(2,e))},_repeatY(){let e=this.repeatY;return this.repeat>=0&&(e=this.repeat),Math.max(0,Math.min(2,e))}},watch:{_repeatX(){this.type===`sampler2D`&&this.$parent.setUniform(this)},_repeatY(){this.type===`sampler2D`&&this.$parent.setUniform(this)}}};function T(e){e.component(`gl-canvas`,f),e.component(`gl-program`,m),e.component(`gl-int`,g),e.component(`gl-float`,_),e.component(`gl-vec2`,v),e.component(`gl-vec3`,y),e.component(`gl-vec4`,b),e.component(`gl-mat2`,x),e.component(`gl-mat3`,S),e.component(`gl-mat4`,C),e.component(`gl-image`,w)}export{T as default};