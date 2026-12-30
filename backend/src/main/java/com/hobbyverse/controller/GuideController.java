package com.hobbyverse.controller;

import com.hobbyverse.dto.GuideDto;
import com.hobbyverse.service.GuideService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/guides")
public class GuideController {

    private final GuideService guideService;

    public GuideController(GuideService guideService) {
        this.guideService = guideService;
    }

    @GetMapping
    public List<GuideDto> getAll() {
        return guideService.getAll();
    }

    @GetMapping("/{hobbyId}")
    public GuideDto getByHobbyId(@PathVariable String hobbyId) {
        return guideService.getByHobbyId(hobbyId);
    }
}
