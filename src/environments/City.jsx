import {useMemo,useRef,useLayoutEffect} from 'react';import {useFrame} from '@react-three/fiber';import * as THREE from 'three';import {progress} from '../camera/Rig'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export const clock={t:0}
let seed=7;const rnd=(a=1,b=0)=>{seed=(seed*16807)%2147483647;return b+(seed/2147483647)*(a-b)}
const vert=`attribute float gz;varying vec3 w,n;void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);float g=clamp((330.-(cameraPosition.z-gz))/240.,0.,1.);if(gz<9e4)p.y=-30.+(p.y+30.)*max(g*g*(3.-2.*g),.04);w=p.xyz;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}`
const frag=`varying vec3 w,n;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
void main(){float a=cameraPosition.z-w.z,lim=-30.+(1.-smoothstep(300.,820.,a))*520.;if(w.y>lim)discard;float edge=(1.-smoothstep(0.,3.,lim-w.y))*step(lim,480.);float u=dot(w.xz,normalize(vec2(-n.z,n.x)+.0001));vec2 g=vec2(u/1.3,w.y/1.8),c=floor(g),f=fract(g);
float win=step(.18,f.x)*step(f.x,.82)*step(.3,f.y)*step(f.y,.75)*(1.-step(.5,abs(n.y)));float r=h(c+floor(w.xz/17.));
vec3 glass=mix(vec3(.02,.015,.055),vec3(.09,.04,.24),pow(abs(n.x),2.)+.2*sin(w.y*.04+u*.1));
vec3 lit=r>.93?vec3(1.,.13,.78):r>.86?vec3(0.,.9,1.):vec3(.55,.4,.85);
vec3 col=glass+win*step(.68,r)*lit*(.45+r*.7)+step(.93,fract(w.y/14.))*vec3(.05,.03,.12);
col+=edge*vec3(.1,1.6,2.2)*(.6+.4*sin(w.x*3.+w.z));float d=length(cameraPosition-w);vec3 fog=mix(vec3(.2,.025,.24),vec3(.03,.02,.09),smoothstep(0.,110.,w.y));
gl_FragColor=vec4(mix(col,fog,1.-exp(-d*d*.000009)),1.);}`
function Inst({items,geo,mat}){const r=useRef()
 useLayoutEffect(()=>{const o=new THREE.Object3D();items.forEach(([x,y,z,a,b,c,q],i)=>{o.rotation.set(0,q||0,0);o.position.set(x,y,z);o.scale.set(a,b,c);o.updateMatrix();r.current.setMatrixAt(i,o.matrix)});r.current.instanceMatrix.needsUpdate=true;r.current.geometry.setAttribute('gz',new THREE.InstancedBufferAttribute(Float32Array.from(items,e=>e[7]??1e5),1))},[items])
 return <instancedMesh ref={r} args={[null,null,items.length]} frustumCulled={false}>{geo}<primitive object={mat} attach="material"/></instancedMesh>}
