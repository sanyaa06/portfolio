import { createRoot } from 'react-dom/client';
import { ExhibitionPlate } from './components/ExhibitionPlate';
import './index.css';

// Standalone Vite development proof, excluded from the portfolio entry.
createRoot(document.getElementById('proof')!).render(
  <main className="mx-auto max-w-[1550px] px-[5vw] text-moon">
    <header className="flex items-center justify-between border-b border-silver py-5">
      <span className="font-serif text-xl tracking-tight">Sanya Srivastava.</span>
      <span className="plate-label text-iris">Study 01</span>
    </header>
    <figure>
      <ExhibitionPlate />
      <figcaption className="flex items-center gap-4 border-t border-silver py-5">
        <span className="plate-label text-orchid">Fig. 01</span>
        <span className="font-serif italic text-xl">Liquid orbit</span>
        <div className="ml-auto flex gap-1.5" aria-hidden="true">
          {['bg-porcelain','bg-silver','bg-pearl','bg-ice','bg-blush'].map(color =>
            <span key={color} className={color + ' size-5 rounded-full border border-black/10'}/>)}
        </div>
      </figcaption>
    </figure>
  </main>
);
