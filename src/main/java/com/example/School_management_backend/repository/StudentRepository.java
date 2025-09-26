package com.example.School_management_backend.repository;

import com.example.School_management_backend.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    Student findByUserId(Long userId);

    List<Student> findBySchoolClassName(String name);

}
