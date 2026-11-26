package sean.lumajang_eksotik_backend.config;

import sean.lumajang_eksotik_backend.entity.Destinasi;
import sean.lumajang_eksotik_backend.repository.DestinasiRepository;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.boot.CommandLineRunner;

@Configuration
public class DataAwal {
    @Bean
    CommandLineRunner isiData(DestinasiRepository repo) {
        return args -> {
            if (repo.count() > 0)
                return;
            repo.save(buat("Air Terjun Tumpak Sewu", "Pronojiwo", "Air Terjun", "SEDANG", 4.8, -8.2358, 112.9154, 120));
            repo.save(buat("Ranu Klakah", "Klakah", "Danau", "MUDAH", 4.6, -8.0558, 113.2410, 80));
            repo.save(buat("Pantai Watu Godeg", "Tempursari", "Pantai", "MUDAH", 4.5, -8.2380, 113.0310, 60));
        };
    }

    private Destinasi buat(String nama, String kec, String kat, String sulit,
            double rating, double lat, double lng, int dilihat) {
        Destinasi d = new Destinasi();
        d.setNama(nama);
        d.setKecamatan(kec);
        d.setKategori(kat);
        d.setKesulitan(sulit);
        d.setRating(rating);
        d.setLat(lat);
        d.setLng(lng);
        d.setJumlahDilihat(dilihat);
        d.setDeskripsi("Deskripsi contoh untuk " + nama);
        return d;
    }
}