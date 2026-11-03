import {Suspense,useMemo,useEffect,Component} from 'react';
import type {ReactNode} from 'react';
import {Canvas} from '@react-three/fiber';
import {Center,OrbitControls,ContactShadows} from '@react-three/drei';
import {DoubleSide,Vector3,Matrix4,Quaternion,Euler,SphereGeometry} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {ParametricGeometry} from 'three/examples/jsm/geometries/ParametricGeometry.js';
export type FlowerKind='rose'|'spray-rose'|'lily'|'chrysanthemum'|'babys-breath'|'tulip'|'daisy';
export type ContainerKind='vase'|'bouquet'|'box'|'basket';
export const studioFlowers:[FlowerKind,string][]=[['rose','جوري'],['spray-rose','بيبي روز'],['lily','كازابلانكا'],['chrysanthemum','كريز'],['babys-breath','جيبسوفيلا'],['tulip','توليب'],['daisy','ديزي']];
function Bloom({kind,color}:{kind:FlowerKind;color:string}){
 const geometry=useMemo(()=>{
 const pieces:import('three').BufferGeometry[]=[];
 const add=(geo:import('three').BufferGeometry,x:number,y:number,z:number,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{geo.applyMatrix4(new Matrix4().compose(new Vector3(x,y,z),new Quaternion().setFromEuler(new Euler(rx,ry,rz)),new Vector3(sx,sy,sz)));pieces.push(geo);};
 if(kind==='babys-breath'){for(let i=0;i<9;i++){const a=i*2.4;add(new SphereGeometry(.032,10,8),Math.cos(a)*.09,(i%3)*.035,Math.sin(a)*.09);}}
 else if(kind==='chrysanthemum'||kind==='daisy'){for(let ring=0;ring<(kind==='daisy'?2:4);ring++)for(let j=0;j<(kind==='daisy'?14:19);j++){const t=j/(kind==='daisy'?14:19)*Math.PI*2+ring*.17,r=.07+ring*.045;add(new SphereGeometry(.13-ring*.01,12,8),Math.cos(t)*r,.08-ring*.025,Math.sin(t)*r,0,-t,ring*.06,1,.2,.24);}}
 else {const petal=new ParametricGeometry((u,v,target)=>{const a=(u-.5)*(kind==='lily'?1:1.65),r=kind==='lily'?.025+.29*v:.025+.16*Math.sin(v*Math.PI*.8);target.set(Math.sin(a)*r,kind==='lily'?.24*Math.sin(v*Math.PI*.7):.28*v,Math.cos(a)*r);},12,12);const rings=kind==='lily'?1:kind==='tulip'?2:4;for(let ring=0;ring<rings;ring++)for(let j=0;j<(kind==='lily'?6:7);j++){const scale=1-ring*.19;add(petal.clone(),0,ring*.02,0,-(kind==='lily'?.15:.38-ring*.16),j*Math.PI*2/(kind==='lily'?6:7)+ring*.47,0,scale,scale,scale);}petal.dispose();}
 const merged=mergeGeometries(pieces,false)!;pieces.forEach(g=>g.dispose());return merged;
 },[kind]);
 useEffect(()=>()=>geometry.dispose(),[geometry]);
 return <group><mesh geometry={geometry} castShadow><meshStandardMaterial color={kind==='lily'||kind==='babys-breath'?'#fff8e7':color} roughness={.68} side={DoubleSide}/></mesh>{(kind==='chrysanthemum'||kind==='daisy')&&<mesh position={[0,.085,0]} scale={[1,.4,1]}><sphereGeometry args={[.055,16,10]}/><meshStandardMaterial color="#c8a548"/></mesh>}{kind==='lily'&&[0,1,2].map(i=><mesh key={i} position={[(i-1)*.04,.15,.05]} rotation={[.35,0,(i-1)*.3]}><capsuleGeometry args={[.008,.16,4,6]}/><meshStandardMaterial color="#b08e45"/></mesh>)}</group>;
}
function Arrangement({kind,color,container}:{kind:FlowerKind;color:string;container:ContainerKind}){
 const count=kind==='babys-breath'?33:kind==='lily'?9:17;
 return <Center><group>
 {Array.from({length:count},(_,i)=>{const a=i*2.39996,r=.48*Math.sqrt(i/count),x=Math.cos(a)*r,z=Math.sin(a)*r,h=1.18+.1*(1-r/.5)+(i%3)*.025;return <group key={i} position={[x,0,z]} rotation={[0,a,0]}><mesh position={[0,(h+1.14)/2,0]}><cylinderGeometry args={[.009,.012,h-1.14,8]}/><meshStandardMaterial color="#557449"/></mesh><group position={[0,h,z*.07]} rotation={[z*.18,0,-x*.18]}>{kind==='spray-rose'?<>{[-1,0,1].map(j=><group key={j} position={[j*.1,Math.abs(j)*-.08,j*.055]} scale={.6}><Bloom kind="rose" color={color}/></group>)}</>:<Bloom kind={kind} color={color}/>}</group></group>;})}
 {Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2;return <mesh key={i} position={[Math.cos(a)*.34,1.1+(i%2)*.025,Math.sin(a)*.34]} rotation={[.3,a,Math.cos(a)*.5]} scale={[.32,.09,1]}><sphereGeometry args={[.23,12,8]}/><meshStandardMaterial color={i%2?'#66825b':'#7e946a'} roughness={.9}/></mesh>;})}
 {container==='vase'&&<group><mesh position={[0,.53,0]}><cylinderGeometry args={[.48,.37,1.06,48]}/><meshStandardMaterial color="#e9e4d9" roughness={.5}/></mesh><mesh position={[0,1.06,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.46,.025,8,48]}/><meshStandardMaterial color="#d3c9b5"/></mesh></group>}
 {container==='bouquet'&&<group><mesh position={[0,.63,0]} rotation={[0,0,Math.PI]}><coneGeometry args={[.64,1.26,48,1,true]}/><meshStandardMaterial color="#dfc9b8" roughness={.95} side={DoubleSide}/></mesh><mesh position={[0,.37,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.20,.035,8,40]}/><meshStandardMaterial color={color}/></mesh></group>}
 {container==='box'&&<group><mesh position={[0,.53,0]}><cylinderGeometry args={[.58,.56,1.06,48]}/><meshStandardMaterial color="#e2c8ce" roughness={.8}/></mesh><mesh position={[0,.91,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.58,.025,8,48]}/><meshStandardMaterial color="#b89b6b"/></mesh></group>}
 {container==='basket'&&<group><mesh position={[0,.5,0]}><cylinderGeometry args={[.63,.45,1,48]}/><meshStandardMaterial color="#b38e60" roughness={1}/></mesh>{Array.from({length:9},(_,i)=><mesh key={i} position={[0,.08+i*.11,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.466+i*.02,.018,6,48]}/><meshStandardMaterial color="#967047"/></mesh>)}<mesh position={[0,.95,-.07]}><torusGeometry args={[.62,.032,8,48,Math.PI]}/><meshStandardMaterial color="#987148"/></mesh></group>}
 </group></Center>;
}
class SceneBoundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true};}render(){return this.state.failed?<div className="scene-fallback"><img src="/images/bouquet.jpg" alt="ورد"/><p>تقدر تكمل بصور المنتجات؛ المعاينة غير متاحة على هذا الجهاز.</p></div>:this.props.children;}}
export default function BouquetScene({color='#dca5ac',interactive=false,kind='rose',container='vase'}:{color?:string;interactive?:boolean;kind?:FlowerKind;container?:ContainerKind}){
 const reduced=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 return <SceneBoundary><Canvas dpr={[1,1.5]} camera={{position:[3.2,2.5,4.2],fov:33}} shadows aria-label="تنسيق ورد ثلاثي الأبعاد، اسحب لتدويره"><ambientLight intensity={1.8}/><directionalLight position={[4,6,4]} intensity={2.5} color="#fff5e4" castShadow/><directionalLight position={[-3,3,-2]} intensity={1} color="#e0e7ff"/><Suspense fallback={null}><Arrangement kind={kind} color={color} container={container}/><ContactShadows position={[0,-.93,0]} opacity={.23} scale={6} blur={2.7} far={3}/></Suspense><OrbitControls makeDefault enablePan={false} enableZoom={interactive} minDistance={3} maxDistance={8} autoRotate={!reduced&&!interactive} autoRotateSpeed={.5} minPolarAngle={.6} maxPolarAngle={1.5}/></Canvas></SceneBoundary>;
}
