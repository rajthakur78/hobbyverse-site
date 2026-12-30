package com.hobbyverse.dto;

public record RoadmapSummaryDto(
        String hobbyId,
        String hobbyName,
        String emoji,
        int completed,
        int total,
        int percent) {
}
