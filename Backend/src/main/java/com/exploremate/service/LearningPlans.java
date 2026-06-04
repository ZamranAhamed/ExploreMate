package com.exploremate.service;

import com.exploremate.model.LearningPlan;
import com.exploremate.repository.LearningPlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class LearningPlanService {

    @Autowired
    private LearningPlanRepository repository;

    public List<LearningPlan> getAllPlans() {
        return repository.findAll();
    }

    public Optional<LearningPlan> getPlanById(Long id) {
        return repository.findById(id);
    }

    public List<LearningPlan> getPlansByCategory(String category) {
        return repository.findByCategory(category);
    }

    public LearningPlan createPlan(LearningPlan plan) {
        return repository.save(plan);
    }

    public LearningPlan updatePlan(Long id, LearningPlan updatedPlan) {
        return repository.findById(id).map(plan -> {
            plan.setTitle(updatedPlan.getTitle());
            plan.setDescription(updatedPlan.getDescription());
            plan.setCategory(updatedPlan.getCategory());
            plan.setDuration(updatedPlan.getDuration());
            plan.setImage(updatedPlan.getImage());
            return repository.save(plan);
        }).orElseGet(() -> {
            updatedPlan.setId(id);
            return repository.save(updatedPlan);
        });
    }

    public void deletePlan(Long id) {
        repository.deleteById(id);
    }

    public LearningPlan toggleLike(Long id) {
        return repository.findById(id).map(plan -> {
            plan.setLiked(!plan.isLiked());
            plan.setLikes(plan.isLiked() ? plan.getLikes() + 1 : plan.getLikes() - 1);
            return repository.save(plan);
        }).orElseThrow(() -> new RuntimeException("Plan not found"));
    }

    public LearningPlan toggleFollow(Long id) {
        return repository.findById(id).map(plan -> {
            plan.setFollowed(!plan.isFollowed());
            plan.setFollowers(plan.isFollowed() ? plan.getFollowers() + 1 : plan.getFollowers() - 1);
            return repository.save(plan);
        }).orElseThrow(() -> new RuntimeException("Plan not found"));
    }
}
