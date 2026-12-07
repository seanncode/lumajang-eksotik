import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  ArticleItem,
  DestinationItem,
  DestinationReview,
  HeroSlide,
  LodgingItem,
} from '../models/wisata';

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
  articlesData: ArticleItem[] = [];
  lodgingData: LodgingItem[] = [];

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
    this.http.get<DestinationItem[]>(`${this.apiUrl}/destinasi`).subscribe({
      next: (data) => this.destinationsData.set(data),
      error: (err) => console.error('Gagal memuat destinasi dari backend:', err),
    });

    this.http.get<ArticleItem[]>(`${this.apiUrl}/artikel`).subscribe({
      next: (data) => (this.articlesData = data),
      error: (err) => console.error('Gagal memuat artikel:', err),
    });

    this.http.get<LodgingItem[]>(`${this.apiUrl}/penginapan`).subscribe({
      next: (data) => (this.lodgingData = data),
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
