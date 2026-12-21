package com.university.controller;

import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    @PostMapping
    public Map<String, Object> submitContactForm(@RequestBody Map<String, String> contactData) {
        Map<String, Object> response = new HashMap<>();
        
        // Validate required fields
        if (contactData.get("name") == null || contactData.get("email") == null) {
            response.put("success", false);
            response.put("message", "Name and email are required");
            return response;
        }
        
        // Process contact form (in real app, send email or save to database)
        response.put("success", true);
        response.put("message", "Thank you for contacting us! We will get back to you soon.");
        response.put("timestamp", System.currentTimeMillis());
        
        return response;
    }

    @GetMapping("/info")
    public Map<String, Object> getContactInfo() {
        Map<String, Object> info = new HashMap<>();
        info.put("phone", "+1 (555) 123-4567");
        info.put("email", "info@nationaluniversity.edu");
        info.put("address", "123 University Avenue, Education City, EC 12345");
        info.put("officeHours", "Mon - Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 2:00 PM");
        return info;
    }
}
