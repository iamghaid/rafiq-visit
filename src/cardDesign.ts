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
export async function renderCard(to:string,from:string,text:string,design:number){
 await document.fonts.ready;const d=cardDesigns[design%cardDesigns.length],canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;const c=canvas.getContext('2d')!;
 c.fillStyle=d.bg;c.fillRect(0,0,1080,1350);c.strokeStyle=d.accent;c.lineWidth=2;c.strokeRect(48,48,984,1254);
 if(d.motif==='flower'){flower(c,130,160,90,d.accent);flower(c,930,1150,100,d.accent);flower(c,980,1250,55,d.accent);}
 if(d.motif==='leaf'){for(const [x,y,flip] of [[120,230,1],[960,1110,-1]]){c.save();c.translate(x,y);c.scale(flip,flip);c.strokeStyle=d.accent;c.beginPath();c.moveTo(0,-150);c.quadraticCurveTo(60,0,0,150);c.stroke();for(let i=0;i<6;i++){c.fillStyle=d.accent;c.beginPath();c.ellipse((i%2?1:-1)*25,-110+i*43,36,13,i%2?-.6:.6,0,7);c.fill();}c.restore();}}
 if(d.motif==='arch'){c.strokeStyle=d.accent;c.lineWidth=8;c.beginPath();c.moveTo(130,1190);c.lineTo(130,440);c.bezierCurveTo(130,60,950,60,950,440);c.lineTo(950,1190);c.stroke();}
 if(d.motif==='cloud'){c.fillStyle='#ffffffaa';for(const [x,y] of [[190,200],[850,1120]]){for(let j=0;j<3;j++){c.beginPath();c.arc(x+j*55,y-(j===1?25:0),55,0,7);c.fill();}}c.strokeStyle=d.accent;c.lineWidth=5;c.beginPath();c.arc(850,190,60,.3,5);c.stroke();}
 if(d.motif==='stars'){for(let i=0;i<16;i++){const x=100+(i*173)%880,y=i<8?110+(i%3)*52:1100+(i%3)*48;c.save();c.translate(x,y);c.fillStyle=d.accent;c.beginPath();for(let j=0;j<10;j++){const a=j*Math.PI/5-Math.PI/2,r=j%2?8:20;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();c.fill();c.restore();}}
 if(d.motif==='frame'){c.lineWidth=1;c.strokeRect(75,75,930,1200);for(const x of [110,970])for(const y of [110,1240]){c.fillStyle=d.accent;c.beginPath();c.arc(x,y,5,0,7);c.fill();}}
 c.fillStyle=d.ink;c.textAlign='center';c.direction='rtl';c.font='32px Thmanyah';c.fillText(to?`إلى ${to}`:'إلى شخص غالي',540,335,790);
 let lines:string[]=[];let size=51;
 for(;size>=27;size-=2){c.font=`500 ${size}px Thmanyah`;lines=[];let row='';for(const word of text.split(/\s+/)){const next=row?row+' '+word:word;if(c.measureText(next).width>750&&row){lines.push(row);row=word;}else row=next;}if(row)lines.push(row);if(lines.length*size*1.75<=510)break;}
 const lineHeight=size*1.75,start=665-((lines.length-1)*lineHeight)/2;lines.forEach((line,i)=>c.fillText(line,540,start+i*lineHeight,770));
 c.font='30px Thmanyah';c.fillText(from?`بمحبة، ${from}`:'بكل المحبة',540,1040,780);c.font='23px Thmanyah';c.fillText('رفيق الزيارة · وجودك يفرق',540,1230);return canvas;
}
