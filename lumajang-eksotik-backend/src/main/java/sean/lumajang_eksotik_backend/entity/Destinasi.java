package sean.lumajang_eksotik_backend.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "destinasi")
public class Destinasi {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nama;

    private String kategori;
    private String kecamatan;

    private String kesulitan; // Tetap memakai "kesulitan" agar query repo.cari() tidak error
    private String status; // Publik / Draft

    @Column(columnDefinition = "TEXT")
    private String deskripsi; // Tetap memakai "deskripsi" untuk teks bahasa Indonesia

    @Column(columnDefinition = "TEXT")
    private String descEn;

    private String lokasi;
    private String jarak;
    private String tiket;
    private String jamOperasional;
    private Double rating;
    private Double lat;
    private Double lng;
    private Integer jumlahDilihat = 0;

    @Column(columnDefinition = "TEXT")
    private String mapsUrl;

    @Column(columnDefinition = "TEXT")
    private String image;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "destinasi_gallery", joinColumns = @JoinColumn(name = "destinasi_id"))
    @Column(name = "image_url", columnDefinition = "TEXT")
    private List<String> gallery = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "destinasi_fasilitas", joinColumns = @JoinColumn(name = "destinasi_id"))
    @Column(name = "nama_fasilitas")
    private List<String> facilities = new ArrayList<>();

    @JsonIgnore
    @OneToMany(mappedBy = "destinasi", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderBy("id DESC")
    private List<UlasanDestinasi> reviews = new ArrayList<>();

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNama() {
        return nama;
    }

    public void setNama(String nama) {
        this.nama = nama;
    }

    public String getKategori() {
        return kategori;
    }

    public void setKategori(String kategori) {
        this.kategori = kategori;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getKecamatan() {
        return kecamatan;
    }

    public void setKecamatan(String kecamatan) {
        this.kecamatan = kecamatan;
    }

    public String getKesulitan() {
        return kesulitan;
    }

    public void setKesulitan(String kesulitan) {
        this.kesulitan = kesulitan;
    }

    public String getDeskripsi() {
        return deskripsi;
    }

    public void setDeskripsi(String deskripsi) {
        this.deskripsi = deskripsi;
    }

    public String getDescEn() {
        return descEn;
    }

    public void setDescEn(String descEn) {
        this.descEn = descEn;
    }

    public String getLokasi() {
        return lokasi;
    }

    public void setLokasi(String lokasi) {
        this.lokasi = lokasi;
    }

    public String getJarak() {
        return jarak;
    }

    public void setJarak(String jarak) {
        this.jarak = jarak;
    }

    public String getTiket() {
        return tiket;
    }

    public void setTiket(String tiket) {
        this.tiket = tiket;
    }

    public String getJamOperasional() {
        return jamOperasional;
    }

    public void setJamOperasional(String jamOperasional) {
        this.jamOperasional = jamOperasional;
    }

    public Double getRating() {
        return rating;
    }

    public void setRating(Double rating) {
        this.rating = rating;
    }

    public Double getLat() {
        return lat;
    }

    public void setLat(Double lat) {
        this.lat = lat;
    }

    public Double getLng() {
        return lng;
    }

    public void setLng(Double lng) {
        this.lng = lng;
    }

    public Integer getJumlahDilihat() {
        return jumlahDilihat != null ? jumlahDilihat : 0;
    }

    public void setJumlahDilihat(Integer jumlahDilihat) {
        this.jumlahDilihat = jumlahDilihat;
    }

    public String getMapsUrl() {
        return mapsUrl;
    }

    public void setMapsUrl(String mapsUrl) {
        this.mapsUrl = mapsUrl;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public List<String> getGallery() {
        return gallery;
    }

    public void setGallery(List<String> gallery) {
        this.gallery = gallery;
    }

    public List<String> getFacilities() {
        return facilities;
    }

    public void setFacilities(List<String> facilities) {
        this.facilities = facilities;
    }

    public List<UlasanDestinasi> getReviews() {
        return reviews;
    }

    public void setReviews(List<UlasanDestinasi> reviews) {
        this.reviews = reviews;
    }
}