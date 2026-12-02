package sean.lumajang_eksotik_backend.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import sean.lumajang_eksotik_backend.entity.*;
import sean.lumajang_eksotik_backend.repository.*;

import java.util.List;

@Configuration
public class DataAwal {

        @Bean
        CommandLineRunner isiData(
                        DestinasiRepository destinasiRepo,
                        ArtikelRepository artikelRepo,
                        PenginapanRepository penginapanRepo) {
                return args -> {
                        if (destinasiRepo.count() == 0) {
                                Destinasi d1 = buatDestinasi(
                                                "Air Terjun Tumpak Sewu", "Air Terjun", "Pronojiwo", "Menengah",
                                                "Sidomulyo, Kec. Pronojiwo, Lumajang",
                                                "52 km dari Kota Lumajang (±1 jam 20 mnt)",
                                                "Rp 10.000 (Domestik) / Rp 20.000 (Mancanegara)",
                                                "07.00 - 15.00 WIB", 4.9, -8.2305, 112.9171,
                                                "https://www.google.com/maps/search/?api=1&query=-8.2305,112.9171",
                                                "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1000&q=80",
                                                List.of(
                                                                "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1000&q=80",
                                                                "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80",
                                                                "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1000&q=80"),
                                                "Air terjun bertingkat menyerupai tirai raksasa di lembah hijau Pronojiwo dengan panorama air jernih dan latar pegunungan.",
                                                "A dramatic multi-tiered curtain waterfall set inside a lush canyon in Pronojiwo with refreshing waters and scenic mountain views.",
                                                List.of("Area Parkir", "Pemandu Lokal", "Warung Wisata",
                                                                "Toilet & Mushola"));
                                tambahUlasanAwal(d1, "Raka Pratama",
                                                "Pemandangan air terjunnya luar biasa megah, datang pagi biar tidak terlalu ramai.");
                                tambahUlasanAwal(d1, "Nadia Putri",
                                                "Jalur turunnya cukup menantang tapi sepadan dengan view di bawah.");

                                Destinasi d2 = buatDestinasi(
                                                "Puncak B29 Argosari", "Gunung & Ranu", "Senduro", "Menengah",
                                                "Desa Argosari, Kec. Senduro, Lumajang",
                                                "40 km dari Kota Lumajang (±1 jam 25 mnt)",
                                                "Rp 10.000 / Orang", "24 Jam (Terbaik pagi hari)", 4.8, -8.0308,
                                                112.9636,
                                                "https://www.google.com/maps/search/?api=1&query=-8.0308,112.9636",
                                                "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1000&q=80",
                                                List.of(
                                                                "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1000&q=80",
                                                                "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"),
                                                "Titik pandang dataran tinggi di Desa Argosari yang menyuguhkan hamparan awan pagi, perbukitan terasering, dan siluet Semeru.",
                                                "A high-altitude viewpoint in Argosari village offering morning cloud seas, terraced hills, and views toward Semeru.",
                                                List.of("Gardu Pandang", "Ojek Wisata", "Warung Hangat", "Area Kemah"));
                                tambahUlasanAwal(d2, "Dimas Aditya",
                                                "Suasana paginya adem dan hamparan awannya cantik banget kalau cuaca cerah.");

                                Destinasi d3 = buatDestinasi(
                                                "Ranu Regulo", "Gunung & Ranu", "Senduro", "Mudah",
                                                "Ranu Pani, Kec. Senduro, Lumajang",
                                                "46 km dari Kota Lumajang (±1 jam 35 mnt)",
                                                "Sesuai Ketentuan Kawasan Wisata", "06.00 - 17.00 WIB", 4.8, -8.0189,
                                                112.9278,
                                                "https://www.google.com/maps/search/?api=1&query=-8.0189,112.9278",
                                                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80",
                                                List.of(
                                                                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80",
                                                                "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"),
                                                "Danau pegunungan yang tenang dan asri di kawasan Senduro dengan pantulan langit biru serta udara sejuk khas dataran tinggi.",
                                                "A serene highland lake in Senduro reflecting clear skies with crisp mountain air and tranquil surroundings.",
                                                List.of("Jalur Santai", "Spot Foto", "Area Istirahat",
                                                                "Akses Ranu Pani"));
                                tambahUlasanAwal(d3, "Salsa Rahma",
                                                "Tenang dan bersih, cocok buat duduk santai menikmati udara pegunungan.");

                                Destinasi d4 = buatDestinasi(
                                                "Pantai Bambang", "Pantai", "Pasirian", "Mudah",
                                                "Bago, Kec. Pasirian, Lumajang",
                                                "24 km dari Kota Lumajang (±40 mnt)",
                                                "Rp 5.000 / Orang", "06.00 - 18.00 WIB", 4.7, -8.2882, 113.1038,
                                                "https://www.google.com/maps/search/?api=1&query=-8.2882,113.1038",
                                                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
                                                List.of(
                                                                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
                                                                "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80"),
                                                "Pantai pesisir selatan Lumajang dengan garis pantai luas, deburan ombak biru Samudera Hindia, dan angin laut yang menyegarkan.",
                                                "A southern coast beach in Lumajang featuring a wide shoreline, clear ocean waves, and refreshing coastal breezes.",
                                                List.of("Area Parkir", "Gazebo", "Kuliner Pesisir", "Spot Angin Laut"));
                                tambahUlasanAwal(d4, "Bayu Kurniawan",
                                                "Garis pantainya luas dan angin lautnya bikin rileks saat sore hari.");

                                Destinasi d5 = buatDestinasi(
                                                "Hutan Bambu Sumbermujur", "Edukasi & Alam", "Candipuro", "Mudah",
                                                "Sumbermujur, Kec. Candipuro, Lumajang",
                                                "31 km dari Kota Lumajang (±45 mnt)",
                                                "Rp 5.000 / Orang", "07.00 - 17.00 WIB", 4.7, -8.1872, 113.0235,
                                                "https://www.google.com/maps/search/?api=1&query=-8.1872,113.0235",
                                                "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80",
                                                List.of(
                                                                "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80",
                                                                "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=80"),
                                                "Kawasan konservasi bambu dan mata air jernih di Candipuro yang cocok untuk wisata edukasi, jalan santai, dan rekreasi keluarga.",
                                                "A bamboo conservation park and clear natural spring in Candipuro ideal for nature education, walks, and family outings.",
                                                List.of("Mata Air Jernih", "Jalur Pejalan Kaki", "Taman Edukasi",
                                                                "Toilet & Parkir"));
                                tambahUlasanAwal(d5, "Ayu Lestari",
                                                "Rindang dan sejuk, ramah untuk jalan santai bersama keluarga.");

                                destinasiRepo.saveAll(List.of(d1, d2, d3, d4, d5));
                        }

                        if (artikelRepo.count() == 0) {
                                Artikel a1 = new Artikel();
                                a1.setTitleId("Menyusun Rute Wisata Alam Lumajang Sehari Penuh");
                                a1.setTitleEn("Planning a Full-Day Nature Route in Lumajang");
                                a1.setDateId("Panduan Perjalanan");
                                a1.setDateEn("Travel Guide");
                                a1.setImage(
                                                "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80");
                                a1.setSummaryId(
                                                "Tips mengatur waktu perjalanan antar kawasan air terjun, danau, dan titik pandang di Lumajang agar tetap nyaman.");
                                a1.setSummaryEn(
                                                "Tips on timing trips across waterfalls, lakes, and viewpoints in Lumajang for a comfortable journey.");
                                a1.setBodyId(
                                                "Kabupaten Lumajang memiliki topografi yang beragam dari pesisir selatan hingga dataran tinggi. Untuk perjalanan yang nyaman, mulailah lebih awal di pagi hari, cek kondisi cuaca setempat, dan sesuaikan jarak antar destinasi agar waktu istirahat tetap terjaga.");
                                a1.setBodyEn(
                                                "Lumajang Regency features diverse topography from the southern coast to highland areas. For a smooth trip, start early in the morning, check local weather conditions, and pace distances between stops.");

                                Artikel a2 = new Artikel();
                                a2.setTitleId("Menjaga Kelestarian Air dan Hutan Saat Berwisata");
                                a2.setTitleEn("Preserving Water and Forests While Traveling");
                                a2.setDateId("Etika Wisata");
                                a2.setDateEn("Travel Etiquette");
                                a2.setImage(
                                                "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80");
                                a2.setSummaryId(
                                                "Langkah sederhana menjaga kebersihan sumber air, jalur setapak, dan ruang hijau di setiap kunjungan wisata.");
                                a2.setSummaryEn("Simple ways to keep springs, trails, and green spaces clean on every visit.");
                                a2.setBodyId(
                                                "Keindahan alam Lumajang bergantung pada kepedulian bersama. Selalu bawa tas sampah sendiri, gunakan jalur resmi yang telah disediakan pengelola, dan hormati lingkungan sekitar agar tetap lestari bagi generasi berikutnya.");
                                a2.setBodyEn(
                                                "Lumajang's natural beauty relies on shared care. Always carry a trash bag, stay on designated paths, and respect surrounding nature for future visitors.");

                                artikelRepo.saveAll(List.of(a1, a2));
                        }

                        if (penginapanRepo.count() == 0) {
                                Penginapan p1 = buatPenginapan("Homestay Pronojiwo Asri", "Kec. Pronojiwo",
                                                "Dekat Air Terjun Tumpak Sewu",
                                                "Mulai Rp 180.000 / malam",
                                                "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
                                                "Penginapan nyaman bernuansa pedesaan dengan udara sejuk dan akses mudah menuju kawasan air terjun Pronojiwo.",
                                                "Cozy village-style stay with cool air and convenient access to Pronojiwo waterfalls.",
                                                -8.2215, 112.9230,
                                                "https://www.google.com/maps/search/?api=1&query=-8.2215,112.9230");

                                Penginapan p2 = buatPenginapan("Griya Argosari B29", "Kec. Senduro",
                                                "Dekat Puncak B29 & Ranu Regulo",
                                                "Mulai Rp 220.000 / malam",
                                                "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
                                                "Pilihan menginap di dataran tinggi Senduro untuk mempermudah perjalanan mengejar matahari terbit di pagi hari.",
                                                "Highland stay in Senduro ideal for early-morning trips to catch sunrise viewpoints.",
                                                -8.0420, 112.9710,
                                                "https://www.google.com/maps/search/?api=1&query=-8.0420,112.9710");

                                Penginapan p3 = buatPenginapan("Kota Lumajang Oasis Stay", "Pusat Kota Lumajang",
                                                "Akses Mudah ke Pasirian & Candipuro",
                                                "Mulai Rp 250.000 / malam",
                                                "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80",
                                                "Akomodasi praktis di area kota dengan fasilitas lengkap serta kemudahan akses kuliner dan jalur wisata selatan.",
                                                "Practical city stay with complete amenities and easy access to dining and southern routes.",
                                                -8.1335, 113.2246,
                                                "https://www.google.com/maps/search/?api=1&query=-8.1335,113.2246");

                                penginapanRepo.saveAll(List.of(p1, p2, p3));
                        }
                };
        }

