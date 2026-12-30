package com.hobbyverse.service;

import com.hobbyverse.dto.ExperienceDto;
import com.hobbyverse.dto.HobbyDetailDto;
import com.hobbyverse.dto.HobbySummaryDto;
import com.hobbyverse.exception.ResourceNotFoundException;
import com.hobbyverse.mapper.HobbyMapper;
import com.hobbyverse.model.Hobby;
import com.hobbyverse.repository.ExperienceRepository;
import com.hobbyverse.repository.HobbyRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class HobbyService {

    private final HobbyRepository hobbyRepository;
    private final ExperienceRepository experienceRepository;
    private final HobbyMapper mapper;

    public HobbyService(HobbyRepository hobbyRepository,
                        ExperienceRepository experienceRepository,
                        HobbyMapper mapper) {
        this.hobbyRepository = hobbyRepository;
        this.experienceRepository = experienceRepository;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<HobbySummaryDto> getAll() {
        return hobbyRepository.findAllByOrderByDisplayOrderAsc().stream()
                .map(mapper::toSummary)
                .toList();
    }

    @Transactional(readOnly = true)
    public HobbyDetailDto getById(String id) {
        Hobby hobby = hobbyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hobby not found: " + id));

        List<ExperienceDto> experiences = experienceRepository.findByHobbyIdWithHobby(id).stream()
                .map(mapper::toExperience)
                .toList();

        List<HobbySummaryDto> related = hobbyRepository.findAllByOrderByDisplayOrderAsc().stream()
                .filter(other -> !other.getId().equals(id))
                .map(mapper::toSummary)
                .toList();

        return new HobbyDetailDto(
                hobby.getId(),
                hobby.getEmoji(),
                hobby.getName(),
                hobby.getTagline(),
                hobby.getDescription(),
                mapper.toGuide(hobby),
                experiences,
                related);
    }
}
