public package com.university.controller;
import com.university.model.Application;
import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
@RestController
@RequestMapping("/api/applications")
public class ApplicationController {
    private final List<Application> applications = new ArrayList<>();
    private int nextId = 1;
    @PostMapping
    public Map<String, Object> submitApplication(@RequestBody Application application) {
        application.setId(nextId++);
        application.setStatus("Submitted");
        applications.add(application);
        
        Map<String, Object> response = new java.util.HashMap<>();
        response.put("success", true);
        response.put("message", "Application submitted successfully!");
        response.put("applicationId", application.getId());
        response.put("status", application.getStatus());
        return response;
    }
    @GetMapping("/{id}")
    public Application getApplicationById(@PathVariable Long id) {
        return applications.stream()
            .filter(a -> a.getId().equals(id))
            .findFirst()
            .orElse(null);
    }
    @GetMapping
    public List<Application> getAllApplications() {
        return applications;
    }
    @PutMapping("/{id}/status")
    public Map<String, Object> updateApplicationStatus(
            @PathVariable Long id, 
            @RequestBody Map<String, String> statusUpdate) {
        
        Application application = applications.stream()
            .filter(a -> a.getId().equals(id))
            .findFirst()
            .orElse(null);
        
        if (application != null) {
            application.setStatus(statusUpdate.get("status"));
            Map<String, Object> response = new java.util.HashMap<>();
            response.put("success", true);
            response.put("message", "Status updated successfully");
            response.put("application", application);
            return response;
        }
        
        Map<String, Object> error = new java.util.HashMap<>();
        error.put("success", false);
        error.put("message", "Application not found");
        return error;
    }
} Main {
    
}
