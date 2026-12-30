package com.hobbyverse.service;

import com.hobbyverse.dto.ExperienceDto;
import com.hobbyverse.dto.ExperienceRequest;
import com.hobbyverse.exception.ResourceNotFoundException;
import com.hobbyverse.mapper.HobbyMapper;
import com.hobbyverse.model.Experience;
import com.hobbyverse.model.Hobby;
import com.hobbyverse.repository.ExperienceRepository;
import com.hobbyverse.repository.HobbyRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class ExperienceService {

    private final ExperienceRepository experienceRepository;
    private final HobbyRepository hobbyRepository;
    private final HobbyMapper mapper;

    public ExperienceService(ExperienceRepository experienceRepository,
                             HobbyRepository hobbyRepository,
                             HobbyMapper mapper) {
        this.experienceRepository = experienceRepository;
        this.hobbyRepository = hobbyRepository;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<ExperienceDto> list(String hobbyId) {
        List<Experience> experiences = (hobbyId == null || hobbyId.isBlank())
                ? experienceRepository.findAllWithHobby()
                : experienceRepository.findByHobbyIdWithHobby(hobbyId.trim());
        return experiences.stream()
                .map(mapper::toExperience)
                .toList();
    }

    @Transactional
    public ExperienceDto create(ExperienceRequest request) {
        Hobby hobby = hobbyRepository.findById(request.hobbyId())
                .orElseThrow(() -> new ResourceNotFoundException("Hobby not found: " + request.hobbyId()));

        Experience experience = new Experience();
        experience.setHobby(hobby);
        experience.setAuthorName(request.name().trim());
        experience.setCity(isBlank(request.city()) ? "Community" : request.city().trim());
        experience.setRating(request.rating());
        experience.setStory(request.story().trim());
        experience.setTip(request.tip() == null ? "" : request.tip().trim());
        experience.setCreatedAt(Instant.now());

        return mapper.toExperience(experienceRepository.save(experience));
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
