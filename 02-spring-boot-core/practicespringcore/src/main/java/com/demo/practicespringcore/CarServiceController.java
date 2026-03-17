package com.demo.practicespringcore;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CarServiceController {
    private final CarServiceManager carServiceManager;

    public CarServiceController( CarServiceManager carServiceManager){
        this.carServiceManager = carServiceManager;
    }
    @GetMapping("/car/service/{type}")
    public String service(@PathVariable String type) {
        return carServiceManager.StartService(type);
    }
}
