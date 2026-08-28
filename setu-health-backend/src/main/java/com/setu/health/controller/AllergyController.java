package com.setu.health.controller;

import com.setu.health.entity.Allergy;
import com.setu.health.service.AllergyService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/allergies")
public class AllergyController {

    private final AllergyService allergyService;

    public AllergyController(
            AllergyService allergyService) {

        this.allergyService = allergyService;
    }

    @PostMapping
    public Allergy create(
            @RequestBody Allergy allergy) {

        return allergyService.saveAllergy(allergy);
    }

    @GetMapping("/patient/{patientId}")
    public List<Allergy> getPatientAllergies(
            @PathVariable Long patientId) {

        return allergyService
                .getPatientAllergies(patientId);
    }
}