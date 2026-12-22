import {useRef,useMemo} from 'react';import {progress} from '../camera/Rig';import {useFrame} from '@react-three/fiber';import {Float,Sparkles} from '@react-three/drei'
const Glow=({c})=><meshBasicMaterial color={c} toneMapped={false}/>
const Metal=()=><meshStandardMaterial color="#1b1040" metalness={.85} roughness={.25}/>
const P=[2.5,.15,1.6],C=[0,1.6,2.2],U=[.9,.2,3]
const Ring=({r,c,t=.25,...p})=><mesh {...p}><torusGeometry args={[r,t,8,80]}/><Glow c={c}/></mesh>
const Block=({s,...p})=><mesh {...p}><boxGeometry args={s}/><Metal/></mesh>
const n=(k)=>[...Array(k).keys()]
function Spin({speed=.1,axis='y',still,children,...p}){const r=useRef();useFrame((_,d)=>{if(!still)r.current.rotation[axis]+=d*speed});return <group {...p}><group ref={r}>{children}</group></group>}
function BlackHole({still}){return <group position={[0,300,-1060]} rotation={[1.25,0,.3]}><mesh><sphereGeometry args={[34,48,32]}/><meshBasicMaterial color="#000" side={2}/></mesh>
 <Spin axis="z" speed={.5} still={still}>{[[40,2,[3,2.2,1.8]],[48,5,P],[58,3,C],[72,1.2,U]].map(([r,t,c])=><mesh key={r} scale-z={.25}><torusGeometry args={[r,t,16,96]}/><Glow c={c}/></mesh>)}</Spin><Sparkles count={120} scale={150} size={10} speed={still?0:1} color="#ff8fe0"/></group>}
function Time({still}){const g=useRef(),pts=useRef(),gates=useRef([])
 const data=useMemo(()=>{const p=new Float32Array(1800*3),c=new Float32Array(1800*3);for(let i=0;i<1800;i++){const u=i/1800,a=u*38+(i%3)*2.09,r=17+Math.random()*3;p.set([Math.cos(a)*r,Math.sin(a)*r,-u*260],i*3);c.set([[0,.9,1.2],[1.2,.15,.9],[1,.7,.2]][i%3],i*3)}return{p,c}},[])
 useFrame((_,d)=>{const p=progress.v*9;g.current.visible=p>3.4&&p<5;if(!still){pts.current.rotation.z+=d*.35;gates.current.forEach((m,i)=>m.rotation.z+=d*(i%2?.5:-.5))}})
 return <group ref={g} position={[0,28,-640]}><points ref={pts}><bufferGeometry><bufferAttribute attach="attributes-position" args={[data.p,3]}/><bufferAttribute attach="attributes-color" args={[data.c,3]}/></bufferGeometry><pointsMaterial vertexColors size={.6} transparent opacity={.8} toneMapped={false}/></points>
  {n(4).map(i=><mesh key={i} ref={e=>gates.current[i]=e} position-z={-i*70} rotation-z={i*.5}><torusGeometry args={[21,.18,6,6]}/><Glow c={i%2?C:P}/></mesh>)}</group>}
export default function Worlds({still,low}){return <>
 <BlackHole still={still}/><Time still={still}/>
 <group position={[-8,24,-180]}><Block s={[26,2,26]}/><Block s={[10,60,10]} position={[0,-31,0]}/>{n(12).map(i=><Block key={i} s={[.3,3,.3]} position={[Math.cos(i*.524)*12,2.5,Math.sin(i*.524)*12]}/>)}<Ring r={12} c={C} position={[0,4,0]} rotation-x={1.571} t={.12}/></group>
 <group position={[0,25,-640]}><mesh><icosahedronGeometry args={[5,1]}/><meshBasicMaterial color={C} wireframe toneMapped={false}/></mesh>{n(4).map(i=><Spin key={i} still={still} axis={i%2?'x':'y'} speed={.2+i*.1}><Ring r={9+i*3} c={[C,P,U,P][i]} rotation={[i,i*.7,0]} t={.18}/></Spin>)}<Block s={[36,2,36]} position={[0,-24,0]}/></group>
 <group position={[-12,10,-750]}>{n(6).map(i=><Float key={i} speed={still?0:1.5}><group position={[(i-2.5)*6,12+Math.sin(i*1.7)*7,-Math.abs(i-2.5)*4]}><Block s={[3.5,18,1.2]}/><mesh position-z={.7}><planeGeometry args={[.25,16]}/><Glow c={i%2?C:P}/></mesh></group></Float>)}</group>
 <Sparkles count={low?300:1000} scale={[120,120,1000]} position={[0,40,-420]} size={5} speed={still?0:.4} color="#ff8fe0"/>
</>}
