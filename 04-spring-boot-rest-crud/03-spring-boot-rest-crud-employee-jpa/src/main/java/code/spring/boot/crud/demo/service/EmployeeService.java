package code.spring.boot.crud.demo.service;

import code.spring.boot.crud.demo.entity.Employee;

import java.util.List;

public interface EmployeeService {

    List<Employee> findAll();

    Employee getEmployeeById(int employeeId);

    //save employee
    Employee save(Employee employee);

    //delete employee
    void deleteById(int employeeId);
}
