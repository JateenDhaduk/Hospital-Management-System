package code.spring.boot.crud.demo.service;

import code.spring.boot.crud.demo.dao.EmployeeRepository;
import code.spring.boot.crud.demo.entity.Employee;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeServiceImp implements EmployeeService {

    private EmployeeRepository employeeRepository;
    @Autowired
    public EmployeeServiceImp( EmployeeRepository theEmployeeRepository){
        this.employeeRepository = theEmployeeRepository;
    }

    @Override
    public List<Employee> findAll() {
        return   employeeRepository.findAll();
    }

    @Override
    public Employee getEmployeeById(int employeeId) {
        Optional<Employee> result = employeeRepository.findById(employeeId);
        Employee theEmployee = null;
        if(result.isPresent()){
            theEmployee = result.get();
        }
        else{
            throw new RuntimeException("Did not found Employee id" + employeeId);
        }
        return theEmployee;
    }
    @Transactional
    @Override
    public Employee save(Employee employee) {
        return employeeRepository.save(employee);
    }
    @Transactional
    @Override
    public void deleteById(int employeeId) {
        employeeRepository.deleteById(employeeId);
    }
}
