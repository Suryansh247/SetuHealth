package com.setu.health.controller;

import com.setu.health.dto.PatientRequest;
import com.setu.health.entity.Patient;
import com.setu.health.service.PatientService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/patients")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    @PostMapping
    public Patient create(
            @Valid @RequestBody PatientRequest request) {

        return patientService.createPatient(
                request.getDateOfBirth(),
                request.getGender(),
                request.getPhone(),
                request.getAddress(),
                request.getUserId()
        );
    }

    @GetMapping
    public List<Patient> getAll() {
        return patientService.getAllPatients();
    }

    @GetMapping("/{id}")
    public Patient get(@PathVariable Long id) {
        return patientService.getPatient(id);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        patientService.deletePatient(id);
        return "Patient deleted successfully";
    }
}