package sean.lumajang_eksotik_backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import sean.lumajang_eksotik_backend.entity.Panduan;
import sean.lumajang_eksotik_backend.repository.PanduanRepository;

import java.util.List;

@RestController
@RequestMapping("/api/admin/panduan")
@CrossOrigin(origins = "http://localhost:4200")
public class PanduanController {

    private final PanduanRepository panduanRepository;

    public PanduanController(PanduanRepository panduanRepository) {
        this.panduanRepository = panduanRepository;
    }

    @GetMapping
    public List<Panduan> getAllAdmin() {
        return panduanRepository.findAllByOrderByIdDesc();
    }

    @PostMapping
    public ResponseEntity<Panduan> tambah(@RequestBody Panduan request) {
        if (request.getStatus() == null || request.getStatus().isBlank()) {
            request.setStatus("Publik");
        }
        Panduan tersimpan = panduanRepository.save(request);
        return ResponseEntity.ok(tersimpan);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Panduan> ubah(@PathVariable Long id, @RequestBody Panduan request) {
        return panduanRepository.findById(id)
                .map(existing -> {
                    existing.setJudul(request.getJudul());
                    existing.setJudulEn(request.getJudulEn());
                    existing.setKategori(request.getKategori());
                    existing.setRingkasan(request.getRingkasan());
                    existing.setRingkasanEn(request.getRingkasanEn());
                    existing.setKonten(request.getKonten());
                    existing.setKontenEn(request.getKontenEn());
                    existing.setGambarUtama(request.getGambarUtama());
                    existing.setEstimasiBiaya(request.getEstimasiBiaya());
                    existing.setEstimasiWaktu(request.getEstimasiWaktu());
                    existing.setTitikBerangkat(request.getTitikBerangkat());
                    existing.setTransportasi(request.getTransportasi());
                    existing.setDestinasiId(request.getDestinasiId());
                    existing.setStatus(
                            (request.getStatus() == null || request.getStatus().isBlank())
                                    ? "Publik"
                                    : request.getStatus());
                    return ResponseEntity.ok(panduanRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> hapus(@PathVariable Long id) {
        if (!panduanRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        panduanRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}