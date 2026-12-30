package com.hobbyverse.service;

import com.hobbyverse.dto.StatsDto;
import com.hobbyverse.model.Hobby;
import com.hobbyverse.repository.ExperienceRepository;
import com.hobbyverse.repository.HobbyRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class StatsService {

    private final HobbyRepository hobbyRepository;
    private final ExperienceRepository experienceRepository;

    public StatsService(HobbyRepository hobbyRepository, ExperienceRepository experienceRepository) {
        this.hobbyRepository = hobbyRepository;
        this.experienceRepository = experienceRepository;
    }

    @Transactional(readOnly = true)
    public StatsDto getStats() {
        List<Hobby> hobbies = hobbyRepository.findAllByOrderByDisplayOrderAsc();
        long guidedSteps = hobbies.stream().mapToLong(hobby -> hobby.getSteps().size()).sum();
        long roadmapMilestones = hobbies.stream().mapToLong(hobby -> hobby.getRoadmap().size()).sum();
        long stories = experienceRepository.count();
        return new StatsDto(hobbies.size(), guidedSteps, roadmapMilestones, stories);
    }
}
