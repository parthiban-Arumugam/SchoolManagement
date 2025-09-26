package com.example.School_management_backend.repository;

import com.example.School_management_backend.entity.ClassSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClassScheduleRepository extends JpaRepository<ClassSchedule, Long> {
    List<ClassSchedule> findBySchoolClassId(Long classId);
    List<ClassSchedule> findByTeacherId(Long teacherId);


}
