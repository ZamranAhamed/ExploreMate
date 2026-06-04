package com.exploremate.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class LearningPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    @Column(length = 1000)
    private String description;
    private String category;
    private String duration;
    private String image;
    private LocalDate createdAt;

    private int likes;
    private int comments;
    private int followers;

    private boolean liked;
    private boolean followed;

   
}
