package code.spring.boot.crud.demo.dao;

import code.spring.boot.crud.demo.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee,Integer> {

}
