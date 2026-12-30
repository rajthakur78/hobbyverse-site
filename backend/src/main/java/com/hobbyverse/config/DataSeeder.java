package com.hobbyverse.config;

import com.hobbyverse.model.Experience;
import com.hobbyverse.model.Guide;
import com.hobbyverse.model.Hobby;
import com.hobbyverse.model.RoadmapMilestone;
import com.hobbyverse.repository.ExperienceRepository;
import com.hobbyverse.repository.HobbyRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final HobbyRepository hobbyRepository;
    private final ExperienceRepository experienceRepository;

    public DataSeeder(HobbyRepository hobbyRepository, ExperienceRepository experienceRepository) {
        this.hobbyRepository = hobbyRepository;
        this.experienceRepository = experienceRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (hobbyRepository.count() > 0) {
            log.info("HobbyVerse data already present ({} hobbies, {} experiences). Skipping seed.",
                    hobbyRepository.count(), experienceRepository.count());
            return;
        }
        Map<String, Hobby> hobbies = seedHobbies();
        seedExperiences(hobbies);
        log.info("Seeded {} hobbies and {} experiences.", hobbies.size(), experienceRepository.count());
    }

    private Map<String, Hobby> seedHobbies() {
        Map<String, Hobby> hobbies = new LinkedHashMap<>();

        hobbies.put("hiking", hobby(1, "hiking", "🥾", "Hiking", "Walk the trails",
                "Walk natural trails through hills and forests. Builds fitness, clears your mind and rewards you with views.",
                List.of("Trekking shoes", "Backpack", "2L water", "Rain jacket", "First-aid kit"),
                List.of("Pick an easy 3–5 km trail and check the weather.",
                        "Start early, go with a group or guide.",
                        "Rest every 45 minutes and stay hydrated.",
                        "Carry your trash back with you."),
                List.of(new RoadmapMilestone("Weeks 1–2", "Park walks (3 km)"),
                        new RoadmapMilestone("Weeks 3–6", "Hill trails (5–8 km)"),
                        new RoadmapMilestone("Month 3", "Full-day trek"),
                        new RoadmapMilestone("Month 6+", "Multi-day Himalayan trek")),
                guide(2, "₹1,500–5,000", "Oct–Mar", "2–6 hrs",
                        List.of("Share your route and return time with someone.",
                                "Turn back if clouds build or light fades.",
                                "Wear shoes with grip, never sandals."),
                        List.of("Carrying too little water.",
                                "Starting late in the day."),
                        List.of("Triund (HP)", "Kedarkantha (UK)", "Sandakphu (WB)"))));

        hobbies.put("swimming", hobby(2, "swimming", "🏊", "Swimming", "Glide through water",
                "A full-body workout that is gentle on joints. Anyone can learn with patience and a good coach.",
                List.of("Swimsuit", "Goggles", "Swim cap", "Towel"),
                List.of("Get comfortable in the shallow end.",
                        "Practice floating on back and front.",
                        "Learn kicks and arm strokes separately.",
                        "Combine breathing with freestyle."),
                List.of(new RoadmapMilestone("Week 1", "Water comfort"),
                        new RoadmapMilestone("Weeks 2–4", "Freestyle basics"),
                        new RoadmapMilestone("Month 2", "Backstroke and breaststroke"),
                        new RoadmapMilestone("Month 4+", "500 m or open water")),
                guide(2, "₹1,500–4,000 / month", "All year", "30–60 min",
                        List.of("Swim only where a lifeguard is present.",
                                "Never swim alone while learning.",
                                "Rest if you feel cramps or dizziness."),
                        List.of("Holding your breath instead of exhaling.",
                                "Skipping floating practice."),
                        List.of("Municipal pools", "Swim academies", "Lifeguarded lakes"))));

        hobbies.put("travelling", hobby(3, "travelling", "✈️", "Travelling", "Explore the world",
                "New cities, people and food. Travelling widens your perspective and creates stories for life.",
                List.of("Light bag", "Power bank", "ID documents", "Offline maps"),
                List.of("Choose a destination and set a budget.",
                        "Book tickets and stays early.",
                        "Learn local culture and rules.",
                        "Stay safe and talk to locals."),
                List.of(new RoadmapMilestone("Step 1", "Weekend trip"),
                        new RoadmapMilestone("Step 2", "5-day domestic trip"),
                        new RoadmapMilestone("Step 3", "First solo trip"),
                        new RoadmapMilestone("Step 4", "International backpacking")),
                guide(1, "₹3,000–10,000 / weekend", "Oct–Mar", "2–10 days",
                        List.of("Keep copies of ID and tickets offline.",
                                "Share your live location with family.",
                                "Use licensed stays and drivers."),
                        List.of("Over-packing.",
                                "Planning every hour with no breathing room."),
                        List.of("Hampi (KA)", "Rishikesh (UK)", "Spiti Valley (HP)"))));

        hobbies.put("skydiving", hobby(4, "skydiving", "🪂", "Skydiving", "Leap from the sky",
                "The ultimate adrenaline rush. Begin with a tandem jump, then train towards solo jumps.",
                List.of("Jumpsuit (provided by dropzone)", "Harness (provided by dropzone)",
                        "Goggles (provided by dropzone)", "Parachute pack (provided by dropzone)"),
                List.of("Choose a certified dropzone.",
                        "Pass the medical check and briefing.",
                        "Do a tandem jump with an instructor.",
                        "Join an AFF course for solo jumps."),
                List.of(new RoadmapMilestone("Step 1", "Tandem jump"),
                        new RoadmapMilestone("Step 2", "AFF levels 1–7"),
                        new RoadmapMilestone("Step 3", "First solo, A license"),
                        new RoadmapMilestone("Step 4", "Freefly and formation")),
                guide(4, "₹30,000+ per tandem jump", "Oct–Mar", "Half day",
                        List.of("Choose a certified dropzone with a safety record.",
                                "Disclose any medical condition honestly.",
                                "Follow every instruction from your instructor."),
                        List.of("Choosing the cheapest operator.",
                                "Jumping on an empty stomach or after bad sleep."),
                        List.of("Aamby Valley (MH)", "Dhana (MP)", "Narnaul (HR)"))));

        hobbies.put("climbing", hobby(5, "climbing", "🧗", "Rock Climbing", "Scale the rock",
                "Strength, balance and brains. Progress from an indoor wall to real outdoor crags.",
                List.of("Climbing shoes", "Harness", "Helmet", "Chalk", "Rope", "Belay device"),
                List.of("Start at an indoor gym.",
                        "Learn knots and belaying.",
                        "Focus on footwork over arm strength.",
                        "Go outdoors with a guide."),
                List.of(new RoadmapMilestone("Month 1", "Bouldering"),
                        new RoadmapMilestone("Months 2–3", "Top-rope"),
                        new RoadmapMilestone("Month 5", "Lead climbing"),
                        new RoadmapMilestone("Year 1", "Outdoor crags")),
                guide(3, "₹500–1,000 per gym session", "Oct–Mar outdoors", "1–3 hrs",
                        List.of("Double-check knots and harness every time.",
                                "Always wear a helmet outdoors.",
                                "Climb with a trained partner."),
                        List.of("Pulling only with arms.",
                                "Climbing too hard too soon."),
                        List.of("Hampi (KA)", "Badami (KA)", "Manali (HP)"))));

        hobbies.put("skating", hobby(6, "skating", "🛼", "Skating", "Roll with style",
                "Cardio, balance and fun in one. Perfect for parks and weekend skate clubs.",
                List.of("Skates", "Helmet", "Knee pads", "Elbow pads", "Wrist guards"),
                List.of("Wear a helmet and pads always.",
                        "Practice balance on flat ground.",
                        "Learn to glide, then brake.",
                        "Practice turns and crossovers."),
                List.of(new RoadmapMilestone("Week 1", "Balance"),
                        new RoadmapMilestone("Weeks 2–3", "Glide and stop"),
                        new RoadmapMilestone("Month 2", "Turns, backward"),
                        new RoadmapMilestone("Month 4+", "Park tricks")),
                guide(2, "₹3,000–8,000 for gear", "All year", "1–2 hrs",
                        List.of("Wear helmet, wrist, elbow and knee guards.",
                                "Skate away from traffic.",
                                "Learn to fall safely: forward onto pads."),
                        List.of("Looking down at your feet.",
                                "Standing stiff instead of bending knees."),
                        List.of("Local skate parks", "Weekend skate clubs", "Smooth open grounds"))));

        hobbies.put("surfing", hobby(7, "surfing", "🏄", "Water Surfing", "Ride the waves",
                "Read waves, paddle out and balance on moving water. A deep bond with the ocean.",
                List.of("Foam board", "Leash", "Rash guard", "Sunscreen"),
                List.of("Take beach lessons (Gokarna, Mulki).",
                        "Practice the pop-up on sand.",
                        "Catch small white-water waves.",
                        "Build paddling stamina."),
                List.of(new RoadmapMilestone("Week 1", "Pop-up on sand"),
                        new RoadmapMilestone("Weeks 2–4", "Small waves"),
                        new RoadmapMilestone("Month 3", "Green waves"),
                        new RoadmapMilestone("Month 6+", "Shortboard trips")),
                guide(3, "₹1,500–3,000 per lesson", "Sep–Mar", "2–3 hrs",
                        List.of("Learn from a certified instructor first.",
                                "Check tides and wave forecast.",
                                "Respect rip currents and other surfers."),
                        List.of("Standing up before a proper paddle.",
                                "Ignoring sunscreen."),
                        List.of("Mulki (KA)", "Kovalam (KL)", "Gokarna (KA)"))));

        for (Hobby hobby : hobbies.values()) {
            hobbyRepository.save(hobby);
        }
        return hobbies;
    }

    private void seedExperiences(Map<String, Hobby> hobbies) {
        List<String[]> rows = List.of(
                new String[]{"hiking", "Aman", "Delhi", "5",
                        "I was nervous about my first trek to Triund. Starting at 6 am made all the difference: a quiet trail, cool air and a view that made every step worth it.",
                        "Start early and carry more water than you think."},
                new String[]{"hiking", "Riya", "Pune", "5",
                        "Weekend hikes became my reset button. My stress dropped and I actually sleep better now.",
                        "Join a local trekking group for company."},
                new String[]{"swimming", "Neha", "Pune", "5",
                        "I started at 35, scared of deep water. Six weeks with a patient coach and I swam my first full lap.",
                        "Master floating before strokes."},
                new String[]{"swimming", "Karan", "Jaipur", "4",
                        "Thirty minutes every morning fixed my back pain and my mood.",
                        "Consistency beats intensity."},
                new String[]{"travelling", "Pooja", "Jaipur", "5",
                        "My solo trip to Manali scared me at first. Talking to locals and staying in hostels gave me real confidence.",
                        "Book night one, plan the rest loosely."},
                new String[]{"travelling", "Dev", "Indore", "4",
                        "Goa to Hampi by train and bus on a small budget. The best memories cost the least.",
                        "Travel off-season to save money."},
                new String[]{"skydiving", "Sameer", "Mumbai", "5",
                        "The plane ride up was the scariest part. After the exit everything went quiet and I laughed the whole way down.",
                        "Eat lightly and sleep well the night before."},
                new String[]{"skydiving", "Anita", "Chennai", "5",
                        "I jumped for my 30th birthday. The instructor handled everything, I only had to trust.",
                        "Pick a certified dropzone, not the cheapest one."},
                new String[]{"climbing", "Rohit", "Bengaluru", "5",
                        "Bouldering in Hampi is addictive. Every route is a puzzle your whole body solves.",
                        "Rest your skin and fingers between sessions."},
                new String[]{"climbing", "Isha", "Mumbai", "4",
                        "Climbing taught me patience. I fell many times before my first clean top-rope.",
                        "Learn belaying properly and trust your partner."},
                new String[]{"skating", "Tara", "Indore", "5",
                        "I fell a lot in week one. By week four I was gliding around the park with kids half my age.",
                        "Wear full pads. Always."},
                new String[]{"skating", "Vivek", "Delhi", "4",
                        "A Sunday skating club turned strangers into friends.",
                        "Join a group for motivation and safety."},
                new String[]{"surfing", "Arjun", "Goa", "5",
                        "I caught my first wave at Mulki and could not stop grinning. Salt water, sore arms, pure joy.",
                        "Take a lesson first; reading waves takes time."},
                new String[]{"surfing", "Meera", "Kochi", "4",
                        "The ocean humbles you. Some days I caught nothing, and that was part of it.",
                        "Check tide and wave forecast before you go."});

        Instant now = Instant.now();
        List<Experience> experiences = new ArrayList<>();
        for (int i = 0; i < rows.size(); i++) {
            String[] row = rows.get(i);
            Experience experience = new Experience();
            experience.setHobby(hobbies.get(row[0]));
            experience.setAuthorName(row[1]);
            experience.setCity(row[2]);
            experience.setRating(Integer.parseInt(row[3]));
            experience.setStory(row[4]);
            experience.setTip(row[5]);
            experience.setCreatedAt(now.minusSeconds(i * 3600L));
            experiences.add(experience);
        }
        experienceRepository.saveAll(experiences);
    }

    private Hobby hobby(int order, String id, String emoji, String name, String tagline, String description,
                        List<String> gear, List<String> steps, List<RoadmapMilestone> roadmap, Guide guide) {
        Hobby hobby = new Hobby();
        hobby.setId(id);
        hobby.setEmoji(emoji);
        hobby.setName(name);
        hobby.setTagline(tagline);
        hobby.setDescription(description);
        hobby.setDisplayOrder(order);
        hobby.setGear(new ArrayList<>(gear));
        hobby.setSteps(new ArrayList<>(steps));
        hobby.setRoadmap(new ArrayList<>(roadmap));
        guide.setHobby(hobby);
        hobby.setGuide(guide);
        return hobby;
    }

    private Guide guide(int difficulty, String cost, String bestSeason, String typicalTime,
                        List<String> safetyTips, List<String> commonMistakes, List<String> places) {
        Guide guide = new Guide();
        guide.setDifficulty(difficulty);
        guide.setCost(cost);
        guide.setBestSeason(bestSeason);
        guide.setTypicalTime(typicalTime);
        guide.setSafetyTips(new ArrayList<>(safetyTips));
        guide.setCommonMistakes(new ArrayList<>(commonMistakes));
        guide.setPlaces(new ArrayList<>(places));
        return guide;
    }
}
