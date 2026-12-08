import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminArtikel, ArtikelItem } from './admin-artikel';

describe('AdminArtikel', () => {
  let fixture: ComponentFixture<AdminArtikel>;
  let component: AdminArtikel;
  let httpMock: HttpTestingController;

  const apiUrl = 'http://localhost:8080/api/artikel';

  const dataDummy: ArtikelItem[] = [
    {
      id: 1,
      titleId: 'Panduan Lengkap ke Kawah Ijen',
      titleEn: 'Complete Guide to Mount Ijen',
      dateId: '2026-11-15',
      dateEn: '2026-11-15',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400',
      summaryId: 'Waktu terbaik mendaki dan perlengkapan wajib.',
      summaryEn: 'Best time to hike and essential gear.',
      bodyId: 'Pendakian sebaiknya dimulai dini hari dengan masker respirator dan jaket tebal.',
      bodyEn: 'Hiking is best started early in the morning with a respirator mask and warm jacket.',
    },
    {
      id: 2,
      titleId: 'Rekomendasi Kuliner Khas Jawa Timur',
      titleEn: 'East Java Culinary Recommendations',
      dateId: '2026-11-20',
      dateEn: '2026-11-20',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
      summaryId: 'Pilihan kuliner khas daerah yang wajib dicoba saat liburan.',
      summaryEn: 'Local culinary picks worth trying during your trip.',
      bodyId: 'Beragam kuliner tradisional siap memanjakan lidah wisatawan setelah beraktivitas.',
      bodyEn: 'Various traditional dishes are ready to delight travelers after sightseeing.',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminArtikel],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminArtikel);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);

    fixture.detectChanges();

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(dataDummy);
    await fixture.whenStable();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('harus berhasil dibuat dan memuat daftar artikel awal', () => {
    expect(component).toBeTruthy();
    expect(component.daftarArtikel().length).toBe(2);
  });

  it('harus menyaring artikel berdasarkan kata kunci', () => {
    component.kataKunci.set('ijen');
    expect(component.artikelTersaring().length).toBe(1);
    expect(component.artikelTersaring()[0].id).toBe(1);

    component.kataKunci.set('kuliner');
    expect(component.artikelTersaring().length).toBe(1);
    expect(component.artikelTersaring()[0].id).toBe(2);
  });

  it('tidak boleh mengirim POST jika form tidak valid', async () => {
    component.bukaModalTambah();
    component.f.titleId.setValue('ab');
    await component.simpanArtikel();

    expect(component.formArtikel.invalid).toBe(true);
    expect(component.f.titleId.touched).toBe(true);
    httpMock.expectNone(apiUrl);
  });

  it('harus menambah artikel baru via POST lalu memuat ulang daftar via GET', async () => {
    component.bukaModalTambah();
    component.formArtikel.setValue({
        titleId: 'Pesona Hutan Pinus Pagi Hari',
        titleEn: '',
        dateId: '2026-12-08',
        dateEn: '',
        image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=400',
        summaryId: 'Udara sejuk dan spot foto alami.',
        summaryEn: '',
        bodyId: 'Hutan pinus cocok untuk wisata keluarga maupun bersantai menikmati udara segar.',
        bodyEn: '',
        status: 'Publik'
    });

    const promiseSimpan = component.simpanArtikel();

    const postReq = httpMock.expectOne(apiUrl);
    expect(postReq.request.method).toBe('POST');
    expect(postReq.request.body.titleId).toBe('Pesona Hutan Pinus Pagi Hari');
    expect(postReq.request.body.titleEn).toBe('Pesona Hutan Pinus Pagi Hari');

    const artikelBaru: ArtikelItem = {
      id: 3,
      ...postReq.request.body,
    };
    postReq.flush(artikelBaru);

    const getReq = httpMock.expectOne(apiUrl);
    expect(getReq.request.method).toBe('GET');
    getReq.flush([artikelBaru, ...dataDummy]);

    await promiseSimpan;

    expect(component.daftarArtikel().length).toBe(3);
    expect(component.daftarArtikel()[0].titleId).toBe('Pesona Hutan Pinus Pagi Hari');
    expect(component.modalTerbuka()).toBe(false);
  });

  it('harus mengubah artikel via PUT saat mode edit', async () => {
    component.bukaModalEdit(dataDummy[1]);
    expect(component.idEdit()).toBe(2);

    component.f.titleId.setValue('Rekomendasi Kuliner Legendaris');
    const promiseUpdate = component.simpanArtikel();

    const putReq = httpMock.expectOne(`${apiUrl}/2`);
    expect(putReq.request.method).toBe('PUT');
    expect(putReq.request.body.titleId).toBe('Rekomendasi Kuliner Legendaris');
    putReq.flush({ ...dataDummy[1], titleId: 'Rekomendasi Kuliner Legendaris' });

    const getReq = httpMock.expectOne(apiUrl);
    expect(getReq.request.method).toBe('GET');
    getReq.flush([
      dataDummy[0],
      { ...dataDummy[1], titleId: 'Rekomendasi Kuliner Legendaris' },
    ]);

    await promiseUpdate;

    expect(component.idEdit()).toBeNull();
    expect(component.modalTerbuka()).toBe(false);
  });

  it('harus menghapus artikel via DELETE jika konfirmasi disetujui', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    const promiseHapus = component.hapusArtikel(1, 'Panduan Lengkap ke Kawah Ijen');

    const deleteReq = httpMock.expectOne(`${apiUrl}/1`);
    expect(deleteReq.request.method).toBe('DELETE');
    deleteReq.flush(null);

    const getReq = httpMock.expectOne(apiUrl);
    expect(getReq.request.method).toBe('GET');
    getReq.flush([dataDummy[1]]);

    await promiseHapus;

    expect(component.daftarArtikel().length).toBe(1);
    expect(component.daftarArtikel()[0].id).toBe(2);
  });
});

function spyOn(window: Window & typeof globalThis, arg1: string) {
    throw new Error('Function not implemented.');
}
