package com.example.School_management_backend.controller;

import com.example.School_management_backend.entity.SchoolClass;
import com.example.School_management_backend.service.SchoolClassService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin/classes")
@CrossOrigin(origins = "http://localhost:3000")
public class SchoolClassController {

    @Autowired
    private SchoolClassService classService;

    @GetMapping
    public List<SchoolClass> getAllClasses() {
        return classService.getAllClasses();
    }

    @GetMapping("/{id}")
    public SchoolClass getClass(@PathVariable Long id) {
        return classService.getClassById(id);
    }

    @PostMapping
    public SchoolClass createClass(@RequestBody SchoolClass schoolClass) {
        return classService.createClass(schoolClass);
    }

    @PutMapping("/{id}")
    public SchoolClass updateClass(@PathVariable Long id, @RequestBody SchoolClass schoolClass) {
        return classService.updateClass(id, schoolClass);
    }

    @DeleteMapping("/{id}")
    public void deleteClass(@PathVariable Long id) {
        classService.deleteClass(id);
    }
}
