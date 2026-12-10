'use client';
import {useEffect,useMemo,useRef} from 'react';
import {useFrame,useLoader,useThree,type ThreeEvent} from '@react-three/fiber';
import * as THREE from 'three';
import {damp} from '../experience/motion';

export type CharacterProps={progress:React.RefObject<number>;zero:boolean;paused:boolean;view:string;transitionKey:string;onReady:()=>void};

export default function Character({paused,view,onReady}:CharacterProps){
 const group=useRef<THREE.Group>(null);
 const hovering=useRef(false);
 const elapsed=useRef(0);
 const glitch=useMemo(()=>({amount:{value:0},point:{value:new THREE.Vector2(.5,.5)},time:{value:0}}),[]);
 const texture=useLoader(THREE.TextureLoader,'/images/asad-face.png');
 const material=useMemo(()=>{
  texture.colorSpace=THREE.SRGBColorSpace;
  // Crop the transparent margins in the 4304 x 3968 portrait.
  texture.repeat.set(.60,.76);
  texture.offset.set(.21,.15);
  texture.needsUpdate=true;
  const portrait=new THREE.MeshBasicMaterial({map:texture,transparent:true,side:THREE.DoubleSide,depthWrite:false});
  portrait.onBeforeCompile=shader=>{
   shader.uniforms.uFaceHover=glitch.amount;
   shader.uniforms.uFacePoint=glitch.point;
   shader.uniforms.uFaceTime=glitch.time;
   shader.fragmentShader='uniform float uFaceHover;\nuniform vec2 uFacePoint;\nuniform float uFaceTime;\n'+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #ifdef USE_MAP
     float nearPointer = 1.0 - smoothstep(0.025, 0.22, distance(vMapUv, uFacePoint));
     float band = step(0.72, fract(vMapUv.y * 37.0 + floor(uFaceTime * 12.0) * 0.19));
     float burst = step(0.65, fract(uFaceTime * 2.7));
     float offsetX = uFaceHover * nearPointer * band * burst * 0.006;
     vec2 shiftedUv = vMapUv + vec2(offsetX, 0.0);
     vec4 faceColor = texture2D(map, shiftedUv);
     float split = uFaceHover * nearPointer * (0.002 + band * burst * 0.004);
     faceColor.r = texture2D(map, shiftedUv + vec2(split, 0.0)).r;
     faceColor.b = texture2D(map, shiftedUv - vec2(split, 0.0)).b;
     diffuseColor *= faceColor;
    #endif
   `);
  };
  return portrait;
 },[texture,glitch]);
 const {viewport,gl}=useThree();
 function clearCursor(){hovering.current=false}
 function trackCursor(event:ThreeEvent<PointerEvent>){
  if(paused||event.nativeEvent.pointerType==='touch'||!event.uv)return clearCursor();
  const dx=(event.uv.x-.5)/.46,dy=(event.uv.y-.5)/.48;
  if(dx*dx+dy*dy>1)return clearCursor();
  hovering.current=true;
  glitch.point.value.copy(event.uv);
 }
 useEffect(()=>{
  const canvas=gl.domElement;
  const clear=()=>{hovering.current=false};
  canvas.addEventListener('pointerleave',clear);
  return ()=>{canvas.removeEventListener('pointerleave',clear);clear()};
 },[gl]);
 useEffect(()=>{clearCursor()},[paused,view]);
 useEffect(()=>{onReady();return()=>material.dispose()},[onReady,material]);
 useFrame((state,delta)=>{
  if(!group.current)return;
  const dt=Math.min(delta,.05);
  if(!paused)elapsed.current+=dt;
  glitch.time.value=elapsed.current;
  glitch.amount.value=damp(glitch.amount.value,hovering.current&&!paused?1:0,12,dt);
  const float=paused?0:Math.sin(elapsed.current*1.3)*viewport.height*.022;
  const pointer=paused?0:state.pointer.x;
  const targetX=view==='Contact'?viewport.width*.15:view==='About'?-viewport.width*.12:0;
  group.current.position.x=damp(group.current.position.x,targetX+pointer*.12,3,dt);
  group.current.position.y=damp(group.current.position.y,float-state.pointer.y*(paused?0:.08),3,dt);
  group.current.rotation.z=damp(group.current.rotation.z,pointer*.018,3,dt);
  group.current.rotation.y=damp(group.current.rotation.y,pointer*.035,3,dt);
  group.current.scale.setScalar(Math.min(viewport.height*.78/6.1,viewport.width*.74/5.25,1));
 });
 return <group ref={group}><mesh material={material} position-z={.1} onPointerOver={trackCursor} onPointerMove={trackCursor} onPointerOut={clearCursor}><planeGeometry args={[5.25,6.1]}/></mesh></group>;
}
