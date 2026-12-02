package sean.lumajang_eksotik_backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import sean.lumajang_eksotik_backend.dto.ArtikelPublicDTO;
import sean.lumajang_eksotik_backend.dto.DestinasiPublicDTO;
import sean.lumajang_eksotik_backend.dto.PenginapanPublicDTO;
import sean.lumajang_eksotik_backend.entity.Feedback;
import sean.lumajang_eksotik_backend.entity.UlasanDestinasi;
import sean.lumajang_eksotik_backend.repository.ArtikelRepository;
import sean.lumajang_eksotik_backend.repository.DestinasiRepository;
import sean.lumajang_eksotik_backend.repository.FeedbackRepository;
import sean.lumajang_eksotik_backend.repository.PenginapanRepository;
import sean.lumajang_eksotik_backend.repository.UlasanDestinasiRepository;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/publik")
@CrossOrigin(origins = "http://localhost:4200")
public class PublikWisataController {

    private final DestinasiRepository destinasiRepo;
    private final UlasanDestinasiRepository ulasanRepo;
    private final ArtikelRepository artikelRepo;
    private final PenginapanRepository penginapanRepo;
    private final FeedbackRepository feedbackRepo;

    public PublikWisataController(
            DestinasiRepository destinasiRepo,
            UlasanDestinasiRepository ulasanRepo,
            ArtikelRepository artikelRepo,
            PenginapanRepository penginapanRepo,
            FeedbackRepository feedbackRepo) {
        this.destinasiRepo = destinasiRepo;
        this.ulasanRepo = ulasanRepo;
        this.artikelRepo = artikelRepo;
        this.penginapanRepo = penginapanRepo;
        this.feedbackRepo = feedbackRepo;
    }

    @GetMapping("/destinasi")
    public List<DestinasiPublicDTO> getAllDestinasi() {
        return destinasiRepo.findAll().stream()
                .map(DestinasiPublicDTO::fromEntity)
                .toList();
    }

    @PostMapping("/destinasi/{id}/ulasan")
    public ResponseEntity<DestinasiPublicDTO.ReviewDTO> addUlasan(
            @PathVariable Long id,
            @RequestBody Map<String, String> payload) {
        String author = payload.getOrDefault("author", "").trim();
        String comment = payload.getOrDefault("comment", "").trim();
        if (author.isEmpty() || comment.isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        return destinasiRepo.findById(id).map(dest -> {
            UlasanDestinasi ulasan = new UlasanDestinasi();
            ulasan.setAuthor(author);
            ulasan.setComment(comment);
            ulasan.setDestinasi(dest);
            UlasanDestinasi saved = ulasanRepo.save(ulasan);
            return ResponseEntity.ok(DestinasiPublicDTO.ReviewDTO.from(saved));
        }).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/artikel")
    public List<ArtikelPublicDTO> getAllArtikel() {
        return artikelRepo.findAll().stream()
                .map(ArtikelPublicDTO::fromEntity)
                .toList();
    }

    @GetMapping("/penginapan")
    public List<PenginapanPublicDTO> getAllPenginapan() {
        return penginapanRepo.findAll().stream()
                .map(PenginapanPublicDTO::fromEntity)
                .toList();
    }

    @PostMapping("/feedback")
    public ResponseEntity<Map<String, String>> submitFeedback(@RequestBody Feedback body) {
        if (body.getName() == null || body.getName().isBlank() ||
                body.getMessage() == null || body.getMessage().isBlank()) {
            return ResponseEntity.badRequest().build();
        }
        feedbackRepo.save(body);
        return ResponseEntity.ok(Map.of("status", "ok"));
    }
}