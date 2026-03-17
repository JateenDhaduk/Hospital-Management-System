package com.luv2code.springboot.demo.myCoolApp.rest;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
@RestController
public class FunRestController {
    //injecting porperticty
    // expose "/" that retrun "Hello World
    @Value("${coach.name}")
    private String coachname;
    @Value("${team.name}")
    private String teamname;
    // expose new endpoint
    @GetMapping("/teaminfo")
    public String getTeamInfo(){
        return "coach : " + coachname + "," + "team : " + teamname;
    }
    @GetMapping("/")
    public String sayHello() {
        return "Hello World";
    }
    // expose new endpoints for " workout"
     @GetMapping("/workout")
     public String getDailyWorkoout(){
        return "Run a hard 5k!";
     }

     // expopse a new endpoint for "fortune"
     @GetMapping("/fortune")
     public String getDailyFortune(){
         return "Today is your lucky day";
     }


}
