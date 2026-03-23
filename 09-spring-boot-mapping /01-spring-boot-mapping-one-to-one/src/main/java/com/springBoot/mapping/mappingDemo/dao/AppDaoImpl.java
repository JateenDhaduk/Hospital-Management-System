package com.springBoot.mapping.mappingDemo.dao;

import com.springBoot.mapping.mappingDemo.entity.Instructor;
import jakarta.persistence.EntityManager;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository
public class AppDaoImpl implements AppDAO{

    // define field for entity manager
    private EntityManager entityManager;

    @Autowired
    public AppDaoImpl(EntityManager theEntityManager){
        this.entityManager = theEntityManager;
    }



    @Override
    @Transactional
    public void save(Instructor theInstructor) {
        entityManager.persist(theInstructor);
    }

    @Override
    public Instructor findById(int theId) {
        return entityManager.find(Instructor.class,theId);
    }

    @Override
    @Transactional
    public void deleteById(int theId) {
       Instructor instructor = entityManager.find(Instructor.class,theId);
       entityManager.remove(instructor);
    }
}
