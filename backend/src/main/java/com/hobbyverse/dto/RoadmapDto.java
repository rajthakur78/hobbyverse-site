package com.hobbyverse.dto;

import java.util.List;

public record RoadmapDto(
        String hobbyId,
        String hobbyName,
        String emoji,
        List<MilestoneProgressDto> milestones,
        int completed,
        int total,
        int percent,
        Integer nextIndex,
        String nextTitle,
        String nextDetail) {
}
