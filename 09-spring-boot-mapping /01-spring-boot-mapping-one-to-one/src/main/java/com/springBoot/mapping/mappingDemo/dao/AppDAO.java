package com.springBoot.mapping.mappingDemo.dao;

import com.springBoot.mapping.mappingDemo.entity.Instructor;

public interface AppDAO {

    void save(Instructor theInstructor);

    Instructor findById(int theId);

    void deleteById(int theId);
}
