package com.hti.safety.repository;

import com.hti.safety.model.Child;
import com.hti.safety.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ChildRepository extends JpaRepository<Child, Long> {
    List<Child> findByParent(User parent);
}
