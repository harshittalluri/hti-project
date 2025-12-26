package com.hti.safety.controller;

import com.hti.safety.model.Child;
import com.hti.safety.service.ChildService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/children")
@CrossOrigin(origins = {"http://localhost:5173"}, allowCredentials = "true")
public class ChildController {

    @Autowired
    private ChildService childService;

    @PostMapping
    public Child addChild(@RequestBody Child child) {
        return childService.saveChild(child);
    }

    @GetMapping("/parent/{parentId}")
    public List<Child> getChildrenByParent(@PathVariable Long parentId) {
        return childService.getChildrenByParent(parentId);
    }

    @GetMapping
    public List<Child> getAllChildren() {
        return childService.getAllChildren();
    }
}
