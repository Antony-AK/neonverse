import {useFrame} from '@react-three/fiber';import * as THREE from 'three'
const V=a=>new THREE.CatmullRomCurve3(a.map(p=>new THREE.Vector3(...p)),false,'centripetal')
const pos=V([[0,150,90],[12,48,-90],[0,75,-570],[18,12,-690],[14,28,-770],[0,34,-900],[0,230,-960],[0,300,-2430],[0,305,-2700],[0,320,-3990],[0,320,-4040],[-9,320,-4252]])
const look=V([[0,70,-120],[-8,34,-180],[0,25,-640],[-12,30,-750],[0,28,-860],[0,70,-1000],[0,300,-1060],[0,300,-3000],[0,300,-3100],[0,320,-4150],[0,320,-4150],[-9,320,-4300]])
const roll=[0,.05,-.1,.1,.25,0,.08,.15,0,0,0,0,0]
export const progress={v:0},focus={k:0,p:[0,0,0],l:[0,0,0]}
// two viewing stops between the rooftop and the tech core: [p, camera, target]
const K=[[1,[12,48,-90],[-8,34,-180]],[1.28,[14,58,-248],[-27,45,-268]],[1.44,[12,57,-256],[-27,45,-270]],[1.67,[-14,28,-392],[-4,44,-439]],[1.82,[-12,30,-400],[-4,44,-439]],[1.98,[0,48,-610],[0,25,-640]]]
let s=0;const a=new THREE.Vector3(),l=new THREE.Vector3(),fp=new THREE.Vector3(),fl=new THREE.Vector3()
export default function Rig({still}){
 useFrame(({camera},dt)=>{
  s=still?progress.v:THREE.MathUtils.damp(s,progress.v,3,dt)
  const i=Math.min(10,Math.floor(s*9)),r=still||focus.k>0?0:THREE.MathUtils.lerp(roll[i],roll[i+1],s*9-i)
  const p=s*9,u=Math.min(1,p/11);pos.getPoint(u,a);look.getPoint(u,l)
  // tech core showcase: front, right, rear, left, front
  const S=THREE.MathUtils.smoothstep,w=still?0:S(p,1.86,1.98)-S(p,2.98,3.4)
  if(!still&&p>1&&p<1.98){const j=K.findIndex(k=>k[0]>p),A=K[j-1],B=K[j],t=S(p,A[0],B[0]);a.set(...A[1]).lerp(fp.set(...B[1]),t);l.set(...A[2]).lerp(fl.set(...B[2]),t)}
  if(w>0){const g=THREE.MathUtils.clamp((p-1.98)/1.04,0,1)*Math.PI*2 // one unbroken lap
   a.lerp(fp.set(Math.sin(g)*30,48,-640+Math.cos(g)*30),w);l.lerp(fl.set(0,25,-640),w)}
  if(focus.k>0){fl.set(...focus.l);fp.set(...focus.p).sub(fl).multiplyScalar(1+.7*THREE.MathUtils.clamp((1.25-camera.aspect)/.8,0,1)).add(fl);a.lerp(fp,focus.k);l.lerp(fl,focus.k)}
  const pt=THREE.MathUtils.clamp((1.25-camera.aspect)/.8,0,1)   // 0 on landscape, 1 on tall phones
  const fv=58+22*pt;if(Math.abs(camera.fov-fv)>.01){camera.fov=fv;camera.updateProjectionMatrix()}
  const wd=1-S(p,4.7,4.98)+S(p,6.95,7.2);if(pt>0&&wd>0)a.sub(l).multiplyScalar(1+.4*pt*wd).add(l)
  camera.position.copy(a);const rr=r+(still?0:S(p,6.68,6.98)*Math.PI*2);camera.up.set(Math.sin(rr),Math.cos(rr),0);camera.lookAt(l);camera.updateMatrixWorld()
   },-1);return null} // -1: the camera moves before anything that follows it
