import { MAP_CITIES } from './belgium-map';
import type { Region } from './site';

export type City = {
  slug: string;
  name: string;
  /** Texte de lieu : « à Namur », « à Bruxelles »… */
  where: string;
  region: Region['slug'];
  province: string;
  /** Communes et quartiers proches, dans lesquels nous nous déplaçons aussi. */
  nearby: string[];
  /** Détail local pour distinguer chaque page (pas de promesse de présence sur place). */
  note: string;
  /** Position de l’étiquette sur la carte : right, left, top, bottom. */
  label: 'r' | 'l' | 't' | 'b';
  major?: boolean;
};

const C: Omit<City, 'x' | 'y'>[] = [
  { slug: 'bruxelles', name: 'Bruxelles', where: 'à Bruxelles', region: 'bruxelles', province: 'Région de Bruxelles-Capitale', nearby: ['Uccle', 'Ixelles', 'Etterbeek', 'Woluwe-Saint-Pierre', 'Woluwe-Saint-Lambert', 'Saint-Gilles', 'Schaerbeek', 'Forest'], note: 'Maisons de maître, appartements d’avenue et hôtels particuliers : mobilier, tableaux, objets d’art, fourrures et bijoux anciens s’y trouvent souvent réunis.', label: 'l', major: true },
  { slug: 'anvers', name: 'Anvers', where: 'à Anvers', region: 'flandre', province: 'Province d’Anvers', nearby: ['Berchem', 'Deurne', 'Wilrijk', 'Mortsel', 'Edegem', 'Brasschaat', 'Schoten', 'Kalmthout'], note: 'Ville de négoce et de collectionneurs, Anvers abrite de belles demeures bourgeoises, par exemple autour de Zurenborg à Berchem.', label: 'r', major: true },
  { slug: 'gand', name: 'Gand', where: 'à Gand', region: 'flandre', province: 'Province de Flandre-Orientale', nearby: ['Mariakerke', 'Zwijnaarde', 'Merelbeke', 'Destelbergen', 'Evergem', 'Lochristi', 'Sint-Martens-Latem', 'Deinze'], note: 'Des maisons de maître du centre aux villas de la vallée de la Lys, nous estimons chez vous, sur rendez-vous.', label: 'l', major: true },
  { slug: 'bruges', name: 'Bruges', where: 'à Bruges', region: 'flandre', province: 'Province de Flandre-Occidentale', nearby: ['Sint-Andries', 'Sint-Kruis', 'Assebroek', 'Damme', 'Oostkamp', 'Beernem', 'Jabbeke', 'Zedelgem'], note: 'Maisons patriciennes du centre historique et propriétés des environs : nous venons chez vous, sans que vous ayez à déplacer vos objets.', label: 'r', major: true },
  { slug: 'ostende', name: 'Ostende', where: 'à Ostende', region: 'flandre', province: 'Province de Flandre-Occidentale', nearby: ['Bredene', 'De Haan', 'Middelkerke', 'Gistel', 'Oudenburg', 'Nieuport'], note: 'Appartements et villas de la côte : nous nous déplaçons dans toute la zone littorale.', label: 'b' },
  { slug: 'knokke-le-zoute', name: 'Knokke-Le Zoute', where: 'à Knokke-Le Zoute', region: 'flandre', province: 'Province de Flandre-Occidentale', nearby: ['Knokke', 'Heist', 'Duinbergen', 'Albertstrand', 'Damme', 'Westkapelle'], note: 'Villas et résidences de la côte : nous estimons sur place bijoux anciens, fourrures, tableaux et objets d’art.', label: 't' },
  { slug: 'courtrai', name: 'Courtrai', where: 'à Courtrai', region: 'flandre', province: 'Province de Flandre-Occidentale', nearby: ['Harelbeke', 'Kuurne', 'Wevelgem', 'Menin', 'Waregem', 'Zwevegem', 'Deerlijk'], note: 'Au cœur de la vallée de la Lys, nous nous déplaçons dans toute la région de Courtrai.', label: 'l' },
  { slug: 'louvain', name: 'Louvain', where: 'à Louvain', region: 'flandre', province: 'Province du Brabant flamand', nearby: ['Heverlee', 'Kessel-Lo', 'Wilsele', 'Herent', 'Bertem', 'Holsbeek', 'Bierbeek'], note: 'Maisons de professeurs, demeures de famille et propriétés des environs : nous venons les estimer chez vous.', label: 'b', major: true },
  { slug: 'malines', name: 'Malines', where: 'à Malines', region: 'flandre', province: 'Province d’Anvers', nearby: ['Muizen', 'Bonheiden', 'Duffel', 'Willebroek', 'Sint-Katelijne-Waver', 'Heist-op-den-Berg'], note: 'Entre Bruxelles et Anvers, Malines est facile d’accès : nous nous déplaçons à domicile.', label: 'r' },
  { slug: 'hasselt', name: 'Hasselt', where: 'à Hasselt', region: 'flandre', province: 'Province de Limbourg', nearby: ['Kuringen', 'Diepenbeek', 'Zonhoven', 'Alken', 'Herk-de-Stad', 'Bilzen'], note: 'Nous nous déplaçons dans tout le Limbourg belge pour estimer objets d’art, fourrures et bijoux anciens.', label: 't', major: true },
  { slug: 'genk', name: 'Genk', where: 'à Genk', region: 'flandre', province: 'Province de Limbourg', nearby: ['Houthalen-Helchteren', 'Zutendaal', 'As', 'Zonhoven', 'Diepenbeek', 'Opglabbeek'], note: 'Estimation à domicile dans le Limbourg : sur rendez-vous, sans frais de déplacement pour vous.', label: 'r' },
  { slug: 'liege', name: 'Liège', where: 'à Liège', region: 'wallonie', province: 'Province de Liège', nearby: ['Chênée', 'Angleur', 'Herstal', 'Seraing', 'Embourg', 'Chaudfontaine', 'Esneux', 'Blegny'], note: 'Appartements de la ville, maisons de maître et châteaux des environs : nous nous déplaçons dans toute la province.', label: 'l', major: true },
  { slug: 'verviers', name: 'Verviers', where: 'à Verviers', region: 'wallonie', province: 'Province de Liège', nearby: ['Dison', 'Heusy', 'Pepinster', 'Theux', 'Herve', 'Limbourg'], note: 'Ancienne ville lainière, Verviers compte de belles demeures de famille : nous venons les estimer chez vous.', label: 'r' },
  { slug: 'spa', name: 'Spa', where: 'à Spa', region: 'wallonie', province: 'Province de Liège', nearby: ['Theux', 'Jalhay', 'Stavelot', 'Francorchamps', 'Stoumont', 'Malmedy'], note: 'Villas et résidences de la région de Spa et des Hautes Fagnes : estimation à domicile sur rendez-vous.', label: 'r' },
  { slug: 'namur', name: 'Namur', where: 'à Namur', region: 'wallonie', province: 'Province de Namur', nearby: ['Jambes', 'Saint-Servais', 'Erpent', 'Dave', 'Wépion', 'Profondeville', 'Floreffe', 'Gembloux'], note: 'De la citadelle à la vallée de la Meuse, nous nous déplaçons dans toute la province de Namur.', label: 'r', major: true },
  { slug: 'dinant', name: 'Dinant', where: 'à Dinant', region: 'wallonie', province: 'Province de Namur', nearby: ['Anseremme', 'Bouvignes', 'Yvoir', 'Hastière', 'Houyet', 'Ciney'], note: 'Maisons et propriétés de la vallée de la Meuse : estimation et rachat à domicile.', label: 'r' },
  { slug: 'charleroi', name: 'Charleroi', where: 'à Charleroi', region: 'wallonie', province: 'Province de Hainaut', nearby: ['Gilly', 'Marcinelle', 'Gosselies', 'Montignies-sur-Sambre', 'Châtelet', 'Fleurus', 'Courcelles'], note: 'Nous nous déplaçons dans tout le pays de Charleroi, du centre-ville aux communes voisines.', label: 'r', major: true },
  { slug: 'mons', name: 'Mons', where: 'à Mons', region: 'wallonie', province: 'Province de Hainaut', nearby: ['Jemappes', 'Nimy', 'Cuesmes', 'Frameries', 'Quaregnon', 'Saint-Ghislain'], note: 'Maisons de ville et demeures du Borinage et du Centre : estimation à domicile sur rendez-vous.', label: 'l', major: true },
  { slug: 'la-louviere', name: 'La Louvière', where: 'à La Louvière', region: 'wallonie', province: 'Province de Hainaut', nearby: ['Haine-Saint-Pierre', 'Houdeng', 'Strépy-Bracquegnies', 'Morlanwelz', 'Manage', 'Binche'], note: 'Au centre du Hainaut, nous nous déplaçons de La Louvière à Binche et Morlanwelz.', label: 'b' },
  { slug: 'tournai', name: 'Tournai', where: 'à Tournai', region: 'wallonie', province: 'Province de Hainaut', nearby: ['Kain', 'Froyennes', 'Mont-Saint-Aubert', 'Antoing', 'Péruwelz', 'Leuze-en-Hainaut'], note: 'Maisons anciennes de la cité et propriétés du Tournaisis : nous venons chez vous.', label: 'l' },
  { slug: 'waterloo', name: 'Waterloo', where: 'à Waterloo', region: 'wallonie', province: 'Province du Brabant wallon', nearby: ['Braine-l’Alleud', 'Lasne', 'Rixensart', 'Genval', 'Ohain', 'Plancenoit'], note: 'Villas et propriétés du sud de Bruxelles : estimation et rachat à domicile dans le Brabant wallon.', label: 'l' },
  { slug: 'wavre', name: 'Wavre', where: 'à Wavre', region: 'wallonie', province: 'Province du Brabant wallon', nearby: ['Ottignies', 'Louvain-la-Neuve', 'Court-Saint-Étienne', 'Grez-Doiceau', 'Chaumont-Gistoux', 'Rixensart'], note: 'Nous nous déplaçons dans tout le Brabant wallon, de Wavre à Louvain-la-Neuve.', label: 'r' },
  { slug: 'nivelles', name: 'Nivelles', where: 'à Nivelles', region: 'wallonie', province: 'Province du Brabant wallon', nearby: ['Braine-le-Comte', 'Genappe', 'Tubize', 'Ittre', 'Rebecq', 'Seneffe'], note: 'Maisons et fermes du Brabant wallon : estimation à domicile, sans que vous ayez à déplacer quoi que ce soit.', label: 'l' },
  { slug: 'arlon', name: 'Arlon', where: 'à Arlon', region: 'wallonie', province: 'Province de Luxembourg', nearby: ['Messancy', 'Habay', 'Attert', 'Martelange', 'Aubange', 'Virton'], note: 'Nous nous déplaçons jusqu’à l’extrême sud de la Belgique, dans toute la province de Luxembourg.', label: 'r', major: true },
  { slug: 'bastogne', name: 'Bastogne', where: 'à Bastogne', region: 'wallonie', province: 'Province de Luxembourg', nearby: ['Houffalize', 'Vaux-sur-Sûre', 'Neufchâteau', 'Libramont', 'Vielsalm', 'Sainte-Ode'], note: 'Des Ardennes à la Haute-Ardenne, nous nous déplaçons chez vous sur rendez-vous.', label: 'r' },
];

export const CITIES: (City & { x: number; y: number })[] = C.map((c) => {
  const m = MAP_CITIES.find((p) => p.name === c.name);
  if (!m) throw new Error(`Ville absente de la carte : ${c.name}`);
  return { ...c, x: m.x, y: m.y };
});

export const cityBySlug = (slug: string) => CITIES.find((c) => c.slug === slug);
export const citiesOf = (region: Region['slug']) => CITIES.filter((c) => c.region === region);
