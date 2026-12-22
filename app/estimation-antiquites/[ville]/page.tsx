import Link from 'next/link';
import { notFound } from 'next/navigation';
import Button from '@/components/Button';
import CtaBand from '@/components/CtaBand';
import Faq, { type FaqItem } from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { CITIES, cityBySlug } from '@/lib/cities';
import { faqSchema, serviceSchema } from '@/lib/schema';
import { CTA, REGIONS, pageMetadata } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return CITIES.map((c) => ({ ville: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ ville: string }> }) {
  const c = cityBySlug((await params).ville);
  if (!c) return {};
  return pageMetadata({
    title:
      `Estimation antiquités, fourrures et bijoux ${c.where}`.length <= 62
        ? `Estimation antiquités, fourrures et bijoux ${c.where}`
        : `Estimation antiquités et fourrures ${c.where}`,
    description: `Nous nous déplaçons ${c.where} pour estimer et racheter antiquités, tableaux, fourrures et bijoux anciens. Estimation gratuite à domicile.`,
    path: `/estimation-antiquites/${c.slug}/`,
  });
}

export default async function Page({ params }: { params: Promise<{ ville: string }> }) {
  const c = cityBySlug((await params).ville);
  if (!c) notFound();
  const path = `/estimation-antiquites/${c.slug}/`;
  const region = REGIONS.find((r) => r.slug === c.region)!;
  const neighbours = CITIES.filter((o) => o.region === c.region && o.slug !== c.slug);
  const faq: FaqItem[] = [
    { q: `Vous déplacez-vous ${c.where} ?`, a: `Oui, nous nous déplaçons à domicile ${c.where} et dans les communes voisines (${c.nearby.slice(0, 4).join(', ')}…), sur rendez-vous. Nous n’avons pas de boutique ni de bureau ${c.where} : nous venons chez vous.` },
    { q: `L’estimation ${c.where} est-elle gratuite ?`, a: 'Oui. L’estimation est gratuite et sans engagement. Vous restez libre de vendre, de passer par une salle des ventes ou de conserver vos objets.' },
    { q: `Que pouvez-vous estimer ${c.where} ?`, a: 'Tableaux anciens et modernes, mobilier ancien, manteaux de fourrure, bijoux anciens et vintage, argenterie, horlogerie, porcelaines et pièces de collection.' },
    { q: 'Comment êtes-vous payé en cas de rachat ?', a: 'Le paiement se fait par virement bancaire uniquement, jamais en espèces.' },
  ];
  return (
    <>
      <PageHero
        title={<>Estimation d’antiquités, de <em>fourrures et de bijoux anciens</em> {c.where}</>}
        lede={`Nous nous déplaçons chez vous ${c.where} pour estimer gratuitement vos objets et, si vous le souhaitez, vous proposer un rachat.`}
        crumbs={[
          { name: 'Villes', path: '/estimation-antiquites/' },
          { name: c.name, path },
        ]}
      />

      <section className="section band--soft" aria-labelledby="intro-title">
        <div className="wrap split">
          <div className="split__text">
            <h2 id="intro-title">Estimation et rachat à domicile {c.where}</h2>
            <div className="prose">
              <p>{c.note}</p>
              <p>
                Nous n’avons pas de boutique ni de bureau {c.where} : nous nous déplaçons à votre domicile ({c.region === 'bruxelles' ? c.province : `${c.province}, ${region.name}`}), sur rendez-vous. Vous n’avez rien à transporter.
              </p>
            </div>
            <div className="actions">
              <Button href={CTA.href}>{CTA.primary}</Button>
            </div>
          </div>
          <div className="split__text">
            <h2 className="h3">Ce que nous estimons {c.where}</h2>
            <ul className="checks">
              <li>
                <Link href="/fourrures/" className="ulink">Manteaux de fourrure</Link> : vison, astrakan, renard, vintage
              </li>
              <li>
                <Link href="/bijoux-anciens/" className="ulink">Bijoux anciens et vintage</Link> : broches, camées, parures
              </li>
              <li>
                <Link href="/collections/#tableaux" className="ulink">Tableaux</Link> et <Link href="/collections/#mobilier" className="ulink">mobilier ancien</Link>
              </li>
              <li>
                <Link href="/rachat-succession/" className="ulink">Estimation et rachat lors d’une succession</Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="communes-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="communes-title">Communes et quartiers proches de {c.name} où nous nous déplaçons</h2>
          </div>
          <ul className="chips" aria-label={`Communes proches de ${c.name}`}>
            {[c.name, ...c.nearby].map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <p className="prose" style={{ marginTop: 'var(--s6)' }}>
            Autres villes en {region.name} :{' '}
            {neighbours.map((n, i) => (
              <span key={n.slug}>
                {i > 0 && ', '}
                <Link href={`/estimation-antiquites/${n.slug}/`} className="ulink">
                  {n.name}
                </Link>
              </span>
            ))}
            . <Link href={`/${region.slug}/`} className="ulink">Voir toute la région</Link> ou la{' '}
            <Link href="/estimation-antiquites/" className="ulink">carte des villes</Link>.
          </p>
        </div>
      </section>

      <section className="section band--soft" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="faq-title">Estimation {c.where} : vos questions</h2>
          </div>
          <Faq items={faq} />
        </div>
      </section>

      <CtaBand title={`Faites estimer vos objets ${c.where}`} />
      <JsonLd
        data={[
          serviceSchema(`Estimation et rachat d’antiquités, fourrures et bijoux anciens ${c.where}`, `Estimation et rachat à domicile ${c.where}.`, path),
          faqSchema(faq),
        ]}
      />
    </>
  );
}
