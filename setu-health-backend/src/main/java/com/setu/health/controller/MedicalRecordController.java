package com.setu.health.controller;

import com.setu.health.entity.MedicalRecord;
import com.setu.health.service.MedicalRecordService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/medical-records")
public class MedicalRecordController {

    private final MedicalRecordService service;

    public MedicalRecordController(MedicalRecordService service) {
        this.service = service;
    }

    @PostMapping
    public MedicalRecord addRecord(@RequestBody MedicalRecord record) {
        return service.saveRecord(record);
    }

    @GetMapping("/patient/{patientId}")
    public List<MedicalRecord> getPatientHistory(@PathVariable Long patientId) {
        return service.getPatientHistory(patientId);
    }
}