package com.hobbyverse.service;

import com.hobbyverse.dto.MilestoneProgressDto;
import com.hobbyverse.dto.MilestoneUpdateRequest;
import com.hobbyverse.dto.RoadmapDto;
import com.hobbyverse.dto.RoadmapSummaryDto;
import com.hobbyverse.exception.BadRequestException;
import com.hobbyverse.exception.ResourceNotFoundException;
import com.hobbyverse.model.Hobby;
import com.hobbyverse.model.MilestoneProgress;
import com.hobbyverse.model.RoadmapMilestone;
import com.hobbyverse.repository.HobbyRepository;
import com.hobbyverse.repository.MilestoneProgressRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.regex.Pattern;

@Service
public class RoadmapService {

    private static final List<String> LEVEL_NAMES = List.of("Beginner", "Explorer", "Confident", "Master");
    private static final Pattern CLIENT_ID_PATTERN = Pattern.compile("^[A-Za-z0-9_-]{8,72}$");

    private final HobbyRepository hobbyRepository;
    private final MilestoneProgressRepository progressRepository;

    public RoadmapService(HobbyRepository hobbyRepository,
                          MilestoneProgressRepository progressRepository) {
        this.hobbyRepository = hobbyRepository;
        this.progressRepository = progressRepository;
    }

    @Transactional(readOnly = true)
    public RoadmapDto getRoadmap(String hobbyId, String clientId) {
        Hobby hobby = findHobby(hobbyId);
        return buildRoadmap(hobby, completedIndexes(normalizeOptional(clientId), hobbyId));
    }

    @Transactional(readOnly = true)
    public List<RoadmapSummaryDto> getSummary(String clientId) {
        List<Hobby> hobbies = hobbyRepository.findAllByOrderByDisplayOrderAsc();
        Map<String, Set<Integer>> doneByHobby = new HashMap<>();
        String normalized = normalizeOptional(clientId);
        if (normalized != null) {
            for (MilestoneProgress progress : progressRepository.findByClientId(normalized)) {
                doneByHobby.computeIfAbsent(progress.getHobby().getId(), key -> new HashSet<>())
                        .add(progress.getMilestoneIndex());
            }
        }
        List<RoadmapSummaryDto> summaries = new ArrayList<>();
        for (Hobby hobby : hobbies) {
            int total = hobby.getRoadmap().size();
            Set<Integer> done = doneByHobby.getOrDefault(hobby.getId(), Set.of());
            int completed = 0;
            for (int i = 0; i < total; i++) {
                if (done.contains(i)) {
                    completed++;
                }
            }
            int percent = total == 0 ? 0 : (int) Math.round(completed * 100.0 / total);
            summaries.add(new RoadmapSummaryDto(
                    hobby.getId(), hobby.getName(), hobby.getEmoji(), completed, total, percent));
        }
        return summaries;
    }

    @Transactional
    public RoadmapDto toggleMilestone(String hobbyId, int index, MilestoneUpdateRequest request, String clientId) {
        String normalized = requireClientId(clientId);
        Hobby hobby = findHobby(hobbyId);
        int total = hobby.getRoadmap().size();
        if (index < 0 || index >= total) {
            throw new BadRequestException("Milestone index " + index + " is out of range for hobby '" + hobbyId + "'.");
        }
        boolean completed = Boolean.TRUE.equals(request.completed());
        Optional<MilestoneProgress> existing =
                progressRepository.findByClientIdAndHobbyIdAndMilestoneIndex(normalized, hobbyId, index);
        if (completed && existing.isEmpty()) {
            MilestoneProgress progress = new MilestoneProgress();
            progress.setClientId(normalized);
            progress.setHobby(hobby);
            progress.setMilestoneIndex(index);
            progress.setCompletedAt(Instant.now());
            progressRepository.save(progress);
        } else if (!completed && existing.isPresent()) {
            progressRepository.delete(existing.get());
        }
        return buildRoadmap(hobby, completedIndexes(normalized, hobbyId));
    }

    private RoadmapDto buildRoadmap(Hobby hobby, Set<Integer> done) {
        List<RoadmapMilestone> milestones = hobby.getRoadmap();
        List<MilestoneProgressDto> dtos = new ArrayList<>();
        int completed = 0;
        Integer nextIndex = null;
        String nextTitle = null;
        String nextDetail = null;
        for (int i = 0; i < milestones.size(); i++) {
            RoadmapMilestone milestone = milestones.get(i);
            boolean isDone = done.contains(i);
            if (isDone) {
                completed++;
            } else if (nextIndex == null) {
                nextIndex = i;
                nextTitle = milestone.getTitle();
                nextDetail = milestone.getDetail();
            }
            dtos.add(new MilestoneProgressDto(
                    i, milestone.getTitle(), milestone.getDetail(), isDone, i + 1, levelName(i)));
        }
        int total = milestones.size();
        int percent = total == 0 ? 0 : (int) Math.round(completed * 100.0 / total);
        return new RoadmapDto(
                hobby.getId(), hobby.getName(), hobby.getEmoji(), dtos,
                completed, total, percent, nextIndex, nextTitle, nextDetail);
    }

    private Set<Integer> completedIndexes(String clientId, String hobbyId) {
        Set<Integer> done = new HashSet<>();
        if (clientId == null) {
            return done;
        }
        for (MilestoneProgress progress : progressRepository.findByClientIdAndHobbyId(clientId, hobbyId)) {
            done.add(progress.getMilestoneIndex());
        }
        return done;
    }

    private String normalizeOptional(String clientId) {
        if (clientId == null || clientId.isBlank()) {
            return null;
        }
        String trimmed = clientId.trim();
        return CLIENT_ID_PATTERN.matcher(trimmed).matches() ? trimmed : null;
    }

    private String requireClientId(String clientId) {
        String normalized = normalizeOptional(clientId);
        if (normalized == null) {
            throw new BadRequestException(
                    "X-Client-Id header must be 8-72 characters using letters, numbers, '-' or '_'.");
        }
        return normalized;
    }

    private String levelName(int index) {
        return index < LEVEL_NAMES.size() ? LEVEL_NAMES.get(index) : "Milestone " + (index + 1);
    }

    private Hobby findHobby(String hobbyId) {
        return hobbyRepository.findById(hobbyId)
                .orElseThrow(() -> new ResourceNotFoundException("Hobby not found: " + hobbyId));
    }
}
