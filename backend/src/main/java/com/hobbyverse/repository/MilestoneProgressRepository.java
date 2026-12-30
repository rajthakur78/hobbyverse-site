package com.hobbyverse.repository;

import com.hobbyverse.model.MilestoneProgress;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MilestoneProgressRepository extends JpaRepository<MilestoneProgress, Long> {

    List<MilestoneProgress> findByClientId(String clientId);

    List<MilestoneProgress> findByClientIdAndHobbyId(String clientId, String hobbyId);

    Optional<MilestoneProgress> findByClientIdAndHobbyIdAndMilestoneIndex(String clientId, String hobbyId, int milestoneIndex);
}
