export interface Destinasi {
  id: number;
  nama: string;
  kecamatan: string;
  kategori: string;
  kesulitan: 'MUDAH' | 'SEDANG' | 'SULIT';
  rating: number;
  deskripsi: string;
  lat: number;
  lng: number;
  jumlahDilihat: number;
}

export type DestinasiInput = Omit<Destinasi, 'id' | 'jumlahDilihat'>;
