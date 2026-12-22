import Button from '@/components/Button';
import Faq, { type FaqItem } from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import { IMG } from '@/lib/images';
import { faqSchema, serviceSchema } from '@/lib/schema';
import { CTA, pageMetadata } from '@/lib/site';

const PATH = '/collections/';

export const metadata = pageMetadata({
  title: 'Tableaux, mobilier, fourrures, bijoux anciens : estimation',
  description:
    'Estimation et rachat de tableaux, mobilier ancien, fourrures, bijoux anciens, argenterie, horlogerie et pièces de collection, à domicile en Belgique.',
  path: PATH,
  image: '/img/tableaux-1200.jpg',
});

const FAQ: FaqItem[] = [
  {
    q: 'Que faut-il envoyer pour une première estimation ?',
    a: 'Quelques photographies nettes (vue d’ensemble, signature ou marque, détails, éventuels défauts), les dimensions approximatives et, si vous les avez, les factures ou souvenirs de provenance.',
  },
  {
    q: 'L’estimation se fait-elle chez moi ?',
    a: 'Oui. Nous nous déplaçons à domicile dans toute la Belgique pour examiner les objets sur place. Nous n’avons pas de boutique ni de bureau en Belgique.',
  },
  {
    q: 'L’estimation m’engage-t-elle à vendre ?',
    a: 'Non. L’estimation est gratuite et sans engagement. Vous décidez ensuite librement de vendre, de conserver l’objet ou de passer par une salle des ventes.',
  },
];

