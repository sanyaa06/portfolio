import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { CelestialArt } from './CelestialArt';

const defaults = {symmetry:6, twist:72, speed:38, density:3};
const controls = [
  ['symmetry','Symmetry',3,10],['twist','Twist',0,100],
  ['speed','Orbit speed',0,100],['density','Lace density',1,5],
] as const;

export function Playground() {
  const reduced = useReducedMotion();
  const [settings,set] = useState(defaults);
  const [playing,play] = useState(!reduced);
  const [auto,rotate] = useState(!reduced);
  const [visible,show] = useState(false);
  const [ready,loaded] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof import('./lace').createLace>>(null);
  const clock = useRef({time:0,angle:0});
  const fallback = useRef<SVGGElement>(null);
  const satellite = useRef<SVGCircleElement>(null);
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>show(entry.isIntersecting));
    observer.observe(canvas.current!);
    return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    if(reduced){play(false);rotate(false)}
  },[reduced]);
  useEffect(()=>{
    if(!visible) return;
    let cancelled=false;
    const node=canvas.current!;
    const lost=()=>{scene.current=null;loaded(false)};
    node.addEventListener('webglcontextlost',lost);
    const ratio=Math.min(window.devicePixelRatio,1.6);
    node.width=Math.min(1120,Math.round(node.clientWidth*ratio));
    node.height=Math.round(node.width*.75);
    import('./lace').then(({createLace})=>{
      if(!cancelled){
        scene.current=createLace(node);
        loaded(!!scene.current);
      }
    }).catch(lost);
    return ()=>{
      cancelled=true;
      node.removeEventListener('webglcontextlost',lost);
      scene.current?.dispose();
      scene.current=null;
      loaded(false);
    };
  },[visible]);
  useEffect(()=>{
    if(!visible) return;
    let frame=0,last=0;
    function tick(now:number){
      if(playing) frame=requestAnimationFrame(tick);
      if(last && now-last<32) return;
      const dt=last?Math.min(now-last,64)*.001:0;
      last=now;
      const c=clock.current;
      c.time+=dt*settings.speed*.023;
      if(auto)c.angle+=dt*.14;
      scene.current?.draw(settings.symmetry,settings.twist*.04,settings.density,c.time,c.angle);
      fallback.current?.setAttribute('transform', 'rotate('+c.angle*180/Math.PI+')');
      satellite.current?.setAttribute('cx',String(125*Math.cos(c.time)));
      satellite.current?.setAttribute('cy',String(32*Math.sin(c.time)));
    }
    tick(performance.now());
    return ()=>cancelAnimationFrame(frame);
  },[visible,settings,auto,playing,ready]);
  return (
    <section id="playground" aria-labelledby="lace-heading" className="mx-auto max-w-[1240px] px-6 py-12 md:px-10 md:py-16 scroll-mt-20 bg-porcelain">
      <p className="font-mono text-xs text-orchid">Playground · Creative Coding Experiments</p>
      <h2 id="lace-heading" className="mt-3 flex items-center gap-6 font-serif text-5xl md:text-7xl tracking-tight">Orbital Lace<span className="grow border-t border-silver"/></h2>
      <p className="mt-2 font-serif text-xl italic text-iris">A generative study in symmetry, motion and orbital form.</p>
      <div role="img" aria-label={`Orbital sculpture with ${settings.symmetry} petals and ${settings.density} layers`} className="relative mx-auto max-w-[760px]">
        <canvas ref={canvas} width="1120" height="840" className="w-full"/>
        {!ready && <svg viewBox="-140 -105 280 210" className="absolute inset-0 w-full" fill="none" stroke="#887dac">
          <g ref={fallback}>{Array.from({length:settings.symmetry*settings.density},(_,i)=>
            <ellipse key={i} cx="46" rx="47" ry={15+settings.twist*.22} transform={`rotate(${i%settings.symmetry*360/settings.symmetry+Math.floor(i/settings.symmetry)*5})`}/>)}</g>
          <g transform="rotate(-18)"><ellipse rx="125" ry="32"/><circle ref={satellite} r="5" fill="#c6bcea"/></g>
        </svg>}
        <CelestialArt object="nova" className="absolute w-[17%] left-[41%] top-[39%]"/>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 border-y border-silver gap-5 py-5">
        {controls.map(([key,label,min,max])=>
          <label key={key} className="font-serif text-lg">{label}
            <span className="float-right text-iris">{settings[key]}</span>
            <input className="instrument" type="range" min={min} max={max} value={settings[key]}
              onChange={e=>set({...settings,[key]:e.target.valueAsNumber})}/>
          </label>)}
      </div>
      <div className="flex items-center gap-4 mt-4 text-sm">
        <button className="cursor-pointer rounded-full border border-silver px-4 py-2" onClick={()=>play(!playing)}>{playing?'Pause':'Play'}</button>
        <button className="cursor-pointer py-3" onClick={()=>{
          clock.current={time:0,angle:0};set({...defaults});rotate(!reduced);play(!reduced);
        }}>Reset</button>
        <label className="ml-auto"><input type="checkbox" className="accent-iris" checked={auto} onChange={()=>rotate(!auto)}/> Auto rotation</label>
      </div>
    </section>
  );
}
