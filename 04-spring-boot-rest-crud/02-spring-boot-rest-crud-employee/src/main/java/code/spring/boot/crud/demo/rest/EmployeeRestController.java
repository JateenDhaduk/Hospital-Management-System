package code.spring.boot.crud.demo.rest;

import code.spring.boot.crud.demo.entity.Employee;
import code.spring.boot.crud.demo.service.EmployeeService;
import org.springframework.web.bind.annotation.*;
import tools.jackson.databind.json.JsonMapper;

import java.util.List;
import java.util.Map;
import java.util.Objects;

@RestController
@RequestMapping("/api")
public class EmployeeRestController {
   // private EmployeeDAO  and jsonMapper
    private EmployeeService employeeService;
    private JsonMapper jsonMapper;
    // quick and dirty inject employee dao

    public EmployeeRestController(EmployeeService theEmployeeService , JsonMapper theJsonMapper){
        this.employeeService =theEmployeeService;
        this.jsonMapper = theJsonMapper;
    }

    //expose "/employee" and rerun a list of employee
    @GetMapping("/employees")
    public List<Employee> findAll(){
        return employeeService.findAll();
    }

    @GetMapping("/employees/{employeeId}")
    public Employee getEmployeeByID(@PathVariable int employeeId) throws RuntimeException{
        Employee theEmployee = employeeService.getEmployeeById(employeeId);

        if(theEmployee == null){
            throw new RuntimeException("Employee Id is not found ~ " + employeeId);
        }
        return theEmployee;
    }
    // post method to add or update the employee
    @PostMapping("/employees")
    public Employee saveEmployee(@RequestBody Employee employee){
        employee.setId(0);
        Employee dbEmployee = employeeService.save(employee);
        return dbEmployee;
    }

    @PutMapping("/employees")
    public Employee updateEmployee(@RequestBody Employee theEmployee){
        Employee dbEmployee = employeeService.save(theEmployee);
        return dbEmployee;
    }

    @DeleteMapping("/employees/{employeeId}")
    public void deleteById(@PathVariable int employeeId) throws RuntimeException{

        Employee tempEmployee = employeeService.getEmployeeById(employeeId);
        if(tempEmployee == null){
            throw new RuntimeException("Employee not found with id ~" + employeeId);
        }
        employeeService.deleteById(employeeId);
    }
    // patch mapping
    @PatchMapping("/employees/{employeeId}")
    public Employee patchEmployee(@PathVariable int employeeId , @RequestBody Map<String, Object> patchPayload) throws RuntimeException{
        Employee tempEmployee = employeeService.getEmployeeById(employeeId);

        if(tempEmployee == null){
            throw new RuntimeException("Employee id not found ~" + employeeId);
        }
        if(patchPayload.containsKey("id")){
            throw new RuntimeException("id are not allowed to update ");
        }

        Employee updateEmployee = jsonMapper.updateValue(tempEmployee,patchPayload);
        Employee dbEmployee = employeeService.save(updateEmployee);
        return dbEmployee;
    }

}
