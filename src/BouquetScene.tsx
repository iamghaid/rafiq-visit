import {Suspense,useMemo,Component,useEffect} from 'react';
import type {ReactNode} from 'react';
import {Canvas} from '@react-three/fiber';
import {Center,OrbitControls,ContactShadows,useGLTF} from '@react-three/drei';
import {Mesh,MeshStandardMaterial,Color,Group,BufferGeometry,Material,Box3,Vector3,DoubleSide} from 'three';
import {ParametricGeometry} from 'three/examples/jsm/geometries/ParametricGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export type FlowerKind='rose'|'tulip'|'daisy';
export type ContainerKind='vase'|'bouquet'|'box'|'basket';
function Arrangement({color,kind,container}:{color:string;kind:FlowerKind;container:ContainerKind}){
 const {scene}=useGLTF('/models/rose-bouquet.glb');
 const {scene:vase}=useGLTF('/models/ceramic-vase.glb');
 const model=useMemo(()=>{
  scene.updateMatrixWorld(true);const batches=new Map<string,{material:Material;geometries:BufferGeometry[]}>();
  scene.traverse(o=>{if(o instanceof Mesh&&!Array.isArray(o.material)){
   const source=o.material as MeshStandardMaterial;if(source.name.includes('glazing'))return;
   if(!batches.has(source.name)){const m=source.clone();if(/rose red|kit red|kit white/i.test(source.name)){m.vertexColors=false;m.map=null;m.color=new Color(color);m.roughness=.65;}batches.set(source.name,{material:m,geometries:[]});}
   batches.get(source.name)!.geometries.push(o.geometry.clone().applyMatrix4(o.matrixWorld));
  }});
  const base=new Group();for(const b of batches.values()){const geo=mergeGeometries(b.geometries,false);b.geometries.forEach(g=>g.dispose());if(geo){const m=new Mesh(geo,b.material);m.castShadow=true;m.receiveShadow=true;base.add(m);}}
  const bounds=new Box3().setFromObject(base),size=bounds.getSize(new Vector3()),center=bounds.getCenter(new Vector3());
  base.position.set(-center.x,-bounds.min.y,-center.z);const normalized=new Group();normalized.add(base);normalized.scale.setScalar(2.6/size.y);
  const group=new Group(),count=kind==='rose'?3:0;
  for(let i=0;i<count;i++){const stem=normalized.clone(true),angle=i/count*Math.PI*2;stem.rotation.y=angle;const r=i===0?0:kind==='rose'?.16:.28;stem.position.set(Math.cos(angle)*r,(i%3)*.035,Math.sin(angle)*r);if(kind!=='rose')stem.scale.multiplyScalar(.86+(i%3)*.06);group.add(stem);}
  if(container==='vase'){const v=vase.clone(true);const box=new Box3().setFromObject(v),sz=box.getSize(new Vector3()),c=box.getCenter(new Vector3());v.position.set(-c.x,-box.min.y,-c.z);const holder=new Group();holder.add(v);holder.scale.setScalar(1.07/sz.y);group.add(holder);}
  return group;
 },[scene,vase,color,kind,container]);
 useEffect(()=>()=>{const seen=new Set();model.traverse(o=>{if(o instanceof Mesh&&!seen.has(o.geometry)){seen.add(o.geometry);if(!o.material.name?.includes('ceramic')){o.geometry.dispose();(o.material as Material).dispose();}}});},[model]);
 return <Center><group><primitive object={model}/>{kind!=='rose'&&<SoftFlowers kind={kind} color={color}/>}{container==='bouquet'&&<group><mesh position={[0,.63,0]} rotation={[0,0,Math.PI]}><coneGeometry args={[.61,1.26,48,1,true]}/><meshStandardMaterial color="#e4d1bc" side={DoubleSide} roughness={.9}/></mesh><mesh position={[0,.39,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.2,.04,8,40]}/><meshStandardMaterial color={color}/></mesh></group>}{container==='box'&&<group><mesh position={[0,.43,0]}><cylinderGeometry args={[.59,.56,.86,48]}/><meshStandardMaterial color="#e8d3d9" roughness={.8}/></mesh><mesh position={[0,.73,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.598,.022,8,48]}/><meshStandardMaterial color="#bc9971" metalness={.3} roughness={.5}/></mesh></group>}{container==='basket'&&<group><mesh position={[0,.38,0]}><cylinderGeometry args={[.64,.49,.76,48]}/><meshStandardMaterial color="#b18b5a" roughness={1}/></mesh>{[.12,.25,.38,.51,.64,.77].map((h,i)=><mesh key={h} position={[0,h,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.50+i*.025,.023,5,48]}/><meshStandardMaterial color="#907044"/></mesh>)}<mesh position={[0,.73,0]}><torusGeometry args={[.63,.038,8,48,Math.PI]}/><meshStandardMaterial color="#967146"/></mesh></group>}</group></Center>;
}
function SoftFlowers({kind,color}:{kind:FlowerKind;color:string}){
 const petal=useMemo(()=>new ParametricGeometry((u,v,target)=>{const a=(u-.5)*1.35,r=.035+.14*Math.sin(v*Math.PI*.86);target.set(Math.sin(a)*r,.34*v,Math.cos(a)*r);},24,24),[]);
 useEffect(()=>()=>petal.dispose(),[petal]);
 return <group>{Array.from({length:11},(_,i)=>{const a=i*2.4,r=i===0?0:.16+((i%3)*.1),x=Math.cos(a)*r,z=Math.sin(a)*r,h=1.62+(i%4)*.12;return <group key={i} position={[x,0,z]} rotation={[0,a,0]}><mesh position={[0,h/2,0]}><cylinderGeometry args={[.012,.017,h,12]}/><meshStandardMaterial color="#4c7545" roughness={.9}/></mesh><mesh position={[.08,h*.49,0]} rotation={[0,0,-.65]} scale={[.32,1,.08]}><sphereGeometry args={[.23,20,12]}/><meshStandardMaterial color="#648954" roughness={.9}/></mesh>{kind==='tulip'?<group position={[0,h,0]} rotation={[.1,0,.08]}>{Array.from({length:6},(_,j)=><mesh key={j} geometry={petal} rotation={[0,j*Math.PI/3,0]} castShadow><meshStandardMaterial color={color} roughness={.62} side={DoubleSide}/></mesh>)}{Array.from({length:3},(_,j)=><mesh key={j} geometry={petal} rotation={[0,j*Math.PI*2/3+.4,0]} scale={.8}><meshStandardMaterial color={color} roughness={.58} side={DoubleSide}/></mesh>)}</group>:<group position={[0,h,0]} rotation={[.3,0,.2]}>{Array.from({length:15},(_,j)=>{const t=j/15*Math.PI*2;return <mesh key={j} position={[Math.cos(t)*.12,.015,Math.sin(t)*.12]} rotation={[0,-t,0]} scale={[1,.14,.35]}><sphereGeometry args={[.12,18,10]}/><meshStandardMaterial color={color} roughness={.7}/></mesh>})}<mesh position={[0,.025,0]} scale={[1,.42,1]}><sphereGeometry args={[.065,24,16]}/><meshStandardMaterial color="#d7b34b" roughness={.9}/></mesh></group>}</group>})}</group>;
}
class SceneBoundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true};}render(){return this.state.failed?<div className="scene-fallback"><img src="/images/bouquet.jpg" alt="ورد"/><p>المعاينة ثلاثية الأبعاد غير متاحة على هذا الجهاز؛ صور المتاجر والاختيارات متاحة.</p></div>:this.props.children;}}
export default function BouquetScene({color='#dca5ac',interactive=false,kind='rose',container='vase'}:{color?:string;interactive?:boolean;kind?:FlowerKind;container?:ContainerKind}){
 const reduced=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 return <SceneBoundary><Canvas dpr={[1,1.5]} camera={{position:[3.7,2.4,4.7],fov:34}} shadows aria-label="تنسيق ورد ثلاثي الأبعاد، اسحب لتدويره"><ambientLight intensity={1.6}/><directionalLight position={[4,6,4]} intensity={3} color="#fff5e4" castShadow/><directionalLight position={[-3,3,-2]} intensity={1.5} color="#e0e7ff"/><Suspense fallback={null}><Arrangement color={color} kind={kind} container={container}/><ContactShadows position={[0,-1.42,0]} opacity={.25} scale={7} blur={2.5} far={3}/></Suspense><OrbitControls makeDefault enablePan={false} enableZoom={interactive} minDistance={3.8} maxDistance={8} autoRotate={!reduced&&!interactive} autoRotateSpeed={.5} minPolarAngle={.6} maxPolarAngle={1.65}/></Canvas></SceneBoundary>;
}
