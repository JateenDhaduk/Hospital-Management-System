package code.spring.boot.crud.demo.dao;

import code.spring.boot.crud.demo.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

@RepositoryRestResource(path ="members")
public interface EmployeeRepository extends JpaRepository<Employee,Integer> {

}
