package com.hobbyverse.dto;

import java.util.List;

public record HobbyDetailDto(
        String id,
        String emoji,
        String name,
        String tagline,
        String description,
        GuideDto guide,
        List<ExperienceDto> experiences,
        List<HobbySummaryDto> related) {
}
