package com.setu.health.controller;

import com.setu.health.entity.Appointment;
import com.setu.health.service.AppointmentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(
            AppointmentService appointmentService) {

        this.appointmentService = appointmentService;
    }

    @PostMapping
    public Appointment create(
            @RequestBody Appointment appointment) {

        return appointmentService
                .createAppointment(appointment);
    }

    @GetMapping
    public List<Appointment> getAllAppointments(){
        return appointmentService.getAllAppointments();
    }

    @GetMapping("/patient/{id}")
    public List<Appointment> patientAppointments(
            @PathVariable Long id) {

        return appointmentService
                .getPatientAppointments(id);
    }

    @GetMapping("/doctor/{id}")
    public List<Appointment> doctorAppointments(
            @PathVariable Long id) {

        return appointmentService
                .getDoctorAppointments(id);
    }

    @PutMapping("/{id}/status")
    public Appointment updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        return appointmentService
                .updateStatus(id, status);
    }
}