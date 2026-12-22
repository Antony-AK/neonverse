import {useRef,useMemo} from 'react';import {useFrame} from '@react-three/fiber';import * as THREE from 'three';import {progress} from '../camera/Rig'
const ramp=(x,a,b)=>THREE.MathUtils.clamp((x-a)/(b-a),0,1)
function screenTex(){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.fillStyle='#021018';g.fillRect(0,0,256,128);g.strokeStyle=g.fillStyle='#00e5ff'
 for(let i=0;i<9;i++)g.fillRect(8,10+i*13,20+((i*53)%140),5)
 g.beginPath();for(let x=0;x<256;x++)g.lineTo(x,64+Math.sin(x*.08)*20*Math.sin(x*.01));g.stroke();g.strokeRect(150,10,96,40);g.font='11px monospace';g.fillText('NAV // NEONVERSE',150,80);g.fillText('ENG 1 2 3 4  OK',150,100);return new THREE.CanvasTexture(c)}
const B=(s,p,m,r=[0,0,0],k)=><mesh key={k} position={p} rotation={r} material={m}><boxGeometry args={s}/></mesh>
export default function Cockpit({still}){const root=useRef()
 const m=useMemo(()=>{const b=o=>new THREE.MeshBasicMaterial({toneMapped:false,...o});return{dark:b({side:THREE.BackSide}),hid:new THREE.MeshBasicMaterial({visible:false}),seat:b({}),panel:b({}),cy:b({}),am:b({}),scr:b({map:screenTex()}),shut:b({color:'#07050f',transparent:true})}},[])
 const hex=[[-1.9,.4],[-1.2,1.6],[1.2,1.6],[1.9,.4],[1.2,-.8],[-1.2,-.8]].map(p=>new THREE.Vector2(...p))
 const wall=useMemo(()=>{const s=new THREE.Shape([[-5,-1.8],[5,-1.8],[5,2.6],[-5,2.6]].map(p=>new THREE.Vector2(...p)));s.holes.push(new THREE.Path(hex));return new THREE.ShapeGeometry(s)},[])
 const wall2=useMemo(()=>new THREE.ShapeGeometry(new THREE.Shape(hex)),[])
 useFrame(({camera,clock})=>{const p=progress.v*9,on=p>4.98&&p<7.95;root.current.visible=on;if(!on)return
  root.current.position.copy(camera.position);root.current.quaternion.copy(camera.quaternion)
  const pw=ramp(p,5.15,5.7),x=pw*(pw<1&&!still?1-Math.random()*.5*(1-pw):1),q=Math.max(.14,x)  // faint emergency light, then stutter on
  const z=!still&&p>6.1&&p<6.7&&Math.random()>.75?.25:1  // gravitational power instability
  m.cy.color.setRGB(0,1.5*q*z,2.2*q*z);m.am.color.setRGB(2*Math.max(.45,q),.9*Math.max(.45,q),.2*q);m.scr.color.setScalar(1.2*q)
  m.dark.color.setRGB(.004*q,.006*q,.012*q);m.seat.color.setRGB(.015*q,.025*q,.05*q);m.panel.color.setRGB(.01*q,.02*q,.04*q)
  m.shut.opacity=1-ramp(p,5.85,6.25)})
 return <group ref={root} visible={false}>
  <mesh position={[0,.4,-1]} material={[m.dark,m.dark,m.dark,m.dark,m.dark,m.hid]}><boxGeometry args={[10,4.4,6]}/></mesh>
  <mesh geometry={wall} position-z={-3.99} material={m.panel}/>
  <mesh position={[0,0,-3.995]} material={m.shut} geometry={wall2}/>
  {B([7,.9,1.2],[0,-1.3,-3.3],m.panel,[-.2,0,0])}
  {[-2.2,0,2.2].map(x=><mesh key={x} position={[x,-.78,-3.3]} rotation-x={-.6} material={m.scr}><planeGeometry args={[1.7,.85]}/></mesh>)}
  {[-1,1].map(s=><group key={s}>{B([.9,.5,1],[s*2.1,-1.5,-1.5],m.seat)}{B([.9,1.7,.25],[s*2.1,-.6,-1.05],m.seat,[.15,0,0])}{B([.06,.06,1],[s*2.1,-1.2,-1.5],m.cy)}</group>)}
  {[-1.6,1.6].map(x=>B([.1,.05,5],[x,2.55,-1],m.cy,[0,0,0],x))}{[-1,1].map(s=>B([.05,.12,4],[s*4.95,.8,-1],m.am,[0,0,0],s))}
  {hex.map((v,i)=>{const w=hex[(i+1)%6],d=w.clone().sub(v);return <mesh key={i} position={[(v.x+w.x)/2,(v.y+w.y)/2,-3.95]} rotation-z={Math.atan2(d.y,d.x)} material={m.cy}><boxGeometry args={[d.length(),.06,.06]}/></mesh>})}
 </group>}
