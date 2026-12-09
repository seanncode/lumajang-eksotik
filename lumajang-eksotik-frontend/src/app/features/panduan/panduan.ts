import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { PanduanApiService, PanduanItem } from '../../services/panduan-api';
import { WisataService, isDraftArtikel } from '../../services/wisata';
import { ThemeService } from '../../services/theme';

export interface KontenPanduanArtikel {
  id: number;
  tipe: 'panduan' | 'artikel';
  badgeId: string;
  badgeEn: string;
  judulId: string;
  judulEn: string;
  ringkasanId: string;
  ringkasanEn: string;
  isiId: string;
  isiEn: string;
  gambar: string;
  estimasiBiaya?: string | null;
  estimasiWaktu?: string | null;
  titikBerangkat?: string | null;
  transportasi?: string | null;
  destinasiId?: number | null;
}

@Component({
  selector: 'app-panduan',
  standalone: true,
  imports: [],
  templateUrl: './panduan.html',
  styleUrl: './panduan.scss',
})
export class Panduan implements OnInit {
  private panduanApi = inject(PanduanApiService);
  wisata = inject(WisataService);
  theme = inject(ThemeService);

  private dataPanduan = signal<PanduanItem[]>([]);
  sedangMemuatPanduan = signal<boolean>(true);
  kontenTerpilih = signal<KontenPanduanArtikel | null>(null);

  ngOnInit(): void {
    this.wisata.loadAllPublicData();
    this.muatPanduanPublik();
  }

  muatPanduanPublik(): void {
    this.sedangMemuatPanduan.set(true);
    this.panduanApi.publik().subscribe({
      next: (res) => {
        this.dataPanduan.set(Array.isArray(res) ? res : []);
        this.sedangMemuatPanduan.set(false);
      },
      error: (err) => {
        console.error('Gagal memuat panduan publik:', err);
        this.sedangMemuatPanduan.set(false);
      },
    });
  }

  daftarPanduan = computed<KontenPanduanArtikel[]>(() =>
    this.dataPanduan()
      .filter((item) => (item.status ?? 'Publik').toString().trim().toLowerCase() !== 'draft')
      .map(
        (item): KontenPanduanArtikel => ({
          id: item.id,
          tipe: 'panduan',
          badgeId: item.kategori || 'Panduan Wisata',
          badgeEn: item.kategori || 'Travel Guide',
          judulId: item.judul,
          judulEn: item.judulEn || item.judul,
          ringkasanId: item.ringkasan,
          ringkasanEn: item.ringkasanEn || item.ringkasan,
          isiId: item.konten,
          isiEn: item.kontenEn || item.konten,
          gambar: item.gambarUtama,
          estimasiBiaya: item.estimasiBiaya,
          estimasiWaktu: item.estimasiWaktu,
          titikBerangkat: item.titikBerangkat,
          transportasi: item.transportasi,
          destinasiId: item.destinasiId,
        }),
      ),
  );

  get daftarArtikel(): KontenPanduanArtikel[] {
    const sumber = this.wisata.articlesPublik?.() ?? this.wisata.articlesData ?? [];
    return sumber
      .filter((art: any) => !isDraftArtikel(art))
      .map((art: any): KontenPanduanArtikel => {
        const topik = String(art.dateEn ?? art.date_en ?? 'Wisata Alam').trim() || 'Wisata Alam';
        return {
          id: art.id,
          tipe: 'artikel',
          badgeId: topik,
          badgeEn: topik,
          judulId: art.titleId ?? art.title_id ?? art.judul ?? 'Tanpa Judul',
          judulEn: art.titleEn ?? art.title_en ?? art.titleId ?? art.title_id ?? 'Untitled',
          ringkasanId: art.summaryId ?? art.summary_id ?? art.ringkasan ?? '',
          ringkasanEn: art.summaryEn ?? art.summary_en ?? art.summaryId ?? art.summary_id ?? '',
          isiId: art.bodyId ?? art.body_id ?? art.isi ?? '',
          isiEn: art.bodyEn ?? art.body_en ?? art.bodyId ?? art.body_id ?? '',
          gambar: art.image ?? '',
        };
      });
  }

  bukaKonten(item: KontenPanduanArtikel): void {
    if (item.tipe === 'artikel' && isDraftArtikel(item as any)) return;
    this.kontenTerpilih.set(item);
  }

  tutupKonten(): void {
    this.kontenTerpilih.set(null);
  }

  bukaDetailDestinasi(destinasiId: number): void {
    this.tutupKonten();
    this.wisata.openDetailModal(destinasiId);
  }
}

export { Panduan as PanduanComponent };