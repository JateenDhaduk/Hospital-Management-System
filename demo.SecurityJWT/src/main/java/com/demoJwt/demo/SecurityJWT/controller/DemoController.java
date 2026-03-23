package com.demoJwt.demo.SecurityJWT.controller;


import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DemoController {


    @GetMapping("/hello")
    public String helloController() {
        return "hello";
    }



}
