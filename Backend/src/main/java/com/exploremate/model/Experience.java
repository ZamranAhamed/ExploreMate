package com.exploremate.model;

import java.util.List;

import jakarta.persistence.*;

@Entity
@Table(name = "experiences") // Optional
public class Experience {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String experience;

    public Experience() {
    }

    public Experience(String experience) {
        this.experience = experience;
    }

    // Getters and setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getExperience() {
        return experience;
    }

    public void setExperience(String experience) {
        this.experience = experience;
    }
}
