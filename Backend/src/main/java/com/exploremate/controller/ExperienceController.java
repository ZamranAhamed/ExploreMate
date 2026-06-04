package com.exploremate.controller;

import com.exploremate.model.Experience;
import com.exploremate.repository.ExperienceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3031")
@RestController
@RequestMapping("/api/experiences")
public class ExperienceController {

    @Autowired
    private ExperienceRepository experienceRepository;

    // GET all
    @GetMapping
    public List<Experience> getAllExperiences() {
        return experienceRepository.findAll();
    }

    // POST
    @PostMapping
    public ResponseEntity<Experience> createExperience(@RequestBody Experience experience) {
        Experience savedExperience = experienceRepository.save(experience);
            return ResponseEntity.ok(savedExperience);
        }

    // PUT
    @PutMapping("/{id}")
    public Experience updateExperience(@PathVariable Long id, @RequestBody Experience newExperience) {
        Experience existing = experienceRepository.findById(id).orElseThrow();
        existing.setExperience(newExperience.getExperience());
        return experienceRepository.save(existing);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteExperience(@PathVariable Long id) {
        return experienceRepository.findById(id)
                .map(experience -> {
                    experienceRepository.delete(experience);
                    return ResponseEntity.ok("✅ Experience with ID " + id + " deleted successfully.");
                })
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("❌ Experience with ID " + id + " not found."));
    }

}
