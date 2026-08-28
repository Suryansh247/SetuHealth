package com.setu.health.dto;

import jakarta.validation.constraints.NotBlank;

public class AllergyRequest {

    @NotBlank
    private String allergen;

    @NotBlank
    private String reaction;

    private Long patientId;

    public String getAllergen() {
        return allergen;
    }

    public void setAllergen(String allergen) {
        this.allergen = allergen;
    }

    public String getReaction() {
        return reaction;
    }

    public void setReaction(String reaction) {
        this.reaction = reaction;
    }

    public Long getPatientId() {
        return patientId;
    }

    public void setPatientId(Long patientId) {
        this.patientId = patientId;
    }
}