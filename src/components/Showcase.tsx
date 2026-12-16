import { useEffect, useRef, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiPause, FiPlay, FiMaximize2 } from 'react-icons/fi';
import { interfaces } from '../content/projects';
import { Preview } from './Preview';

const lanes = Array.from({ length: 19 }, (_, i) => {
  const x = 8 + i * 15;
  const y = 222 - i * 5.5;
  return 'M' + x + ' -18 C' + (x + 10) + ' ' + y + ' 313 ' + (238 - i * 2) + ' 408 238 S605 ' + (238 - i * 1.25) + ' 784 ' + (238 - i * i * .42);
});

export function Lightfield() {
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(field.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={field} className={'lightfield' + (paused || !visible ? ' paused' : '')}>
      <svg viewBox="0 0 740 476" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id="fibre">
            <stop stopColor="var(--violet)" stopOpacity=".16"/>
            <stop offset=".44" stopColor="var(--accent)" stopOpacity=".66"/>
            <stop offset=".57" stopColor="var(--glint)"/>
            <stop offset="1" stopColor="var(--violet)" stopOpacity=".15"/>
          </linearGradient>
          <radialGradient id="bloom">
            <stop stopColor="var(--accent)" stopOpacity=".52"/>
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0"/>
          </radialGradient>
          <pattern id="graph" width="36" height="36" patternUnits="userSpaceOnUse" y="22" x="12">
            <path d="M0 36V0H36" stroke="var(--grid)" strokeWidth="1.2"/>
            <circle r="1.3" fill="var(--muted)"/>
          </pattern>
        </defs>
        <rect width="740" height="476" fill="url(#graph)" opacity=".56"/>
        {Array.from({length:87},(_,i)=><circle key={i} cx={i*1237%737} cy={i*i*71%473}
          r={i%4===0?1.4:.8} fill="var(--glint)" opacity={.15+(i%8)*.07}/>)}
        {[false,true].map(bottom=><g key={String(bottom)} transform={bottom?'translate(0 476) scale(1 -1)':undefined}>
          {lanes.map((d,i)=><g key={i}>
            <path d={d} stroke="url(#fibre)" strokeWidth={i%5===0?1.8:.85}/>
            {i%2===0 && <path d={d} pathLength="100" stroke={i%4===0?'var(--glint)':'var(--accent)'}
              strokeWidth={i%4===0?2.4:1.6} strokeLinecap="round" className="packet"
              style={{animationDelay: -(i*1.34+(bottom?2:0))+'s', animationDuration:(7+i%7)+'s'}}/>}
          </g>)}
          <path d="M94 167H209C297 167 308 238 408 238" stroke="var(--glint)" strokeWidth="2"/>
          <circle cx="94" cy="167" r="6" stroke="var(--glint)" fill="var(--paper)" strokeWidth="2"/>
        </g>)}
        <path d="M408 238H746" stroke="var(--accent)" strokeWidth="3"/>
        <ellipse cx="408" cy="238" rx="120" ry="75" fill="url(#bloom)"/>
        <circle cx="408" cy="238" r="20" stroke="var(--accent)" strokeWidth="1.25"/>
        <circle cx="408" cy="238" r="8" fill="var(--glint)"/>
        <path d="M626 210V266" stroke="var(--glint)" strokeWidth="3"/>
      </svg>
      <button type="button" className="motion" onClick={()=>setPaused(!paused)}>
        {paused?<FiPlay/>:<FiPause/>}{paused?'Animar':'Pausar'}
      </button>
    </div>
  );
}

export function Showcase() {
  const [index,setIndex]=useState(0);
  const [title,file,description]=interfaces[index];
  const start=useRef<{clientX: number; clientY: number} | null>(null);
  const step=(n:number)=>setIndex(i=>(i+n+interfaces.length)%interfaces.length);
  const src='/projects/'+file+'.png';
  return (
    <section id="interfaces" aria-label="Interfaces" aria-roledescription="carrossel"
      onKeyDown={event=>{
        if (event.target instanceof HTMLSelectElement) return;
        if(event.key==='ArrowLeft')step(-1);
        if(event.key==='ArrowRight')step(1);
      }}>
      <h2><span>02 /</span> Interfaces</h2>
      <div className="stage">
        <div className="selector">
          {interfaces.map(([name],i)=><button key={name} aria-pressed={i===index} onClick={()=>setIndex(i)}>
            <small>{String(i+1).padStart(2,'0')}</small>{name}
          </button>)}
        </div>
        <div className="screen" onTouchStart={e=>{start.current=e.touches.length === 1 ? e.touches[0] : null;}}
          onTouchEnd={e=>{
            if (!start.current) return;
            const dx=e.changedTouches[0].clientX-start.current.clientX;
            const dy=e.changedTouches[0].clientY-start.current.clientY;
            if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy))step(dx>0?-1:1);
            start.current=null;
          }}>
          <Preview title={title} src={src}>
            <img key={file} src={src} alt={title + ' · ' + description} loading="lazy"/>
            <span><FiMaximize2/> Ampliar</span>
          </Preview>
        </div>
        <div className="pager">
          <div>
            <select aria-label="Escolher interface" value={index} onChange={event=>setIndex(Number(event.target.value))}>
              {interfaces.map(([name],i)=><option key={name} value={i}>{name}</option>)}
            </select>
            <div aria-live="polite" aria-atomic="true">
              <strong>{title}</strong>
              <p>{index+1} / {interfaces.length} · {description}</p>
            </div>
          </div>
          <button className="icon" aria-label="Interface anterior" onClick={()=>step(-1)}><FiArrowLeft/></button>
          <button className="icon" aria-label="Próxima interface" onClick={()=>step(1)}><FiArrowRight/></button>
        </div>
      </div>
    </section>
  );
}
