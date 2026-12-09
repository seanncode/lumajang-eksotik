package sean.lumajang_eksotik_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import sean.lumajang_eksotik_backend.entity.Panduan;

import java.util.List;

@Repository
public interface PanduanRepository extends JpaRepository<Panduan, Long> {
    List<Panduan> findAllByOrderByIdDesc();

    List<Panduan> findByStatusIgnoreCaseOrderByIdDesc(String status);
}