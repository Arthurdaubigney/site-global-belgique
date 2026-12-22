import BelgiumMap, { CityLinks } from '@/components/BelgiumMap';
import CtaBand from '@/components/CtaBand';
import PageHero from '@/components/PageHero';
import { REGIONS, pageMetadata } from '@/lib/site';
import Link from 'next/link';

const PATH = '/estimation-antiquites/';

export const metadata = pageMetadata({
  title: 'Estimation d’antiquités en Belgique : carte des villes',
  description:
    'Carte des villes où nous nous déplaçons à domicile : Bruxelles, Anvers, Gand, Liège, Namur, Charleroi, Bruges. Estimation gratuite.',
  path: PATH,
});

export default function Page() {
  return (
    <>
      <PageHero
        title={<>Estimation d’antiquités <em>dans toute la Belgique</em> : nos villes</>}
        lede="Nous n’avons pas de boutique en Belgique : nous nous déplaçons à domicile. Choisissez votre ville sur la carte."
        crumbs={[{ name: 'Villes', path: PATH }]}
      />
      <section className="section band--dark" aria-label="Carte de la Belgique">
        <div className="wrap">
          <BelgiumMap />
        </div>
      </section>
      <section className="section" aria-labelledby="liste-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="liste-title">Toutes les villes où nous nous déplaçons</h2>
          </div>
          <CityLinks all />
          <ul className="chips chips--links" style={{ marginTop: 'var(--s6)' }} aria-label="Régions">
            {REGIONS.map((r) => (
              <li key={r.slug}>
                <Link href={`/${r.slug}/`}>{r.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