function build(count){seed=7;const box=[],oct=[],pink=[],cyan=[],bb=[]
 for(let k=0;k<count;k++){const side=k%2?1:-1,near=k<count*.4
  const x=side*(near?rnd(75,38):rnd(260,80)),z=rnd(160,-1050),w=rnd(20,9),d=rnd(20,9),shape=rnd()>.7?oct:box
  const A=[box,oct,pink,cyan],L=A.map(a=>a.length)
  let y=-30,H=rnd(near?120:90,35),s=1
  if(near&&k%4===0)bb.push([x-side*(w/2+.15),-30+H*.35,z,side>0?-Q:Q,d*.8,rnd(10,6),k%8===0?1:0])
  for(let t=0,T=2+Math.floor(rnd(3));t<T;t++){const h=(t?H/T:H*.7)
   shape.push([x,y+h/2,z,w*s,h,d*s]);y+=h
   ;(rnd()>.5?pink:cyan).push([x,y,z,w*s+.8,.35,d*s+.8]);s*=rnd(.85,.6)}
  box.push([x+2,y+1,z,3,2,4],[x-2,y+.8,z+1,2,1.6,2],[x,y+7,z,.25,14,.25])
  pink.push([x,y+14,z,.7,.7,.7])
  if(rnd()>.6)(rnd()>.5?pink:cyan).push([x-side*(w/2+.3),H*.3,z,.3,rnd(30,10),rnd(1,.4)])
  if((k%4===1||k%4===2)&&Math.abs(x)<150)A.forEach((a,j)=>a.slice(L[j]).forEach(e=>e[7]=z)) // these rise as you approach
 }
 for(let z=40;z>-900;z-=130){const y=rnd(14,-4);box.push([0,y,z-60,90,1.4,5]);cyan.push([0,y+1,z-57.4,90,.15,.15],[0,y+1,z-62.6,90,.15,.15])
  for(const x of[-30,30])box.push([x,(y-30)/2,z-60,2,y+30,2])}
 for(const x of[-28,28]){box.push([x,-6,-450,8,1,1300]);pink.push([x-4,-5.3,-450,.2,.2,1300]);cyan.push([x+4,-5.3,-450,.2,.2,1300])}
 // hero towers: twisted, tapered spire, twin with sky lobbies
 for(let i=0;i<48;i++){box.push([-44,i*2.6-20,-140,17,2.3,17,i*.035]);if(i%8===0)cyan.push([-44,i*2.6-18.7,-140,18,.2,18,i*.035])}
 for(let i=0;i<16;i++){const s=26*Math.pow(.86,i);oct.push([48,i*9-20,-350,s,8.4,s]);pink.push([48,i*9-15.7,-350,s*1.15,.3,s*1.15])}
 for(const x of[-58,-40])box.push([x,35,-600,9,130,14])
 for(const y of[30,62,92]){box.push([-49,y,-600,28,5,10]);cyan.push([-49,y+2.7,-600,29,.25,11])}
 const flip=a=>a.filter(b=>b[2]<-660&&b[2]>-900&&Math.abs(b[0])<130&&b[4]<200).map(([x,y,z,a,h,d,q])=>[x,170-y,z,a,h,d,q])
 return{box:[...box,...flip(box)],oct:[...oct,...flip(oct)],pink:[...pink,...flip(pink)],cyan:[...cyan,...flip(cyan)],bb}}
// city clock: slows, freezes and reverses around the time chapter
function Traffic({n,still}){const r=useRef()
 const cars=useMemo(()=>Array.from({length:n},(_,i)=>{const road=i<n/2;return{x:road?(i%2?26:-30)+(i%4):rnd(60,-60),y:road?-4.6:rnd(80,20),z:rnd(1300),v:rnd(40,12)*(i%2?1:-1)}}),[n])
 const o=useMemo(()=>new THREE.Object3D(),[])
 useFrame((_,dt)=>{if(!still)clock.t+=dt*(1-2*Math.exp(-(((progress.v*9-4.5)/.5)**2)))*(1-2*Math.exp(-(((progress.v-5/9)/.055)**2)));const t=clock.t;cars.forEach((c,i)=>{o.position.set(c.x,c.y,((c.z+c.v*t)%1300+1300)%1300-1100);o.scale.set(.7,.4,3.5);o.updateMatrix();r.current.setMatrixAt(i,o.matrix)});r.current.instanceMatrix.needsUpdate=true})
 return <instancedMesh ref={r} args={[null,null,n]} frustumCulled={false}><boxGeometry/><meshBasicMaterial color={[.3,2,2.4]} toneMapped={false}/></instancedMesh>}
const Q=Math.PI/2
const LIM=`float a=cameraPosition.z-w.z;if(w.y>-30.+(1.-smoothstep(300.,820.,a))*520.)discard;`
const tfrag=`uniform vec3 c;varying vec3 w,n;void main(){${LIM}gl_FragColor=vec4(c,1.);}`
const bv=`varying vec2 u;varying vec3 w;void main(){u=uv;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`
const bf=`uniform sampler2D m;varying vec2 u;varying vec3 w;void main(){${LIM}gl_FragColor=vec4(texture2D(m,u).rgb*1.6,1.);}`
// animated "video" billboards: scrolling colour reels, glitch and scanlines drawn to a canvas
function vid(hue,txt){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d'),t=new THREE.CanvasTexture(c)
 t.userData.draw=s=>{g.fillStyle='#080612';g.fillRect(0,0,256,128);for(let i=0;i<14;i++){g.fillStyle=`hsla(${hue+i*9+s*40},95%,${50+20*Math.sin(s*2+i)}%,.8)`;g.fillRect(0,128*((i/14+s*.15)%1),256,8)}
  g.fillStyle='#fff';g.font='bold 38px sans-serif';g.textAlign='center';g.fillText(txt,128+(Math.random()>.92?(Math.random()-.5)*30:0),82);g.fillStyle='rgba(8,6,18,.35)';for(let y=0;y<128;y+=4)g.fillRect(0,y,256,1);t.needsUpdate=true};t.userData.draw(0);return t}
