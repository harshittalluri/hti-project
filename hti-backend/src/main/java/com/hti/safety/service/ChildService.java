package com.hti.safety.service;

import com.hti.safety.model.Child;
import com.hti.safety.model.User;
import com.hti.safety.repository.ChildRepository;
import com.hti.safety.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ChildService {

    @Autowired
    private ChildRepository childRepository;

    @Autowired
    private UserRepository userRepository;

    // ✅ Save a child and link to parent (if provided)
    public Child saveChild(Child child) {
        if (child.getParent() != null && child.getParent().getId() != null) {
            Optional<User> parentOpt = userRepository.findById(child.getParent().getId());
            parentOpt.ifPresent(child::setParent);
        }
        return childRepository.save(child);
    }

    // ✅ Get all children in the system
    public List<Child> getAllChildren() {
        return childRepository.findAll();
    }

    // ✅ Get children by specific parent ID
    public List<Child> getChildrenByParent(Long parentId) {
        Optional<User> parent = userRepository.findById(parentId);
        if (parent.isPresent()) {
            return childRepository.findByParent(parent.get());
        }
        throw new RuntimeException("Parent not found");
    }
}
