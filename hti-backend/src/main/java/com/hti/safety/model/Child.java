package com.hti.safety.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;


@Entity
public class Child {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private int age;
    private String gender;
    private String schoolName;
    private String grade;

    @ManyToOne
    @JoinColumn(name = "parent_id")
    private User parent;

    // ✅ Getters & setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public String getSchoolName() { return schoolName; }
    public void setSchoolName(String schoolName) { this.schoolName = schoolName; }

    public String getGrade() { return grade; }
    public void setGrade(String grade) { this.grade = grade; }

    public User getParent() { return parent; }
    public void setParent(User parent) { this.parent = parent; }
}
