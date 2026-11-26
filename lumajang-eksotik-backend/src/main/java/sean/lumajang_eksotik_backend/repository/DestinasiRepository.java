
package sean.lumajang_eksotik_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import sean.lumajang_eksotik_backend.entity.Destinasi;

public interface DestinasiRepository extends JpaRepository<Destinasi, Long> {

        @Query("""
                        SELECT d FROM Destinasi d
                        WHERE LOWER(d.nama) LIKE LOWER(CONCAT('%', :q, '%'))
                        AND (:kategori = '' OR d.kategori = :kategori)
                        AND (:kesulitan = '' OR d.kesulitan = :kesulitan)
                        ORDER BY d.id
                        """)
        List<Destinasi> cari(
                        @Param("q") String q,
                        @Param("kategori") String kategori,
                        @Param("kesulitan") String kesulitan);

        List<Destinasi> findTop6ByOrderByJumlahDilihatDesc();
}
