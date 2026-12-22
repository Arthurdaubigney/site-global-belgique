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


const BXL = 'Région de Bruxelles-Capitale';
/** Communes et villes sans point sur la carte : pages locales pour la recherche « estimation + ville ». */
const EXTRA: Omit<City, 'x' | 'y'>[] = [
  { slug: 'uccle', name: 'Uccle', where: 'à Uccle', region: 'bruxelles', province: BXL, nearby: ['Carloo', 'Calevoet', 'Stalle', 'Fort-Jaco', 'Saint-Job', 'Observatoire'], note: 'Commune résidentielle du sud de Bruxelles, avec ses maisons de maître et ses villas : nous venons chez vous.', label: 'r' },
  { slug: 'ixelles', name: 'Ixelles', where: 'à Ixelles', region: 'bruxelles', province: BXL, nearby: ['Avenue Louise', 'Flagey', 'Châtelain', 'Matonge', 'Étangs d’Ixelles', 'Cimetière d’Ixelles'], note: 'Appartements d’avenue et maisons de maître des quartiers d’Ixelles : nous nous déplaçons à domicile.', label: 'r' },
  { slug: 'etterbeek', name: 'Etterbeek', where: 'à Etterbeek', region: 'bruxelles', province: BXL, nearby: ['Cinquantenaire', 'Jourdan', 'Merode', 'Schuman', 'Montgomery'], note: 'Maisons de maître et appartements proches du Cinquantenaire : estimation à domicile sur rendez-vous.', label: 'r' },
  { slug: 'woluwe-saint-pierre', name: 'Woluwe-Saint-Pierre', where: 'à Woluwe-Saint-Pierre', region: 'bruxelles', province: BXL, nearby: ['Stockel', 'Montgomery', 'Georges Henri', 'Parc de Woluwe', 'Kapelleveld'], note: 'Avenues résidentielles et villas : nous estimons fourrures, bijoux anciens, tableaux et mobilier chez vous.', label: 'r' },
  { slug: 'woluwe-saint-lambert', name: 'Woluwe-Saint-Lambert', where: 'à Woluwe-Saint-Lambert', region: 'bruxelles', province: BXL, nearby: ['Roodebeek', 'Tomberg', 'Mellaerts', 'Alma', 'Parc Malou'], note: 'Maisons et appartements de la commune : estimation et rachat à domicile.', label: 'r' },
  { slug: 'saint-gilles', name: 'Saint-Gilles', where: 'à Saint-Gilles', region: 'bruxelles', province: BXL, nearby: ['Parvis de Saint-Gilles', 'Barrière', 'Altitude Cent', 'Hôtel de Ville', 'Porte de Hal'], note: 'Maisons Art nouveau et maisons de maître : nous venons estimer vos objets à domicile.', label: 'r' },
  { slug: 'schaerbeek', name: 'Schaerbeek', where: 'à Schaerbeek', region: 'bruxelles', province: BXL, nearby: ['Square Ambiorix', 'Square Marie-Louise', 'Helmet', 'Josaphat', 'Colignon'], note: 'Hôtels de maître et maisons Art nouveau autour des squares : estimation à domicile.', label: 'r' },
  { slug: 'forest', name: 'Forest', where: 'à Forest', region: 'bruxelles', province: BXL, nearby: ['Saint-Denis', 'Wiels', 'Altitude Cent', 'Van Volxem', 'Duden'], note: 'Maisons et appartements de la commune : nous nous déplaçons chez vous, sur rendez-vous.', label: 'r' },
  { slug: 'auderghem', name: 'Auderghem', where: 'à Auderghem', region: 'bruxelles', province: BXL, nearby: ['Oudergem', 'Rouge-Cloître', 'Delta', 'Transvaal', 'Forêt de Soignes'], note: 'Commune verte en lisière de la forêt de Soignes : estimation et rachat à domicile.', label: 'r' },
  { slug: 'watermael-boitsfort', name: 'Watermael-Boitsfort', where: 'à Watermael-Boitsfort', region: 'bruxelles', province: BXL, nearby: ['Boitsfort', 'Watermael', 'Étangs', 'Cité-jardin', 'Forêt de Soignes'], note: 'Villas et maisons au bord de la forêt de Soignes : nous venons les estimer chez vous.', label: 'r' },
  { slug: 'anderlecht', name: 'Anderlecht', where: 'à Anderlecht', region: 'bruxelles', province: BXL, nearby: ['Cureghem', 'Neerpede', 'Scheut', 'Veeweyde', 'Clemenceau'], note: 'Maisons de ville et logements de la commune : estimation à domicile sur rendez-vous.', label: 'r' },
  { slug: 'jette', name: 'Jette', where: 'à Jette', region: 'bruxelles', province: BXL, nearby: ['Heymbosch', 'Miroir', 'Basilique', 'Wolvendael', 'Esseghem'], note: 'Commune résidentielle du nord-ouest de Bruxelles : nous nous déplaçons chez vous.', label: 'r' },
  { slug: 'huy', name: 'Huy', where: 'à Huy', region: 'wallonie', province: 'Province de Liège', nearby: ['Amay', 'Tihange', 'Ben-Ahin', 'Wanze', 'Modave', 'Marchin'], note: 'Au bord de la Meuse, entre Liège et Namur : estimation et rachat à domicile.', label: 'r' },
  { slug: 'mouscron', name: 'Mouscron', where: 'à Mouscron', region: 'wallonie', province: 'Province de Hainaut', nearby: ['Luingne', 'Herseaux', 'Dottignies', 'Estaimpuis', 'Comines-Warneton'], note: 'À la frontière de la Flandre et de la France : nous nous déplaçons dans toute la région de Mouscron.', label: 'r' },
  { slug: 'ath', name: 'Ath', where: 'à Ath', region: 'wallonie', province: 'Province de Hainaut', nearby: ['Lessines', 'Enghien', 'Silly', 'Chièvres', 'Beloeil', 'Leuze-en-Hainaut'], note: 'Maisons de ville et propriétés de la Wallonie picarde : estimation à domicile.', label: 'r' },
  { slug: 'soignies', name: 'Soignies', where: 'à Soignies', region: 'wallonie', province: 'Province de Hainaut', nearby: ['Braine-le-Comte', 'Le Rœulx', 'Enghien', 'Écaussinnes', 'Neufvilles'], note: 'Maisons et demeures du Hainaut : nous venons chez vous, sur rendez-vous.', label: 'r' },
  { slug: 'louvain-la-neuve', name: 'Louvain-la-Neuve', where: 'à Louvain-la-Neuve', region: 'wallonie', province: 'Province du Brabant wallon', nearby: ['Ottignies', 'Wavre', 'Court-Saint-Étienne', 'Grez-Doiceau', 'Chaumont-Gistoux', 'Mont-Saint-Guibert'], note: 'Ottignies-Louvain-la-Neuve et ses environs : estimation et rachat à domicile.', label: 'r' },
  { slug: 'marche-en-famenne', name: 'Marche-en-Famenne', where: 'à Marche-en-Famenne', region: 'wallonie', province: 'Province de Luxembourg', nearby: ['Rochefort', 'Durbuy', 'Hotton', 'Barvaux', 'La Roche-en-Ardenne', 'Ciney'], note: 'Au cœur de la Famenne et de l’Ardenne : nous nous déplaçons dans toute la région.', label: 'r' },
  { slug: 'braine-l-alleud', name: 'Braine-l’Alleud', where: 'à Braine-l’Alleud', region: 'wallonie', province: 'Province du Brabant wallon', nearby: ['Waterloo', 'Lasne', 'Nivelles', 'Rhode-Saint-Genèse', 'Ittre', 'Genval'], note: 'Villas et maisons du Brabant wallon, au sud de Bruxelles : estimation à domicile.', label: 'r' },
  { slug: 'gembloux', name: 'Gembloux', where: 'à Gembloux', region: 'wallonie', province: 'Province de Namur', nearby: ['Sombreffe', 'Éghezée', 'Perwez', 'Jodoigne', 'Walhain', 'Fleurus'], note: 'Entre Bruxelles et Namur : nous nous déplaçons à domicile à Gembloux et dans la région.', label: 'r' },
  { slug: 'virton', name: 'Virton', where: 'à Virton', region: 'wallonie', province: 'Province de Luxembourg', nearby: ['Saint-Léger', 'Florenville', 'Étalle', 'Musson', 'Rouvroy', 'Arlon'], note: 'En Gaume, dans le sud de la province de Luxembourg : estimation et rachat à domicile.', label: 'r' },
  { slug: 'binche', name: 'Binche', where: 'à Binche', region: 'wallonie', province: 'Province de Hainaut', nearby: ['Morlanwelz', 'La Louvière', 'Merbes-le-Château', 'Estinnes', 'Anderlues'], note: 'Maisons et demeures du Centre et de la région binchoise : nous venons chez vous.', label: 'r' },
];

export type PlacedCity = City & { x?: number; y?: number };

/** Toutes les pages villes ; celles qui ont un point sur la carte portent x et y. */
export const CITIES: PlacedCity[] = [...C, ...EXTRA].map((c) => {
  const m = MAP_CITIES.find((p) => p.name === c.name);
  return m ? { ...c, x: m.x, y: m.y } : c;
});
/** Villes affichées sur la carte. */
export const MAP_ONLY = CITIES.filter((c) => c.x !== undefined);

export const cityBySlug = (slug: string) => CITIES.find((c) => c.slug === slug);
export const citiesOf = (region: Region['slug']) => CITIES.filter((c) => c.region === region);
