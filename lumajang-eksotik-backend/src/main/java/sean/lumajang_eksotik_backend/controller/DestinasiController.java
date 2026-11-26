package sean.lumajang_eksotik_backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import sean.lumajang_eksotik_backend.entity.Destinasi;
import sean.lumajang_eksotik_backend.repository.DestinasiRepository;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/destinasi")
@CrossOrigin(origins = "http://localhost:4200")
public class DestinasiController {

    private final DestinasiRepository repo;

    public DestinasiController(DestinasiRepository repo) {
        this.repo = repo;
    }

    // READ: daftar + pencarian + filter

    @GetMapping
    public List<Destinasi> cari(@RequestParam(defaultValue = "") String q,
            @RequestParam(defaultValue = "") String kategori,
            @RequestParam(defaultValue = "") String kesulitan) {
        return repo.cari(q, kategori, kesulitan);
    }

    @GetMapping("/populer")
    public List<Destinasi> populer() {
        return repo.findTop6ByOrderByJumlahDilihatDesc();
    }

    // READ: satu data
    @GetMapping("/{id}")
    public Destinasi detail(@PathVariable Long id) {
        Destinasi d = ambil(id);
        d.setJumlahDilihat(d.getJumlahDilihat() + 1);
        return repo.save(d);
    }

    // CREATE
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Destinasi tambah(@Valid @RequestBody Destinasi baru) {
        baru.setId(null);
        return repo.save(baru);
    }

    // UPDATE
    @PutMapping("/{id}")
    public Destinasi ubah(@PathVariable Long id, @Valid @RequestBody Destinasi baru) {
        Destinasi d = ambil(id);
        d.setNama(baru.getNama());
        d.setKecamatan(baru.getKecamatan());
        d.setKategori(baru.getKategori());
        d.setKesulitan(baru.getKesulitan());
        d.setRating(baru.getRating());
        d.setDeskripsi(baru.getDeskripsi());
        d.setLat(baru.getLat());
        d.setLng(baru.getLng());
        return repo.save(d);
    }

    // DELETE
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void hapus(@PathVariable Long id) {
        if (!repo.existsById(id))
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        repo.deleteById(id);
    }

    private Destinasi ambil(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }
}
