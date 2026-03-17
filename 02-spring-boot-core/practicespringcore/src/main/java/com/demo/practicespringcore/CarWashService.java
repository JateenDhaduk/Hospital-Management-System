package com.demo.practicespringcore;

import org.springframework.stereotype.Component;

@Component
public class CarWashService implements CarService{
    @Override
    public void performService() {
        System.out.println("Car wash service completed");
    }
}
