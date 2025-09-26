package com.example.School_management_backend.controller;

import com.example.School_management_backend.entity.*;
import com.example.School_management_backend.service.AnnouncementService;
import com.example.School_management_backend.service.ClassScheduleService;
import com.example.School_management_backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {
    @Autowired
    private UserService userService;

    @Autowired
    private ClassScheduleService classScheduleService;

    @Autowired
    private AnnouncementService announcementService;

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @PostMapping("/users")
    public User createUser(@RequestBody User user) {
        return userService.createUser(user);
    }

    @PutMapping("/users/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User user) {
        return userService.updateUser(id, user);
    }

    @DeleteMapping("/users/{id}")
    public void deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
    }

    @PostMapping("/schedule")
    public ClassSchedule createSchedule(@RequestBody ClassSchedule schedule){
        return classScheduleService.createSchedule(schedule);
    }

    @GetMapping("/schedule")
    public List<ClassSchedule> getSchedules(){
        return classScheduleService.getAllSchedules();
    }

    @PostMapping("/announcement")
    public Announcement createAnnouncement(@RequestBody Announcement announcement){
        return announcementService.createAnnouncement(announcement);
    }

    @GetMapping("/announcement")
    public List<Announcement> getAnnouncements(){
        return announcementService.getAllAnnouncements();
    }
    @DeleteMapping("/announcement/{id}")
    public void deleteAnnouncement(@PathVariable Long id) {
        announcementService.deleteAnnouncement(id);
    }


    @GetMapping("/report/attendance/{className}")
    public List<Attendance> attendanceReport(@PathVariable String className){
        return classScheduleService.getAttendanceReport(className);
    }

    @GetMapping("/report/performance/{className}")
    public List<ExamResult> performanceReport(@PathVariable String className){
        return classScheduleService.getPerformanceReport(className);
    }
}
