package com.bitebook.backend.repository;

import com.bitebook.backend.model.Recipe;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RecipeRepository extends JpaRepository<Recipe, Long> {
    List<Recipe> findByCuisineIgnoreCase(String cuisine);
}