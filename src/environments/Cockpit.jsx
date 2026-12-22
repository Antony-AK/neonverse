import {useMemo,useRef} from 'react';import {useFrame} from '@react-three/fiber';import {RoundedBox} from '@react-three/drei';import * as THREE from 'three';import {progress} from '../camera/Rig'
const ramp=(x,a,b)=>THREE.MathUtils.clamp((x-a)/(b-a),0,1),n=k=>[...Array(k).keys()]
const R=({s,m,r=.08,...p})=><RoundedBox args={s} radius={Math.min(r,Math.min(...s)/2.1)} material={m} {...p}/>
const Tube=({a,m,t=.07})=>{const g=useMemo(()=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(a.map(v=>new THREE.Vector3(...v)),false,'catmullrom',.1),48,t,10),[]);return <mesh geometry={g} material={m}/>}
const HEX=[[-2.3,.3],[-1.4,1.7],[1.4,1.7],[2.3,.3],[1.5,-.75],[-1.5,-.75],[-2.3,.3]]
export default function Cockpit({still}){const outer=useRef(),root=useRef(),holo=useRef(),doors=useRef([]),lights=useRef([]),sway=useRef([0,0])
 const m=useMemo(()=>{const s=(color,metalness=.7,roughness=.35,o)=>new THREE.MeshStandardMaterial({color,metalness,roughness,...o}),b=c=>new THREE.MeshBasicMaterial({color:c,toneMapped:false});return{hull:s('#3b3f63'),dark:s('#171a2e',.6,.5),seat:s('#2b1d4d',.2,.8),chrome:s('#c4c8ee',1,.2),shell:s('#23263f',.5,.6,{side:THREE.BackSide}),hid:new THREE.MeshBasicMaterial({visible:false}),door:s('#2a2d4a'),cy:b('#000'),mg:b('#000'),am:b('#000'),wire:new THREE.MeshBasicMaterial({color:'#00e5ff',wireframe:true,transparent:true,toneMapped:false})}},[])
 const wall=useMemo(()=>{const v=a=>a.map(p=>new THREE.Vector2(...p)),s=new THREE.Shape(v([[-6,-2.6],[6,-2.6],[6,3],[-6,3]]));s.holes.push(new THREE.Path(v(HEX.slice(0,6))));return new THREE.ExtrudeGeometry(s,{depth:.3,bevelSize:.08,bevelThickness:.08})},[])
 useFrame(({camera,clock,pointer},dt)=>{const p=progress.v*9,on=p>4.98&&p<7.95&&!(p>6.35&&p<6.65),t=clock.elapsedTime;root.current.visible=on
  outer.current.position.copy(camera.position);outer.current.quaternion.copy(camera.quaternion)
  const x=ramp(p,5.1,5.7),flick=!still&&((x>0&&x<1)||(p>6.1&&p<6.35))&&Math.random()>.7?.25:1,q=Math.max(.12,x)*flick
  lights.current.forEach((l,i)=>l.intensity=on?[14,9,9][i]*(i?q:q+.15):0);if(!on)return
  // look around with the mouse so the cabin reads as a real space
  const w=sway.current;w[0]=THREE.MathUtils.damp(w[0],still?0:pointer.x,3,dt);w[1]=THREE.MathUtils.damp(w[1],still?0:pointer.y,3,dt)
  root.current.rotation.set(-w[1]*.07,w[0]*.12,0)
  m.cy.color.setRGB(0,1.4*q,2*q);m.mg.color.setRGB(2*q,.15*q,1.3*q);m.am.color.setRGB(Math.max(.5,q)*2,q*.8,.1)
  const o=ramp(p,5.6,6.1);doors.current.forEach((d,i)=>d.position.x=(i?1:-1)*(1.2+o*2.8));holo.current.rotation.y=t*.6})
 return <group ref={outer}>
  <pointLight ref={e=>lights.current[0]=e} position={[0,2,-1.5]} color="#cfd4ff" distance={11}/><pointLight ref={e=>lights.current[1]=e} position={[-2.5,-.2,-2.8]} color="#00e5ff" distance={8}/><pointLight ref={e=>lights.current[2]=e} position={[2.5,-.2,-2.8]} color="#ff20c8" distance={8}/>
  <group ref={root} visible={false}>
   <mesh position={[0,.3,-.4]} material={[m.shell,m.shell,m.shell,m.shell,m.shell,m.hid]}><boxGeometry args={[11,5.4,7.6]}/></mesh>
   <mesh geometry={wall} position-z={-4.4} material={m.hull}/>
   <Tube a={HEX.map(([x,y])=>[x,y,-4])} m={m.chrome} t={.1}/><Tube a={HEX.map(([x,y])=>[x*.96,y*.94+.02,-3.95])} m={m.cy} t={.025}/>
   {[0,1].map(i=><mesh key={i} ref={e=>doors.current[i]=e} position-z={-4.55} material={m.door}><boxGeometry args={[2.4,2.7,.1]}/></mesh>)}
   {/* curved dashboard with angled consoles, screens, switches */}
   {[-1,0,1].map(k=><group key={k} position={[k*2.05,-1.25,-3.1+Math.abs(k)*.45]} rotation-y={-k*.45}>
     <R s={[1.95,.55,.9]} m={m.hull} r={.16}/>
     <group position={[0,.42,-.12]} rotation-x={-.45}><R s={[1.45,.62,.08]} m={m.dark}/>{n(7).map(i=><mesh key={i} position={[-.55+i*.18,-.1+((i*3+k+5)%5)*.04,.06]} material={i%3?m.cy:m.mg}><boxGeometry args={[.09,.12+((i*7+k+9)%4)*.07,.02]}/></mesh>)}</group>
     {n(10).map(i=><mesh key={i} position={[-.7+(i%5)*.35,.31,.12+Math.floor(i/5)*.2]} material={[m.am,m.cy,m.chrome][(i+k+3)%3]}><cylinderGeometry args={[.045,.055,.08,10]}/></mesh>)}</group>)}
   {[-.5,.5].map(x=><group key={x} position={[x,-1.05,-2.3]} rotation-x={-.25}><mesh material={m.chrome}><cylinderGeometry args={[.04,.06,.45,10]}/></mesh><mesh position-y={.27} material={m.dark}><sphereGeometry args={[.11,16,12]}/></mesh></group>)}
   <group position={[0,-.7,-3]}><mesh material={m.chrome}><cylinderGeometry args={[.28,.34,.08,24]}/></mesh><mesh ref={holo} position-y={.34} material={m.wire}><icosahedronGeometry args={[.25,1]}/></mesh></group>
   {/* seats, side consoles, ribs, ceiling and floor */}
   {[-1,1].map(s=><group key={s}>
     <group position={[s*1.75,-1.35,-1.9]} rotation-y={s*.18}><R s={[.85,.22,.8]} m={m.seat}/><R s={[.8,1.05,.2]} m={m.seat} position={[0,.55,.38]} rotation-x={.16}/><R s={[.45,.3,.18]} m={m.dark} position={[0,1.25,.5]}/>{[-.48,.48].map(x=><R key={x} s={[.12,.12,.7]} m={m.chrome} position={[x,.22,0]}/>)}<mesh position-y={-.4} material={m.chrome}><cylinderGeometry args={[.12,.2,.6,12]}/></mesh></group>
     <R s={[.7,.7,2.6]} m={m.hull} position={[s*3.55,-1.2,-2.4]} r={.18}/>{n(6).map(i=><mesh key={i} position={[s*3.3,-.82,-3.4+i*.38]} material={i%2?m.cy:m.am}><boxGeometry args={[.22,.04,.2]}/></mesh>)}
     <R s={[.08,1,1.3]} m={m.dark} position={[s*4.3,.55,-2.8]}/>{n(5).map(i=><mesh key={i} position={[s*4.23,.2+i*.18,-2.8]} material={m.cy}><boxGeometry args={[.02,.04,.3+(i%3)*.3]}/></mesh>)}
     {[-4,-2.4,-.8].map(z=><Tube key={z} a={[[s*4.6,-2.2,z],[s*4.5,1.2,z],[s*3,2.6,z],[0,2.85,z]]} m={m.chrome} t={.09}/>)}
     <Tube a={[[s*1.7,2.6,-4],[s*1.9,2.6,.5]]} m={s>0?m.mg:m.cy} t={.035}/><Tube a={[[s*.9,-2.2,-4],[s*1.1,-2.2,.5]]} m={m.cy} t={.02}/></group>)}
   <R s={[1.6,.14,1.8]} m={m.dark} position={[0,2.6,-2.6]}/>{n(12).map(i=><mesh key={i} position={[-.5+(i%4)*.33,2.5,-3.2+Math.floor(i/4)*.4]} material={i%5?m.cy:m.am}><boxGeometry args={[.12,.06,.12]}/></mesh>)}
   <R s={[11,.1,7]} m={m.dark} position={[0,-2.35,-1]}/>
  </group></group>}
