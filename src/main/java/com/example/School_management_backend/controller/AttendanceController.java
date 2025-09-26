package com.example.School_management_backend.controller;

import com.example.School_management_backend.entity.Attendance;
import com.example.School_management_backend.entity.Student;
import com.example.School_management_backend.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/attendance")
@CrossOrigin(origins = "http://localhost:3000")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    @GetMapping("/class/{className}")
    public List<Student> getStudentsByClass(@PathVariable String className) {
        return attendanceService.getStudentsByClass(className);
    }

    @PostMapping("/mark")
    public List<Attendance> markAttendance(@RequestBody List<Attendance> attendanceList) {
        return attendanceService.markAttendance(attendanceList);
    }

    @GetMapping("/class/{className}/date/{date}")
    public List<Attendance> getAttendanceByClassAndDate(@PathVariable String className, @PathVariable String date) {
        return attendanceService.getAttendanceByClassAndDate(className, LocalDate.parse(date));
    }

    @GetMapping("/student/{studentId}")
    public List<Attendance> getAttendanceByStudentId(@PathVariable Long studentId) {
        return attendanceService.getAttendanceByStudentId(studentId);
    }

}
