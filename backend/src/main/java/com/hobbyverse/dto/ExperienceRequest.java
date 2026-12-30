package com.hobbyverse.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ExperienceRequest(
        @NotBlank(message = "Name is required")
        @Size(max = 80, message = "Name must be at most 80 characters")
        String name,

        @Size(max = 80, message = "City must be at most 80 characters")
        String city,

        @NotBlank(message = "Please choose a hobby")
        String hobbyId,

        @NotNull(message = "Rating is required")
        @Min(value = 1, message = "Rating must be between 1 and 5")
        @Max(value = 5, message = "Rating must be between 1 and 5")
        Integer rating,

        @NotBlank(message = "Story is required")
        @Size(max = 2000, message = "Story must be at most 2000 characters")
        String story,

        @Size(max = 500, message = "Tip must be at most 500 characters")
        String tip) {
}
