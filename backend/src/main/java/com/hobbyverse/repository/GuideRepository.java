package com.hobbyverse.repository;

import com.hobbyverse.model.Guide;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface GuideRepository extends JpaRepository<Guide, Long> {

    Optional<Guide> findByHobbyId(String hobbyId);

    @Query("select g from Guide g join fetch g.hobby h order by h.displayOrder asc")
    List<Guide> findAllOrderedWithHobby();
}
