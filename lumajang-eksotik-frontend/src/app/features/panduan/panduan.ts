import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { PanduanApiService, PanduanItem } from '../../services/panduan-api';
import { WisataService } from '../../services/wisata';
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
    this.muatPanduanPublik();
  }

  muatPanduanPublik(): void {
    this.sedangMemuatPanduan.set(true);
    this.panduanApi.publik().subscribe({
      next: (res) => {
        this.dataPanduan.set(res);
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
      .filter((item) => (item.status ?? 'Publik').toLowerCase() !== 'draft')
      .map((item): KontenPanduanArtikel => ({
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
      })),
  );

  get daftarArtikel(): KontenPanduanArtikel[] {
    return (this.wisata.articlesData ?? [])
      .filter((art: any) => (art.status ?? '').toLowerCase() !== 'draft')
      .map((art: any): KontenPanduanArtikel => ({
        id: art.id,
        tipe: 'artikel',
        badgeId: art.kategori ?? art.category ?? 'Wisata Alam',
        badgeEn: art.dateEn ?? art.date_en ?? art.category ?? 'Nature',
        judulId: art.title_id ?? art.judul ?? 'Tanpa Judul',
        judulEn: art.titleEn ?? art.title_en ?? art.title_id ?? 'Untitled',
        ringkasanId: art.summary_id ?? art.ringkasan ?? '',
        ringkasanEn: art.summaryEn ?? art.summary_en ?? art.summary_id ?? '',
        isiId: art.body_id ?? art.isi ?? '',
        isiEn: art.bodyEn ?? art.body_en ?? art.body_id ?? '',
        gambar: art.image ?? '',
      }));
  }

  bukaKonten(item: KontenPanduanArtikel): void {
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
