package com.springBoot.thymeleaf.controller;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class HelloWorldController {
    // new controller method to show initial html from
        @RequestMapping("/showForm")
        public String showForm(){
            return "helloworldform";
        }
    //need a controller to process the html form
    @RequestMapping("/processForm")
    public String processForm(){
            return "helloworld";
    }

    //need a controller method to read form data adn add data to the model
    @RequestMapping("/processFormVersionTwo")
    public String letShoutDude(HttpServletRequest request , Model model){
            // read the request data
        String theName = request.getParameter("studentName");
        // convert the data to all caps
        theName = theName.toUpperCase();

        String result = " yo!" + theName;

        model.addAttribute("message" , result);
            return "helloworld";
    }
    @RequestMapping("/processFormVersionThree")
    public String letShoutDudeThree( @RequestParam("studentName") String theName , Model model){
        // convert the data to all caps
        theName = theName.toUpperCase();
        // create the message
        String result = " hello " +  theName;

        model.addAttribute("message" , result);
        return "helloworld";
    }
}
