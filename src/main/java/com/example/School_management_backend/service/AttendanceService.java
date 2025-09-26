package com.example.School_management_backend.service;

import com.example.School_management_backend.entity.Attendance;
import com.example.School_management_backend.entity.Student;
import com.example.School_management_backend.repository.AttendanceRepository;
import com.example.School_management_backend.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepo;

    @Autowired
    private StudentRepository studentRepo;

    public List<Student> getStudentsByClass(String className) {
        return studentRepo.findBySchoolClassName(className);
    }

    public List<Attendance> markAttendance(List<Attendance> attendanceList) {
        return attendanceRepo.saveAll(attendanceList);
    }

    public List<Attendance> getAttendanceByClassAndDate(String className, LocalDate date) {
        return attendanceRepo.findByStudent_SchoolClass_NameAndDate(className, date);
    }
    public List<Attendance> getAttendanceByStudentId(Long studentId) {
        return attendanceRepo.findByStudent_Id(studentId);
    }

}
