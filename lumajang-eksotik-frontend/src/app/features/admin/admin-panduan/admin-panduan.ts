import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PanduanApiService, PanduanItem, PanduanPayload } from '../../../services/panduan-api';
import { WisataService } from '../../../services/wisata';
import { ToastService } from '../../../shared/toast';

@Component({
  selector: 'app-admin-panduan',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './admin-panduan.html',
})
export class AdminPanduan implements OnInit {
  private fb = inject(FormBuilder);
  private api = inject(PanduanApiService);
  private wisataService = inject(WisataService);
  private toast = inject(ToastService);

  daftarPanduan = signal<PanduanItem[]>([]);
  sedangMemuat = signal<boolean>(true);
  sedangMenyimpan = signal<boolean>(false);

  // State Filter & Modal
  kataKunci = signal<string>('');
  filterKategori = signal<string>('Semua');
  modalTerbuka = signal<boolean>(false);
  tampilkanEnglish = signal<boolean>(false);
  idEdit = signal<number | null>(null);
  pesanError = signal<string>('');

  // Daftar destinasi untuk dropdown relasi opsional
  opsiDestinasi = computed(() =>
    this.wisataService.destinationsData().map((d: any) => ({
      id: Number(d.id),
      nama: d.nama ?? d.name ?? `Destinasi #${d.id}`,
    })),
  );

  panduanTersaring = computed(() => {
    const query = this.kataKunci().trim().toLowerCase();
    const kat = this.filterKategori();

    return this.daftarPanduan().filter((item) => {
      const cocokKata =
        !query ||
        item.judul.toLowerCase().includes(query) ||
        item.ringkasan.toLowerCase().includes(query) ||
        (item.titikBerangkat ?? '').toLowerCase().includes(query);

      const cocokKategori = kat === 'Semua' || item.kategori === kat;
      return cocokKata && cocokKategori;
    });
  });

