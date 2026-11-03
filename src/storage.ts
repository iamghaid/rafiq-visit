import { useState } from 'react';
export function useLocal<T>(key:string,initial:T){
 const [error,setError]=useState('');
 const [value,setValue]=useState<T>(()=>{try {const raw=localStorage.getItem(key);return raw?JSON.parse(raw) as T:initial;}catch{return initial;}});
 const save=(next:T)=>{try{localStorage.setItem(key,JSON.stringify(next));setValue(next);setError('');return true;}catch{setError('تعذّر الحفظ على الجهاز. تأكد أن التخزين متاح وحاول مجددًا.');return false;}};
 return [value,save,error] as const;
}
export async function copyText(text:string){
 if(navigator.clipboard?.writeText){try{await navigator.clipboard.writeText(text);return;}catch{/* use local fallback */}}
 const input=document.createElement('textarea');input.value=text;input.style.position='fixed';input.style.opacity='0';document.body.append(input);input.select();const ok=document.execCommand('copy');input.remove();if(!ok)throw Error('copy');
}
