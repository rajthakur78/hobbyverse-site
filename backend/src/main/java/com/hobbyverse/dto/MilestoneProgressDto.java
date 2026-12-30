package com.hobbyverse.dto;

public record MilestoneProgressDto(
        int index,
        String title,
        String detail,
        boolean completed,
        int level,
        String levelName) {
}
