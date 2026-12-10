'use client';
import {useEffect,useMemo,useRef} from 'react';
import {useFrame,useLoader,useThree} from '@react-three/fiber';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import * as THREE from 'three';
import {characterAsset} from '../experience/character-asset';
import {characterPose,damp} from '../experience/motion';
import {createGlitchUniforms,patchCharacterMaterial,GlitchUniforms} from '../experience/glitch';
export type CharacterProps={progress:React.RefObject<number>;zero:boolean;paused:boolean;view:string;transitionKey:string;onReady:()=>void};
function Model({uniforms}:{uniforms:GlitchUniforms}){
 const gltf=useLoader(GLTFLoader,characterAsset.modelUrl!);
 const object=useMemo(()=>{const root=gltf.scene.clone(true);const box=new THREE.Box3().setFromObject(root);const center=box.getCenter(new THREE.Vector3());const height=box.getSize(new THREE.Vector3()).y;const wrapper=new THREE.Group();root.position.sub(center);wrapper.add(root);wrapper.scale.setScalar(5.6/height);root.traverse(child=>{if(child instanceof THREE.Mesh){const materials=(Array.isArray(child.material)?child.material:[child.material]).map(m=>{const copy=m.clone();patchCharacterMaterial(copy,uniforms);return copy});child.material=Array.isArray(child.material)?materials:materials[0]}});return wrapper},[gltf,uniforms]);
 useEffect(()=>()=>{object.traverse(c=>{if(c instanceof THREE.Mesh){for(const m of Array.isArray(c.material)?c.material:[c.material])m.dispose()}})},[object]);
 return <primitive object={object} rotation-y={characterAsset.yaw}/>;
}
function Poster({uniforms}:{uniforms:GlitchUniforms}){
 const texture=useLoader(THREE.TextureLoader,'/images/asad-character.webp');
 const material=useMemo(()=>{texture.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshBasicMaterial({map:texture,transparent:true,alphaTest:.12,side:THREE.DoubleSide});patchCharacterMaterial(m,uniforms);return m},[texture,uniforms]);
 useEffect(()=>()=>material.dispose(),[material]);
 return <mesh material={material}><planeGeometry args={[3.74,5.6,40,100]}/></mesh>;
}
export default function Character(props:CharacterProps){
 const group=useRef<THREE.Group>(null);const elapsed=useRef(0),scroll=useRef(0),gravity=useRef(0),burst=useRef(0);const uniforms=useMemo(createGlitchUniforms,[]);const {viewport}=useThree();
 useEffect(()=>{burst.current=1},[props.transitionKey,props.zero]);
 useEffect(()=>{props.onReady()},[props.onReady]);
 useFrame((state,delta)=>{if(!group.current)return;const dt=Math.min(delta,.05);if(!props.paused&&!document.hidden)elapsed.current+=dt;const t=elapsed.current;
 if(!props.paused){scroll.current=damp(scroll.current,props.progress.current,3.5,dt);gravity.current=damp(gravity.current,props.zero?1:0,2.8,dt);burst.current=damp(burst.current,0,4.5,dt)}
 const pose=characterPose(t,scroll.current,gravity.current,props.paused?0:state.pointer.x,props.paused?0:state.pointer.y);const mobile=viewport.width<6;const x=props.view==='Contact'?viewport.width*.19:props.view==='About'?-viewport.width*.18:0;
 group.current.position.set(x+pose.x,pose.y-.06,pose.z);group.current.rotation.set(pose.pitch,characterAsset.modelUrl?pose.yaw:pose.yaw*.23,pose.roll);
 group.current.scale.setScalar(mobile?.76:1);
 uniforms.uTime.value=t;uniforms.uGlitch.value=props.paused?0:Math.max(burst.current,Math.pow(Math.max(0,Math.sin(t*.72)),48)*.7);uniforms.uInvert.value=gravity.current*.88;
 });
 return <group ref={group}>{characterAsset.modelUrl?<Model uniforms={uniforms}/>:<Poster uniforms={uniforms}/>}</group>;
}

