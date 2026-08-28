package com.setu.health.controller;

import com.setu.health.entity.Doctor;
import com.setu.health.service.DoctorService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    @PostMapping
    public Doctor create(@RequestBody Doctor doctor) {
        return doctorService.saveDoctor(doctor);
    }

    @GetMapping
    public List<Doctor> getAll(
            @RequestParam(required = false) String specialization) {

        if (specialization != null) {
            return doctorService
                    .searchBySpecialization(specialization);
        }

        return doctorService.getAllDoctors();
    }

    @GetMapping("/{id}")
    public Doctor get(@PathVariable Long id) {
        return doctorService.getDoctor(id);
    }
}