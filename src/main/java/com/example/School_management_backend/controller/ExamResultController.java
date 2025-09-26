package com.example.School_management_backend.controller;

import com.example.School_management_backend.entity.ExamResult;
import com.example.School_management_backend.service.ExamResultService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/examresults")
@CrossOrigin(origins = "http://localhost:3000")  // Allow React frontend
public class ExamResultController {

    @Autowired
    private ExamResultService examService;

    @GetMapping("/student/{studentId}")
    public List<ExamResult> getResultsByStudent(@PathVariable Long studentId) {
        return examService.getResultsByStudent(studentId);
    }

    @GetMapping("/class/{className}")
    public List<ExamResult> getResultsByClass(@PathVariable String className) {
        return examService.getResultsByClass(className);
    }

    @PostMapping
    public ExamResult saveExamResult(@RequestBody ExamResult result) {
        return examService.saveExamResult(result);
    }

    @PostMapping("/mark")
    public List<ExamResult> saveExamResults(@RequestBody List<ExamResult> results) {
        return examService.saveExamResults(results);
    }

    @DeleteMapping("/{id}")
    public void deleteExamResult(@PathVariable Long id) {
        examService.deleteExamResult(id);
    }
}
