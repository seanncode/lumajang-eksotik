import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

export interface ArtikelPanduan {
  id: number;
  judul: string;
  topik: 'Transportasi' | 'Perlengkapan' | 'Itinerary' | 'Keamanan';
  estimasiBaca: string;
  konten: string;
  tanggalUpdate: string;
}

@Component({
  selector: 'app-admin-panduan',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="flex justify-between items-center">
      <div>
        <h1 class="font-poppins text-2xl font-bold text-hijau-tua">Kelola Panduan Wisata</h1>
        <p class="text-sm text-gray-500 mt-1">Artikel tips perjalanan dan rekomendasi itinerary.</p>
      </div>
      <button
        (click)="modeForm.set(!modeForm())"
        class="bg-hijau text-white font-semibold px-5 py-2.5 rounded-xl text-sm cursor-pointer"
      >
        {{ modeForm() ? 'Tutup Editor' : '+ Tulis Panduan' }}
      </button>
    </div>

    @if (modeForm()) {
      <form
        [formGroup]="formPanduan"
        (ngSubmit)="simpan()"
        class="bg-white p-6 rounded-2xl shadow-sm border mt-6 space-y-4"
      >
        <div class="grid sm:grid-cols-3 gap-4">
          <div class="sm:col-span-2">
            <label class="block text-xs font-semibold text-gray-600 mb-1">Judul Panduan</label>
            <input
              formControlName="judul"
              type="text"
              class="w-full border rounded-xl px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Topik</label>
            <select
              formControlName="topik"
              class="w-full border rounded-xl px-3.5 py-2 text-sm bg-white"
            >
              <option value="Transportasi">Transportasi</option>
              <option value="Perlengkapan">Perlengkapan</option>
              <option value="Itinerary">Itinerary</option>
              <option value="Keamanan">Keamanan</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">Isi Panduan</label>
          <textarea
            formControlName="konten"
            rows="6"
            class="w-full border rounded-xl px-3.5 py-2 text-sm"
          ></textarea>
        </div>
        <button
          type="submit"
          class="bg-hijau text-white px-5 py-2 rounded-xl text-sm font-semibold cursor-pointer"
        >
          Publikasikan Panduan
        </button>
      </form>
    }

    <div class="grid md:grid-cols-2 gap-5 mt-6">
      @for (p of daftarPanduan(); track p.id) {
        <div
          class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between"
        >
          <div>
            <div class="flex justify-between items-center text-xs text-gray-400">
              <span class="px-2.5 py-1 rounded-full bg-hijau/10 text-hijau font-semibold">{{
                p.topik
              }}</span>
              <span>{{ p.tanggalUpdate }} • {{ p.estimasiBaca }}</span>
            </div>
            <h3 class="font-bold text-hijau-tua text-lg mt-3">{{ p.judul }}</h3>
            <p class="text-sm text-gray-500 mt-2 line-clamp-2">{{ p.konten }}</p>
          </div>
          <div class="flex justify-end gap-4 mt-5 pt-4 border-t text-sm">
            <button (click)="hapus(p.id)" class="text-red-500 font-semibold cursor-pointer">
              Hapus
            </button>
          </div>
        </div>
      }
    </div>
  `,
})
export class AdminPanduanComponent {
  private fb = inject(FormBuilder);
  modeForm = signal(false);

  daftarPanduan = signal<ArtikelPanduan[]>([
    {
      id: 1,
      judul: 'Rute Transportasi Umum dari Stasiun Malang ke Tumpak Sewu',
      topik: 'Transportasi',
      estimasiBaca: '4 mnt baca',
      konten:
        'Panduan lengkap menggunakan bus jurusan Dampit-Lumajang dan estimasi biaya ojek lokal.',
      tanggalUpdate: '01 Des 2026',
    },
  ]);

  formPanduan = this.fb.nonNullable.group({
    judul: ['', Validators.required],
    topik: ['Transportasi' as ArtikelPanduan['topik'], Validators.required],
    konten: ['', [Validators.required, Validators.minLength(20)]],
  });

  simpan() {
    if (this.formPanduan.invalid) return;
    const val = this.formPanduan.getRawValue();
    this.daftarPanduan.update((list) => [
      {
        id: Date.now(),
        ...val,
        estimasiBaca: '3 mnt baca',
        tanggalUpdate: 'Hari ini',
      },
      ...list,
    ]);
    this.formPanduan.reset({ topik: 'Transportasi' });
    this.modeForm.set(false);
  }

  hapus(id: number) {
    this.daftarPanduan.update((list) => list.filter((item) => item.id !== id));
  }
}
