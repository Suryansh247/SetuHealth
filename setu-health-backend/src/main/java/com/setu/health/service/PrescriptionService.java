package com.setu.health.service;

import com.setu.health.entity.Prescription;
import com.setu.health.repository.PrescriptionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PrescriptionService {

    private final PrescriptionRepository prescriptionRepository;

    public PrescriptionService(
            PrescriptionRepository prescriptionRepository) {

        this.prescriptionRepository =
                prescriptionRepository;
    }

    public Prescription savePrescription(
            Prescription prescription) {

        return prescriptionRepository.save(prescription);
    }

    public List<Prescription> getByMedicalRecord(
            Long medicalRecordId) {

        return prescriptionRepository
                .findByMedicalRecordId(medicalRecordId);
    }
}