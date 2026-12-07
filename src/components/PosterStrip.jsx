import Image from 'next/image';
import { posters } from '@/data/content';

/** Two rows of small movie and series posters that slide sideways in opposite directions (CSS only, pauses on hover). */
export default function PosterStrip() {
  const half = Math.ceil(posters.length / 2);
  const rows = [posters.slice(0, half), posters.slice(half)];
  return (
    <div className="posters" role="group" aria-label="A selection of movie and series poster artwork from the VOD library">
      {rows.map((row, ri) => (
        <div key={ri} className={`posters__row${ri === 1 ? ' posters__row--rev' : ''}`}>
          <div className="posters__track">
            {[...row, ...row].map((src, i) => (
              <div key={`${src}-${i}`} className="poster" aria-hidden={i >= row.length ? 'true' : undefined}>
                <Image src={src} alt={i < row.length ? 'Movie or series poster from the on-demand library' : ''} width={300} height={450} sizes="128px" loading="lazy" unoptimized />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
