package com.example.School_management_backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class ExamResult {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private Student student;

    private String subject;
    private int marks;
    private String grade;
}
