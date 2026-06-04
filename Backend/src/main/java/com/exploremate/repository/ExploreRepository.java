package com.exploremate.repository;

import com.exploremate.model.Explore;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ExploreRepository extends JpaRepository<Explore, Long> {
}