        private Destinasi buatDestinasi(
                        String nama, String kat, String kec, String sulit, String lokasi,
                        String jarak, String tiket, String jam, double rating, double lat, double lng,
                        String mapsUrl, String image, List<String> gallery,
                        String descId, String descEn, List<String> facilities) {
                Destinasi d = new Destinasi();
                d.setNama(nama);
                d.setKategori(kat);
                d.setKecamatan(kec);
                d.setKesulitan(sulit);
                d.setLokasi(lokasi);
                d.setJarak(jarak);
                d.setTiket(tiket);
                d.setJamOperasional(jam);
                d.setRating(rating);
                d.setLat(lat);
                d.setLng(lng);
                d.setMapsUrl(mapsUrl);
                d.setImage(image);
                d.setGallery(gallery);
                d.setDeskripsi(descId);
                d.setDescEn(descEn);
                d.setFacilities(facilities);
                return d;
        }

        private void tambahUlasanAwal(Destinasi d, String author, String comment) {
                UlasanDestinasi u = new UlasanDestinasi();
                u.setAuthor(author);
                u.setComment(comment);
                u.setDestinasi(d);
                d.getReviews().add(u);
        }

        private Penginapan buatPenginapan(
                        String name, String area, String near, String price, String image,
                        String descId, String descEn, double lat, double lng, String mapsUrl) {
                Penginapan p = new Penginapan();
                p.setName(name);
                p.setArea(area);
                p.setNear(near);
                p.setPrice(price);
                p.setImage(image);
                p.setDescId(descId);
                p.setDescEn(descEn);
                p.setLat(lat);
                p.setLng(lng);
                p.setMapsUrl(mapsUrl);
                return p;
        }
}