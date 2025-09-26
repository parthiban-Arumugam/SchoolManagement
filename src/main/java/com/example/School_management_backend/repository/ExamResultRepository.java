package com.example.School_management_backend.repository;

import com.example.School_management_backend.entity.ExamResult;
import com.example.School_management_backend.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExamResultRepository extends JpaRepository<ExamResult, Long> {
    List<ExamResult> findByStudentId(Long studentId);
    List<ExamResult> findByStudentIn(List<Student> students);
    List<ExamResult> findByStudent_SchoolClass_Name(String className);

}
