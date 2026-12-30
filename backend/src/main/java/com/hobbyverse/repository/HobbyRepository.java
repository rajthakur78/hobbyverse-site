package com.hobbyverse.repository;

import com.hobbyverse.model.Hobby;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface HobbyRepository extends JpaRepository<Hobby, String> {

    List<Hobby> findAllByOrderByDisplayOrderAsc();
}
