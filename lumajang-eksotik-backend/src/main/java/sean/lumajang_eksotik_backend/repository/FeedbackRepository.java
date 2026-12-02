package sean.lumajang_eksotik_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import sean.lumajang_eksotik_backend.entity.Feedback;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
}