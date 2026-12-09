package sean.lumajang_eksotik_backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "panduan")
public class Panduan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String judul;

    private String judulEn;

    @Column(nullable = false)
    private String kategori; // Rute & Akses, Wisata Hemat, Itinerary, Tips Perjalanan

    @Column(columnDefinition = "TEXT", nullable = false)
    private String ringkasan;

    @Column(columnDefinition = "TEXT")
    private String ringkasanEn;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String konten;

    @Column(columnDefinition = "TEXT")
    private String kontenEn;

    @Column(nullable = false)
    private String gambarUtama;

    private String estimasiBiaya;
    private String estimasiWaktu;
    private String titikBerangkat;
    private String transportasi;
    private Long destinasiId;

    @Column(nullable = false)
    private String status = "Publik";

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getJudul() {
        return judul;
    }

    public void setJudul(String judul) {
        this.judul = judul;
    }

    public String getJudulEn() {
        return judulEn;
    }

    public void setJudulEn(String judulEn) {
        this.judulEn = judulEn;
    }

    public String getKategori() {
        return kategori;
    }

    public void setKategori(String kategori) {
        this.kategori = kategori;
    }

    public String getRingkasan() {
        return ringkasan;
    }

    public void setRingkasan(String ringkasan) {
        this.ringkasan = ringkasan;
    }

    public String getRingkasanEn() {
        return ringkasanEn;
    }

    public void setRingkasanEn(String ringkasanEn) {
        this.ringkasanEn = ringkasanEn;
    }

    public String getKonten() {
        return konten;
    }

    public void setKonten(String konten) {
        this.konten = konten;
    }

    public String getKontenEn() {
        return kontenEn;
    }

    public void setKontenEn(String kontenEn) {
        this.kontenEn = kontenEn;
    }

    public String getGambarUtama() {
        return gambarUtama;
    }

    public void setGambarUtama(String gambarUtama) {
        this.gambarUtama = gambarUtama;
    }

    public String getEstimasiBiaya() {
        return estimasiBiaya;
    }

    public void setEstimasiBiaya(String estimasiBiaya) {
        this.estimasiBiaya = estimasiBiaya;
    }

    public String getEstimasiWaktu() {
        return estimasiWaktu;
    }

    public void setEstimasiWaktu(String estimasiWaktu) {
        this.estimasiWaktu = estimasiWaktu;
    }

    public String getTitikBerangkat() {
        return titikBerangkat;
    }

    public void setTitikBerangkat(String titikBerangkat) {
        this.titikBerangkat = titikBerangkat;
    }

    public String getTransportasi() {
        return transportasi;
    }

    public void setTransportasi(String transportasi) {
        this.transportasi = transportasi;
    }

    public Long getDestinasiId() {
        return destinasiId;
    }

    public void setDestinasiId(Long destinasiId) {
        this.destinasiId = destinasiId;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}