package com.hobbyverse.controller;

import com.hobbyverse.dto.MilestoneUpdateRequest;
import com.hobbyverse.dto.RoadmapDto;
import com.hobbyverse.dto.RoadmapSummaryDto;
import com.hobbyverse.service.RoadmapService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/roadmaps")
public class RoadmapController {

    public static final String CLIENT_HEADER = "X-Client-Id";

    private final RoadmapService roadmapService;

    public RoadmapController(RoadmapService roadmapService) {
        this.roadmapService = roadmapService;
    }

    @GetMapping("/summary")
    public List<RoadmapSummaryDto> getSummary(
            @RequestHeader(value = CLIENT_HEADER, required = false) String clientId) {
        return roadmapService.getSummary(clientId);
    }

    @GetMapping("/{hobbyId}")
    public RoadmapDto getRoadmap(
            @PathVariable String hobbyId,
            @RequestHeader(value = CLIENT_HEADER, required = false) String clientId) {
        return roadmapService.getRoadmap(hobbyId, clientId);
    }

    @PutMapping("/{hobbyId}/milestones/{index}")
    public RoadmapDto toggleMilestone(
            @PathVariable String hobbyId,
            @PathVariable int index,
            @RequestHeader(CLIENT_HEADER) String clientId,
            @Valid @RequestBody MilestoneUpdateRequest request) {
        return roadmapService.toggleMilestone(hobbyId, index, request, clientId);
    }
}
