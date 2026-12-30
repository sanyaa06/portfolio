import { useId } from 'react';

export function Orbit({ progress = 0 }: { progress?: number }) {
  const id = useId();
  const metal = 'url(#' + id + ')';
  return (
    <svg aria-hidden="true" viewBox="-130 -95 260 190" className="w-full overflow-visible">
      <defs>
        <linearGradient id={id} x2="35%" y2="100%">
          {['#575975','#d5eaff','#fff','#8489ae','#ece0ff','#555975','#fff','#ffdaef','#959fc4'].map((color,i) =>
            <stop key={i} offset={i/8} stopColor={color}/>)}
        </linearGradient>
      </defs>
      {[0,1,2].map(i =>
        <g key={i} transform={`rotate(${-22+i*7+(i-1)*125*progress})`}>
          <ellipse rx="116" ry={22+i*4+14*progress} fill="none" stroke={metal} strokeWidth={i===1?3:1}/>
          <circle cx="116" r={i===1?6:3} fill={metal}/>
        </g>)}
      <g transform={`rotate(${progress*100})`}>
        <path fill={metal} d="M0 -82 Q4 -6 60 0 Q4 5 0 82 Q-4 6 -60 0 Q-4 -6 0 -82"/>
        <path fill={metal} transform="rotate(180) scale(.7 .85)" d="M0 -82 Q4 -6 60 0 L0 0 L-60 0 Q-4 6 0 -82"/>
      </g>
    </svg>
  );
}