  formPanduan = this.fb.nonNullable.group({
    judul: ['', [Validators.required, Validators.minLength(5)]],
    judulEn: [''],
    kategori: ['Rute & Akses', Validators.required],
    ringkasan: ['', [Validators.required, Validators.minLength(10)]],
    ringkasanEn: [''],
    konten: ['', [Validators.required, Validators.minLength(20)]],
    kontenEn: [''],
    gambarUtama: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]],
    estimasiBiaya: [''],
    estimasiWaktu: [''],
    titikBerangkat: [''],
    transportasi: [''],
    destinasiId: [null as number | null],
    status: ['Publik', Validators.required],
  });

  get f() {
    return this.formPanduan.controls;
  }

  ngOnInit(): void {
    this.muatData();
    if (this.wisataService.destinationsData().length === 0) {
      this.wisataService.loadAllPublicData();
    }
  }

  muatData(): void {
    this.sedangMemuat.set(true);
    this.api.semua().subscribe({
      next: (res) => {
        this.daftarPanduan.set(res);
        this.sedangMemuat.set(false);
      },
      error: (err) => {
        console.error('Gagal memuat data panduan:', err);
        this.sedangMemuat.set(false);
        this.toast.error('Gagal memuat daftar panduan dari server.');
      },
    });
  }

  bukaModalTambah(): void {
    this.idEdit.set(null);
    this.pesanError.set('');
    this.tampilkanEnglish.set(false);
    this.formPanduan.reset({
      judul: '',
      judulEn: '',
      kategori: 'Rute & Akses',
      ringkasan: '',
      ringkasanEn: '',
      konten: '',
      kontenEn: '',
      gambarUtama: '',
      estimasiBiaya: '',
      estimasiWaktu: '',
      titikBerangkat: '',
      transportasi: '',
      destinasiId: null,
      status: 'Publik',
    });
    this.modalTerbuka.set(true);
  }

  bukaModalEdit(item: PanduanItem): void {
    this.idEdit.set(item.id);
    this.pesanError.set('');
    this.tampilkanEnglish.set(Boolean(item.judulEn || item.ringkasanEn || item.kontenEn));

    this.formPanduan.patchValue({
      judul: item.judul ?? '',
      judulEn: item.judulEn ?? '',
      kategori: item.kategori ?? 'Rute & Akses',
      ringkasan: item.ringkasan ?? '',
      ringkasanEn: item.ringkasanEn ?? '',
      konten: item.konten ?? '',
      kontenEn: item.kontenEn ?? '',
      gambarUtama: item.gambarUtama ?? '',
      estimasiBiaya: item.estimasiBiaya ?? '',
      estimasiWaktu: item.estimasiWaktu ?? '',
      titikBerangkat: item.titikBerangkat ?? '',
      transportasi: item.transportasi ?? '',
      destinasiId: item.destinasiId ?? null,
      status: item.status ?? 'Publik',
    });
    this.modalTerbuka.set(true);
  }

  tutupModal(): void {
    if (this.sedangMenyimpan()) return;
    this.modalTerbuka.set(false);
  }

  simpanPanduan(): void {
    if (this.formPanduan.invalid) {
      this.formPanduan.markAllAsTouched();
      this.toast.error('Form belum lengkap! Periksa kolom yang bertanda merah.');
      return;
    }

    const v = this.formPanduan.getRawValue();
    const payload: PanduanPayload = {
      judul: v.judul.trim(),
      judulEn: v.judulEn.trim() || undefined,
      kategori: v.kategori,
      ringkasan: v.ringkasan.trim(),
      ringkasanEn: v.ringkasanEn.trim() || undefined,
      konten: v.konten.trim(),
      kontenEn: v.kontenEn.trim() || undefined,
      gambarUtama: v.gambarUtama.trim(),
      estimasiBiaya: v.estimasiBiaya.trim() || undefined,
      estimasiWaktu: v.estimasiWaktu.trim() || undefined,
      titikBerangkat: v.titikBerangkat.trim() || undefined,
      transportasi: v.transportasi.trim() || undefined,
      destinasiId: v.destinasiId ? Number(v.destinasiId) : null,
      status: v.status,
    };

    const editId = this.idEdit();
    const request$ = editId ? this.api.ubah(editId, payload) : this.api.tambah(payload);

    this.sedangMenyimpan.set(true);
    this.pesanError.set('');

    request$.subscribe({
      next: () => {
        this.sedangMenyimpan.set(false);
        this.modalTerbuka.set(false);
        this.muatData();
        this.toast.sukses(
          editId
            ? `Panduan "${payload.judul}" berhasil diperbarui!`
            : `Panduan "${payload.judul}" berhasil ditambahkan!`,
        );
      },
      error: (err: any) => {
        console.error('Gagal menyimpan panduan:', err);
        this.sedangMenyimpan.set(false);
        const msg =
          err?.error?.message ||
          'Gagal menyimpan panduan ke server. Periksa koneksi atau isian form.';
        this.pesanError.set(msg);
        this.toast.error(msg);
      },
    });
  }

  hapusPanduan(id: number, judul: string): void {
    if (!confirm(`Yakin ingin menghapus panduan "${judul}" secara permanen?`)) return;

    this.api.hapus(id).subscribe({
      next: () => {
        this.muatData();
        this.toast.sukses(`Panduan "${judul}" telah dihapus.`);
      },
      error: (err: any) => {
        console.error('Gagal menghapus panduan:', err);
        this.toast.error('Gagal menghapus panduan. Silakan coba lagi.');
      },
    });
  }

  namaDestinasiTerkait(destinasiId?: number | null): string {
    if (!destinasiId) return '';
    const cocok = this.opsiDestinasi().find((d) => d.id === destinasiId);
    return cocok ? cocok.nama : `Destinasi #${destinasiId}`;
  }
}

export { AdminPanduan as AdminPanduanComponent };
