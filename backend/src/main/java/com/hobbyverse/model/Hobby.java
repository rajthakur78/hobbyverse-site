package com.hobbyverse.model;

import jakarta.persistence.CascadeType;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Table;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "hobbies")
public class Hobby {

    @Id
    @Column(length = 50)
    private String id;

    @Column(nullable = false, length = 20)
    private String emoji;

    @Column(nullable = false, length = 80)
    private String name;

    @Column(nullable = false, length = 160)
    private String tagline;

    @Column(nullable = false, length = 1200)
    private String description;

    @Column(name = "display_order", nullable = false)
    private int displayOrder;

    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(name = "hobby_gear", joinColumns = @JoinColumn(name = "hobby_id"))
    @OrderColumn(name = "position")
    @Column(name = "gear_item", nullable = false, length = 160)
    private List<String> gear = new ArrayList<>();

    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(name = "hobby_steps", joinColumns = @JoinColumn(name = "hobby_id"))
    @OrderColumn(name = "position")
    @Column(name = "step_text", nullable = false, length = 400)
    private List<String> steps = new ArrayList<>();

    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(name = "hobby_roadmap", joinColumns = @JoinColumn(name = "hobby_id"))
    @OrderColumn(name = "position")
    private List<RoadmapMilestone> roadmap = new ArrayList<>();

    @OneToOne(mappedBy = "hobby", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Guide guide;

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getEmoji() {
        return emoji;
    }

    public void setEmoji(String emoji) {
        this.emoji = emoji;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getTagline() {
        return tagline;
    }

    public void setTagline(String tagline) {
        this.tagline = tagline;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(int displayOrder) {
        this.displayOrder = displayOrder;
    }

    public List<String> getGear() {
        return gear;
    }

    public void setGear(List<String> gear) {
        this.gear = gear;
    }

    public List<String> getSteps() {
        return steps;
    }

    public void setSteps(List<String> steps) {
        this.steps = steps;
    }

    public List<RoadmapMilestone> getRoadmap() {
        return roadmap;
    }

    public void setRoadmap(List<RoadmapMilestone> roadmap) {
        this.roadmap = roadmap;
    }

    public Guide getGuide() {
        return guide;
    }

    public void setGuide(Guide guide) {
        this.guide = guide;
    }
}
