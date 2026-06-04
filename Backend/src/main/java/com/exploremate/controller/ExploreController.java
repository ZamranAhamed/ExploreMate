package com.exploremate.controller;

import com.exploremate.model.Explore;
import com.exploremate.repository.ExploreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3031")
@RestController
@RequestMapping("/api/explores")
public class ExploreController {

    @Autowired
    private ExploreRepository exploreRepository;

    // GET all
    @GetMapping
    public List<Explore> getAllExplores() {
        return exploreRepository.findAll();
    }

    // POST
    @PostMapping
    public ResponseEntity<Explore> createExplore(@RequestBody Explore explore) {
        Explore savedExplore = exploreRepository.save(explore);
        return ResponseEntity.ok(savedExplore);
    }

    // PUT
    @PutMapping("/{id}")
    public Explore updateExplore(@PathVariable Long id, @RequestBody Explore newExplore) {
        Explore existing = exploreRepository.findById(id).orElseThrow();
        existing.setSuggestedLocation(newExplore.getSuggestedLocation());
        return exploreRepository.save(existing);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteExplore(@PathVariable Long id) {
        return exploreRepository.findById(id)
                .map(explore -> {
                    exploreRepository.delete(explore);
                    return ResponseEntity.ok("✅ Explore with ID " + id + " deleted successfully.");
                })
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("❌ Explore with ID " + id + " not found."));
    }
}
