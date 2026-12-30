package com.hobbyverse.dto;

public record HobbySummaryDto(
        String id,
        String emoji,
        String name,
        String tagline,
        String description,
        int level,
        String cost,
        String bestSeason) {
}
