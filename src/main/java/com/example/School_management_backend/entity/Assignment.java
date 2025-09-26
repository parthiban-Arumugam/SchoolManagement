package com.example.School_management_backend.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Data
public class Assignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;

    @ManyToOne
    @JoinColumn(name = "class_id")
    private SchoolClass schoolClass;
    @ManyToOne
    @JoinColumn(name = "teacher_id")
    private Teacher uploadedBy;

    private LocalDate uploadDate;
}
