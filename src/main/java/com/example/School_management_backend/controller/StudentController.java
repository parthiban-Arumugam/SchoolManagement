package com.example.School_management_backend.controller;

import com.example.School_management_backend.entity.Attendance;
import com.example.School_management_backend.entity.ExamResult;
import com.example.School_management_backend.entity.Student;
import com.example.School_management_backend.entity.SchoolClass;
import com.example.School_management_backend.service.StudentService;
import com.example.School_management_backend.service.SchoolClassService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "http://localhost:3000")
public class StudentController {

    @Autowired
    private StudentService studentService;

    @Autowired
    private SchoolClassService schoolClassService;

    @PostMapping
    public Student createStudent(@RequestBody Student student) {
        return studentService.createStudent(student);
    }

    @GetMapping("/profile/{userId}")
    public Student getProfile(@PathVariable Long userId) {
        return studentService.getProfile(userId);
    }

    @PutMapping("/profile/{userId}")
    public Student updateProfile(@PathVariable Long userId, @RequestBody Student updated) {
        return studentService.updateProfile(userId, updated);
    }

    @GetMapping("/attendance/{userId}")
    public List<Attendance> getAttendance(@PathVariable Long userId) {
        return studentService.getAttendance(userId);
    }

    @GetMapping("/results/{userId}")
    public List<ExamResult> getExamResults(@PathVariable Long userId) {
        return studentService.getExamResults(userId);
    }

    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    @GetMapping("/classes")
    public List<SchoolClass> getAllClasses() {
        return schoolClassService.getAllClasses();
    }
}
