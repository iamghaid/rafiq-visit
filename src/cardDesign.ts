export const cardDesigns=[
 {id:'botanical',name:'حديقة هادئة',bg:'#edf0e4',ink:'#294d3b',accent:'#8ca47b',motif:'leaf'},
 {id:'rose',name:'رسالة ورد',bg:'#f5e6e9',ink:'#713d4d',accent:'#c8899c',motif:'flower'},
 {id:'arch',name:'قوس المحبة',bg:'#f3eada',ink:'#775838',accent:'#c9a575',motif:'arch'},
 {id:'baby',name:'أهلًا بالصغير',bg:'#e8edf3',ink:'#36546c',accent:'#90aabd',motif:'cloud'},
 {id:'stars',name:'فرحة ونجوم',bg:'#f5efd9',ink:'#6a571f',accent:'#c7a758',motif:'stars'},
 {id:'lilac',name:'ليلكي ناعم',bg:'#eee7f4',ink:'#5b426e',accent:'#b59ac9',motif:'flower'},
 {id:'classic',name:'حروف أنيقة',bg:'#faf6ee',ink:'#414a3c',accent:'#a39c7b',motif:'frame'},
 {id:'night',name:'امتنان عميق',bg:'#234c42',ink:'#fff4df',accent:'#c4d0a6',motif:'leaf'}
];
function flower(ctx:CanvasRenderingContext2D,x:number,y:number,r:number,color:string){ctx.fillStyle=color;for(let i=0;i<6;i++){const a=i*Math.PI/3;ctx.beginPath();ctx.ellipse(x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,r*.48,r*.28,a,0,Math.PI*2);ctx.fill();}ctx.fillStyle='#d2ad61';ctx.beginPath();ctx.arc(x,y,r*.2,0,Math.PI*2);ctx.fill();}
export type CardOptions={language:'ar'|'en';format:'portrait'|'square'|'landscape';font:'modern'|'classic'|'simple';size:number;spacing:number;decoration:'none'|'lines'|'corners'|'leaf'|'flower'|'stars'};
export const defaultCardOptions:CardOptions={language:'ar',format:'portrait',font:'modern',size:48,spacing:1.65,decoration:'lines'};
export const cardFormats=[{id:'portrait',name:'طولية · 4:5',width:1080,height:1350},{id:'square',name:'مربعة · 1:1',width:1080,height:1080},{id:'landscape',name:'كرت إهداء · 3:2',width:1080,height:720}] as const;
export const cardFonts=[{id:'modern',name:'حديث · ثمانية',family:'Thmanyah, Arial, sans-serif'},{id:'classic',name:'كلاسيكي',family:'Georgia, "Times New Roman", serif'},{id:'simple',name:'بسيط وواضح',family:'Tahoma, Arial, sans-serif'}] as const;
export async function renderCard(to:string,from:string,text:string,design:number,options:CardOptions=defaultCardOptions){
 await document.fonts.ready;
 const d=cardDesigns[design%cardDesigns.length],format=cardFormats.find(f=>f.id===options.format)!,family=cardFonts.find(f=>f.id===options.font)!.family,canvas=document.createElement('canvas');canvas.width=format.width;canvas.height=format.height;
 const c=canvas.getContext('2d')!,h=canvas.height,small=h/1350;
 c.fillStyle=d.bg;c.fillRect(0,0,1080,h);c.strokeStyle=d.accent;c.lineWidth=2;
 if(options.decoration==='lines'){c.strokeRect(48,48,984,h-96);c.lineWidth=1;c.strokeRect(64,64,952,h-128);}
 if(options.decoration==='corners'){for(const x of [48,1032])for(const y of [48,h-48]){const sx=x<540?1:-1,sy=y<h/2?1:-1;c.beginPath();c.moveTo(x,y+95*sy);c.lineTo(x,y);c.lineTo(x+95*sx,y);c.stroke();}}
 if(options.decoration==='flower'){flower(c,125,130*small,70*small,d.accent);flower(c,940,h-130*small,80*small,d.accent);}
 if(options.decoration==='leaf'){for(const [x,y,flip] of [[115,190*small,1],[965,h-190*small,-1]]){c.save();c.translate(x,y);c.scale(flip*small,flip*small);c.strokeStyle=d.accent;c.beginPath();c.moveTo(0,-120);c.quadraticCurveTo(50,0,0,120);c.stroke();for(let i=0;i<6;i++){c.fillStyle=d.accent;c.beginPath();c.ellipse((i%2?1:-1)*25,-90+i*35,32,12,i%2?-.6:.6,0,7);c.fill();}c.restore();}}
 if(options.decoration==='stars'){for(let i=0;i<12;i++){const x=110+(i*173)%850,y=i<6?95+(i%2)*40:h-95-(i%2)*40;c.save();c.translate(x,y);c.fillStyle=d.accent;c.beginPath();for(let j=0;j<10;j++){const a=j*Math.PI/5-Math.PI/2,r=j%2?6:16;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();c.fill();c.restore();}}
 const en=options.language==='en';c.fillStyle=d.ink;c.textAlign='center';c.direction=en?'ltr':'rtl';c.font=`${Math.max(24,32*small)}px ${family}`;c.fillText(to?`${en?'To':'إلى'} ${to}`:en?'To someone special':'إلى شخص غالي',540,h*.24,790);
 let lines:string[]=[];let size=options.size*(options.format==='landscape'?.8:1);
 const wrap=(fontSize:number)=>{c.font=`500 ${fontSize}px ${family}`;const rows:string[]=[];for(const paragraph of text.split('\n')){if(!paragraph.trim()){rows.push('');continue;}let row='';for(const word of paragraph.trim().split(/\s+/)){const next=row?row+' '+word:word;if(c.measureText(next).width>770&&row){rows.push(row);row=word;}else row=next;}if(row)rows.push(row);}return rows;};
 for(;size>=22;size-=2){lines=wrap(size);if(lines.length*size*options.spacing<=h*.43)break;}
 c.font=`500 ${size}px ${family}`;const lineHeight=size*options.spacing,start=h*.5-((lines.length-1)*lineHeight)/2;lines.forEach((line,i)=>c.fillText(line,540,start+i*lineHeight,780));
 c.font=`${Math.max(23,30*small)}px ${family}`;c.fillText(from?`${en?'With love,':'بمحبة،'} ${from}`:en?'With warm wishes':'بكل المحبة',540,h*.8,780);c.font=`${Math.max(18,23*small)}px ${family}`;c.fillText(en?'Rafiq Visit · Your presence matters':'رفيق الزيارة · وجودك يفرق',540,h*.93);return canvas;
}
