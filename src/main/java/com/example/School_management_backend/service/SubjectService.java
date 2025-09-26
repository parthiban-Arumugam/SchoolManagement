package com.example.School_management_backend.service;

import com.example.School_management_backend.entity.Subject;
import com.example.School_management_backend.repository.SubjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SubjectService {
    @Autowired
    private SubjectRepository subjectRepo;

    public List<Subject> getAllSubjects() {
        return subjectRepo.findAll();
    }

    public Subject getSubjectById(Long id) {
        return subjectRepo.findById(id).orElse(null);
    }

    public Subject createSubject(Subject subject) {
        return subjectRepo.save(subject);
    }

    public Subject updateSubject(Long id, Subject updatedSubject) {
        Subject subject = subjectRepo.findById(id).orElseThrow(() -> new RuntimeException("Subject not found"));
        subject.setName(updatedSubject.getName());
        return subjectRepo.save(subject);
    }

    public void deleteSubject(Long id) {
        subjectRepo.deleteById(id);
    }
}
