package com.hobbyverse.controller;

import com.hobbyverse.dto.HobbyDetailDto;
import com.hobbyverse.dto.HobbySummaryDto;
import com.hobbyverse.service.HobbyService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/hobbies")
public class HobbyController {

    private final HobbyService hobbyService;

    public HobbyController(HobbyService hobbyService) {
        this.hobbyService = hobbyService;
    }

    @GetMapping
    public List<HobbySummaryDto> getAll() {
        return hobbyService.getAll();
    }

    @GetMapping("/{id}")
    public HobbyDetailDto getById(@PathVariable String id) {
        return hobbyService.getById(id);
    }
}
