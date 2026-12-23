import {createRoot} from 'react-dom/client';import {useEffect,useRef,useState} from 'react';import {Canvas} from '@react-three/fiber';import {Preload} from '@react-three/drei'
import {EffectComposer,Bloom,Noise,Vignette,ChromaticAberration} from '@react-three/postprocessing'
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Lenis from 'lenis'
import City from './environments/City';import Worlds from './environments/Worlds';import Space from './environments/Galaxies';import Cockpit from './environments/Cockpit';import Finale from './environments/Finale';import Extras from './environments/Extras';import Rig,{progress,focus} from './camera/Rig'
import {scenes,projects,links} from './data/content';import './styles/index.css'
gsap.registerPlugin(ScrollTrigger)
const saved=(()=>{try{return localStorage.getItem('still')}catch{return null}})()
const still=saved?saved==='1':matchMedia('(prefers-reduced-motion: reduce)').matches,low=matchMedia('(max-width: 800px), (pointer: coarse) and (max-width: 1100px)').matches
const f=(x,a,b)=>Math.min(1,Math.max(0,(x-a)/(b-a)))
function App(){const lenis=useRef(),coord=useRef(),veil=useRef(),[sel,setSel]=useState(null)
 useEffect(()=>{let tick
  if(!still){const l=lenis.current=new Lenis();l.on('scroll',ScrollTrigger.update);tick=t=>l.raf(t*1000);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0)}
  const ctx=gsap.context(()=>{const els=gsap.utils.toArray('section')
   ScrollTrigger.create({start:0,end:'max',onUpdate:()=>{const y=scrollY,t=els.map(e=>e.offsetTop);t.push(document.documentElement.scrollHeight-innerHeight)
     let i=0;while(i<els.length-1&&y>=t[i+1]-2)i++
     progress.v=(i+f(y,t[i],t[i+1]))/9;const p=progress.v*9
     veil.current.style.opacity=f(p,6.9,6.95)-f(p,6.95,7.08)  // short flash as we leave the ship
     coord.current.textContent=`SECTOR ${String(i+1).padStart(2,'0')} / ${scenes[i].nav.toUpperCase()}`}})
   if(!still)els.slice(1).forEach(e=>gsap.from(e.querySelector('.panel'),{clipPath:'inset(0 100% 0 0)',x:-40,scrollTrigger:{trigger:e,start:'top 65%',end:'top 15%',scrub:true}}))})
  return()=>{ctx.revert();if(tick)gsap.ticker.remove(tick);lenis.current?.destroy()}},[])
 const move=id=>{const e=document.getElementById(id);if(e)lenis.current?lenis.current.scrollTo(e):e.scrollIntoView()}
 const go=id=>{history.pushState(null,'','#'+id);move(id)}
 const pick=p=>{focus.p=[p.pos[0],p.pos[1]+95,p.pos[2]+170];focus.l=p.pos;setSel(p);lenis.current?.stop();document.documentElement.style.overflow='hidden';document.documentElement.classList.add('focus');gsap.to(focus,{k:1,duration:still?.01:2.4,ease:'power3.inOut'})}
 const close=()=>{setSel(null);document.documentElement.classList.remove('focus');gsap.to(focus,{k:0,duration:still?.01:1.6,ease:'power3.inOut',onComplete:()=>{lenis.current?.start();document.documentElement.style.overflow=''}})}
 useEffect(()=>{const hash=()=>move(location.hash.slice(1)||'arrival')
  const key=e=>{if(e.key==='Escape'&&focus.k>0)return close();const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d||focus.k>0||e.altKey||e.metaKey)return;const a=[...document.querySelectorAll('section')];const i=a.findLastIndex(s=>s.offsetTop<=scrollY+5),s=a[i+d];if(s)go(s.id)}
  if(location.hash)setTimeout(hash,100);addEventListener('popstate',hash);addEventListener('keydown',key)
  return()=>{removeEventListener('popstate',hash);removeEventListener('keydown',key)}},[])
 const audio=useRef(),sound=()=>{if(audio.current){audio.current.close();audio.current=null;return}const c=audio.current=new AudioContext(),g=c.createGain();g.gain.value=.04;g.connect(c.destination);[55,82.5,110.7].forEach(h=>{const o=c.createOscillator();o.frequency.value=h;o.connect(g);o.start()})}
 const toggle=()=>{try{localStorage.setItem('still',still?'0':'1')}catch{}location.reload()}
 return <>
  <div className="fixed inset-0"><Canvas dpr={[1,low?1.1:1.4]} camera={{fov:58,near:1,far:6000,position:[0,150,90]}}>
   <color attach="background" args={['#0d0720']}/><fogExp2 attach="fog" args={['#2a0b42',.0028]}/>
   <ambientLight intensity={.6} color="#7117ff"/><directionalLight position={[-1,1,1]} intensity={2.5} color="#00e5ff"/><directionalLight position={[1,.3,-1]} intensity={3} color="#ff20c8"/>
   <City low={low} still={still}/><Worlds low={low} still={still}/><Space low={low} still={still} onPick={pick}/><Cockpit still={still}/><Extras still={still}/><Rig still={still}/><Preload all/>
   {!low&&<EffectComposer><ChromaticAberration offset={[.0006,.0004]}/><Noise opacity={.04}/><Vignette darkness={.65}/></EffectComposer>}
  </Canvas></div>
  <Finale/>
  <div ref={veil} style={{position:'fixed',inset:0,background:'radial-gradient(#fff,#7117ff 45%,#4214a8)',opacity:0,pointerEvents:'none',zIndex:3}}/>
  <nav aria-label="Scenes">{scenes.map(s=><button key={s.id} onClick={()=>go(s.id)}>{s.nav}</button>)}<button onClick={sound}>Sound</button><button onClick={toggle} aria-pressed={still}>{still?'Turn motion on':'Reduce motion'}</button></nav>
  <div ref={coord} className="coord">SECTOR 01 / ARRIVAL</div>
  {sel&&<aside className="detail" role="dialog" aria-label={sel.name}><button className="cta" onClick={close}>Close (Esc)</button><h2>{sel.name}</h2><h3>{sel.kind}</h3><p>{sel.desc}</p><p>Role: {sel.role||'to be added'}</p><p>Key features: {sel.features.length?sel.features.join(', '):'to be added'}</p><p>Stack: {sel.stack||'to be added'}</p>{sel.url?<a href={sel.url}>Explore project</a>:<span className="soon">Project link coming soon</span>}</aside>}
  <main>{scenes.map((s,i)=><section key={s.id} id={s.id}><div className={'panel '+(i===0?'hero':i%2||s.id==='contact'?'':'right')}>
   {i===0?<h1>{s.title}</h1>:<h2>{s.title}</h2>}{s.sub&&<h3>{s.sub}</h3>}{s.text&&<p>{s.text}</p>}
   {s.list&&<ul>{s.list.map(x=><li key={x}>{x}</li>)}</ul>}
   {i===0&&<button className="cta" onClick={()=>go('about')}>Enter the multiverse</button>}
   {s.id==='galaxies'&&projects.map(p=><button key={p.id} className="cta" onClick={()=>pick(p)}>{p.name}</button>)}
   {s.id==='contact'&&<>{links.email&&<a href={`mailto:${links.email}?subject=Portfolio inquiry`}>Send a portfolio inquiry</a>}{links.github&&<a href={links.github}>GitHub</a>}{links.linkedin&&<a href={links.linkedin}>LinkedIn</a>}{!links.email&&<p>Email, GitHub and LinkedIn: to be added.</p>}<button className="cta" onClick={()=>go('arrival')}>Return to the beginning</button></>}
  </div></section>)}</main></>}
const root=document.getElementById('root')
if(document.createElement('canvas').getContext('webgl2'))createRoot(root).render(<App/>)
else root.innerHTML='<p style="padding:32px">This portfolio needs WebGL 2. Turn on hardware acceleration in your browser settings, or try another browser.</p>'
