import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { WisataService } from '../../../services/wisata';

export type StatusTayangArtikel = 'Publik' | 'Draft';

export interface ArtikelItem {
  id: number;
  titleId: string;
  titleEn: string;
  dateId: string;
  dateEn: string;
  image: string;
  summaryId: string;
  summaryEn: string;
  bodyId: string;
  bodyEn: string;
  status?: StatusTayangArtikel;
}

const PREFIX_DRAFT = '[STATUS:DRAFT]\n';

export function ekstrakStatusArtikel(bodyEn?: string): StatusTayangArtikel {
  return /^\s*\[STATUS\s*:\s*DRAFT\]/i.test(bodyEn ?? '') ? 'Draft' : 'Publik';
}

export function bersihkanBodyEnArtikel(bodyEn?: string): string {
  return (bodyEn ?? '').replace(/^\s*\[STATUS\s*:\s*(DRAFT|PUBLIK)\]\s*/i, '').trim();
}

export function gabungkanBodyEnDenganStatus(
  bodyEnInput: string,
  fallbackBodyId: string,
  status: StatusTayangArtikel,
): string {
  const bersih = bersihkanBodyEnArtikel(bodyEnInput) || fallbackBodyId.trim();
  return status === 'Draft' ? `${PREFIX_DRAFT}${bersih}` : bersih;
}

@Component({
  selector: 'app-admin-artikel',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './admin-artikel.html',
})
export class AdminArtikel implements OnInit {
  private http = inject(HttpClient);
  private fb = inject(FormBuilder);
  private wisata = inject(WisataService);
  private readonly apiUrl = 'http://localhost:8080/api/artikel';

  kataKunci = signal('');
  filterTopik = signal('Semua');
  modalTerbuka = signal(false);
  idEdit = signal<number | null>(null);
  sedangMenyimpan = signal(false);
  sedangMemuat = signal(false);
  pesanError = signal<string | null>(null);
  pesanNotif = signal<{ tipe: StatusTayangArtikel; teks: string } | null>(null);

  daftarArtikel = signal<ArtikelItem[]>([]);

  daftarTopik = computed(() => {
    const unik = new Set(
      this.daftarArtikel()
        .map((item) => (item.dateEn ?? '').trim())
        .filter((topik) => topik.length > 0),
    );
    return Array.from(unik);
  });

  artikelTersaring = computed(() => {
    const q = this.kataKunci().trim().toLowerCase();
    const topikFilter = this.filterTopik();

    return this.daftarArtikel().filter((item) => {
      const cocokTopik = topikFilter === 'Semua' || (item.dateEn ?? '') === topikFilter;
      const statusItem = item.status ?? ekstrakStatusArtikel(item.bodyEn);
      const cocokKata =
        !q ||
        (item.titleId ?? '').toLowerCase().includes(q) ||
        (item.titleEn ?? '').toLowerCase().includes(q) ||
        (item.dateEn ?? '').toLowerCase().includes(q) ||
        (item.summaryId ?? '').toLowerCase().includes(q) ||
        (item.summaryEn ?? '').toLowerCase().includes(q) ||
        (item.dateId ?? '').toLowerCase().includes(q) ||
        statusItem.toLowerCase().includes(q);
      return cocokTopik && cocokKata;
    });
  });

  formArtikel = this.fb.nonNullable.group({
    titleId: ['', [Validators.required, Validators.minLength(2)]],
    titleEn: [''],
    dateEn: ['Wisata Alam', Validators.required],
    dateId: [this.tanggalHariIni(), Validators.required],
    status: ['Publik' as StatusTayangArtikel, Validators.required],
    image: ['', Validators.required],
    summaryId: ['', Validators.required],
    summaryEn: [''],
    bodyId: ['', Validators.required],
    bodyEn: [''],
  });

  get f() {
    return this.formArtikel.controls;
  }

