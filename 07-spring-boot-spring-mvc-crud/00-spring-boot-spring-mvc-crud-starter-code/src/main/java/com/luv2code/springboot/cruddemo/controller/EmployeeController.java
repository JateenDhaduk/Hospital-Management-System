package com.luv2code.springboot.cruddemo.controller;

import com.luv2code.springboot.cruddemo.entity.Employee;
import com.luv2code.springboot.cruddemo.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/employees")
public class EmployeeController {
    private EmployeeService employeeService;
    private EmployeeController(EmployeeService theEmployeeService){
        this.employeeService = theEmployeeService;
    }
    //add mapping to list employee
    @GetMapping("/list")
    public String listEmployee(Model theModel){
         //get the employee from database
        List<Employee> theEmployees = employeeService.findAll();
        // add to the spring model
        theModel.addAttribute("employees",theEmployees);
      return "employee-list";
    }
    @GetMapping("/showForm")
    public String showForm(Model model){
        Employee employee = new Employee();
        model.addAttribute("employee", employee);
        return "employee-form";
    }
    @PostMapping("/save")
    public String saveEmployee(@Valid @ModelAttribute("employee") Employee employee , BindingResult bindingResult, Model theModel){
        if(bindingResult.hasErrors()){
            return "employee-form";
        }
        Employee existing = employeeService.findByEmail(employee.getEmail());

        if (existing != null && existing.getId() != employee.getId()) {
            bindingResult.rejectValue("email", "error.employee", "Email already exists");

            return "employee-form";
        }
        employeeService.save(employee);

        return "redirect:/employees/list";
    }
    @GetMapping("/showFormForUpdate")
    public String showFormForUpdate(@RequestParam("employeeId") int id, Model model){

        Employee employee = employeeService.findById(id);

        model.addAttribute("employee", employee);

        return "employee-form";
    }
    @GetMapping("/delete")
    public String deleteEmployee(@RequestParam("employeeId") int id){

        employeeService.deleteById(id);

        return "redirect:/employees/list";
    }
}
