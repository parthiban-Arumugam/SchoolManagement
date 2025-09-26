package com.example.School_management_backend.service;

import com.example.School_management_backend.entity.SchoolClass;
import com.example.School_management_backend.repository.SchoolClassRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SchoolClassService {

    @Autowired
    private SchoolClassRepository classRepo;

    public List<SchoolClass> getAllClasses() {
        return classRepo.findAll();
    }

    public SchoolClass getClassById(Long id) {
        return classRepo.findById(id).orElse(null);
    }

    public SchoolClass createClass(SchoolClass schoolClass) {
        return classRepo.save(schoolClass);
    }

    public SchoolClass updateClass(Long id, SchoolClass updatedClass) {
        SchoolClass schoolClass = classRepo.findById(id).orElseThrow(() -> new RuntimeException("Class not found"));
        schoolClass.setName(updatedClass.getName());
        return classRepo.save(schoolClass);
    }

    public void deleteClass(Long id) {
        classRepo.deleteById(id);
    }
}
