package com.hobbyverse.mapper;

import com.hobbyverse.dto.ExperienceDto;
import com.hobbyverse.dto.GuideDto;
import com.hobbyverse.dto.HobbySummaryDto;
import com.hobbyverse.model.Experience;
import com.hobbyverse.model.Guide;
import com.hobbyverse.model.Hobby;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class HobbyMapper {

    public HobbySummaryDto toSummary(Hobby hobby) {
        Guide guide = hobby.getGuide();
        return new HobbySummaryDto(
                hobby.getId(),
                hobby.getEmoji(),
                hobby.getName(),
                hobby.getTagline(),
                hobby.getDescription(),
                guide != null ? guide.getDifficulty() : 0,
                guide != null ? guide.getCost() : "",
                guide != null ? guide.getBestSeason() : "");
    }

    public GuideDto toGuide(Hobby hobby) {
        Guide guide = hobby.getGuide();
        if (guide == null) {
            throw new IllegalStateException("Guide data is missing for hobby: " + hobby.getId());
        }
        return new GuideDto(
                hobby.getId(),
                hobby.getName(),
                hobby.getEmoji(),
                hobby.getTagline(),
                hobby.getDescription(),
                guide.getDifficulty(),
                guide.getCost(),
                guide.getBestSeason(),
                guide.getTypicalTime(),
                List.copyOf(hobby.getGear()),
                List.copyOf(hobby.getSteps()),
                List.copyOf(guide.getSafetyTips()),
                List.copyOf(guide.getCommonMistakes()),
                List.copyOf(guide.getPlaces()));
    }

    public ExperienceDto toExperience(Experience experience) {
        Hobby hobby = experience.getHobby();
        return new ExperienceDto(
                experience.getId(),
                hobby.getId(),
                hobby.getName(),
                hobby.getEmoji(),
                experience.getAuthorName(),
                experience.getCity(),
                experience.getRating(),
                experience.getStory(),
                experience.getTip(),
                experience.getCreatedAt());
    }
}