  private tanggalHariIni(): string {
    const sekarang = new Date();
    const tahun = sekarang.getFullYear();
    const bulan = String(sekarang.getMonth() + 1).padStart(2, '0');
    const hari = String(sekarang.getDate()).padStart(2, '0');
    return `${tahun}-${bulan}-${hari}`;
  }

  private tampilkanNotifStatus(status: StatusTayangArtikel, judul: string, isEdit: boolean) {
    const aksi = isEdit ? 'diperbarui' : 'disimpan';
    const teks =
      status === 'Draft'
        ? `Artikel "${judul}" berhasil ${aksi} sebagai DRAFT (disembunyikan dari Beranda & Panduan).`
        : `Artikel "${judul}" berhasil ${aksi} sebagai PUBLIK (ditampilkan di Beranda & Panduan).`;

    this.pesanNotif.set({ tipe: status, teks });
  }

  async ngOnInit() {
    await this.muatArtikel();
  }

  async muatArtikel() {
    this.sedangMemuat.set(true);
    this.pesanError.set(null);
    try {
      const q = this.kataKunci().trim();
      let params = new HttpParams().set('_t', String(Date.now()));
      if (q) {
        params = params.set('q', q);
      }

      const data = await firstValueFrom(this.http.get<any[]>(this.apiUrl, { params }));
      const normalisasi: ArtikelItem[] = (Array.isArray(data) ? data : []).map((item) => {
        const bodyEn = String(item.bodyEn ?? item.body_en ?? '');
        const dateEn = String(item.dateEn ?? item.date_en ?? 'Wisata Alam').trim() || 'Wisata Alam';
        return {
          id: Number(item.id ?? 0),
          titleId: String(item.titleId ?? item.title_id ?? ''),
          titleEn: String(item.titleEn ?? item.title_en ?? ''),
          dateId: String(item.dateId ?? item.date_id ?? this.tanggalHariIni()),
          dateEn,
          image: String(item.image ?? ''),
          summaryId: String(item.summaryId ?? item.summary_id ?? ''),
          summaryEn: String(item.summaryEn ?? item.summary_en ?? ''),
          bodyId: String(item.bodyId ?? item.body_id ?? ''),
          bodyEn,
          status: ekstrakStatusArtikel(bodyEn),
        };
      });

      this.daftarArtikel.set(normalisasi);
    } catch (err) {
      this.daftarArtikel.set([]);
      this.pesanError.set(this.formatErrorHttp(err, 'Gagal memuat data artikel dari server.'));
    } finally {
      this.sedangMemuat.set(false);
    }
  }

  bukaModalTambah() {
    this.idEdit.set(null);
    this.pesanError.set(null);
    this.formArtikel.reset({
      titleId: '',
      titleEn: '',
      dateEn: 'Wisata Alam',
      dateId: this.tanggalHariIni(),
      status: 'Publik',
      image: '',
      summaryId: '',
      summaryEn: '',
      bodyId: '',
      bodyEn: '',
    });
    this.modalTerbuka.set(true);
  }

  bukaModalEdit(item: ArtikelItem) {
    this.idEdit.set(item.id);
    this.pesanError.set(null);
    const nilaiTanggal = /^\d{4}-\d{2}-\d{2}$/.test((item.dateId ?? '').trim())
      ? item.dateId.trim()
      : this.tanggalHariIni();

    this.formArtikel.reset({
      titleId: item.titleId ?? '',
      titleEn: item.titleEn ?? '',
      dateEn: item.dateEn ?? 'Wisata Alam',
      dateId: nilaiTanggal,
      status: item.status ?? ekstrakStatusArtikel(item.bodyEn),
      image: item.image ?? '',
      summaryId: item.summaryId ?? '',
      summaryEn: item.summaryEn ?? '',
      bodyId: item.bodyId ?? '',
      bodyEn: bersihkanBodyEnArtikel(item.bodyEn),
    });
    this.modalTerbuka.set(true);
  }

  tutupModal() {
    this.modalTerbuka.set(false);
    this.pesanError.set(null);
  }

