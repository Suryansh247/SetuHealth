package com.setu.health.controller;

import com.setu.health.entity.Prescription;
import com.setu.health.service.PrescriptionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/prescriptions")
@CrossOrigin
public class PrescriptionController {

    private final PrescriptionService prescriptionService;

    public PrescriptionController(
            PrescriptionService prescriptionService) {

        this.prescriptionService = prescriptionService;
    }

    @PostMapping
    public Prescription create(
            @RequestBody Prescription prescription) {

        return prescriptionService
                .savePrescription(prescription);
    }

    @GetMapping("/record/{recordId}")
    public List<Prescription> getByRecord(
            @PathVariable Long recordId) {

        return prescriptionService
                .getByMedicalRecord(recordId);
    }
}