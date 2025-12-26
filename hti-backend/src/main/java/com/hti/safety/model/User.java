package com.hti.safety.model;

import com.fasterxml.jackson.annotation.JsonIgnore;   // ⭐ ADD THIS IMPORT
import jakarta.persistence.*;
import java.util.List;

@Entity
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String password;
    private String role;  // "ADMIN", "PARENT"

    @OneToMany(mappedBy = "parent", cascade = CascadeType.ALL)
    @JsonIgnore                           // ⭐ VERY IMPORTANT FIX
    private List<Child> children;

    // Getters & setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public List<Child> getChildren() { return children; }
    public void setChildren(List<Child> children) { this.children = children; }
}
