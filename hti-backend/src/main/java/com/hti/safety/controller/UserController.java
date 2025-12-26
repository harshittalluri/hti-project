package com.hti.safety.controller;

import com.hti.safety.model.Child;
import com.hti.safety.model.User;
import com.hti.safety.repository.ChildRepository;
import com.hti.safety.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/parents")
@CrossOrigin(origins = {"http://localhost:5173"}, allowCredentials = "true")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ChildRepository childRepository;

    // ✅ Create a parent
    @PostMapping
    public User createParent(@RequestBody User user) {
        user.setRole("PARENT");
        return userRepository.save(user);
    }

    // ✅ List all parents
    @GetMapping
    public List<User> getAllParents() {
        return userRepository.findAll().stream()
                .filter(u -> "PARENT".equalsIgnoreCase(u.getRole()))
                .toList();
    }

    // ✅ Add child under a specific parent
    @PostMapping("/{parentId}/children")
    public Child addChildToParent(@PathVariable Long parentId, @RequestBody Child child) {
        Optional<User> parent = userRepository.findById(parentId);
        if (parent.isPresent()) {
            child.setParent(parent.get());
            return childRepository.save(child);
        }
        throw new RuntimeException("Parent not found");
    }

    // ✅ Get all children of a parent
    @GetMapping("/{parentId}/children")
    public List<Child> getChildrenByParent(@PathVariable Long parentId) {
        Optional<User> parent = userRepository.findById(parentId);
        if (parent.isPresent()) {
            return childRepository.findByParent(parent.get());
        }
        throw new RuntimeException("Parent not found");
    }
}
