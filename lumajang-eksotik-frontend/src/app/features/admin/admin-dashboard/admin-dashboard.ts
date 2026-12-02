import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WisataService } from '../../../services/wisata';

export interface ModulAdmin {
  nama: string;
  info: string;
  ikon: string;
  url: string;
  aktif: boolean;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss',
})
export class AdminDashboardComponent {
  private wisataService = inject(WisataService);

  totalDestinasi = computed(() => this.wisataService.destinationsData().length);

  draftDestinasi = computed(
    () =>
      this.wisataService
        .destinationsData()
        .filter((d: any) => (d.status ?? '').toLowerCase() === 'draft').length,
  );

  totalPanduan = computed(() => this.wisataService.articlesData.length);

  totalDilihat = computed(() =>
    this.wisataService
      .destinationsData()
      .reduce((acc, item: any) => acc + (item.views ?? item.dilihat ?? 0), 0),
  );

  // Normalisasi properti agar aman baik backend mengirim field Inggris maupun Indonesia
  destinasiPopuler = computed(() =>
    this.wisataService
      .destinationsData()
      .slice(0, 5)
      .map((item: any) => ({
        id: item.id,
        nama: item.nama ?? item.name ?? item.title ?? 'Tanpa Nama',
        kategori: item.kategori ?? item.category ?? '-',
        dilihat: item.dilihat ?? item.views ?? 0,
        status: item.status ?? 'Publik',
      })),
  );

  modul: ModulAdmin[] = [
    {
      nama: 'Kelola Destinasi',
      info: 'Tambah, ubah, dan atur galeri tempat wisata Lumajang.',
      ikon: '🏔️',
      url: '/admin/destinasi',
      aktif: true,
    },
    {
      nama: 'Panduan Wisata',
      info: 'Kelola artikel tips perjalanan, rute, dan itinerary.',
      ikon: '🧭',
      url: '/admin/panduan',
      aktif: true,
    },
    {
      nama: 'Titik Peta & GIS',
      info: 'Audit koordinat latitude/longitude dan pin lokasi wisata.',
      ikon: '📍',
      url: '/admin/peta',
      aktif: true,
    },
    {
      nama: 'Kategori & Tag',
      info: 'Kelompokkan wisata (Air Terjun, Gunung & Ranu, Pantai).',
      ikon: '🏷️',
      url: '/admin/kategori',
      aktif: false,
    },
    {
      nama: 'Konten Tentang & Info',
      info: 'Ubah profil website, kontak darurat, dan info dinas.',
      ikon: 'ℹ️',
      url: '/admin/tentang',
      aktif: false,
    },
    {
      nama: 'Moderasi Ulasan',
      info: 'Tinjau dan filter komentar atau rating dari pengunjung.',
      ikon: '💬',
      url: '/admin/ulasan',
      aktif: false,
    },
  ];
}
