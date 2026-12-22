import {useFrame} from '@react-three/fiber';import * as THREE from 'three'
const V=a=>new THREE.CatmullRomCurve3(a.map(p=>new THREE.Vector3(...p)),false,'centripetal')
const pos=V([[0,150,90],[12,48,-90],[0,75,-570],[18,12,-690],[14,28,-770],[0,34,-900],[0,230,-960],[0,300,-2430],[0,305,-2700],[0,380,-2300]])
const look=V([[0,70,-120],[-8,34,-180],[0,25,-640],[-12,30,-750],[0,28,-860],[0,70,-1000],[0,300,-1060],[0,300,-3000],[0,300,-3100],[0,300,-3100]])
const roll=[0,.05,-.1,.1,.25,0,.08,.15,0,0]
export const progress={v:0},focus={k:0,p:[0,0,0],l:[0,0,0]}
let s=0;const a=new THREE.Vector3(),l=new THREE.Vector3(),fp=new THREE.Vector3(),fl=new THREE.Vector3()
export default function Rig({still}){
 useFrame(({camera},dt)=>{
  s=still?progress.v:THREE.MathUtils.damp(s,progress.v,3,dt)
  const i=Math.min(8,Math.floor(s*9)),r=still||focus.k>0?0:THREE.MathUtils.lerp(roll[i],roll[i+1],s*9-i)
  pos.getPoint(s,a);look.getPoint(s,l)
  if(focus.k>0){a.lerp(fp.set(...focus.p),focus.k);l.lerp(fl.set(...focus.l),focus.k)}
  camera.position.copy(a);camera.up.set(Math.sin(r),Math.cos(r),0);camera.lookAt(l)
 });return null}
