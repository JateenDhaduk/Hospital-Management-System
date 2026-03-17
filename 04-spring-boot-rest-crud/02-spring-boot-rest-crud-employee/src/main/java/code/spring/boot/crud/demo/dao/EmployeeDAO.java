package code.spring.boot.crud.demo.dao;

import code.spring.boot.crud.demo.entity.Employee;

import java.util.List;

public interface EmployeeDAO {

    List<Employee> findAll();
    //find by id
    Employee getEmployeeById(int employeeId);

    //save employee
    Employee save(Employee employee);

    //delete employee
    void deleteById(int employeeId);
}
