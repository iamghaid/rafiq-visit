import { Suspense, useMemo, Component, useEffect } from 'react';
import type { ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center, OrbitControls, ContactShadows, useGLTF } from '@react-three/drei';
import { Mesh, MeshStandardMaterial, Color, Group, BufferGeometry, Material } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
function Flowers({color}:{color:string}){
 const {scene}=useGLTF('/models/rose-bouquet.glb');
 const model=useMemo(()=>{
  scene.updateMatrixWorld(true);
  const batches=new Map<string,{material:Material;geometries:BufferGeometry[]}>();
  scene.traverse(o=>{if(o instanceof Mesh&&!Array.isArray(o.material)){
   const source=o.material as MeshStandardMaterial;
   if(!batches.has(source.name)){
    const material=source.clone();
    if(source.name.toLowerCase().includes('rose red')){material.vertexColors=false;material.map=null;material.color=new Color(color);material.roughness=.62;}
    if(source.name.includes('glazing')){material.transparent=true;material.opacity=.28;material.depthWrite=false;}
    batches.set(source.name,{material,geometries:[]});
   }
   batches.get(source.name)!.geometries.push(o.geometry.clone().applyMatrix4(o.matrixWorld));
  }});
  const group=new Group();
  for(const batch of batches.values()){
   const geometry=mergeGeometries(batch.geometries,false);
   batch.geometries.forEach(g=>g.dispose());
   if(geometry){const mesh=new Mesh(geometry,batch.material);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);}
  }
  return group;
 },[scene,color]);
 useEffect(()=>()=>{model.traverse(o=>{if(o instanceof Mesh){o.geometry.dispose();(o.material as Material).dispose();}});},[model]);
 return <Center><primitive object={model} scale={5.1}/></Center>;
}
class SceneBoundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true};}render(){return this.state.failed?<div className="scene-fallback"><img src="/images/bouquet.jpg" alt="بوكيه ورد"/><p>العرض ثلاثي الأبعاد غير متاح على هذا الجهاز. بقية الأدوات جاهزة.</p></div>:this.props.children;}}
export default function BouquetScene({color='#dca5ac',interactive=false}:{color?:string;interactive?:boolean}){
 const reduced=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 return <SceneBoundary><Canvas dpr={[1,1.6]} camera={{position:[3.7,2.4,4.7],fov:34}} shadows aria-label="بوكيه ورد ثلاثي الأبعاد، اسحب لتدويره">
 <ambientLight intensity={1.6}/><directionalLight position={[4,6,4]} intensity={3} color="#fff5e4" castShadow/><directionalLight position={[-3,3,-2]} intensity={1.5} color="#e0e7ff"/>
 <Suspense fallback={null}><Flowers color={color}/><ContactShadows position={[0,-1.42,0]} opacity={.25} scale={7} blur={2.5} far={3}/></Suspense>
 <OrbitControls makeDefault enablePan={false} enableZoom={interactive} minDistance={3.8} maxDistance={8} autoRotate={!reduced&&!interactive} autoRotateSpeed={.5} minPolarAngle={.6} maxPolarAngle={1.65}/>
 </Canvas></SceneBoundary>;
}

