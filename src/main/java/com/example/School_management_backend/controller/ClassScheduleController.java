package com.example.School_management_backend.controller;

import com.example.School_management_backend.entity.ClassSchedule;
import com.example.School_management_backend.service.ClassScheduleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin/schedules")
@CrossOrigin(origins = "http://localhost:3000")
public class ClassScheduleController {

        @Autowired
        private ClassScheduleService classScheduleService;

        @GetMapping
        public List<ClassSchedule> getAllClasses() {
            return classScheduleService.getAllSchedules(); // or however you fetch classes
        }
        @PostMapping
        public List<ClassSchedule> createSchedules(@RequestBody List<ClassSchedule> schedules) {
                return classScheduleService.createSchedules(schedules);
        }

        @GetMapping("/class/{classId}")
        public List<ClassSchedule> getSchedulesByClass(@PathVariable Long classId) {
                return classScheduleService.getSchedulesByClassId(classId);
        }
        @DeleteMapping("/{id}")
        public void deleteSchedule(@PathVariable Long id) {
                classScheduleService.deleteSchedule(id);
        }
        @GetMapping("/teacher/{teacherId}")

        public List<ClassSchedule> getSchedulesByTeacher(@PathVariable Long teacherId) {
                return classScheduleService.getSchedulesByTeacherId(teacherId);
        }


}
