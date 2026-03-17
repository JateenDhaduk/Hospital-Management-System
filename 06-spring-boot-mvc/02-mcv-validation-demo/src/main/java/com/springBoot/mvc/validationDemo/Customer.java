package com.springBoot.mvc.validationDemo;

import jakarta.validation.constraints.*;

import java.sql.Struct;

public class Customer {

    private String firstName;

    @NotNull(message = "is required")
    @Size(min = 1 , message = "is required")
    private String lastName;

    @Min(value =0,message = "must be greeter than 0")
    @Max(value = 10,message = "must be less than or equal to 10")
    @NotNull(message = "is required")
    private Integer freePass;

    @Pattern(regexp = "^[1-9]{1}[0-9]{2}\\s{0,1}[0-9]{3}$" , message = "must be 6 digit pin code")
    private String postalCode;

    public String getPostalCode() {
        return postalCode;
    }

    public void setPostalCode(String postalCode) {
        this.postalCode = postalCode;
    }

    public Integer getFreePass() {
        return freePass;
    }

    public void setFreePass(Integer freePass) {
        this.freePass = freePass;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }
}
