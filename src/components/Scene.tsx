'use client';
import {Canvas,useFrame,useLoader} from '@react-three/fiber';
import * as THREE from 'three';
import {useMemo,useRef,useEffect,Suspense,Component,ReactNode} from 'react';
import {projects,Project} from '../content/projects';
import Character from './Character';
import {damp} from '../experience/motion';
type Props={category:string;progress:React.RefObject<number>;zero:boolean;paused:boolean;onOpen:(p:Project)=>void;onHover:()=>void;view:string;showCards:boolean;onReady:()=>void};
function Card({project,index,count,...props}:Props&{project:Project;index:number;count:number}){
 const ref=useRef<THREE.Mesh>(null),hovered=useRef(false),elapsed=useRef(0),smooth=useRef(0),gravity=useRef(0),last=useRef(0);const scale=useMemo(()=>new THREE.Vector3(),[]);const texture=useLoader(THREE.TextureLoader,`/images/project-${project.id}.webp`);
 const bend=useMemo(()=>({value:0}),[]);
 const material=useMemo(()=>{texture.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide,transparent:true,opacity:0});m.onBeforeCompile=shader=>{shader.uniforms.uBend=bend;shader.vertexShader='uniform float uBend;\n'+shader.vertexShader;shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z += transformed.x*transformed.x*uBend;');};return m},[texture,bend]);
 useEffect(()=>()=>{material.dispose()},[material]);
 useFrame((_,delta)=>{
  if(!ref.current)return;
  const dt=Math.min(delta,.05);
  if(!props.paused&&!document.hidden)elapsed.current+=dt;
  smooth.current=damp(smooth.current,props.progress.current,4,dt);
  gravity.current=damp(gravity.current,props.zero?1:0,2.8,dt);
  // Wrap only outside the viewport so each card travels through a vertical helix.
  const travel=index/count*14+smooth.current+elapsed.current*.08;
  const y=7-THREE.MathUtils.euclideanModulo(travel,14);
  const angle=(7-y)*Math.PI/4;
  const x=Math.sin(angle)*4.3;
  const depth=Math.cos(angle)*2.7-.7;
  ref.current.position.set(x,y+gravity.current*Math.sin(elapsed.current*.8+index)*.4,depth);
  ref.current.rotation.set(Math.sin(angle)*.12,-Math.sin(angle)*.72,Math.sin(angle+index)*.06);
  ref.current.scale.lerp(scale.setScalar(hovered.current?1.07:1),1-Math.exp(-10*dt));
  const velocity=(smooth.current-last.current)/Math.max(dt,.001);
  last.current=smooth.current;
  bend.value=damp(bend.value,Math.max(0,Math.abs(y)-2.35)*.2+Math.min(Math.abs(velocity)*.015,.15),5,dt);
  material.opacity=damp(material.opacity,THREE.MathUtils.clamp((6.8-Math.abs(y))*2,0,1),3.5,dt);
 });
 return <mesh ref={ref} material={material} onClick={e=>{e.stopPropagation();props.onOpen(project)}} onPointerOver={()=>{hovered.current=true;props.onHover();document.body.style.cursor='pointer'}} onPointerOut={()=>{hovered.current=false;document.body.style.cursor='auto'}}><planeGeometry args={[1.8,1.8,30,20]}/></mesh>
}
function CurvedRoom({zero}:{zero:boolean}){
 const geometry=useMemo(()=>{const points:number[]=[];const add=(a:number[],b:number[])=>points.push(...a,...b);const p=(x:number,y:number)=>[x,y,-3.7+Math.pow(x/8,4)*2+Math.pow(y/5,4)*.9];for(let x=-10;x<=10;x+=1.5)for(let y=-6;y<6;y+=.15)add(p(x,y),p(x,y+.15));for(let y=-6;y<=6;y+=1.5)for(let x=-10;x<10;x+=.15)add(p(x,y),p(x+.15,y));const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));return g},[]);
 return <lineSegments geometry={geometry}><lineBasicMaterial color={zero?'#757575':'#ddddda'} transparent opacity={.34}/></lineSegments>
}
function World(props:Props){const list=projects.filter(p=>props.category==='Featured work'||p.category===props.category);return <><ambientLight intensity={1.8}/><directionalLight position={[3,5,7]} intensity={3}/><directionalLight position={[-4,1,2]} intensity={1.6} color="#d9e8ff"/><CurvedRoom zero={props.zero}/><Suspense fallback={null}><Character progress={props.progress} paused={props.paused} zero={props.zero} view={props.view} transitionKey={`${props.view}-${props.category}`} onReady={props.onReady}/></Suspense>{props.showCards&&<Suspense fallback={null}>{list.map((p,i)=><Card key={`${props.category}-${p.id}`} project={p} index={i} count={list.length} {...props}/>)}</Suspense>}</>}
class SceneBoundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true}}render(){return this.state.failed?null:this.props.children}}
export default function Scene(props:Props){return <SceneBoundary><Canvas dpr={[1,1.5]} camera={{position:[0,0,10],fov:43}} gl={{alpha:true,antialias:true}} fallback={null}><World {...props}/></Canvas></SceneBoundary>}
