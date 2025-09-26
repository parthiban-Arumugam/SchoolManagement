package com.example.School_management_backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Teacher {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String department;

    @ManyToOne
    @JoinColumn(name = "subject_id")
    private Subject subject;

}
