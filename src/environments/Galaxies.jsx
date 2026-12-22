import {useMemo,useRef,useState} from 'react';import {useFrame} from '@react-three/fiber';import {Html} from '@react-three/drei';import * as THREE from 'three';import {progress} from '../camera/Rig';import {projects} from '../data/content'
const T={value:0}
const gv=`attribute float s;attribute vec3 k;uniform float t,a;varying vec3 c;void main(){c=k;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=s*(260./-m.z)*(1.+a*sin(t*3.+position.x*.9+position.y*.5));gl_Position=projectionMatrix*m;}`
const gf=`varying vec3 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c,(1.-d*2.)*.9);}`
const pm=a=>new THREE.ShaderMaterial({vertexShader:gv,fragmentShader:gf,uniforms:{t:T,a:{value:a}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})
const geo=(p,k,s)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('k',new THREE.BufferAttribute(k,3));g.setAttribute('s',new THREE.BufferAttribute(s,1));return g}
function galaxy(N,R,col){const p=new Float32Array(N*3),k=new Float32Array(N*3),s=new Float32Array(N),c=new THREE.Color(),w=new THREE.Color(1,.95,.85),o=new THREE.Color('#4214a8'),r_=Math.random
 for(let i=0;i<N;i++){const f=r_(),r=Math.pow(f,1.5)*R,a=r*.035+(i%3)*2.094+(r_()-.5)*(.25+f*.9)
  p.set([Math.cos(a)*r,(r_()-.5)*R*.08*(1-f),Math.sin(a)*r],i*3);c.copy(w).lerp(col,Math.min(1,f*2.2)).lerp(o,Math.max(0,f-.6)*1.5);k.set([c.r,c.g,c.b],i*3);s[i]=1.5+r_()*(f<.15?5:2.5)}
 return geo(p,k,s)}
function starfield(N){const p=new Float32Array(N*3),k=new Float32Array(N*3),s=new Float32Array(N)
 for(let i=0;i<N;i++){p.set([(Math.random()-.5)*2000,300+(Math.random()-.5)*800,-2300-Math.random()*1900],i*3);const b=.5+Math.random()*.5;k.set([b*.8,b*.85,b],i*3);s[i]=1+Math.random()*2.5}
 return geo(p,k,s)}
const tv=`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
const tf=`uniform float t;varying vec2 v;float h(float x){return fract(sin(x*91.3)*47453.5);}
void main(){float c=floor(v.x*80.),sp=.4+h(c)*1.6,d=fract(v.y*8.+h(c+1.)*10.-t*sp*.9);
float st=smoothstep(0.,.02,d)*(1.-smoothstep(.1,.5,d)),ln=1.-smoothstep(.2,.5,abs(fract(v.x*80.)-.5));
vec3 col=mix(vec3(.45,.1,1.),vec3(1.,.75,.35),h(c+7.))*st*ln*1.4*step(.35,h(c+3.))+vec3(.05,.01,.11)*(.5+.5*sin(v.y*30.+t))+pow(.5+.5*sin(v.y*60.-t*4.),20.)*vec3(.3,.2,.5);
gl_FragColor=vec4(col,1.);}`
export default function Space({low,still,onPick}){const g=useRef(),pts=useRef([]),[show,set]=useState(false)
 const sm=useMemo(()=>pm(.6),[]),gm=useMemo(()=>pm(.12),[]),stars=useMemo(()=>starfield(low?800:2500),[low])
 const gal=useMemo(()=>projects.map(p=>galaxy(low?3500:9000,90,new THREE.Color(...p.c))),[low])
 const tm=useMemo(()=>new THREE.ShaderMaterial({vertexShader:tv,fragmentShader:tf,uniforms:{t:T},side:THREE.BackSide}),[])
 useFrame(({clock},dt)=>{const p=progress.v*9;g.current.visible=p>5.6;if(!still){T.value=clock.elapsedTime;pts.current.forEach(o=>o&&(o.rotation.y+=dt*.03))}
  const on=p>6.9&&p<8.9;if(on!==show)set(on)})
 return <group ref={g} visible={false}>
  <mesh position={[0,300,-1760]} rotation-x={Math.PI/2} material={tm}><cylinderGeometry args={[38,38,1400,64,1,true]}/></mesh>
  <points geometry={stars} material={sm}/>
  {projects.map((p,i)=><group key={p.id}><group position={p.pos} rotation={[.6,0,.25]}><points ref={e=>pts.current[i]=e} geometry={gal[i]} material={gm}/></group>
   {show&&<Html position={[p.pos[0],p.pos[1]+85,p.pos[2]]} center zIndexRange={[5,0]}><button className="gtitle" onClick={()=>onPick(p)}>{p.name}<small>{p.kind}</small></button></Html>}</group>)}
 </group>}
