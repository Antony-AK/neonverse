import {useMemo,useRef} from 'react';import {useFrame} from '@react-three/fiber';import * as THREE from 'three';import {progress} from '../camera/Rig';
const ramp=(x,a,b)=>THREE.MathUtils.smoothstep(x,a,b),n=k=>[...Array(k).keys()]
const Box=({s,c='#2a1f55',glow,...p})=><mesh {...p}><boxGeometry args={s}/>{glow?<meshBasicMaterial color={c} toneMapped={false}/>:<meshStandardMaterial color={c} metalness={.8} roughness={.3}/>}</mesh>
const Cyl=({a,c='#3a3470',glow,...p})=><mesh {...p}><cylinderGeometry args={a}/>{glow?<meshBasicMaterial color={c} toneMapped={false} side={2}/>:<meshStandardMaterial color={c} metalness={.85} roughness={.3} side={2}/>}</mesh>
// spacecraft: arrives, lands, opens its rear hatch; the camera flies in through the open stern
function Ship(){const g=useRef(),hatch=useRef(),legs=useRef(),ramp_=useRef()
 useFrame(({camera})=>{const p=progress.v*9,ext=p>=6.95&&p<7.35,a=ramp(p,3.3,4.3),o=ramp(p,4.3,4.75);g.current.visible=(p>3.2&&p<4.98)||ext
  g.current.scale.setScalar(1);g.current.rotation.set(0,0,0)
  g.current.position.set((1-a)*45,32+(1-a)*60,-912-(1-a)*120);g.current.rotation.z=(1-a)*.3
  if(ext){const k=(p-6.95)/.4;g.current.position.set(-4+k*55,-2+k*22,-48-k*k*260).applyMatrix4(camera.matrixWorld);g.current.quaternion.copy(camera.quaternion);g.current.rotateY(-k*.9);g.current.rotateZ(-k*.4);g.current.scale.setScalar(.75*(1-k*k*.9))} // ship flies off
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
// particles that re-form as you scroll: galaxy, then words
function word(t,N){const c=document.createElement('canvas');c.width=300;c.height=120;const g=c.getContext('2d');g.font='bold 100px sans-serif';g.textAlign='center';g.fillStyle='#fff';g.fillText(t,150,95);const d=g.getImageData(0,0,300,120).data,on=[];for(let i=0;i<36000;i++)if(d[i*4+3]>128)on.push(i)
 const a=new Float32Array(N*3);for(let i=0;i<N;i++){const k=on[(i*7919)%on.length];a.set([(k%300-150)*.55+Math.random()*.6,(60-Math.floor(k/300))*.55+Math.random()*.6,(Math.random()-.5)*6],i*3)}return a}
function Forge({still}){const r=useRef(),N=7000
 const f=useMemo(()=>{const swirl=new Float32Array(N*3);for(let i=0;i<N;i++){const u=Math.random(),a=u*14+(i%3)*2.09;swirl.set([Math.cos(a)*u*70,(Math.random()-.5)*14,Math.sin(a)*u*70],i*3)}return[swirl,word('WEB',N),word('3D',N),word('AI',N)]},[])
 const pos=useMemo(()=>f[0].slice(),[f])
 useFrame(({clock})=>{const p=progress.v*9;r.current.visible=p>8.2&&p<10.3;if(!r.current.visible)return
  const t=THREE.MathUtils.clamp((p-8.5)*2,0,2.999),i=Math.floor(t),k=THREE.MathUtils.smoothstep(t-i,.15,.85),burst=Math.sin(k*Math.PI)*18
  for(let j=0;j<N*3;j++)pos[j]=f[i][j]+(f[i+1][j]-f[i][j])*k+Math.sin(j*12.9)*burst+(still?0:Math.sin(clock.elapsedTime*2+j)*.25)
  r.current.geometry.attributes.position.needsUpdate=true})
 return <points ref={r} position={[0,320,-4150]} frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[pos,3]}/></bufferGeometry><pointsMaterial color={[.6,1.6,2.6]} size={1.3} toneMapped={false}/></points>}
function Stop({at,p:P,title,text,still,children}){const spin=useRef(),tag=useRef()
 const label=useMemo(()=>{const c=document.createElement('canvas');c.width=640;c.height=200;const g=c.getContext('2d');g.fillStyle='rgba(8,6,18,.85)';g.fillRect(0,0,640,200);g.strokeStyle='#00e5ff';g.lineWidth=4;g.strokeRect(2,2,636,196);g.fillStyle='#fff';g.textAlign='center';g.font='bold 44px sans-serif';g.fillText(title,320,74);g.font='28px sans-serif';g.fillText(text,320,140,600);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t},[title,text])
 useFrame(({camera},d)=>{if(!still)spin.current.rotation.y+=d*.5;if(tag.current){const k=Math.min(1,Math.max(.45,camera.aspect*.9));tag.current.scale.set(20*k,6.25*k,1)}if(tag.current)tag.current.material.opacity=ramp(progress.v*9,P-.16,P-.04)*(1-ramp(progress.v*9,P+.16,P+.26))})
 return <group position={at}><Cyl a={[1,2.5,at[1]+20,8]} position-y={-(at[1]+20)/2-11}/><group ref={spin}>{children}</group>
  <sprite ref={tag} position={[0,P<1.5?13:-13,0]} scale={[20,6.25,1]} renderOrder={5}><spriteMaterial map={label} transparent depthTest={false} fog={false} toneMapped={false}/></sprite></group>}
const Stops=({still})=><><Stop at={[-10,45,-280]} p={1.36} still={still} title="The signal globe" text="Interactive 3D websites and web experiences.">
  <mesh><icosahedronGeometry args={[7,2]}/><meshBasicMaterial color="#00e5ff" wireframe toneMapped={false}/></mesh><mesh><sphereGeometry args={[4,32,20]}/><meshStandardMaterial color="#4214a8" metalness={.9} roughness={.2}/></mesh>
  {[0,1,2].map(i=><mesh key={i} rotation={[i*1.05,i*.7,0]}><torusGeometry args={[9.5+i,.18,8,64]}/><meshBasicMaterial color="#ff20c8" toneMapped={false}/></mesh>)}</Stop>
 <Stop at={[10,44,-430]} p={1.74} still={still} title="The data helix" text="Full-stack engineering and AI-powered applications.">
  {n(20).map(i=>{const g=i*.6,y=i-10,x=Math.cos(g)*6,z=Math.sin(g)*6;return <group key={i} position-y={y}>{[1,-1].map(k=><mesh key={k} position={[x*k,0,z*k]}><sphereGeometry args={[.8,12,8]}/><meshBasicMaterial color={k>0?'#00e5ff':'#ff20c8'} toneMapped={false}/></mesh>)}<Box s={[12,.15,.15]} c="#8a86b8" rotation-y={-g}/></group>})}</Stop></>
export default function Extras({still}){return <><Stops still={still}/><Rooftop/><Core/><Ship/><Forge still={still}/></>}
