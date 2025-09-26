package com.example.School_management_backend.service;

import com.example.School_management_backend.entity.*;
import com.example.School_management_backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TeacherService {

    @Autowired
    private TeacherRepository teacherRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private AttendanceRepository attendanceRepo;

    @Autowired
    private ExamResultRepository examRepo;

    @Autowired
    private AssignmentRepository assignmentRepo;

    @Autowired
    private SubjectRepository subjectRepo;

    public Teacher createTeacher(Teacher teacher) {
        User user = userRepo.findById(teacher.getUser().getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        teacher.setUser(user);

        if (teacher.getSubject() != null && teacher.getSubject().getId() != null) {
            Subject subject = subjectRepo.findById(teacher.getSubject().getId())
                    .orElseThrow(() -> new RuntimeException("Subject not found"));
            teacher.setSubject(subject);
        }

        return teacherRepo.save(teacher);
    }

    public Teacher getTeacher(Long userId) {
        return teacherRepo.findByUserId(userId);
    }

    public Teacher updateTeacher(Long id, Teacher updatedTeacher) {
        Teacher teacher = teacherRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        teacher.setDepartment(updatedTeacher.getDepartment());

        if (updatedTeacher.getSubject() != null && updatedTeacher.getSubject().getId() != null) {
            Subject subject = subjectRepo.findById(updatedTeacher.getSubject().getId())
                    .orElseThrow(() -> new RuntimeException("Subject not found"));
            teacher.setSubject(subject);
        }

        return teacherRepo.save(teacher);
    }

    public Assignment uploadAssignment(Assignment assignment){
        return assignmentRepo.save(assignment);
    }

    public Attendance markAttendance(Attendance attendance){
        return attendanceRepo.save(attendance);
    }

    public ExamResult enterGrade(ExamResult examResult){
        return examRepo.save(examResult);
    }

    public List<Teacher> getAllTeachers() {
        return teacherRepo.findAll();
    }
}
