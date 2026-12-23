import {useEffect,useRef} from 'react';import {progress} from '../camera/Rig'
// full-screen mask that scatters where the pointer moves, showing the portrait beneath
const load=(f,fallback)=>{const c=document.createElement('canvas');c.width=c.height=900;const g=c.getContext('2d');fallback(g);const i=new Image();i.onload=()=>{const k=Math.min(i.width,i.height);g.drawImage(i,(i.width-k)/2,(i.height-k)/2,k,k,0,0,900,900);c.ready?.()};i.src=import.meta.env.BASE_URL+f;return c}
function art(g){g.fillStyle='#0c0820';g.fillRect(0,0,900,900);const poly=(p,f,s)=>{g.beginPath();p.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));g.closePath();g.fillStyle=f;g.fill();g.strokeStyle=s;g.lineWidth=5;g.stroke()}
 poly([[450,70],[700,190],[740,480],[600,730],[450,840],[300,730],[160,480],[200,190]],'#1a1538','#7117ff')
 for(const s of[-1,1]){const X=x=>450+s*x;poly([[X(50),390],[X(230),320],[X(210),420],[X(90),460]],'#00e5ff','#fff');poly([[X(0),110],[X(200),215],[X(60),330]],'#261d52','#ff20c8');poly([[X(40),520],[X(230),500],[X(130),680]],'#130f2c','#00e5ff')}
 poly([[450,560],[520,660],[450,750],[380,660]],'#261d52','#ff20c8')}
export default function Finale(){const ref=useRef()
 useEffect(()=>{const c=ref.current,g=c.getContext('2d'),S=14;let cells=[],W,H,id,px=-999,py=-999
  const mask=load('mask.jpg',art),face=load('portrait.jpg',x=>{x.fillStyle='#24184d';x.fillRect(0,0,900,900);x.fillStyle='#fff';x.textAlign='center';x.font='bold 34px sans-serif';x.fillText('',450,430);x.fillText('NeonVerse',450,475)})
  const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight;const k=Math.max(W,H),ox=(W-k)/2,oy=(H-k)/2;cells=[];for(let y=0;y<H;y+=S)for(let x=0;x<W;x+=S)cells.push({x,y,sx:(x-ox)*900/k,sy:(y-oy)*900/k,s:S*900/k,dx:0,dy:0,r:Math.random()-.5})}
  const move=e=>{const t=e.touches?.[0]||e;px=t.clientX;py=t.clientY}
  const draw=()=>{id=requestAnimationFrame(draw);const p=progress.v*9,a=Math.min(1,Math.max(0,(p-10.1)/.3));c.style.opacity=a;if(!a)return
   const k=Math.max(W,H),b=Math.max(0,p-10.75)*4;g.clearRect(0,0,W,H);g.drawImage(face,(W-k)/2,(H-k)/2,k,k)
   for(const q of cells){const vx=q.x+q.dx-px,vy=q.y+q.dy-py,d=Math.hypot(vx,vy)||1,R=150;if(d<R){q.dx+=vx/d*(R-d)*.25;q.dy+=vy/d*(R-d)*.25}q.dx*=.95;q.dy*=.95
    const m=Math.hypot(q.dx,q.dy),al=Math.max(0,1-m/90-b*(1+q.r));if(!al)continue;g.globalAlpha=al;g.drawImage(mask,q.sx,q.sy,q.s,q.s,q.x+q.dx+b*q.r*400,q.y+q.dy-b*(q.r+.6)*300,S+1,S+1)}g.globalAlpha=1}
  size();draw();addEventListener('resize',size);addEventListener('pointermove',move);addEventListener('touchmove',move,{passive:true})
  return()=>{cancelAnimationFrame(id);removeEventListener('resize',size);removeEventListener('pointermove',move);removeEventListener('touchmove',move)}},[])
 return <canvas ref={ref} aria-label="Masked portrait. Move across it to reveal the face." style={{position:'fixed',inset:0,zIndex:1,pointerEvents:'none',opacity:0}}/>}
