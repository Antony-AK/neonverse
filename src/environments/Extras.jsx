import {useMemo,useRef} from 'react';import {useFrame} from '@react-three/fiber';import {Line} from '@react-three/drei';import * as THREE from 'three';import {progress} from '../camera/Rig';import {projects} from '../data/content'
const ramp=(x,a,b)=>THREE.MathUtils.smoothstep(x,a,b),n=k=>[...Array(k).keys()]
const Box=({s,c='#2a1f55',glow,...p})=><mesh {...p}><boxGeometry args={s}/>{glow?<meshBasicMaterial color={c} toneMapped={false}/>:<meshStandardMaterial color={c} metalness={.8} roughness={.3}/>}</mesh>
const Cyl=({a,c='#3a3470',glow,...p})=><mesh {...p}><cylinderGeometry args={a}/>{glow?<meshBasicMaterial color={c} toneMapped={false} side={2}/>:<meshStandardMaterial color={c} metalness={.85} roughness={.3} side={2}/>}</mesh>
// each part flies into place in order: foundation, columns, slabs, glass, lights, antenna
function Tower(){const r=useRef(),parts=useMemo(()=>{const a=[{s:[18,3,18],p:[0,1.5,0],from:[0,-8,0],t:0}]
  for(let i=0;i<12;i++){const y=3+i*6,t=.06+i*.06
   for(const x of[-6,6])for(const z of[-6,6])a.push({s:[.8,6,.8],p:[x,y+3,z],from:[0,-10,0],t})
   a.push({s:[14,.6,14],p:[0,y+6,0],from:[0,18,0],t:t+.04})
   for(const d of[-1,1])a.push({s:[13,5,.2],p:[0,y+3,d*6.8],from:[0,0,d*14],t:t+.12,c:'#3b4fa8'},{s:[.2,5,13],p:[d*6.8,y+3,0],from:[d*14,0,0],t:t+.12,c:'#3b4fa8'})
   a.push({s:[14.4,.25,14.4],p:[0,y+5.6,0],from:[0,0,0],t:t+.18,c:i%2?'#00e5ff':'#ff20c8',glow:true})}
  a.push({s:[.5,18,.5],p:[0,84,0],from:[0,24,0],t:.94,c:'#ff42b9',glow:true});return a},[])
 useFrame(()=>{const k=ramp(progress.v*9,0,1.15)*1.1+.04;r.current.children.forEach((m,i)=>{const d=parts[i],e=ramp(k,d.t,d.t+.08);m.visible=e>0;m.position.set(...d.p.map((v,j)=>v+d.from[j]*(1-e)))})})
 return <group position={[18,-30,-175]}><group ref={r}>{parts.map((d,i)=><Box key={i} s={d.s} c={d.c} glow={d.glow}/>)}</group></group>}
// spacecraft: arrives, lands, opens its rear hatch; the camera flies in through the open stern
function Ship(){const g=useRef(),hatch=useRef(),legs=useRef(),ramp_=useRef()
 useFrame(()=>{const p=progress.v*9,a=ramp(p,3.3,4.3),o=ramp(p,4.3,4.75);g.current.visible=p>3.2&&p<4.98
  g.current.position.set((1-a)*45,32+(1-a)*60,-912-(1-a)*120);g.current.rotation.z=(1-a)*.3
  hatch.current.rotation.x=o*1.9;legs.current.scale.y=ramp(p,3.9,4.25)+.01;ramp_.current.scale.z=o+.01})
 return <group ref={g}><pointLight position={[10,16,34]} intensity={2500} distance={110} color="#cfd8ff"/>
  <Cyl a={[7,8,30,10,1,true]} rotation-x={Math.PI/2}/><mesh rotation-x={-Math.PI/2} position-z={-23}><coneGeometry args={[7,16,10]}/><meshStandardMaterial color="#4a4488" metalness={.9} roughness={.25}/></mesh>
  <mesh position={[0,5,-13]} scale={[1,.6,1.8]}><sphereGeometry args={[4,20,12]}/><meshStandardMaterial color="#00e5ff" metalness={1} roughness={.1}/></mesh>
  {[-10,-2,6,14].map(z=><mesh key={z} position-z={z}><torusGeometry args={[7.7,.25,6,10]}/><meshStandardMaterial color="#8a86b8" metalness={.9} roughness={.3}/></mesh>)}
  {[-1,1].map(s=><group key={s}><Box s={[14,.8,10]} position={[s*13,-2,5]} rotation-y={s*.35}/><Cyl a={[2.4,3,14,16]} position={[s*13,-2,9]} rotation-x={Math.PI/2}/><mesh position={[s*13,-2,16.2]}><circleGeometry args={[2.3,20]}/><meshBasicMaterial color={[0,2,3]} toneMapped={false}/></mesh><Box s={[.6,.6,.6]} c={s>0?'#0f8':'#f24'} glow position={[s*19.5,-1.4,7]}/><Box s={[.2,.2,28]} c="#ff20c8" glow position={[s*7.6,0,0]}/></group>)}
  <group position={[0,-6,15]}><group ref={hatch}><Box s={[9,12,.5]} c="#5a5496" position={[0,6,0]}/><Box s={[7,.3,.6]} c="#ff20c8" glow position={[0,11,0]}/></group></group>
  <group ref={ramp_} position={[0,-6.3,15]}><Box s={[8,.3,12]} position={[0,-1.5,6]} rotation-x={.24}/></group>
  <group ref={legs} position={[0,-6,0]}>{[[-6,-8],[6,-8],[-6,9],[6,9]].map(([x,z])=><group key={x+'/'+z}><Box s={[.7,6,.7]} position={[x,-3,z]}/><Box s={[2.5,.4,2.5]} position={[x,-6,z]}/></group>)}</group>
 </group>}
