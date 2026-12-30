package com.hobbyverse.repository;

import com.hobbyverse.model.Experience;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ExperienceRepository extends JpaRepository<Experience, Long> {

    @Query("select e from Experience e join fetch e.hobby order by e.createdAt desc")
    List<Experience> findAllWithHobby();

    @Query("select e from Experience e join fetch e.hobby h where h.id = :hobbyId order by e.createdAt desc")
    List<Experience> findByHobbyIdWithHobby(@Param("hobbyId") String hobbyId);
}
