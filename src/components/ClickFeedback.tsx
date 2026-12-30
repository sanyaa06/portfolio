import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const key = 'portfolio.sound';

export function ClickFeedback() {
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem(key) === 'on' } catch { return false }
  });
  const audio = useRef<AudioContext | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function click(event: MouseEvent) {
      if (!event.isTrusted || event.button !== 0) return;
      if (event.detail && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const star = document.createElement('span');
        star.className = 'click-star';
        star.setAttribute('aria-hidden','true');
        star.style.left = event.clientX + 'px';
        star.style.top = event.clientY + 'px';
        document.body.append(star);
        setTimeout(() => star.remove(), 500);
      }
      const switching = event.composedPath().includes(toggle.current!);
      const audible = switching ? !enabled : enabled;
      if (!audible || !window.AudioContext) return;
      const ctx = audio.current ??= new AudioContext();
      if (ctx.state === 'suspended') void ctx.resume();
      const t = ctx.currentTime;
      const tone = ctx.createOscillator();
      const gain = ctx.createGain();
      tone.type = 'triangle';
      tone.frequency.setValueAtTime(1540,t);
      tone.frequency.exponentialRampToValueAtTime(390,t+.036);
      gain.gain.setValueAtTime(0,t);
      gain.gain.linearRampToValueAtTime(.048,t+.002);
      gain.gain.exponentialRampToValueAtTime(.0001,t+.06);
      tone.connect(gain).connect(ctx.destination);
      tone.start(t);
      tone.stop(t+.065);
    }
    document.addEventListener('click',click,true);
    return () => document.removeEventListener('click',click,true);
  }, [enabled]);

  useEffect(() => () => { void audio.current?.close() }, []);

  return (
    <button ref={toggle} type="button" aria-label="Click sounds" aria-pressed={enabled}
      title={enabled ? 'Mute clicks' : 'Enable click sounds'}
      className="grid size-10 place-items-center cursor-pointer active:scale-95 aria-pressed:text-orchid" onClick={() => {
        setEnabled(!enabled);
        try { localStorage.setItem(key, enabled ? 'off' : 'on') } catch { /* session only */ }
      }}>
      {enabled ? <Volume2 size={16}/> : <VolumeX size={16}/>}
    </button>
  );
}
