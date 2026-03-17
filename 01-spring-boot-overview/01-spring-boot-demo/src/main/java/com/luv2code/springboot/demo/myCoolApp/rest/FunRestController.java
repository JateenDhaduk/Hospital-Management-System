package com.luv2code.springboot.demo.myCoolApp.rest;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
@RestController
public class FunRestController {
    // expose "/" that retrun "Hello World
    @GetMapping("/")
    public String sayHello() {
        return "Hello World";
    }

}
