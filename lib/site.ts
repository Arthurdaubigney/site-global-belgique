import type { Metadata } from 'next';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.maison-antiquaire-belgique.be'
).replace(/\/$/, '');

export const BRAND = {
  name: 'Maison Antiquaire',
  tagline: 'Estimation et rachat d’antiquités, fourrures et bijoux anciens à domicile dans toute la Belgique',
};

/** Coordonnées : renseignées dans Vercel (Settings → Environment Variables) ou ici. */
const phone = (process.env.NEXT_PUBLIC_PHONE || '').trim();
const email = (process.env.NEXT_PUBLIC_EMAIL || '').trim();
export const CONTACT = {
  phone,
  phoneHref: phone ? `tel:${phone.replace(/[^+\d]/g, '')}` : '',
  email,
  /** Marqueurs visibles uniquement dans les pages juridiques tant que les valeurs manquent. */
  phoneLegal: phone || '[NUMÉRO BELGE +32…]',
  emailLegal: email || '[EMAIL]',
};

export const PUBLISHER = {
  name: 'François SECULA',
  status: 'entrepreneur individuel',
  siren: '529 601 486',
  address: '21 rue du Docteur Tassin, 21200 Beaune, France',
  host: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis',
};

export const TRAVEL = 'Nous nous déplaçons à domicile dans toute la Belgique.';

export const CTA = {
  primary: 'Demander une expertise gratuite',
  secondary: 'Contacter notre cabinet',
  href: '/contact/',
};

export const NAV = [
  { href: '/expertise-estimation/', label: 'Expertise' },
  { href: '/rachat-succession/', label: 'Rachat & succession' },
  { href: '/collections/', label: 'Collections' },
  { href: '/bruxelles/', label: 'Bruxelles' },
  { href: '/wallonie/', label: 'Wallonie' },
  { href: '/flandre/', label: 'Flandre' },
  { href: '/la-maison/', label: 'La Maison' },
];

/** Menu principal : les trois régions sont regroupées dans un seul point « Régions ». */
/** Sous-menu « Expertise » : fourrures et bijoux anciens en font partie. */
export const NAV_EXPERTISE = [
  { href: '/expertise-estimation/', label: 'Notre démarche d’expertise' },
  { href: '/fourrures/', label: 'Fourrures' },
  { href: '/bijoux-anciens/', label: 'Bijoux anciens' },
  { href: '/collections/', label: 'Tableaux, mobilier, objets d’art' },
];

/** Liens à plat (pied de page). */
export const NAV_MAIN = [
  { href: '/expertise-estimation/', label: 'Expertise' },
  { href: '/fourrures/', label: 'Fourrures' },
  { href: '/bijoux-anciens/', label: 'Bijoux anciens' },
  { href: '/rachat-succession/', label: 'Rachat & succession' },
  { href: '/la-maison/', label: 'La Maison' },
];

/** Liens secondaires (pied de page). */
export const NAV_MORE = [
  { href: '/collections/', label: 'Collections' },
  { href: '/guides/', label: 'Guides' },
  { href: '/estimation-antiquites/', label: 'Carte des villes' },
];

export type Region = {
  slug: 'bruxelles' | 'wallonie' | 'flandre';
  name: string;
  nameLong: string;
  cities: string[];
};

export const REGIONS: Region[] = [
  {
    slug: 'bruxelles',
    name: 'Bruxelles-Capitale',
    nameLong: 'Bruxelles-Capitale',
    cities: ['Bruxelles-Ville', 'Uccle', 'Ixelles', 'Woluwe-Saint-Pierre', 'Woluwe-Saint-Lambert', 'Etterbeek', 'Saint-Gilles'],
  },
  {
    slug: 'wallonie',
    name: 'Wallonie',
    nameLong: 'Wallonie',
    cities: ['Waterloo', 'Wavre', 'Namur', 'Liège', 'Charleroi', 'Mons', 'Tournai', 'Arlon'],
  },
  {
    slug: 'flandre',
    name: 'Flandre',
    nameLong: 'Flandre',
    cities: ['Anvers', 'Gand', 'Bruges', 'Courtrai', 'Louvain', 'Malines', 'Knokke-Le Zoute'],
  },
];

/** Photographies : fichiers locaux optimisés (public/img), voir scripts/prepare-images.mjs */
export type Img = { file: string; alt: string; title: string; w: number; h: number; ws: number[]; cut?: boolean; pos?: string };

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = `${SITE_URL}${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: BRAND.name,
      locale: 'fr_BE',
      type: 'website',
      images: [{ url: `${SITE_URL}${opts.image || '/og.jpg'}` }],
    },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description },
  };
}
