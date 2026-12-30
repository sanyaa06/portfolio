import nova from '../art/nova.webp';
import butterfly from '../art/butterfly.webp';
import ribbon from '../art/ribbon.webp';

const objects = { nova, butterfly, ribbon };

interface ArtworkProps {
  object: keyof typeof objects;
  className?: string;
  alt?: string;
  priority?: boolean;
}

export function CelestialArt({ object, className, alt = '', priority = false }: ArtworkProps) {
  return <img src={objects[object]} alt={alt} draggable={false}
    className={className} width={object === 'ribbon' ? 1024 : 880}
    height={object === 'ribbon' ? 1536 : 880}
    loading={priority ? 'eager' : 'lazy'} decoding="async" />;
}

export function CelestialComposition() {
  return (
    <div className="celestial" aria-hidden="true">
      <CelestialArt object="ribbon" priority />
      <CelestialArt object="nova" className="celestial-star" priority />
      <CelestialArt object="butterfly" className="celestial-wing" />
    </div>
  );
}
