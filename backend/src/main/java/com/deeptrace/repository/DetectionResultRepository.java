package com.deeptrace.repository;

import com.deeptrace.model.DetectionResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DetectionResultRepository extends JpaRepository<DetectionResult, Long> {
    List<DetectionResult> findAllByOrderByCreatedAtDesc();
}
