package com.exploremate.service;

import com.exploremate.model.Explore;
import com.exploremate.repository.ExploreRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ExploreService {
    private final ExploreRepository exploreRepository;

    public ExploreService(ExploreRepository exploreRepository) {
        this.exploreRepository = exploreRepository;
    }

    public List<Explore> getAllExplores() {
        return exploreRepository.findAll();
    }

    public Optional<Explore> getExplore(Long id) {
        return exploreRepository.findById(id);
    }

    // Update Suggesions by ID
    public Explore saveExplore(Explore explore) {
        return exploreRepository.save(explore);
    }
    
    // Delete Suggesions by ID
    public void deleteExplore(Long id) {
        exploreRepository.deleteById(id);
    }
}
