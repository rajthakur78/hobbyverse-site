package com.hobbyverse.dto;

import java.util.List;

public record GuideDto(
        String hobbyId,
        String hobbyName,
        String emoji,
        String tagline,
        String description,
        int level,
        String cost,
        String bestSeason,
        String typicalTime,
        List<String> gear,
        List<String> steps,
        List<String> safetyTips,
        List<String> commonMistakes,
        List<String> places) {
}
