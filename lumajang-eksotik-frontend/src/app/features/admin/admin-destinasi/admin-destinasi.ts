import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WisataService } from '../../../services/wisata';
import { DestinasiApiService, DestinasiPayload } from '../../../services/destinasi-api';
import { ToastService } from '../../../shared/toast';

@Component({
  selector: 'app-admin-destinasi',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './admin-destinasi.html',
})
export class AdminDestinasi {
  private fb = inject(FormBuilder);
  private wisataService = inject(WisataService);
  private api = inject(DestinasiApiService);
  private toast = inject(ToastService);

  daftarDestinasi = computed(() =>
    this.wisataService.destinationsData().map((item: any) => ({
      id: item.id,
      nama: item.nama ?? item.name ?? item.title ?? 'Tanpa Nama',
      kategori: item.kategori ?? item.category ?? 'Air Terjun',
      kecamatan: item.kecamatan ?? item.district ?? item.location ?? '-',
      hargaTiket: this.parseHarga(item.hargaTiket ?? item.price ?? item.tiket ?? item.ticket ?? 0),
      latitude: item.latitude ?? item.lat ?? item.coords?.[0] ?? -8.1335,
      longitude: item.longitude ?? item.lng ?? item.coords?.[1] ?? 113.2246,
      status: item.status ?? 'Publik',
      deskripsi: item.deskripsi ?? item.desc_id ?? item.description ?? item.desc ?? '',
      gambarUtama: item.gambarUtama ?? item.image ?? '',
    })),
  );

  // State Filter & Modal
  kataKunci = signal<string>('');
  filterKategori = signal<string>('Semua');
  modalTerbuka = signal<boolean>(false);
  idEdit = signal<number | null>(null);
  sedangMenyimpan = signal<boolean>(false);
  pesanError = signal<string>('');

  destinasiTersaring = computed(() => {
    const query = this.kataKunci().toLowerCase();
    const kat = this.filterKategori();

    return this.daftarDestinasi().filter((item) => {
      const cocokNama =
        item.nama.toLowerCase().includes(query) || item.kecamatan.toLowerCase().includes(query);
      const cocokKategori = kat === 'Semua' || item.kategori === kat;
      return cocokNama && cocokKategori;
    });
  });

  formDestinasi = this.fb.nonNullable.group({
    nama: ['', [Validators.required, Validators.minLength(3)]],
    kategori: ['Air Terjun', Validators.required],
    kecamatan: ['', Validators.required],
    hargaTiket: [0, [Validators.required, Validators.min(0)]],
    latitude: [-8.1335, Validators.required],
    longitude: [113.2246, Validators.required],
    status: ['Publik', Validators.required],
    deskripsi: ['', [Validators.required, Validators.minLength(15)]],
    gambarUtama: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]],
  });

  // Getter singkat untuk membaca error validasi di HTML
  get f() {
    return this.formDestinasi.controls;
  }

  bukaModalTambah() {
    this.idEdit.set(null);
    this.pesanError.set('');
    this.formDestinasi.reset({
      nama: '',
      kategori: 'Air Terjun',
      kecamatan: '',
      hargaTiket: 0,
      latitude: -8.1335,
      longitude: 113.2246,
      status: 'Publik',
      deskripsi: '',
      gambarUtama: '',
    });
    this.modalTerbuka.set(true);
  }

  bukaModalEdit(item: any) {
    this.idEdit.set(item.id);
    this.pesanError.set('');
    this.formDestinasi.patchValue(item);
    this.modalTerbuka.set(true);
  }

  tutupModal() {
    if (this.sedangMenyimpan()) return;
    this.modalTerbuka.set(false);
  }

  simpanDestinasi() {
    if (this.formDestinasi.invalid) {
      this.formDestinasi.markAllAsTouched();
      this.toast.error('Form belum lengkap! Periksa kolom yang bertanda merah.');
      return;
    }

    const nilai = this.formDestinasi.getRawValue();
    const payload: DestinasiPayload = {
      nama: nilai.nama,
      kategori: nilai.kategori,
      kecamatan: nilai.kecamatan,
      status: nilai.status,
      tiket: this.formatHarga(nilai.hargaTiket),
      lat: Number(nilai.latitude),
      lng: Number(nilai.longitude),
      deskripsi: nilai.deskripsi,
      image: nilai.gambarUtama,
    };

    const editId = this.idEdit();
    const request$ = editId ? this.api.ubah(editId, payload) : this.api.tambah(payload);

    this.sedangMenyimpan.set(true);
    this.pesanError.set('');

    request$.subscribe({
      next: () => {
        this.sedangMenyimpan.set(false);
        this.modalTerbuka.set(false);
        this.wisataService.loadAllPublicData();
        this.toast.sukses(
          editId
            ? `Destinasi "${nilai.nama}" berhasil diperbarui!`
            : `Destinasi "${nilai.nama}" berhasil ditambahkan!`,
        );
      },
      error: (err: any) => {
        console.error('Gagal menyimpan destinasi:', err);
        this.sedangMenyimpan.set(false);
        const msg =
          err?.error?.message || 'Gagal menyimpan data ke server. Periksa koneksi atau isian form.';
        this.pesanError.set(msg);
        this.toast.error(msg);
      },
    });
  }

  hapusDestinasi(id: number, nama = 'destinasi ini') {
    if (!confirm(`Yakin ingin menghapus "${nama}" secara permanen?`)) return;

    this.api.hapus(id).subscribe({
      next: () => {
        this.wisataService.loadAllPublicData();
        this.toast.sukses(`Destinasi "${nama}" berhasil dihapus.`);
      },
      error: (err: any) => {
        console.error('Gagal menghapus destinasi:', err);
        this.toast.error('Gagal menghapus destinasi. Silakan coba lagi.');
      },
    });
  }

  // "Rp 10.000 (Domestik) / ..." -> 10000
  private parseHarga(nilai: unknown): number {
    if (typeof nilai === 'number') return nilai;
    const cocok = String(nilai ?? '').match(/\d[\d.]*/);
    return cocok ? Number(cocok[0].replace(/\./g, '')) : 0;
  }

  // 10000 -> "Rp 10.000", 0 -> "Gratis"
  private formatHarga(angka: number): string {
    return angka > 0 ? `Rp ${Number(angka).toLocaleString('id-ID')}` : 'Gratis';
  }
}