function Billboards({list,still}){const last=useRef(-1),mats=useMemo(()=>[vid(300,'NEONVERSE'),vid(170,'2070')].map(t=>new THREE.ShaderMaterial({uniforms:{m:{value:t}},vertexShader:bv,fragmentShader:bf})),[])
 useFrame(({clock:c})=>{if(!still&&c.elapsedTime-last.current>.08){last.current=c.elapsedTime;mats.forEach(m=>m.uniforms.m.value.userData.draw(c.elapsedTime))}})
 return <>{list.map((b,i)=><mesh key={i} position={[b[0],b[1],b[2]]} rotation-y={b[3]} material={mats[b[6]]}><planeGeometry args={[b[4],b[5]]}/></mesh>)}</>}
// vehicles: merged multi-part meshes (hull + glowing lights), forward = +z
const P=(g,p,s=[1,1,1],r=[0,0,0],c)=>{g.rotateX(r[0]);g.rotateY(r[1]);g.rotateZ(r[2]);g.scale(...s);g.translate(...p);if(c){const k=g.attributes.position.count,a=new Float32Array(k*3);for(let i=0;i<k;i++)a.set(c,i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3))}return g}
const Bx=(...a)=>new THREE.BoxGeometry(...a),Cy=(...a)=>new THREE.CylinderGeometry(...a),Cp=(...a)=>new THREE.CapsuleGeometry(...a),Sp=(...a)=>new THREE.SphereGeometry(...a)
const CY=[0,1.6,2.2],MG=[2.4,.1,.5],M=mergeGeometries,S=[-1,1]
function fleetGeo(){
 const car=[M([P(Cp(.5,1.4,6,14),[0,.45,0],[1.3,.55,1],[Q,0,0]),P(Sp(.5,14,10),[0,.8,-.15],[1,.6,1.5]),P(Bx(1.4,.07,.4),[0,.85,-1.2]),...S.flatMap(x=>S.map(z=>P(Cy(.32,.32,.12,12),[x*.7,.12,z*.8])))]),
  M([...S.map(x=>P(Bx(.5,.07,.05),[x*.42,.55,1.3],[1,1,1],[0,0,0],[2,2,2.4])),P(Bx(1.3,.08,.05),[0,.6,-1.28],[1,1,1],[0,0,0],MG),...S.flatMap(x=>S.map(z=>P(Cy(.3,.3,.03,12),[x*.7,.04,z*.8],[1,1,1],[0,0,0],CY)))])]
 const shuttle=[M([P(Cp(.55,2.6,6,14),[0,0,0],[1,.7,1],[Q,0,0]),P(Bx(.1,1.1,1.1),[0,.8,-1.7]),...S.flatMap(s=>[P(Bx(3.2,.1,1.3),[s*2,-.05,-.6],[1,1,1],[0,s*.3,0]),P(Bx(.1,.9,.9),[s*3.4,.35,-1.1]),P(Cy(.38,.45,1.6,12),[s,-.1,-1.7],[1,1,1],[Q,0,0])])]),
  M([P(Sp(.4,10,8),[0,.25,.9],[1,.5,1.3],[0,0,0],[0,.5,.8]),...S.flatMap(s=>[P(Cy(.34,.34,.05,12),[s,-.1,-2.52],[1,1,1],[Q,0,0],CY),P(new THREE.ConeGeometry(.28,2.2,10),[s,-.1,-3.62],[1,1,1],[-Q,0,0],[.1,.9,1.3]),P(Sp(.12,6,6),[s*3.5,0,-.9],[1,1,1],[0,0,0],s>0?[0,2,0]:[2,0,0])])])]
 const cargo=[M([P(Bx(1.8,1.4,9),[0,0,0]),P(Bx(2.2,1.2,1.8),[0,1,3.6]),...S.flatMap(s=>[0,1,2,3,4].map(i=>P(Bx(1.4,1.2,1.5),[s*1.5,0,-3.4+i*1.7]))),...[-.9,0,.9].map(x=>P(Cy(.5,.6,1.4,12),[x,0,-5],[1,1,1],[Q,0,0]))]),
  M([P(Bx(1.8,.12,.05),[0,1.2,4.52],[1,1,1],[0,0,0],[1.6,.8,.2]),...[-.9,0,.9].map(x=>P(Cy(.45,.45,.05,12),[x,0,-5.75],[1,1,1],[Q,0,0],CY)),...S.map(s=>P(Sp(.15,6,6),[s*1.1,.8,4],[1,1,1],[0,0,0],[2,.1,.1]))])]
 return{car,shuttle,cargo}}
