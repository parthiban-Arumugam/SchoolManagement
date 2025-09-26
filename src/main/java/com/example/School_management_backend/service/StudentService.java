package com.example.School_management_backend.service;

import com.example.School_management_backend.entity.*;
import com.example.School_management_backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepo;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AttendanceRepository attendanceRepo;

    @Autowired
    private ExamResultRepository examRepo;

    @Autowired
    private SchoolClassRepository classRepo;

    public Student createStudent(Student student) {
        // Ensure user exists
        User user = userRepository.findById(student.getUser().getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (user.getRole() == null) {
            user.setRole(Role.STUDENT);
            userRepository.save(user); // save the updated role
        }
        student.setUser(user);

        // Ensure class exists
        if (student.getSchoolClass() != null && student.getSchoolClass().getId() != null) {
            SchoolClass schoolClass = classRepo.findById(student.getSchoolClass().getId())
                    .orElseThrow(() -> new RuntimeException("Class not found"));
            student.setSchoolClass(schoolClass);
        }

        return studentRepo.save(student);
    }

    public Student getProfile(Long userId) {
        return studentRepo.findByUserId(userId);
    }

    public Student updateProfile(Long userId, Student updated) {
        Student student = studentRepo.findByUserId(userId);
        if (student != null) {
            student.setAddress(updated.getAddress());
            student.setRollNo(updated.getRollNo());

            User user = student.getUser();
            if (updated.getUser() != null) {
                user.setName(updated.getUser().getName());
                user.setPhone(updated.getUser().getPhone());
                userRepository.save(user);
            }

            if (updated.getSchoolClass() != null && updated.getSchoolClass().getId() != null) {
                SchoolClass schoolClass = classRepo.findById(updated.getSchoolClass().getId())
                        .orElseThrow(() -> new RuntimeException("Class not found"));
                student.setSchoolClass(schoolClass);
            }

            return studentRepo.save(student);
        }
        return null;
    }

    public List<Attendance> getAttendance(Long userId) {
        Student student = studentRepo.findByUserId(userId);
        if (student != null) {
            return attendanceRepo.findByStudent_Id(student.getId());
        }
        return null;
    }

    public List<ExamResult> getExamResults(Long userId) {
        Student student = studentRepo.findByUserId(userId);
        if (student != null) {
            return examRepo.findByStudentId(student.getId());
        }
        return null;
    }

    public List<Student> getAllStudents() {
        return studentRepo.findAll();
    }
}
