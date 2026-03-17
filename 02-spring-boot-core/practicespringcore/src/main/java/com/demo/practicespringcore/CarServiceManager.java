package com.demo.practicespringcore;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;

import java.util.Locale;

@Component
public class CarServiceManager {
   private CarService oilChangeService;
   private CarService engineRepairService;
   private CarService carWashService;

   @Autowired
    public CarServiceManager(  @Qualifier("oilChangeService") CarService oilChangeService,
                               @Qualifier("engineRepairService") CarService engineRepairService,
                               @Qualifier("carWashService") CarService carWashService ){
       this.oilChangeService = oilChangeService;
       this.carWashService = carWashService;
       this.engineRepairService = engineRepairService;
   }
   public String StartService(String type){
        type = type.toLowerCase();
       switch (type) {
           case "oil" -> {
               oilChangeService.performService();
               return "Oil service done";
           }
           case "engine" -> {
               engineRepairService.performService();
               return "Engine service done";
           }
           case "wash" -> {
               carWashService.performService();
               return "Wash service done";
           }
       }
       return "Invalid service type";
   }

}
