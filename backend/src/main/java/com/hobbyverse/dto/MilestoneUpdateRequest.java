package com.hobbyverse.dto;

import jakarta.validation.constraints.NotNull;

public record MilestoneUpdateRequest(
        @NotNull(message = "completed is required")
        Boolean completed) {
}
