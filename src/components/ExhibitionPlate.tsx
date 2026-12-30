import { CelestialComposition } from './CelestialArt';

export function ExhibitionPlate() {
  return (
      <div className="relative overflow-clip pt-10 md:pt-0 md:flex md:items-center md:aspect-[1.83]">
        <div className="relative z-10">
          <p className="plate-label mb-7 flex items-center gap-3">
            AI &amp; Software Engineering <span className="size-1.5 rounded-full bg-[#db69b3]"/>
          </p>
          <h1 id="hero-headline" className="exhibition-title ">Notes on<br/>
            <em className="relative">Building<span aria-hidden="true" className="absolute inset-x-[-10%] inset-y-[29%] -rotate-12 rounded-[100%] border border-iris/60"/></em>
            <br/><em>Things</em>
          </h1>
        </div>
        <div className="max-md:-mt-[9vw] max-md:ml-[3%] md:absolute md:right-0 md:w-[58%]">
          <CelestialComposition/>
        </div>
      </div>
  );
}
