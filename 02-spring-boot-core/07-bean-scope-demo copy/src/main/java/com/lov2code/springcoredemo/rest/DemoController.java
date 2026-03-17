package com.lov2code.springcoredemo.rest;

import com.lov2code.springcoredemo.common.Coach;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DemoController {
    // define private field for dependecy
    private Coach myCoach;
    private Coach otherCoach;
    //define a contructor fo dependency injection
    @Autowired
    public DemoController(@Qualifier("cricketCoach") Coach theCoach , @Qualifier("cricketCoach") Coach anotherCoach)
    {
        System.out.println("In constructor: " + getClass().getSimpleName());
        myCoach = theCoach;
        otherCoach =anotherCoach;
    }
    @GetMapping("/check")
    public String check(){
        return "comaparing beand : myCoach == otherCpach ," + (myCoach == otherCoach);
    }
    @GetMapping("/dailyworkout")
    public String getDailyWorkout() {
        return myCoach.getDailyWorkout();
    }
}