const Rooftop=()=><group position={[-8,25,-180]}>{[[-10,-9,14],[10,-9,9],[-10,9,7]].map(([x,z,h])=><group key={x+'/'+z} position={[x,0,z]}><Box s={[.3,h,.3]} position={[0,h/2,0]}/><Box s={[.7,.7,.7]} c="#f24" glow position={[0,h,0]}/></group>)}
 <mesh position={[9,4,8]} rotation-x={-1}><sphereGeometry args={[3,20,10,0,Math.PI*2,0,1.1]}/><meshStandardMaterial color="#aaa6d8" metalness={.8} side={2}/></mesh>{n(3).map(i=><Box key={i} s={[3,1.6,2]} position={[-4+i*4,.8,-10]}/>)}</group>
const Core=()=><group position={[0,25,-640]}><Cyl a={[1.2,1.2,70,16]} c="#7117ff" glow/>{[-20,-10,10,20].map(y=><mesh key={y} position-y={y} rotation-x={Math.PI/2}><torusGeometry args={[11,.5,8,48]}/><meshStandardMaterial color="#8a86b8" metalness={.9} roughness={.25}/></mesh>)}{n(8).map(i=><Box key={i} s={[.7,44,.7]} position={[Math.cos(i*.785)*11,0,Math.sin(i*.785)*11]}/>)}</group>
function Far(){const g=useRef(),mask=useRef()
 const face=useMemo(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#1b1040';x.fillRect(0,0,512,512);x.fillStyle='#fff';x.textAlign='center';x.font='bold 34px sans-serif';x.fillText('PORTRAIT PLACEHOLDER',256,240);x.font='24px sans-serif';x.fillText('add public/portrait.jpg',256,290)
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const i=new Image();i.onload=()=>{const k=Math.min(i.width,i.height);x.drawImage(i,(i.width-k)/2,(i.height-k)/2,k,k,0,0,512,512);t.needsUpdate=true};i.src=import.meta.env.BASE_URL+'portrait.jpg';return t},[])
 const tiles=useMemo(()=>n(36).map(i=>({x:(i%6-2.5)*3,y:(Math.floor(i/6)-2.5)*3,d:((i*17)%36)/36})),[])
 useFrame(()=>{const p=progress.v*9;g.current.visible=p>7;const o=ramp(p,10.15,10.95)*1.8;mask.current.children.forEach((m,i)=>{const t=tiles[i],e=THREE.MathUtils.clamp(o-t.d*.8,0,1);m.visible=e<1;m.position.set(t.x*(1+e*3),t.y*(1+e*3)+e*e*6,e*8);m.rotation.set(e*3,e*4,0);m.scale.setScalar(1-e)})})
 return <group ref={g} visible={false}>
  {projects.map((p,i)=><Line key={p.id} points={[p.pos,projects[(i+1)%projects.length].pos]} color="#7117ff" lineWidth={2}/>)}
  <group position={[0,320,-4150]}>{[40,52].map(r=><mesh key={r}><torusGeometry args={[r,2,10,64]}/><meshStandardMaterial color="#8a86b8" metalness={.9} roughness={.3}/></mesh>)}{n(8).map(i=><group key={i} rotation-z={i*.785}><Box s={[2,14,2]} position={[0,46,0]}/><Box s={[6,3,3]} c="#00e5ff" glow position={[0,56,0]}/></group>)}</group>
  <group position={[0,320,-4300]}><mesh><planeGeometry args={[18,18]}/><meshBasicMaterial map={face} toneMapped={false}/></mesh><group ref={mask} position-z={.5}>{tiles.map((t,i)=><group key={i}><Box s={[2.9,2.9,.4]} c="#141022" glow/><Box s={[2.9,.12,.45]} c={i%3?'#7117ff':'#00e5ff'} glow position={[0,-1.4,0]}/></group>)}</group></group>
 </group>}
export default function Extras(){return <><Tower/><Rooftop/><Core/><Ship/><Far/></>}
