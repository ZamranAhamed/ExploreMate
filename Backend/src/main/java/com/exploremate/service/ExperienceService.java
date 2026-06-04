package com.exploremate.service;

import com.exploremate.model.Experience;
import com.exploremate.repository.ExperienceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExperienceService {

    @Autowired
    private ExperienceRepository repository;

    // Add Experience
    public Experience addExperience(Experience experience) {
        return repository.save(experience);
    }

    // Get all Experiences
    public List<Experience> getAllExperiences() {
        return repository.findAll();
    }

    // Update Experience by ID
    public Experience updateExperience(Long id, List<String> experienceList) {
    Experience exp = repository.findById(id).orElseThrow();
    String joinedExperience = String.join("\n", experienceList);
    exp.setExperience(String.join("\n", joinedExperience));
    return repository.save(exp);
}


    // Delete Experience by ID
    public void deleteExperience(Long id) {
        repository.deleteById(id);
    }
}
