package code.spring.boot.crud.demo.dao;

import code.spring.boot.crud.demo.entity.Employee;
import jakarta.persistence.EntityManager;
import jakarta.persistence.TypedQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;
@Repository
public class EmployeeDAOImp implements EmployeeDAO{
    // define field for entity manger
    private EntityManager entityManager;
    // setup contractor dependency
    @Autowired
    public EmployeeDAOImp(EntityManager theEntityManager){
        this.entityManager = theEntityManager;
    }

    @Override
    public List<Employee> findAll() {
        //create query
        TypedQuery<Employee> theQuery = entityManager.createQuery("from Employee", Employee.class);
        //execute query and get result
        List<Employee> employees = theQuery.getResultList();
        //return the result
        return employees;
    }
    // get employee by the id
    @Override
    public Employee getEmployeeById(int employeeId) {

        Employee theEmployee = entityManager.find(Employee.class, employeeId);
        return theEmployee;
    }
    // save the Employee
    @Override
    public Employee save(Employee employee) {
        //save employee
        Employee theEmployee = entityManager.merge(employee);
        //retrun the employee
        return theEmployee;
    }
    // delete the employee
    @Override
    public void deleteById(int employeeId) {
        //find the employee by id
        Employee theEmployee = entityManager.find(Employee.class, employeeId);

        // delete the emplyee
        entityManager.remove(theEmployee);
    }
}
