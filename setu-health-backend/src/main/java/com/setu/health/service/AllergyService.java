package com.setu.health.service;

import com.setu.health.entity.Allergy;
import com.setu.health.repository.AllergyRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AllergyService {

    private final AllergyRepository allergyRepository;

    public AllergyService(
            AllergyRepository allergyRepository) {

        this.allergyRepository = allergyRepository;
    }

    public Allergy saveAllergy(Allergy allergy) {
        return allergyRepository.save(allergy);
    }

    public List<Allergy> getPatientAllergies(
            Long patientId) {

        return allergyRepository
                .findByPatientId(patientId);
    }
}