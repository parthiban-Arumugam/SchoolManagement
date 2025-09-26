package com.example.School_management_backend.service;

import com.example.School_management_backend.entity.ExamResult;
import com.example.School_management_backend.entity.Student;
import com.example.School_management_backend.repository.ExamResultRepository;
import com.example.School_management_backend.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExamResultService {

    @Autowired
    private ExamResultRepository examRepo;

    @Autowired
    private StudentRepository studentRepo;

    public List<ExamResult> getResultsByStudent(Long studentId) {
        return examRepo.findByStudentId(studentId);
    }

    public List<ExamResult> getResultsByClass(String className) {
        return examRepo.findByStudent_SchoolClass_Name(className);
    }

    public ExamResult saveExamResult(ExamResult result) {
        Student student = studentRepo.findById(result.getStudent().getId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        result.setStudent(student);
        return examRepo.save(result);
    }

    public List<ExamResult> saveExamResults(List<ExamResult> results) {
        for (ExamResult result : results) {
            Student student = studentRepo.findById(result.getStudent().getId())
                    .orElseThrow(() -> new RuntimeException("Student not found"));
            result.setStudent(student);
        }
        return examRepo.saveAll(results);
    }

    public void deleteExamResult(Long id) {
        examRepo.deleteById(id);
    }
}
