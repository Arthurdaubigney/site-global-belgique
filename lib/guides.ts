export type Guide = {
  slug: string;
  title: string; // h1
  metaTitle: string;
  description: string;
  lede: string;
  date: string;
  sections: { h: string; p: string[]; list?: string[] }[];
  related: { href: string; label: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: 'vendre-manteau-de-fourrure',
    title: 'Vendre un manteau de fourrure : ce qui fait sa valeur',
    metaTitle: 'Vendre un manteau de fourrure : les critères de valeur',
    description:
      'Vison, astrakan, renard, vintage : les critères de valeur d’un manteau de fourrure et comment le faire estimer gratuitement en Belgique.',
    lede: 'Un manteau de fourrure hérité ou oublié au fond d’un placard a-t-il encore de la valeur ? Cela dépend de six critères, que voici.',
    date: '2026-12-21',
    sections: [
      {
        h: 'Le type de fourrure',
        p: ['Le vison, l’astrakan (karakul), le renard, la loutre, la martre ou le chinchilla ne sont pas demandés de la même façon. La demande varie aussi selon les époques et les modes : une pièce très recherchée il y a trente ans peut l’être moins aujourd’hui, et inversement.'],
      },
      {
        h: 'L’état de la peau et de la doublure',
        p: ['Une fourrure vivante est souple, brillante et ne perd pas son poil. Une peau devenue sèche, cassante ou craquelée perd l’essentiel de sa valeur. La doublure, les boutons et les finitions comptent aussi.'],
        list: ['Le cuir est-il souple quand on le plie légèrement ?', 'Le poil tient-il sans tomber ?', 'La doublure est-elle intacte, sans taches ?', 'Y a-t-il des traces d’humidité ou de mites ?'],
      },
      {
        h: 'La griffe du fourreur ou du créateur',
        p: ['Une étiquette de fourreur reconnu ou de maison de couture donne des repères d’époque et de qualité. Elle se trouve en général dans la doublure, près du col.'],
      },
      {
        h: 'La coupe, l’époque et la taille',
        p: ['Les coupes des années 1950 à 1980 trouvent encore des amateurs, notamment pour des pièces vintage bien conservées. Une taille courante et une coupe portable sont plus faciles à placer qu’une pièce très marquée par son époque.'],
      },
      {
        h: 'Les documents et la réglementation',
        p: ['Certaines espèces sont protégées et leur commerce est encadré (convention CITES). Si vous avez une facture, un certificat ou toute trace d’origine, conservez-la : elle facilite l’examen. Les fourrures synthétiques n’ont pas de valeur de rachat.'],
      },
      {
        h: 'Comment la faire estimer',
        p: ['Photographiez le manteau de face, de dos, la doublure et l’étiquette, puis envoyez-nous ces images avec votre demande. Nous vous répondons par une première estimation, gratuite et sans engagement, et nous pouvons nous déplacer à domicile dans toute la Belgique. En cas de rachat, le paiement se fait par virement bancaire.'],
      },
    ],
    related: [
      { href: '/fourrures/', label: 'Estimation et rachat de fourrures' },
      { href: '/contact/', label: 'Demander une estimation gratuite' },
    ],
  },
  {
    slug: 'bijoux-anciens-ou-vintage',
    title: 'Bijou ancien ou bijou vintage : comment faire la différence',
    metaTitle: 'Bijou ancien ou vintage : comment les reconnaître',
    description:
      'Victorien, Art nouveau, Art déco, années 1960 : repères simples pour distinguer un bijou ancien d’un bijou vintage, et savoir ce qui compte à l’estimation.',
    lede: 'On emploie souvent les deux mots l’un pour l’autre. Ils ne désignent pourtant pas les mêmes bijoux, ni les mêmes critères de valeur.',
    date: '2026-12-21',
    sections: [
      {
        h: 'Ancien : plus de cent ans',
        p: ['On parle de bijou ancien pour une pièce de plus de cent ans : bijoux victoriens, de la Belle Époque, de l’Art nouveau ou du début de l’Art déco. Les camées, les broches, les bijoux de deuil et les parures en sont des exemples courants.'],
      },
      {
        h: 'Vintage : entre vingt et cent ans',
        p: ['Le vintage désigne des bijoux d’une époque révolue, généralement des années 1920 aux années 1990. Il inclut des pièces de créateurs et de maisons de couture, y compris des bijoux fantaisie signés, parfois très recherchés.'],
      },
      {
        h: 'Quelques indices à observer',
        p: ['Aucun indice ne suffit seul, mais plusieurs ensemble orientent déjà l’examen.'],
        list: ['Les fermoirs : les systèmes très simples (épingle, crochet) sont souvent plus anciens.', 'Les signatures, monogrammes et marques de maison, à repérer à la loupe.', 'Le style : lignes courbes et motifs floraux (Art nouveau), géométrie et symétrie (Art déco).', 'Les traces d’usage régulières, qui disent l’âge mieux qu’un aspect trop neuf.', 'L’écrin d’origine, souvent précieux pour dater la pièce.'],
      },
      {
        h: 'Ce qui compte à l’estimation',
        p: ['L’époque, le style, la signature de la maison, l’état de conservation, la qualité des pierres, perles ou émaux, et la présence d’un écrin ou de documents. Un bijou dépareillé, cassé ou incomplet peut encore avoir un intérêt : mieux vaut le faire examiner avant de le jeter ou de le réparer.'],
      },
      {
        h: 'À ne pas faire avant l’estimation',
        p: ['Ne nettoyez pas vos bijoux avec des produits abrasifs et ne les réparez pas vous-même : une restauration maladroite peut abîmer l’émail, les perles ou les montures anciennes. Une simple photographie suffit pour un premier avis.'],
      },
    ],
    related: [
      { href: '/bijoux-anciens/', label: 'Estimation et rachat de bijoux anciens' },
      { href: '/contact/', label: 'Demander une estimation gratuite' },
    ],
  },
  {
    slug: 'succession-fourrures-bijoux-meubles',
    title: 'Succession : que faire des fourrures, bijoux et meubles ?',
    metaTitle: 'Succession : que faire des fourrures, bijoux et meubles',
    description:
      'Lors d’une succession en Belgique, comment estimer et racheter fourrures, bijoux anciens, meubles et tableaux. Les étapes à suivre, sans engagement.',
    lede: 'Après un décès, il faut souvent décider du sort d’objets dont on ignore la valeur. Voici comment aborder la question, étape par étape.',
    date: '2026-12-21',
    sections: [
      {
        h: 'Ne rien jeter, ne rien vendre dans l’urgence',
        p: ['Les fourrures, bijoux, tableaux, pendules et meubles de famille se dévalorisent rarement en quelques semaines, mais se perdent vite lors d’un débarras précipité. Prenez le temps d’un inventaire et de quelques photographies.'],
      },
      {
        h: 'Dresser un premier inventaire',
        p: ['Listez les pièces par catégories et photographiez-les : une vue d’ensemble et un détail (signature, étiquette, marque). C’est suffisant pour une première estimation à distance.'],
        list: ['Fourrures : manteaux, étoles, cols, manchons', 'Bijoux anciens, vintage ou de créateur, avec leurs écrins', 'Tableaux, dessins, gravures', 'Mobilier ancien, pendules, objets d’art, porcelaines'],
      },
      {
        h: 'Faire estimer sur place',
        p: ['Nous nous déplaçons à domicile dans toute la Belgique pour examiner les objets chez vous, sur rendez-vous. L’estimation est gratuite et sans engagement. Vous restez libre de vendre à qui vous voulez, de passer par une salle des ventes ou de garder certaines pièces.'],
      },
      {
        h: 'Estimation et rachat, sans confusion',
        p: ['Nous estimons les objets et pouvons vous proposer le rachat de tout ou partie. Le règlement de la succession et le partage entre héritiers relèvent du notaire : c’est à lui qu’il faut s’adresser pour ces questions juridiques. En cas de rachat, le paiement se fait par virement bancaire uniquement.'],
      },
    ],
    related: [
      { href: '/rachat-succession/', label: 'Estimation et rachat lors d’une succession' },
      { href: '/fourrures/', label: 'Fourrures' },
      { href: '/bijoux-anciens/', label: 'Bijoux anciens' },
    ],
  },
  {
    slug: 'estimation-gratuite-a-domicile',
    title: 'Estimation d’antiquités à domicile : comment ça se passe',
    metaTitle: 'Estimation d’antiquités à domicile : déroulement',
    description:
      'De la première photographie à l’offre de rachat : le déroulement d’une estimation gratuite d’antiquités, de fourrures et de bijoux à domicile en Belgique.',
    lede: 'Faire estimer un objet chez soi, sans le déplacer ni s’engager : voici les étapes d’une estimation à domicile.',
    date: '2026-12-21',
    sections: [
      {
        h: '1. Vous nous écrivez',
        p: ['Remplissez le formulaire de demande avec quelques lignes et quelques photographies : l’objet entier, les détails, les signatures ou étiquettes.'],
      },
      {
        h: '2. Nous examinons votre demande',
        p: ['Nous regardons ce que vous nous envoyez et vous disons si la pièce nous intéresse et si un déplacement est utile.'],
      },
      {
        h: '3. Nous nous déplaçons chez vous',
        p: ['Nous venons à votre domicile, sur rendez-vous, dans toute la Belgique : en Région bruxelloise, en Wallonie et en Flandre. Vous n’avez rien à transporter.'],
      },
      {
        h: '4. Estimation, puis offre si vous le souhaitez',
        p: ['L’estimation est gratuite et sans engagement. Si vous souhaitez vendre, nous formulons une offre de rachat que vous êtes libre de refuser. En cas d’accord, le paiement se fait par virement bancaire.'],
      },
    ],
    related: [
      { href: '/collections/', label: 'Ce que nous estimons' },
      { href: '/estimation-antiquites/', label: 'Villes où nous nous déplaçons' },
    ],
  },
  {
    slug: 'salle-des-ventes-ou-rachat',
    title: 'Salle des ventes, antiquaire ou rachat à domicile : que choisir ?',
    metaTitle: 'Salle des ventes ou rachat d’antiquités : que choisir ?',
    description:
      'Vendre des antiquités, fourrures ou bijoux anciens en Belgique : salle des ventes, antiquaire ou rachat à domicile. Avantages, délais et points de vigilance.',
    lede: 'Plusieurs voies existent pour vendre un objet ancien en Belgique. Chacune a ses atouts et ses contraintes : voici comment s’y retrouver.',
    date: '2026-12-21',
    sections: [
      {
        h: 'La salle des ventes',
        p: ['Elle met votre objet en concurrence entre plusieurs acheteurs, mais demande du temps : dépôt, catalogue, vacation, puis règlement après la vente. Des frais s’appliquent, et un objet peut ne pas trouver preneur.'],
      },
      {
        h: 'L’antiquaire ou le brocanteur',
        p: ['Il peut racheter directement une pièce qui correspond à sa clientèle, souvent dans sa spécialité. Il faut alors se déplacer avec l’objet ou lui envoyer des photographies.'],
      },
      {
        h: 'Le rachat à domicile',
        p: ['Nous nous déplaçons chez vous, à Bruxelles, en Wallonie ou en Flandre, nous examinons les objets sur place et vous proposons une estimation gratuite, puis une offre de rachat si vous le souhaitez. Vous restez libre de refuser. Le paiement se fait par virement bancaire.'],
      },
      {
        h: 'Quelques réflexes avant de vendre',
        p: ['Quelle que soit la voie choisie, ces précautions évitent les mauvaises surprises.'],
        list: ['Faire estimer l’objet avant toute décision', 'Comparer deux avis si l’objet semble important', 'Ne pas nettoyer ni restaurer soi-même', 'Conserver factures, certificats et écrins', 'Exiger un paiement traçable : virement bancaire'],
      },
    ],
    related: [
      { href: '/rachat-succession/', label: 'Estimation et rachat à domicile' },
      { href: '/estimation-antiquites/', label: 'Villes où nous nous déplaçons' },
    ],
  },
  {
    slug: 'succession-belgique-inventaire-objets',
    title: 'Succession en Belgique : inventaire et estimation des objets',
    metaTitle: 'Succession en Belgique : inventaire des objets d’art',
    description:
      'Succession en Belgique : comment inventorier et faire estimer meubles, tableaux, bijoux anciens et fourrures avant le notaire. Étapes simples, sans engagement.',
    lede: 'Dans une succession, les objets de la maison doivent souvent être inventoriés et évalués. Voici comment préparer cette étape, en lien avec le notaire.',
    date: '2026-12-21',
    sections: [
      {
        h: 'Le rôle du notaire',
        p: ['C’est le notaire qui règle la succession et qui encadre le partage entre héritiers. Nous n’intervenons pas sur ces aspects juridiques : nous estimons les objets et pouvons proposer leur rachat.'],
      },
      {
        h: 'Pourquoi faire estimer les objets',
        p: ['Une estimation écrite des meubles, tableaux, bijoux anciens, fourrures et objets d’art donne un repère partagé à tous les héritiers. Elle évite de vendre trop vite ou de jeter des pièces de valeur.'],
      },
      {
        h: 'Préparer la visite',
        p: ['Rassemblez les objets ou photographiez-les pièce par pièce, notez les dimensions des meubles et des tableaux et retrouvez les documents éventuels : factures, certificats, écrins.'],
        list: ['Photographier chaque pièce et les marques ou signatures', 'Regrouper les bijoux et les fourrures', 'Ne pas nettoyer ni déplacer les pièces fragiles', 'Prévenir les autres héritiers de la visite'],
      },
      {
        h: 'Estimation puis rachat, si vous le souhaitez',
        p: ['Nous nous déplaçons à domicile dans toute la Belgique, du Brabant wallon à la Flandre. L’estimation est gratuite et sans engagement. Si vous décidez de vendre tout ou partie des objets, le paiement se fait par virement bancaire.'],
      },
    ],
    related: [
      { href: '/rachat-succession/', label: 'Estimation et rachat lors d’une succession' },
      { href: '/guides/succession-fourrures-bijoux-meubles/', label: 'Succession : fourrures, bijoux et meubles' },
    ],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
