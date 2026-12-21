import SpecialtyPage from '@/components/SpecialtyPage';
import { IMG } from '@/lib/images';
import { pageMetadata } from '@/lib/site';

const PATH = '/fourrures/';

export const metadata = pageMetadata({
  title: 'Rachat et estimation de manteau de fourrure en Belgique',
  description:
    'Estimation gratuite et rachat de manteaux de fourrure, vison, astrakan, renard, vintage. Nous nous déplaçons à domicile dans toute la Belgique.',
  path: PATH,
  image: '/img/fourrure-1200.jpg',
});

export default function Page() {
  return (
    <SpecialtyPage
      path={PATH}
      title={<>Estimation et rachat de <em>manteaux de fourrure</em>, à domicile en Belgique</>}
      lede="Manteau de vison, astrakan, renard, étole, fourrure vintage ou de succession : nous les examinons chez vous et vous disons honnêtement ce qu’ils valent."
      serviceName="Estimation et rachat de fourrures"
      serviceDesc="Estimation gratuite et rachat de manteaux de fourrure, étoles, cols et fourrures vintage, à domicile dans toute la Belgique."
      img={IMG.fourrure}
      imgRatio="0.8"
      introTitle="La fourrure, une de nos spécialités"
      intro={[
        'Nous connaissons bien la fourrure : types de peaux, coupes, griffes de fourreurs et de maisons de couture, signes de vieillissement du cuir. Nous examinons chaque pièce avant de formuler une estimation.',
        'Que vous souhaitiez vendre un manteau de fourrure, connaître la valeur d’un manteau hérité ou faire estimer plusieurs pièces lors d’une succession, nous venons chez vous.',
      ]}
      introPoints={[
        'Estimation gratuite et sans engagement',
        'Examen à domicile, partout en Belgique',
        'Offre de rachat si vous le souhaitez, paiement par virement',
      ]}
      typesTitle="Les fourrures que nous estimons et rachetons"
      types={[
        { name: 'Manteaux de vison', text: 'Manteaux longs, trois-quarts, vestes et fourrures de créateur ou de fourreur.' },
        { name: 'Astrakan et karakul', text: 'Manteaux et vestes en agneau de Perse, très présents dans les successions.' },
        { name: 'Renard, martre, loutre', text: 'Manteaux, cols, étoles et palatines, selon l’état et la demande du moment.' },
        { name: 'Fourrures vintage', text: 'Pièces des années 1950 à 1980, coupes d’époque, fourrures de maisons connues.' },
        { name: 'Étoles, cols et manchons', text: 'Accessoires anciens ou plus récents, isolés ou en ensemble.' },
        { name: 'Toques, gilets, bordures', text: 'Petites pièces et garnitures de fourrure, estimées avec les autres objets.' },
      ]}
      criteriaTitle="Ce qui fait la valeur d’un manteau de fourrure"
      criteria={[
        'Le type de fourrure et sa qualité',
        'L’état du cuir : souplesse, absence de craquelures, poil qui tient',
        'La griffe du fourreur ou de la maison de couture',
        'La coupe, l’époque et la taille',
        'La doublure et les finitions',
        'La demande actuelle sur le marché',
      ]}
      note="Certaines espèces sont protégées et leur commerce est encadré (convention CITES) ; nous le vérifions à l’examen. Nous ne rachetons pas les fourrures synthétiques."
      guides={['vendre-manteau-de-fourrure', 'succession-fourrures-bijoux-meubles']}
      faq={[
        { q: 'Un vieux manteau de fourrure a-t-il encore de la valeur ?', a: 'Cela dépend du type de fourrure, de son état et de la demande. Certaines pièces bien conservées restent recherchées, d’autres non. Nous vous le disons franchement après examen, sans engagement.' },
        { q: 'Comment faire estimer un manteau de fourrure ?', a: 'Envoyez-nous des photographies de face, de dos, de la doublure et de l’étiquette. Nous vous répondons avec une première estimation, puis nous pouvons nous déplacer à domicile.' },
        { q: 'Rachetez-vous les manteaux de fourrure d’une succession ?', a: 'Oui, nous estimons les fourrures avec les autres objets de la succession et pouvons proposer le rachat de tout ou partie. Le partage entre héritiers relève du notaire.' },
        { q: 'Comment conserver un manteau de fourrure avant de le vendre ?', a: 'Gardez-le dans un endroit frais, sec et aéré, sur un cintre large, dans une housse respirante, loin de la chaleur et de l’humidité. Évitez les sacs plastique.' },
        { q: 'Comment êtes-vous payé en cas de rachat ?', a: 'Le paiement se fait par virement bancaire uniquement, jamais en espèces.' },
      ]}
    />
  );
}