  async simpanArtikel() {
    this.pesanError.set(null);

    if (this.formArtikel.invalid) {
      this.formArtikel.markAllAsTouched();
      const belumValid: string[] = [];
      if (this.f.titleId.invalid) belumValid.push('Judul (ID)');
      if (this.f.dateEn.invalid) belumValid.push('Kategori Topik Artikel');
      if (this.f.dateId.invalid) belumValid.push('Tanggal Terbit');
      if (this.f.image.invalid) belumValid.push('URL Gambar');
      if (this.f.summaryId.invalid) belumValid.push('Ringkasan (ID)');
      if (this.f.bodyId.invalid) belumValid.push('Konten Lengkap (ID)');
      this.pesanError.set(`Lengkapi kolom wajib terlebih dahulu: ${belumValid.join(', ')}.`);
      return;
    }

    this.sedangMenyimpan.set(true);

    const raw = this.formArtikel.getRawValue();
    const statusTerpilih: StatusTayangArtikel = raw.status === 'Draft' ? 'Draft' : 'Publik';
    const bodyEnGabungan = gabungkanBodyEnDenganStatus(raw.bodyEn, raw.bodyId, statusTerpilih);

    const payload = {
      titleId: raw.titleId.trim(),
      title_id: raw.titleId.trim(),
      titleEn: raw.titleEn.trim() || raw.titleId.trim(),
      title_en: raw.titleEn.trim() || raw.titleId.trim(),
      dateId: raw.dateId.trim(),
      date_id: raw.dateId.trim(),
      dateEn: raw.dateEn.trim(),
      date_en: raw.dateEn.trim(),
      image: raw.image.trim(),
      summaryId: raw.summaryId.trim(),
      summary_id: raw.summaryId.trim(),
      summaryEn: raw.summaryEn.trim() || raw.summaryId.trim(),
      summary_en: raw.summaryEn.trim() || raw.summaryId.trim(),
      bodyId: raw.bodyId.trim(),
      body_id: raw.bodyId.trim(),
      bodyEn: bodyEnGabungan,
      body_en: bodyEnGabungan,
      status: statusTerpilih,
    };

    try {
      const editId = this.idEdit();
      if (editId !== null) {
        await firstValueFrom(this.http.put<ArtikelItem>(`${this.apiUrl}/${editId}`, payload));
      } else {
        await firstValueFrom(this.http.post<ArtikelItem>(this.apiUrl, payload));
      }

      await this.muatArtikel();
      this.wisata.loadAllPublicData();
      this.tutupModal();
      this.tampilkanNotifStatus(statusTerpilih, payload.titleId, editId !== null);
    } catch (err) {
      this.pesanError.set(this.formatErrorHttp(err, 'Gagal menyimpan artikel ke server.'));
    } finally {
      this.sedangMenyimpan.set(false);
    }
  }

  async hapusArtikel(id: number, judul: string) {
    if (!confirm(`Hapus artikel "${judul}"?`)) return;
    try {
      await firstValueFrom(this.http.delete<void>(`${this.apiUrl}/${id}`));
      await this.muatArtikel();
      this.wisata.loadAllPublicData();
      this.pesanNotif.set({
        tipe: 'Draft',
        teks: `Artikel "${judul}" berhasil dihapus.`,
      });
    } catch (err) {
      alert(this.formatErrorHttp(err, 'Gagal menghapus artikel.'));
    }
  }

  private formatErrorHttp(err: unknown, fallback: string): string {
    if (err instanceof HttpErrorResponse) {
      if (err.status === 0) {
        return `${fallback} (Server backend http://localhost:8080 tidak terjangkau / belum menyala).`;
      }
      const detail =
        typeof err.error === 'string'
          ? err.error
          : err.error?.message || err.statusText || '';
      return detail ? `${fallback} [${err.status}: ${detail}]` : `${fallback} [HTTP ${err.status}]`;
    }
    return fallback;
  }
}