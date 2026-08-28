package com.setu.health.service;

import com.setu.health.entity.MedicalRecord;
import com.setu.health.repository.MedicalRecordRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MedicalRecordService {

    private final MedicalRecordRepository repository;

    public MedicalRecordService(MedicalRecordRepository repository) {
        this.repository = repository;
    }

    public MedicalRecord saveRecord(MedicalRecord record) {
        return repository.save(record);
    }

    public List<MedicalRecord> getPatientHistory(Long patientId) {
        return repository.findByPatientId(patientId);
    }
}