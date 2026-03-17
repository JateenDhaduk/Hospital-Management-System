package com.demo.practicespringcore;

import org.springframework.stereotype.Component;

@Component
public class OilChangeService implements CarService{
    @Override
    public void performService() {
        System.out.println("Oil change service completed");
    }
}
