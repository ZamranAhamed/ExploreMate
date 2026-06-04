package com.exploremate.controller;

import com.exploremate.model.LearningPlan;
import com.exploremate.service.LearningPlanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/learning-plans")
public class LearningPlanController {

    @Autowired
    private LearningPlanService service;

    @GetMapping
    public List<LearningPlan> getAllPlans() {
        return service.getAllPlans();
    }

    @GetMapping("/{id}")
    public LearningPlan getPlanById(@PathVariable Long id) {
        return service.getPlanById(id).orElseThrow(() -> new RuntimeException("Plan not found"));
    }

    @GetMapping("/category/{category}")
    public List<LearningPlan> getPlansByCategory(@PathVariable String category) {
        return service.getPlansByCategory(category);
    }

    @PostMapping
    public LearningPlan createPlan(@RequestBody LearningPlan plan) {
        return service.createPlan(plan);
    }

    @PutMapping("/{id}")
    public LearningPlan updatePlan(@PathVariable Long id, @RequestBody LearningPlan plan) {
        return service.updatePlan(id, plan);
    }

    @DeleteMapping("/{id}")
    public void deletePlan(@PathVariable Long id) {
        service.deletePlan(id);
    }

    @PostMapping("/{id}/like")
    public LearningPlan toggleLike(@PathVariable Long id) {
        return service.toggleLike(id);
    }

    @PostMapping("/{id}/follow")
    public LearningPlan toggleFollow(@PathVariable Long id) {
        return service.toggleFollow(id);
    }
}
