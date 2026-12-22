import Link from 'next/link';
import { CITIES, MAP_ONLY } from '@/lib/cities';
import { BELGIUM_PATH, MAP_VIEW } from '@/lib/belgium-map';

/**
 * Carte de la Belgique : chaque point est un lien vers la page de la ville.
 * Les villes secondaires sont masquées sur mobile (voir .bmap__city--minor) ; la liste de liens
 * sous la carte reste complète pour les visiteurs et les moteurs.
 */
export default function BelgiumMap({ className = '' }: { className?: string }) {
  return (
    <div className={`bmap ${className}`}>
      <svg
        viewBox={`0 0 ${MAP_VIEW.w} ${MAP_VIEW.h}`}
        role="group"
        aria-label="Carte de la Belgique : villes où nous nous déplaçons à domicile"
      >
        <defs>
          <radialGradient id="bmap-fill" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#4a3a2c" />
            <stop offset="100%" stopColor="#2a221a" />
          </radialGradient>
        </defs>
        <path d={BELGIUM_PATH} className="bmap__land" fill="url(#bmap-fill)" />
        {MAP_ONLY.map((c) => {
          const dx = c.label === 'r' ? 15 : c.label === 'l' ? -15 : 0;
          const dy = c.label === 't' ? -17 : c.label === 'b' ? 28 : 7;
          const anchor = c.label === 'r' ? 'start' : c.label === 'l' ? 'end' : 'middle';
          return (
            <Link
              key={c.slug}
              href={`/estimation-antiquites/${c.slug}/`}
              aria-label={`Estimation et rachat à domicile ${c.where}`}
              className={`bmap__city ${c.major ? '' : 'bmap__city--minor'}`}
            >
              <title>{`Estimation d’antiquités ${c.where}`}</title>
              <circle cx={c.x} cy={c.y} r="17" className="bmap__halo" />
              <circle cx={c.x} cy={c.y} r="7.5" className="bmap__dot" />
              <text x={(c.x ?? 0) + dx} y={(c.y ?? 0) + dy} textAnchor={anchor} className="bmap__label">
                {c.name}
              </text>
            </Link>
          );
        })}
      </svg>
    </div>
  );
}

/** Liste de liens complète (accessible, indexable) sous la carte. */
export function CityLinks({ className = '', all = false }: { className?: string; all?: boolean }) {
  const list = all ? CITIES : MAP_ONLY;
  return (
    <ul className={`chips chips--links ${className}`} aria-label="Villes où nous nous déplaçons">
      {list.map((c) => (
        <li key={c.slug}>
          <Link href={`/estimation-antiquites/${c.slug}/`}>{c.name}</Link>
        </li>
      ))}
    </ul>
  );
}
