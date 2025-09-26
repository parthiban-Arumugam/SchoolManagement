package com.example.School_management_backend.repository;

import com.example.School_management_backend.entity.Attendance;
import com.example.School_management_backend.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findByStudent_Id(Long studentId);

    List<Attendance> findByStudentIn(List<Student> students);

    List<Attendance> findByStudent_SchoolClass_NameAndDate(String className, LocalDate date);
}
