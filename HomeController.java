package com.university.controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.HashMap;
import java.util.Map;
@RestController
@RequestMapping("/api")
public class HomeController {
    @GetMapping("/welcome")
    public Map<String, Object> welcome() {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Welcome to National University API");
        response.put("version", "1.0.0");
        response.put("status", "active");
        return response;
    }
    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalStudents", 25000);
        stats.put("totalFaculty", 1500);
        stats.put("totalPrograms", 150);
        stats.put("placementRate", 95);
        stats.put("countriesRepresented", 50);
        return stats;
    }
}