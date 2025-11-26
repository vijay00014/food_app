package com.bitebook.backend.controller;

import com.bitebook.backend.model.Recipe;
import com.bitebook.backend.repository.RecipeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recipes")
@CrossOrigin(origins = "http://localhost:3000")
public class RecipeController {

    @Autowired
    private RecipeRepository recipeRepo;

    @GetMapping("/cuisine/{cuisine}")
    public List<Recipe> getByCuisine(@PathVariable String cuisine) {
        return recipeRepo.findByCuisineIgnoreCase(cuisine);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Recipe> getById(@PathVariable Long id) {
        return recipeRepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Recipe createRecipe(@RequestBody Recipe recipe) {
        return recipeRepo.save(recipe);
    }
}