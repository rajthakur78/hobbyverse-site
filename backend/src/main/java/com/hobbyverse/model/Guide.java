package com.hobbyverse.model;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Table;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "guides")
public class Guide {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "hobby_id", nullable = false, unique = true)
    private Hobby hobby;

    @Column(nullable = false)
    private int difficulty;

    @Column(nullable = false, length = 120)
    private String cost;

    @Column(name = "best_season", nullable = false, length = 120)
    private String bestSeason;

    @Column(name = "typical_time", nullable = false, length = 120)
    private String typicalTime;

    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(name = "guide_safety_tips", joinColumns = @JoinColumn(name = "guide_id"))
    @OrderColumn(name = "position")
    @Column(name = "tip_text", nullable = false, length = 400)
    private List<String> safetyTips = new ArrayList<>();

    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(name = "guide_mistakes", joinColumns = @JoinColumn(name = "guide_id"))
    @OrderColumn(name = "position")
    @Column(name = "mistake_text", nullable = false, length = 400)
    private List<String> commonMistakes = new ArrayList<>();

    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(name = "guide_places", joinColumns = @JoinColumn(name = "guide_id"))
    @OrderColumn(name = "position")
    @Column(name = "place_name", nullable = false, length = 160)
    private List<String> places = new ArrayList<>();

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Hobby getHobby() {
        return hobby;
    }

    public void setHobby(Hobby hobby) {
        this.hobby = hobby;
    }

    public int getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(int difficulty) {
        this.difficulty = difficulty;
    }

    public String getCost() {
        return cost;
    }

    public void setCost(String cost) {
        this.cost = cost;
    }

    public String getBestSeason() {
        return bestSeason;
    }

    public void setBestSeason(String bestSeason) {
        this.bestSeason = bestSeason;
    }

    public String getTypicalTime() {
        return typicalTime;
    }

    public void setTypicalTime(String typicalTime) {
        this.typicalTime = typicalTime;
    }

    public List<String> getSafetyTips() {
        return safetyTips;
    }

    public void setSafetyTips(List<String> safetyTips) {
        this.safetyTips = safetyTips;
    }

    public List<String> getCommonMistakes() {
        return commonMistakes;
    }

    public void setCommonMistakes(List<String> commonMistakes) {
        this.commonMistakes = commonMistakes;
    }

    public List<String> getPlaces() {
        return places;
    }

    public void setPlaces(List<String> places) {
        this.places = places;
    }
}
