import {useEffect,useState} from 'react';
import {Flower2} from 'lucide-react';
export default function ProductImage({src,alt,lazy=true}:{src:string;alt:string;lazy?:boolean}){const [failed,setFailed]=useState(false);useEffect(()=>setFailed(false),[src]);return failed?<span className="product-image-unavailable"><Flower2 size={35}/><span>الصورة غير متاحة الآن</span><small>شوف التنسيق في صفحة المتجر</small></span>:<img key={src} src={src} alt={alt} loading={lazy?'lazy':'eager'} onError={()=>setFailed(true)}/>;}
