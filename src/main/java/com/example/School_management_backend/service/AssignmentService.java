package com.example.School_management_backend.service;

import com.example.School_management_backend.entity.Assignment;
import com.example.School_management_backend.entity.SchoolClass;
import com.example.School_management_backend.entity.Teacher;
import com.example.School_management_backend.repository.AssignmentRepository;
import com.example.School_management_backend.repository.SchoolClassRepository;
import com.example.School_management_backend.repository.TeacherRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AssignmentService {

    @Autowired
    private AssignmentRepository assignmentRepository;

    @Autowired
    private TeacherRepository teacherRepository;

    @Autowired
    private SchoolClassRepository schoolClassRepository;

    public Assignment createAssignment(Long teacherId, Long classId, Assignment assignment) {
        Teacher teacher = teacherRepository.findById(teacherId)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        SchoolClass schoolClass = schoolClassRepository.findById(classId)
                .orElseThrow(() -> new RuntimeException("Class not found"));

        assignment.setUploadedBy(teacher);
        assignment.setSchoolClass(schoolClass);
        assignment.setUploadDate(LocalDate.now());

        return assignmentRepository.save(assignment);
    }

    public List<Assignment> getAssignmentsByTeacher(Long teacherId) {
        return assignmentRepository.findByUploadedById(teacherId);
    }

    public List<Assignment> getAssignmentsByClass(Long classId) {
        return assignmentRepository.findBySchoolClassId(classId);
    }

    public void deleteAssignment(Long assignmentId) {
        assignmentRepository.deleteById(assignmentId);
    }

    public Assignment getAssignmentById(Long id) {
        return assignmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Assignment not found"));
    }
}