const SECTIONS = [
  {
    id: 'fourrures',
    kicker: 'Fourrures',
    title: 'Manteaux de fourrure, étoles et fourrures vintage',
    img: IMG.fourrure,
    ratio: '4/5',
    text: [
      'Vison, astrakan, renard, loutre, martre : manteaux, vestes, étoles, cols et manchons, anciens ou vintage.',
      'Nous examinons le type de fourrure, la souplesse du cuir, la doublure et la griffe du fourreur ou du créateur.',
    ],
    points: ['Manteaux de vison et d’astrakan', 'Étoles, cols, manchons et toques', 'Fourrures de succession'],
    more: { href: '/fourrures/', label: 'Estimation de fourrures' },
  },
  {
    id: 'bijoux',
    kicker: 'Bijoux anciens',
    title: 'Bijoux anciens, vintage et de créateur',
    img: IMG.camee_pendentif,
    ratio: '1/1',
    text: [
      'Broches, camées, parures, colliers de perles, bagues, bracelets, bijoux Art nouveau et Art déco, bijoux vintage signés.',
      'Nous regardons le style, la signature, les pierres, perles ou émaux, l’état et l’écrin d’origine.',
    ],
    points: ['Broches et camées anciens', 'Bijoux Art nouveau et Art déco', 'Bijoux vintage de créateur'],
    more: { href: '/bijoux-anciens/', label: 'Estimation de bijoux anciens' },
  },
  {
    id: 'tableaux',
    kicker: 'Tableaux',
    title: 'Tableaux anciens, flamands et modernes',
    img: IMG.tableaux,
    ratio: '4/3',
    text: [
      'Natures mortes, paysages, portraits, scènes de genre : l’école flamande et hollandaise du XVIIe siècle, mais aussi la peinture belge du XIXe et les œuvres modernes.',
      'Nous examinons le support, la touche, les signatures et l’historique des ventes pour situer chaque tableau.',
    ],
    points: ['Huiles, aquarelles, dessins, gravures', 'Écoles flamande, hollandaise et belge', 'Cadres anciens et dorures'],
  },
  {
    id: 'mobilier',
    kicker: 'Mobilier',
    title: 'Mobilier ancien et meubles estampillés',
    img: IMG.mobilier,
    ratio: '4/3',
    text: [
      'Commodes, secrétaires, bureaux, cabinets, sièges et tables, du XVIIe siècle à l’Art nouveau.',
      'L’estampille, le placage, la marqueterie, les bronzes et les restaurations influencent la valeur : nous les relevons un à un.',
    ],
    points: ['Estampilles et signatures', 'Marqueterie, bronzes dorés, marbres', 'Boiseries et éléments anciens'],
  },
  {
    id: 'argenterie',
    kicker: 'Argenterie',
    title: 'Argenterie, orfèvrerie et poinçons',
    img: IMG.argenterie,
    ratio: '4/3',
    text: [
      'Services à thé et à café, ménagères, plats, chandeliers et pièces de forme, belges ou européens, en argent massif ou en métal argenté.',
      'Les poinçons, le titre et le poids aident à établir l’origine et la valeur.',
    ],
    points: ['Poinçons de différentes origines', 'Ménagères complètes et pièces isolées', 'Vermeil, étain, métal argenté'],
  },
  {
    id: 'horlogerie',
    kicker: 'Horlogerie',
    title: 'Horlogerie ancienne : pendules, cartels, montres',
    img: IMG.horlogerie,
    ratio: '4/5',
    text: [
      'Pendules de cheminée, cartels, horloges de parquet, régulateurs et montres de gousset, signés ou non, en état de marche ou à restaurer.',
      'Nous examinons le mouvement, le cadran, le boîtier et les signatures d’horlogers.',
    ],
    points: ['Mouvements signés', 'Bronzes dorés, marbres, écailles', 'Montres de gousset et de col'],
  },
  {
    id: 'objets-d-art',
    kicker: 'Objets d’art',
    title: 'Porcelaines, bronzes et objets d’art',
    img: IMG.porcelaine,
    ratio: '4/5',
    text: [
      'Sèvres, Meissen, Delft, faïences, cristaux, verreries, bronzes d’édition, ivoires anciens et arts d’Asie.',
      'Nous recherchons la marque, la manufacture, la date et l’état, et signalons les réparations qui pèsent sur la valeur.',
    ],
    points: ['Porcelaines et faïences marquées', 'Bronzes d’édition et sculptures', 'Verreries, cristaux, émaux'],
  },
  {
    id: 'collection',
    kicker: 'Collection',
    title: 'Pièces de collection et cabinets de curiosités',
    img: IMG.cabinet,
    ratio: '4/3',
    text: [
      'Cabinets de collectionneur, tapisseries, livres rares et reliures, médailles, armes anciennes, curiosités scientifiques.',
      'Pour les ensembles importants, nous les examinons sur place avant de vous faire une offre.',
    ],
    points: ['Tapisseries et textiles anciens', 'Livres rares, manuscrits, cartes', 'Collections complètes d’amateur'],
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        title={<>Tableaux, mobilier, fourrures, bijoux anciens&nbsp;: <em>ce que nous estimons</em></>}
        lede="Huit familles d’objets que nous estimons et rachetons. Nous nous déplaçons à domicile dans toute la Belgique."
        crumbs={[{ name: 'Collections', path: PATH }]}
      />
      {SECTIONS.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`section ${i % 2 === 0 ? 'band--soft' : ''}`}
          aria-labelledby={`${s.id}-title`}
        >
          <div className={`wrap split ${i % 2 ? 'split--rev' : ''}`}>
            <Photo img={s.img} />
            <div className="split__text">
              <h2 id={`${s.id}-title`}>{s.title}</h2>
              <div className="prose">
                {s.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <ul className="checks">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="actions">
                <Button href={s.more?.href ?? CTA.href} variant="line">
                  {s.more?.label ?? 'Faire estimer une pièce'}
                </Button>
              </div>
            </div>
          </div>
        </section>
      ))}
      <section className="section band--soft" aria-labelledby="demarche-title">
        <div className="wrap split">
          <div className="split__text">
            <h2 id="demarche-title">Une estimation fondée sur l’objet</h2>
            <div className="prose">
              <p>
                Chaque estimation gratuite repose sur l’identification de l’objet : auteur ou atelier, époque,
                matériaux, signature ou marque, état de conservation et restaurations. Elle est confrontée aux
                résultats récents des ventes publiques.
              </p>
              <p>
                Si l’objet nous intéresse, nous pouvons aussi vous faire une offre de rachat, que vous êtes libre de
                refuser.
              </p>
            </div>
          </div>
          <Faq items={FAQ} />
        </div>
      </section>
      <CtaBand />
      <JsonLd
        data={[serviceSchema(
          'Expertise de tableaux, mobilier, fourrures, bijoux anciens et horlogerie',
          'Huit domaines d’expertise : tableaux, mobilier, fourrures, bijoux anciens, argenterie, horlogerie, porcelaines et pièces de collection.',
          PATH,
        ), faqSchema(FAQ)]}
      />
    </>
  );
}
