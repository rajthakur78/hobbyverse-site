package com.hobbyverse.dto;

import java.time.Instant;

public record ExperienceDto(
        Long id,
        String hobbyId,
        String hobbyName,
        String hobbyEmoji,
        String authorName,
        String city,
        int rating,
        String story,
        String tip,
        Instant createdAt) {
}
