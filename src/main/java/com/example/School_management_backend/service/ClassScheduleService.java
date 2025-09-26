package com.example.School_management_backend.service;

import com.example.School_management_backend.entity.Attendance;
import com.example.School_management_backend.entity.ClassSchedule;
import com.example.School_management_backend.entity.ExamResult;
import com.example.School_management_backend.entity.Student;
import com.example.School_management_backend.repository.AttendanceRepository;
import com.example.School_management_backend.repository.ClassScheduleRepository;
import com.example.School_management_backend.repository.ExamResultRepository;
import com.example.School_management_backend.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class ClassScheduleService {

    @Autowired
    private ClassScheduleRepository scheduleRepo;

    @Autowired
    private AttendanceRepository attendanceRepo;

    @Autowired
    private StudentRepository studentRepo;

    @Autowired
    private ExamResultRepository examRepo;

    public ClassSchedule createSchedule(ClassSchedule schedule) {
        return scheduleRepo.save(schedule);
    }

    public List<ClassSchedule> createSchedules(List<ClassSchedule> schedules) {
        return scheduleRepo.saveAll(schedules);
    }

    public List<ClassSchedule> getAllSchedules() {
        return scheduleRepo.findAll();
    }

    public List<ClassSchedule> getSchedulesByClassId(Long classId) {
        return scheduleRepo.findBySchoolClassId(classId);
    }

    public List<Attendance> getAttendanceReport(String className) {
        List<Student> students = studentRepo.findBySchoolClassName(className);
        return attendanceRepo.findByStudentIn(students);
    }

    public List<ExamResult> getPerformanceReport(String className) {
        List<Student> students = studentRepo.findBySchoolClassName(className);
        return examRepo.findByStudentIn(students);
    }
    public void deleteSchedule(Long id) {
        scheduleRepo.deleteById(id);
    }
    public List<ClassSchedule> getSchedulesByTeacherId(Long teacherId) {
        return scheduleRepo.findByTeacherId(teacherId);
    }


}
