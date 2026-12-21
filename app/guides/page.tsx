import Link from 'next/link';
import CtaBand from '@/components/CtaBand';
import PageHero from '@/components/PageHero';
import { GUIDES } from '@/lib/guides';
import { pageMetadata } from '@/lib/site';

const PATH = '/guides/';

export const metadata = pageMetadata({
  title: 'Guides : fourrures, bijoux anciens, succession, estimation',
  description:
    'Nos guides pratiques : vendre un manteau de fourrure, reconnaître un bijou ancien ou vintage, gérer une succession, comprendre une estimation à domicile.',
  path: PATH,
});

export default function Page() {
  return (
    <>
      <PageHero
        title={<>Guides pratiques : <em>fourrures, bijoux, succession</em></>}
        lede="Des réponses simples aux questions que l’on nous pose le plus souvent."
        crumbs={[{ name: 'Guides', path: PATH }]}
        cta={false}
      />
      <section className="section band--soft" aria-label="Liste des guides">
        <div className="wrap">
          <div className="grid grid--2">
            {GUIDES.map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}/`} className="card">
                <div className="card__body">
                  <h2 className="h3">{g.title}</h2>
                  <p>{g.lede}</p>
                  <span className="card__more">Lire le guide</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
