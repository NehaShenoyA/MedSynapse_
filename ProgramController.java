package com.university.controller;
import com.university.model.Program;
import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;
@RestController
@RequestMapping("/api/programs")
public class ProgramController {
    private final List<Program> programs = new ArrayList<>();
    public ProgramController() {
        // Initialize with sample data
        programs.add(new Program(1, "Computer Science", "undergraduate", 
            "Learn cutting-edge programming, AI, and software development", "4 years"));
        programs.add(new Program(2, "Business Administration", "undergraduate", 
            "Develop leadership skills and business acumen", "4 years"));
        programs.add(new Program(3, "Engineering", "undergraduate", 
            "Innovative engineering solutions for real-world problems", "4 years"));
        programs.add(new Program(4, "Data Science", "postgraduate", 
            "Master data analytics and machine learning", "2 years"));
        programs.add(new Program(5, "MBA", "postgraduate", 
            "Advanced business management and strategy", "2 years"));
        programs.add(new Program(6, "Digital Marketing", "certification", 
            "Learn modern marketing strategies", "6 months"));
    }
    @GetMapping
    public List<Program> getAllPrograms() {
        return programs;
    }
    @GetMapping("/{id}")
    public Program getProgramById(@PathVariable Long id) {
        return programs.stream()
            .filter(p -> p.getId().equals(id))
            .findFirst()
            .orElse(null);
    }
    @GetMapping("/category/{category}")
    public List<Program> getProgramsByCategory(@PathVariable String category) {
        return programs.stream()
            .filter(p -> p.getCategory().equalsIgnoreCase(category))
            .toList();
    }
    @PostMapping
    public Program createProgram(@RequestBody Program program) {
        program.setId((long) (programs.size() + 1));
        programs.add(program);
        return program;
    }
}   