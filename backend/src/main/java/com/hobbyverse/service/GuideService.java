package com.hobbyverse.service;

import com.hobbyverse.dto.GuideDto;
import com.hobbyverse.exception.ResourceNotFoundException;
import com.hobbyverse.mapper.HobbyMapper;
import com.hobbyverse.model.Hobby;
import com.hobbyverse.repository.GuideRepository;
import com.hobbyverse.repository.HobbyRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class GuideService {

    private final GuideRepository guideRepository;
    private final HobbyRepository hobbyRepository;
    private final HobbyMapper mapper;

    public GuideService(GuideRepository guideRepository,
                        HobbyRepository hobbyRepository,
                        HobbyMapper mapper) {
        this.guideRepository = guideRepository;
        this.hobbyRepository = hobbyRepository;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<GuideDto> getAll() {
        return guideRepository.findAllOrderedWithHobby().stream()
                .map(guide -> mapper.toGuide(guide.getHobby()))
                .toList();
    }

    @Transactional(readOnly = true)
    public GuideDto getByHobbyId(String hobbyId) {
        Hobby hobby = hobbyRepository.findById(hobbyId)
                .orElseThrow(() -> new ResourceNotFoundException("Guide not found for hobby: " + hobbyId));
        return mapper.toGuide(hobby);
    }
}
