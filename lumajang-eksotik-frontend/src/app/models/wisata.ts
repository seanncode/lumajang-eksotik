export type ColorTheme = 'air' | 'laut' | 'bumi';

export interface HeroSlide {
  image: string;
  badge_id: string;
  badge_en: string;
}

export interface DestinationReview {
  author: string;
  comment: string;
}

export interface DestinationItem {
  id: number;
  status?: string;
  name: string;
  category: string;
  kecamatan: string;
  difficulty: 'Mudah' | 'Menengah' | 'Sulit';
  location: string;
  distance: string;
  ticket: string;
  hours: string;
  rating: number;
  coords: [number, number];
  mapsUrl: string;
  image: string;
  gallery: string[];
  desc_id: string;
  desc_en: string;
  facilities: string[];
  reviews: DestinationReview[];
}

export interface ArticleItem {
  id: number;
  title_id: string;
  title_en: string;
  date_id: string;
  date_en: string;
  image: string;
  summary_id: string;
  summary_en: string;
  body_id: string;
  body_en: string;
}

export interface LodgingItem {
  id: number;
  name: string;
  area: string;
  near: string;
  price: string;
  image: string;
  desc_id: string;
  desc_en: string;
  coords: [number, number];
  mapsUrl: string;
}
