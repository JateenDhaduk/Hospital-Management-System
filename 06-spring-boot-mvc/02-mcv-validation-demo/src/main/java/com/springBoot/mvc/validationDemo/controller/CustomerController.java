package com.springBoot.mvc.validationDemo.controller;

import com.springBoot.mvc.validationDemo.Customer;
import jakarta.validation.Valid;
import org.springframework.beans.propertyeditors.StringTrimmerEditor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.bind.annotation.*;

@Controller
public class CustomerController {
    // add initbinder ... convert trim input strings
    // remove leading ad trailing whitespace
    @InitBinder
    public void initBinder(WebDataBinder dataBinder){
        StringTrimmerEditor stringTrimmerEditor = new StringTrimmerEditor(true);
        dataBinder.registerCustomEditor(String.class,stringTrimmerEditor);
    }

    @GetMapping("/")
    public String showForm(Model themodel){

        themodel.addAttribute("customer" , new Customer());

        return "customer-form";
    }

    @PostMapping("/processForm")
    public String processForm(
            @Valid @ModelAttribute("customer") Customer theCustomer,
            BindingResult theBindingResult){
        System.out.println( theBindingResult.toString());
        System.out.println("\n\n\n");
        if(theBindingResult.hasErrors()){
            return "customer-form";
        }
        else{
            return "customer-conformation";
        }
    }



}
