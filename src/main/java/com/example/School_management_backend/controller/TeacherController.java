package com.example.School_management_backend.controller;

import com.example.School_management_backend.entity.Assignment;
import com.example.School_management_backend.entity.Attendance;
import com.example.School_management_backend.entity.ExamResult;
import com.example.School_management_backend.entity.Subject;
import com.example.School_management_backend.entity.Teacher;
import com.example.School_management_backend.service.SubjectService;
import com.example.School_management_backend.service.TeacherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/teachers")
@CrossOrigin(origins = "http://localhost:3000")
public class TeacherController {

    @Autowired
    private TeacherService teacherService;

    @Autowired
    private SubjectService subjectService;

    @PostMapping
    public Teacher createTeacher(@RequestBody Teacher teacher) {
        if (teacher.getUser() == null || teacher.getUser().getId() == null) {
            throw new RuntimeException("User ID is required to create a teacher");
        }
        return teacherService.createTeacher(teacher);
    }

    @GetMapping("/{userId}")
    public Teacher getTeacher(@PathVariable Long userId){
        return teacherService.getTeacher(userId);
    }

    @PutMapping("/{id}")
    public Teacher updateTeacher(@PathVariable Long id, @RequestBody Teacher updatedTeacher) {
        return teacherService.updateTeacher(id, updatedTeacher);
    }

    @PostMapping("/assignment")
    public Assignment uploadAssignment(@RequestBody Assignment assignment){
        return teacherService.uploadAssignment(assignment);
    }

    @PostMapping("/attendance")
    public Attendance markAttendance(@RequestBody Attendance attendance){
        return teacherService.markAttendance(attendance);
    }

    @PostMapping("/grades")
    public ExamResult enterGrade(@RequestBody ExamResult examResult){
        return teacherService.enterGrade(examResult);
    }

    @GetMapping
    public List<Teacher> getAllTeachers() {
        return teacherService.getAllTeachers();
    }

    @GetMapping("/subjects")
    public List<Subject> getAllSubjects() {
        return subjectService.getAllSubjects();
    }
}
