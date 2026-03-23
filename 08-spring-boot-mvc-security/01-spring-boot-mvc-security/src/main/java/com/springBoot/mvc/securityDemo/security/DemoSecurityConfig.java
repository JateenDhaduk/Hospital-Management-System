package com.springBoot.mvc.securityDemo.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.provisioning.JdbcUserDetailsManager;
import org.springframework.security.provisioning.UserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import javax.sql.DataSource;

@Configuration
public class DemoSecurityConfig {

    @Bean

    public UserDetailsManager userDetailsManager(DataSource dataSource) {
        JdbcUserDetailsManager theUserDetailsManager = new JdbcUserDetailsManager(dataSource);

        theUserDetailsManager
                .setUsersByUsernameQuery("select user_id,pw,active from members where user_id=?");

        theUserDetailsManager
                .setAuthoritiesByUsernameQuery("select user_id,role from roles where user_id=?");

        return theUserDetailsManager;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)  throws Exception{
            http.authorizeHttpRequests(confiqurer ->
                    confiqurer
                            .requestMatchers("/").hasRole("EMPLOYEE")
                            .requestMatchers("/leader/**").hasRole("MANAGER")
                            .requestMatchers("/system/**").hasRole("ADMIN")
                            .anyRequest().authenticated()

            )
                    .exceptionHandling(config -> config
                            .accessDeniedPage("/error"))

                    .formLogin(form ->
                            form
                                    .loginPage("/showMyLoginPage")
                                    .loginProcessingUrl("/authenticateUser")
                                    .permitAll()
                    )
                    .logout( logout -> logout.permitAll()
                    );
            return http.build();
    }
}
