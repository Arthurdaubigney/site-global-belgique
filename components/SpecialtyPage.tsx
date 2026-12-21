import Link from 'next/link';
import Button from './Button';
import CtaBand from './CtaBand';
import Faq, { type FaqItem } from './Faq';
import JsonLd from './JsonLd';
import PageHero from './PageHero';
import Photo from './Photo';
import { CityLinks } from './BelgiumMap';
import { GUIDES } from '@/lib/guides';
import { faqSchema, serviceSchema } from '@/lib/schema';
import { CTA, type Img } from '@/lib/site';

export type SpecialtyProps = {
  path: string;
  title: React.ReactNode;
  lede: string;
  serviceName: string;
  serviceDesc: string;
  img: Img;
  imgRatio?: string;
  introTitle: string;
  intro: string[];
  introPoints: string[];
  typesTitle: string;
  types: { name: string; text: string }[];
  criteriaTitle: string;
  criteria: string[];
  note?: string;
  faq: FaqItem[];
  guides: string[];
};

export default function SpecialtyPage(p: SpecialtyProps) {
  const guides = GUIDES.filter((g) => p.guides.includes(g.slug));
  return (
    <>
      <PageHero title={p.title} lede={p.lede} crumbs={[{ name: p.serviceName, path: p.path }]} />

      <section className="section band--soft" aria-labelledby="intro-title">
        <div className="wrap split">
          <div className="split__text">
            <h2 id="intro-title">{p.introTitle}</h2>
            <div className="prose">
              {p.intro.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <ul className="checks">
              {p.introPoints.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="actions">
              <Button href={CTA.href}>{CTA.primary}</Button>
            </div>
          </div>
          <Photo img={p.img} ratio={p.imgRatio} />
        </div>
      </section>

      <section className="section" aria-labelledby="types-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="types-title">{p.typesTitle}</h2>
          </div>
          <ul className="spec-types">
            {p.types.map((t) => (
              <li key={t.name}>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section band--soft" aria-labelledby="criteres-title">
        <div className="wrap split">
          <div className="split__text">
            <h2 id="criteres-title">{p.criteriaTitle}</h2>
            <ul className="checks">
              {p.criteria.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            {p.note && <p className="prose">{p.note}</p>}
          </div>
          <div className="split__text">
            <h2 className="h3">Nous nous déplaçons chez vous, partout en Belgique</h2>
            <p className="prose">
              Pas de boutique ni de bureau en Belgique : nous venons à votre domicile, sur rendez-vous. L’estimation est
              gratuite et sans engagement. En cas de rachat, le paiement se fait par virement bancaire uniquement.
            </p>
            <CityLinks />
          </div>
        </div>
      </section>

      {guides.length > 0 && (
        <section className="section" aria-labelledby="guides-title">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="guides-title">Nos guides sur le sujet</h2>
            </div>
            <div className="grid grid--2">
              {guides.map((g) => (
                <Link key={g.slug} href={`/guides/${g.slug}/`} className="card">
                  <div className="card__body">
                    <h3>{g.title}</h3>
                    <p>{g.lede}</p>
                    <span className="card__more">Lire le guide</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section band--soft" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="faq-title">Vos questions</h2>
          </div>
          <Faq items={p.faq} />
        </div>
      </section>

      <CtaBand />
      <JsonLd data={[serviceSchema(p.serviceName, p.serviceDesc, p.path), faqSchema(p.faq)]} />
    </>
  );
}
