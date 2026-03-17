package com.demo.practicespringcore;

import org.springframework.stereotype.Component;

@Component
public class EngineRepairService implements CarService {
    @Override
    public void performService() {
        System.out.println("Engine repair service completed");
    }
}
