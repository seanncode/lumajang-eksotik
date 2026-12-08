package sean.lumajang_eksotik_backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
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
import org.springframework.web.server.ResponseStatusException;

import jakarta.validation.Valid;
import sean.lumajang_eksotik_backend.entity.Artikel;
import sean.lumajang_eksotik_backend.repository.ArtikelRepository;

@RestController
@RequestMapping("/api/artikel")
@CrossOrigin(origins = "http://localhost:4200")
public class ArtikelController {

    private final ArtikelRepository repo;

    public ArtikelController(ArtikelRepository repo) {
        this.repo = repo;
    }

    // READ: daftar + pencarian
    @GetMapping
    public List<Artikel> cari(@RequestParam(defaultValue = "") String q) {
        return repo.cari(q);
    }

    // READ: satu data
    @GetMapping("/{id}")
    public Artikel detail(@PathVariable Long id) {
        return ambil(id);
    }

    // CREATE
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Artikel tambah(@Valid @RequestBody Artikel baru) {
        baru.setId(null);
        return repo.save(baru);
    }

    // UPDATE
    @PutMapping("/{id}")
    public Artikel ubah(@PathVariable Long id, @Valid @RequestBody Artikel baru) {
        Artikel a = ambil(id);
        if (baru.getTitleId() != null)
            a.setTitleId(baru.getTitleId());
        if (baru.getTitleEn() != null)
            a.setTitleEn(baru.getTitleEn());
        if (baru.getDateId() != null)
            a.setDateId(baru.getDateId());
        if (baru.getDateEn() != null)
            a.setDateEn(baru.getDateEn());
        if (baru.getImage() != null)
            a.setImage(baru.getImage());
        if (baru.getSummaryId() != null)
            a.setSummaryId(baru.getSummaryId());
        if (baru.getSummaryEn() != null)
            a.setSummaryEn(baru.getSummaryEn());
        if (baru.getBodyId() != null)
            a.setBodyId(baru.getBodyId());
        if (baru.getBodyEn() != null)
            a.setBodyEn(baru.getBodyEn());
        return repo.save(a);
    }

    // DELETE
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void hapus(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        repo.deleteById(id);
    }

    private Artikel ambil(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }
}