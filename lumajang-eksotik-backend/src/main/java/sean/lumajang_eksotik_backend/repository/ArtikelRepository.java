package sean.lumajang_eksotik_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import sean.lumajang_eksotik_backend.entity.Artikel;

public interface ArtikelRepository extends JpaRepository<Artikel, Long> {

    @Query("""
            SELECT a FROM Artikel a
            WHERE :q = ''
               OR LOWER(a.titleId) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(a.titleEn) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(a.summaryId) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(a.summaryEn) LIKE LOWER(CONCAT('%', :q, '%'))
            ORDER BY a.id DESC
            """)
    List<Artikel> cari(@Param("q") String q);
}