import { Injectable, signal } from '@angular/core';

export interface Toast {
  id: number;
  teks: string;
  jenis: 'sukses' | 'error';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  daftar = signal<Toast[]>([]);
  private n = 0;

  sukses(teks: string) {
    this.tampil(teks, 'sukses');
  }
  error(teks: string) {
    this.tampil(teks, 'error');
  }

  private tampil(teks: string, jenis: 'sukses' | 'error') {
    const id = ++this.n;
    this.daftar.update((d) => [...d, { id, teks, jenis }]);
    setTimeout(() => this.daftar.update((d) => d.filter((t) => t.id !== id)), 3000);
  }
}
