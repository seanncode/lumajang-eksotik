import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import {
  ArticleItem,
  DestinationItem,
  DestinationReview,
  HeroSlide,
  LodgingItem,
} from '../models/wisata';

export type ArtikelPublikItem = ArticleItem & {
  status?: 'Publik' | 'Draft';
  bodyEn?: string;
  body_en?: string;
  dateEn?: string;
  date_en?: string;
  titleEn?: string;
  title_en?: string;
  summaryEn?: string;
  summary_en?: string;
};

export function ambilBodyEnArtikel(item: Partial<ArtikelPublikItem> | null | undefined): string {
  if (!item) return '';
  return String(item.bodyEn ?? item.body_en ?? '');
}

export function ambilDateEnArtikel(item: Partial<ArtikelPublikItem> | null | undefined): string {
  if (!item) return '';
  return String(item.dateEn ?? item.date_en ?? '').trim();
}

export function isDraftArtikel(item: Partial<ArtikelPublikItem> | null | undefined): boolean {
  if (!item) return false;
  if (String(item.status ?? '').trim().toLowerCase() === 'draft') return true;
  return /\[STATUS\s*:\s*DRAFT\]/i.test(ambilBodyEnArtikel(item));
}

export function bersihkanTagStatusArtikel(teks?: string): string {
  return String(teks ?? '')
    .replace(/^\s*\[STATUS\s*:\s*(DRAFT|PUBLIK)\]\s*/gi, '')
    .replace(/\[STATUS\s*:\s*(DRAFT|PUBLIK)\]\s*/gi, '')
    .trim();
}

@Injectable({ providedIn: 'root' })
export class WisataService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/publik';

  heroSlides: HeroSlide[] = [
    {
      image:
        'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1600&q=85',
      badge_id: 'Air Terjun Tumpak Sewu • Pronojiwo, Lumajang',
      badge_en: 'Tumpak Sewu Waterfall • Pronojiwo, Lumajang',
    },
    {
      image:
        'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1600&q=85',
      badge_id: 'Puncak B29 Argosari & Alam Pegunungan • Senduro',
      badge_en: 'B29 Argosari Peak & Mountain Scenery • Senduro',
    },
    {
      image:
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=85',
      badge_id: 'Ranu Regulo & Danau Dataran Tinggi • Lumajang',
      badge_en: 'Ranu Regulo & Highland Lake • Lumajang',
    },
    {
      image:
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85',
      badge_id: 'Pantai Bambang & Pesisir Selatan • Pasirian',
      badge_en: 'Bambang Beach & Southern Coast • Pasirian',
    },
    {
      image:
        'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=85',
      badge_id: 'Hutan Bambu Sumbermujur • Candipuro, Lumajang',
      badge_en: 'Sumbermujur Bamboo Forest • Candipuro, Lumajang',
    },
  ];

  destinationsData = signal<DestinationItem[]>([]);
  articlesRaw = signal<ArtikelPublikItem[]>([]);
  lodgingData = signal<LodgingItem[]>([]);

  articlesPublik = computed<ArtikelPublikItem[]>(() =>
    this.articlesRaw()
      .filter((item) => !isDraftArtikel(item))
      .map((item) => {
        const kategori = ambilDateEnArtikel(item) || 'Wisata Alam';
        const bodyBersih = bersihkanTagStatusArtikel(ambilBodyEnArtikel(item));
        return {
          ...item,
          status: 'Publik' as const,
          dateEn: kategori,
          date_en: kategori,
          bodyEn: bodyBersih,
          body_en: bodyBersih,
        };
      }),
  );

  get articlesData(): ArtikelPublikItem[] {
    return this.articlesPublik();
  }

  set articlesData(value: ArtikelPublikItem[]) {
    this.articlesRaw.set(Array.isArray(value) ? value : []);
  }

  destinasiPublik = computed(() =>
    this.destinationsData().filter((d) => (d.status ?? 'Publik') !== 'Draft'),
  );

  featuredDestinations = computed(() => this.destinasiPublik().slice(0, 3));

  detailDestinationId = signal<number | null>(null);
  modalActiveImage = signal<string>('');

  detailDestination = computed(() => {
    const id = this.detailDestinationId();
    if (id === null) return null;
    return this.destinasiPublik().find((d) => d.id === id) ?? null;
  });

  constructor() {
    this.loadAllPublicData();
  }

  loadAllPublicData(): void {
    const cacheBust = new HttpParams().set('_t', String(Date.now()));

    this.http
      .get<DestinationItem[]>(`${this.apiUrl}/destinasi`, { params: cacheBust })
      .subscribe({
        next: (data) => this.destinationsData.set(Array.isArray(data) ? data : []),
        error: (err) => console.error('Gagal memuat destinasi dari backend:', err),
      });

    this.http
      .get<ArtikelPublikItem[]>(`${this.apiUrl}/artikel`, { params: cacheBust })
      .subscribe({
        next: (data) => this.articlesRaw.set(Array.isArray(data) ? data : []),
        error: (err) => console.error('Gagal memuat artikel:', err),
      });

    this.http
      .get<LodgingItem[]>(`${this.apiUrl}/penginapan`, { params: cacheBust })
      .subscribe({
        next: (data) => this.lodgingData.set(Array.isArray(data) ? data : []),
        error: (err) => console.error('Gagal memuat penginapan:', err),
      });
  }

  openDetailModal(id: number): void {
    const item = this.destinasiPublik().find((d) => d.id === id);
    if (!item) return;
    this.detailDestinationId.set(id);
    this.modalActiveImage.set(item.image);
  }

  closeDetailModal(): void {
    this.detailDestinationId.set(null);
    this.modalActiveImage.set('');
  }

  addDestinationReview(destId: number, author: string, comment: string): void {
    this.http
      .post<DestinationReview>(`${this.apiUrl}/destinasi/${destId}/ulasan`, { author, comment })
      .subscribe({
        next: (savedReview) => {
          this.destinationsData.update((list) =>
            list.map((item) =>
              item.id === destId ? { ...item, reviews: [savedReview, ...item.reviews] } : item,
            ),
          );
        },
        error: (err) => console.error('Gagal menyimpan ulasan:', err),
      });
  }
}