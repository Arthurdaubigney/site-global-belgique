import SpecialtyPage from '@/components/SpecialtyPage';
import { IMG } from '@/lib/images';
import { pageMetadata } from '@/lib/site';

const PATH = '/bijoux-anciens/';

export const metadata = pageMetadata({
  title: 'Estimation et rachat de bijoux anciens et vintage en Belgique',
  description:
    'Estimation gratuite et rachat de bijoux anciens, vintage, Art déco et de créateur : broches, camées, parures. Nous venons à domicile en Belgique.',
  path: PATH,
  });

export default function Page() {
  return (
    <SpecialtyPage
      path={PATH}
      title={<>Estimation et rachat de <em>bijoux anciens</em> et vintage, à domicile en Belgique</>}
      lede="Broches, camées, parures, bijoux Art nouveau, Art déco ou de créateur : nous examinons vos bijoux anciens chez vous et vous en proposons une estimation gratuite."
      serviceName="Estimation et rachat de bijoux anciens"
      serviceDesc="Estimation gratuite et rachat de bijoux anciens, vintage et de créateur, à domicile dans toute la Belgique."
      img={IMG.camee_pendentif}
      imgRatio="0.9"
      introTitle="Bijoux anciens et vintage : un regard de spécialiste"
      intro={[
        'Un bijou ancien se lit comme un objet d’art : son style, sa signature, ses matériaux, ses traces d’usage. Nous les étudions un à un pour situer l’époque et la qualité de chaque pièce.',
        'Bijoux hérités d’une grand-mère, parures de famille, bijoux vintage de créateur ou bijoux d’une succession : nous nous déplaçons chez vous pour les examiner.',
      ]}
      introPoints={[
        'Estimation gratuite et sans engagement',
        'Examen à domicile, partout en Belgique',
        'Offre de rachat si vous le souhaitez, paiement par virement',
      ]}
      typesTitle="Les bijoux que nous estimons et rachetons"
      types={[
        { name: 'Broches et camées', text: 'Camées sur coquillage ou pierre dure, broches victoriennes, pendentifs ciselés.' },
        { name: 'Parures et colliers', text: 'Parures complètes ou dépareillées, colliers de perles, sautoirs, pendentifs.' },
        { name: 'Bagues et bracelets', text: 'Bagues anciennes, bracelets rigides ou articulés, bijoux de deuil.' },
        { name: 'Art nouveau et Art déco', text: 'Pièces à motifs floraux, émaux, lignes géométriques des années 1920 et 1930.' },
        { name: 'Bijoux vintage de créateur', text: 'Pièces signées de maisons connues, y compris les bijoux fantaisie recherchés.' },
        { name: 'Montres anciennes', text: 'Montres de col et de gousset, signées ou non, en état de marche ou à restaurer.' },
      ]}
      criteriaTitle="Ce qui compte à l’estimation d’un bijou ancien"
      criteria={[
        'L’époque et le style : victorien, Belle Époque, Art nouveau, Art déco, vintage',
        'La signature ou la marque de la maison',
        'La qualité des pierres, perles, émaux et ciselures',
        'L’état de conservation et les éventuelles réparations',
        'L’écrin d’origine, les factures et les documents',
        'Le marché actuel et la demande des collectionneurs',
      ]}
      note="Ne nettoyez pas vos bijoux anciens avec des produits abrasifs et ne les faites pas réparer avant l’estimation : une restauration maladroite peut leur faire perdre de l’intérêt."
      guides={['bijoux-anciens-ou-vintage', 'succession-fourrures-bijoux-meubles']}
      faq={[
        { q: 'Quelle est la différence entre un bijou ancien et un bijou vintage ?', a: 'Un bijou ancien a plus de cent ans ; un bijou vintage date d’une époque révolue, généralement des années 1920 aux années 1990. Les deux peuvent avoir de l’intérêt à l’estimation.' },
        { q: 'Faites-vous estimer des bijoux cassés ou dépareillés ?', a: 'Oui. Un bijou cassé, incomplet ou dépareillé peut encore présenter un intérêt. Faites-le examiner avant de le réparer ou de le jeter.' },
        { q: 'Comment faire estimer un bijou ancien ?', a: 'Envoyez quelques photographies nettes : le bijou entier, le fermoir, les marques et l’écrin. Nous vous répondons avec une première estimation gratuite, puis nous pouvons nous déplacer à domicile.' },
        { q: 'Rachetez-vous les bijoux d’une succession ?', a: 'Oui, nous estimons les bijoux avec les autres objets de la succession et pouvons proposer le rachat de tout ou partie. Le partage entre héritiers relève du notaire.' },
        { q: 'Comment êtes-vous payé en cas de rachat ?', a: 'Le paiement se fait par virement bancaire uniquement, jamais en espèces.' },
      ]}
    />
  );
}
