'use client';
import {useEffect,useMemo,useRef} from 'react';
import {useFrame,useLoader,useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {damp} from '../experience/motion';

export type CharacterProps={progress:React.RefObject<number>;zero:boolean;paused:boolean;view:string;transitionKey:string;onReady:()=>void};

export default function Character({paused,view,onReady}:CharacterProps){
 const group=useRef<THREE.Group>(null);
 const texture=useLoader(THREE.TextureLoader,'/images/asad-face.png');
 const material=useMemo(()=>{
  texture.colorSpace=THREE.SRGBColorSpace;
  // Crop the transparent margins in the 4304 x 3968 portrait.
  texture.repeat.set(.60,.76);
  texture.offset.set(.21,.15);
  texture.needsUpdate=true;
  return new THREE.MeshBasicMaterial({map:texture,transparent:true,side:THREE.DoubleSide,depthWrite:false});
 },[texture]);
 const {viewport}=useThree();
 useEffect(()=>{onReady();return()=>material.dispose()},[onReady,material]);
 useFrame((state,delta)=>{
  if(!group.current)return;
  const dt=Math.min(delta,.05);
  const pointer=paused?0:state.pointer.x;
  const targetX=view==='Contact'?viewport.width*.15:view==='About'?-viewport.width*.12:0;
  group.current.position.x=damp(group.current.position.x,targetX+pointer*.12,3,dt);
  group.current.position.y=damp(group.current.position.y,paused?0:-state.pointer.y*.08,3,dt);
  group.current.rotation.z=damp(group.current.rotation.z,pointer*.018,3,dt);
  group.current.rotation.y=damp(group.current.rotation.y,pointer*.035,3,dt);
  group.current.scale.setScalar(Math.min(viewport.height*.78/6.1,viewport.width*.74/5.25,1));
 });
 return <group ref={group}><mesh material={material} position-z={.1}><planeGeometry args={[5.25,6.1]}/></mesh></group>;
}
