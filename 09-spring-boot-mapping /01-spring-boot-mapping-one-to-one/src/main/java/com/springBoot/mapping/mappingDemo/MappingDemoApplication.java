package com.springBoot.mapping.mappingDemo;

import com.springBoot.mapping.mappingDemo.dao.AppDAO;
import com.springBoot.mapping.mappingDemo.entity.Instructor;
import com.springBoot.mapping.mappingDemo.entity.InstructorDetail;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class MappingDemoApplication {

	public static void main(String[] args) {
		SpringApplication.run(MappingDemoApplication.class, args);
	}

    @Bean
    CommandLineRunner commandLineRunner(AppDAO appDAO) {

        return runner -> {
          //createInstructor(appDAO);

            //findInstructor(appDAO);

            removeInstructor(appDAO);
        };
    }

    private void removeInstructor(AppDAO appDAO) {
        int theId = 1;

        appDAO.deleteById(theId);
    }

//    private void findInstructor(AppDAO appDAO) {
//        int theId=1;
//
//        Instructor instructor = appDAO.findById(theId);
//        System.out.println(instructor);
//    }

//    private void createInstructor(AppDAO appDAO) {
//        // create the Instructor
//
//        Instructor tempInstructor = new Instructor("jateen" ,
//                "dhaduk" ,
//                "jateendhaduk456@gmail.com");
//
//        InstructorDetail tempInstructorDetail = new InstructorDetail(
//                "http://www.codeIndia.com/youtube",
//                "coding"
//        );
//
//        tempInstructor.setInstructorDetail(tempInstructorDetail);
//
//        System.out.println("saving Instructor" + tempInstructor);
//        appDAO.save(tempInstructor);
//
//        System.out.println("done");
//    }
}
