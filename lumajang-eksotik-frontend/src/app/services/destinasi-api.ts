import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DestinasiPayload {
  nama: string;
  kategori: string;
  kecamatan: string;
  status: string;
  tiket: string;
  lat: number;
  lng: number;
  deskripsi: string;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class DestinasiApiService {
  private http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/api/destinasi';

  tambah(body: DestinasiPayload): Observable<any> {
    return this.http.post<any>(this.url, body);
  }

  ubah(id: number, body: DestinasiPayload): Observable<any> {
    return this.http.put<any>(`${this.url}/${id}`, body);
  }

  hapus(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
