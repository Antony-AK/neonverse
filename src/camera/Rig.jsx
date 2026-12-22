import {useFrame} from '@react-three/fiber';import * as THREE from 'three'
const V=a=>new THREE.CatmullRomCurve3(a.map(p=>new THREE.Vector3(...p)),false,'centripetal')
const pos=V([[0,150,90],[12,48,-90],[0,75,-570],[18,12,-690],[14,28,-770],[0,34,-900],[0,230,-960],[0,300,-2430],[0,305,-2700],[230,420,-2750],[0,330,-4000],[-9,320,-4252]])
const look=V([[0,70,-120],[-8,34,-180],[0,25,-640],[-12,30,-750],[0,28,-860],[0,70,-1000],[0,300,-1060],[0,300,-3000],[0,300,-3100],[0,310,-3200],[0,320,-4150],[-9,320,-4300]])
const roll=[0,.05,-.1,.1,.25,0,.08,.15,0,0,0,0,0]
export const progress={v:0},focus={k:0,p:[0,0,0],l:[0,0,0]}
let s=0;const a=new THREE.Vector3(),l=new THREE.Vector3(),fp=new THREE.Vector3(),fl=new THREE.Vector3()
export default function Rig({still}){
 useFrame(({camera},dt)=>{
  s=still?progress.v:THREE.MathUtils.damp(s,progress.v,3,dt)
  const i=Math.min(10,Math.floor(s*9)),r=still||focus.k>0?0:THREE.MathUtils.lerp(roll[i],roll[i+1],s*9-i)
  const p=s*9,u=Math.min(1,p/11);pos.getPoint(u,a);look.getPoint(u,l)
  // tech core showcase: front, right, rear, left, front
  const S=THREE.MathUtils.smoothstep,w=still?0:S(p,1.6,2)-S(p,2.8,3.1)
  if(w>0){const q=THREE.MathUtils.clamp((p-1.95)/.85,0,1)*4,k=Math.floor(q),g=(k+S(q-k,.15,.85))*Math.PI/2
   a.lerp(fp.set(Math.sin(g)*30,48,-640+Math.cos(g)*30),w);l.lerp(fl.set(0,25,-640),w)}
  if(focus.k>0){a.lerp(fp.set(...focus.p),focus.k);l.lerp(fl.set(...focus.l),focus.k)}
  camera.position.copy(a);camera.up.set(Math.sin(r),Math.cos(r),0);camera.lookAt(l)
 });return null}
