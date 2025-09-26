package com.example.School_management_backend.repository;

import com.example.School_management_backend.entity.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, Long> {

    List<Assignment> findByUploadedById(Long teacherId);

    List<Assignment> findBySchoolClassId(Long classId);


}
