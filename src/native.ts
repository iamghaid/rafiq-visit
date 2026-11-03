import {Capacitor} from '@capacitor/core';
export const isNative=Capacitor.isNativePlatform();
export async function saveCard(canvas:HTMLCanvasElement){
 if(isNative){
  const [{Filesystem,Directory},{Share}]=await Promise.all([import('@capacitor/filesystem'),import('@capacitor/share')]);
  const file=await Filesystem.writeFile({path:'rafiq-card.png',data:canvas.toDataURL('image/png').split(',')[1],directory:Directory.Cache});
  await Share.share({title:'بطاقة من رفيق الزيارة',files:[file.uri],dialogTitle:'احفظ البطاقة أو شاركها'});
  return 'بطاقتك جاهزة للحفظ أو المشاركة';
 }
 const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('image')),'image/png'));
 const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='rafiq-card.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);return 'البطاقة جاهزة في التنزيلات';
}
