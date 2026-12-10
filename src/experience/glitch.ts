import * as THREE from 'three';
export function createGlitchUniforms(){return {uTime:{value:0},uGlitch:{value:0},uInvert:{value:0}}}
export type GlitchUniforms=ReturnType<typeof createGlitchUniforms>;
const declarations=`uniform float uTime; uniform float uGlitch; uniform float uInvert; varying vec3 vGlitchPosition;
float hashBand(float v){return fract(sin(v*127.1+floor(uTime*24.0)*311.7)*43758.5453);}`;
export function patchCharacterMaterial(material:THREE.Material,uniforms:GlitchUniforms){
 material.onBeforeCompile=shader=>{
 Object.assign(shader.uniforms,uniforms);
 shader.vertexShader=declarations+"\n"+shader.vertexShader;
 shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vGlitchPosition=position;
 float band=floor(position.y*52.0);
 float bandMask=step(.72,hashBand(band));
 transformed.x+=(hashBand(band+7.0)-.5)*uGlitch*bandMask*.32;
 transformed.z+=(hashBand(band+19.0)-.5)*uGlitch*bandMask*.09;`);
 shader.fragmentShader=declarations+"\n"+shader.fragmentShader;
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`float band=floor(vGlitchPosition.y*52.0);
 float tear=step(.79,hashBand(band+3.0))*uGlitch;
 if(tear>.6) discard;
 outgoingLight=mix(outgoingLight,vec3(1.0,.025,.26),tear*.72);
 outgoingLight=mix(outgoingLight,vec3(1.0)-clamp(outgoingLight,0.0,1.0),uInvert);
 #include <opaque_fragment>`);
 };
 material.customProgramCacheKey=()=> 'asad-character-glitch-v1';
 material.needsUpdate=true;
}