function Fleet({geo,n,make}){const a=useRef(),b=useRef(),d=useMemo(()=>Array.from({length:n},(_,i)=>make(i)),[n]),o=useMemo(()=>new THREE.Object3D(),[]),col=useMemo(()=>new THREE.Color(),[])
 useLayoutEffect(()=>{d.forEach((c,i)=>a.current.setColorAt(i,col.setHSL(c.h,.4,.14)));a.current.instanceColor.needsUpdate=true},[d])
 useFrame(()=>{const t=clock.t;d.forEach((c,i)=>{o.position.set(c.x,c.y+Math.sin(t*2+i)*c.b,((c.z+c.v*t)%1300+1300)%1300-1100);o.rotation.set(0,c.v>0?0:Math.PI,Math.sin(t+i)*c.b*.06);o.scale.setScalar(c.s);o.updateMatrix();a.current.setMatrixAt(i,o.matrix);b.current.setMatrixAt(i,o.matrix)});a.current.instanceMatrix.needsUpdate=b.current.instanceMatrix.needsUpdate=true})
 return <><instancedMesh ref={a} args={[null,null,n]} frustumCulled={false}><primitive object={geo[0]} attach="geometry"/><meshStandardMaterial metalness={.85} roughness={.3}/></instancedMesh>
  <instancedMesh ref={b} args={[null,null,n]} frustumCulled={false}><primitive object={geo[1]} attach="geometry"/><meshBasicMaterial vertexColors toneMapped={false}/></instancedMesh></>}
const R=(a,b)=>b+Math.random()*(a-b),sg=i=>i%2?1:-1
function Tick({still}){useFrame((_,dt)=>{if(!still)clock.t+=dt});return null}
export default function City({low,still}){const c=useMemo(()=>build(low?130:330),[low]),G=useMemo(fleetGeo,[])
 const win=useMemo(()=>new THREE.ShaderMaterial({vertexShader:vert,fragmentShader:frag}),[])
 const trim=useMemo(()=>[[2,.15,1.3],[0,1.2,1.6]].map(v=>new THREE.ShaderMaterial({vertexShader:vert,fragmentShader:tfrag,uniforms:{c:{value:new THREE.Color(...v)}}})),[])
 return <><Tick still={still}/>
  <Inst items={c.box} geo={<boxGeometry/>} mat={win}/><Inst items={c.oct} geo={<cylinderGeometry args={[.55,.55,1,8]}/>} mat={win}/>
  <Inst items={c.pink} geo={<boxGeometry/>} mat={trim[0]}/><Inst items={c.cyan} geo={<boxGeometry/>} mat={trim[1]}/>
  <Billboards list={c.bb} still={still}/>
  <Fleet geo={G.car} n={low?30:90} make={i=>({x:(i%2?26:-30)+(i%4)*1.2,y:-4.5,z:R(1300,0),v:sg(i)*R(40,14),s:1.6,b:0,h:Math.random()})}/>
  <Fleet geo={G.shuttle} n={low?10:36} make={i=>({x:sg(i)*R(70,8),y:R(90,12),z:R(1300,0),v:sg(i+1)*R(60,25),s:2.2,b:.6,h:Math.random()})}/>
  <Fleet geo={G.cargo} n={low?2:6} make={i=>({x:sg(i)*R(220,100),y:R(240,130),z:R(1300,0),v:sg(i)*R(14,8),s:6,b:1.2,h:Math.random()})}/></>}
