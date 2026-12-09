import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface PanduanPayload {
  judul: string;
  judulEn?: string | null;
  kategori: string;
  ringkasan: string;
  ringkasanEn?: string | null;
  konten: string;
  kontenEn?: string | null;
  gambarUtama: string;
  estimasiBiaya?: string | null;
  estimasiWaktu?: string | null;
  titikBerangkat?: string | null;
  transportasi?: string | null;
  destinasiId?: number | null;
  status: string;
}

export interface PanduanItem extends PanduanPayload {
  id: number;
}

@Injectable({ providedIn: 'root' })
export class PanduanApiService {
  private http = inject(HttpClient);
  private readonly adminUrl = 'http://localhost:8080/api/admin/panduan';
  private readonly publikUrl = 'http://localhost:8080/api/publik/panduan';

  publik(): Observable<PanduanItem[]> {
    return this.http.get<PanduanItem[]>(this.publikUrl);
  }

  semua(): Observable<PanduanItem[]> {
    return this.http.get<PanduanItem[]>(this.adminUrl);
  }

  tambah(payload: PanduanPayload): Observable<PanduanItem> {
    return this.http.post<PanduanItem>(this.adminUrl, payload);
  }

  ubah(id: number, payload: PanduanPayload): Observable<PanduanItem> {
    return this.http.put<PanduanItem>(`${this.adminUrl}/${id}`, payload);
  }

  hapus(id: number): Observable<void> {
    return this.http.delete<void>(`${this.adminUrl}/${id}`);
  }
}
