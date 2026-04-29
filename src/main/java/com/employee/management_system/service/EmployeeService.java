package com.employee.management_system.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.employee.management_system.model.Employee;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmployeeService {
    private final String FILE_PATH = "employees.json";
    private final ObjectMapper mapper = new ObjectMapper();

    public List<Employee> getAllEmployees() {
        try {
            File file = new File(FILE_PATH);
            if (!file.exists()) return new ArrayList<>();
            return mapper.readValue(file, new TypeReference<List<Employee>>() {});
        } catch (IOException e) {
            return new ArrayList<>();
        }
    }

    public Employee saveEmployee(Employee employee) {
        List<Employee> employees = getAllEmployees();
        long newId = employees.isEmpty() ? 1 : employees.get(employees.size() - 1).getId() + 1;
        employee.setId(newId);
        employees.add(employee);
        saveToFile(employees);
        return employee;
    }

    public Employee updateEmployee(Long id, Employee updated) {
        List<Employee> employees = getAllEmployees();
        for (int i = 0; i < employees.size(); i++) {
            if (employees.get(i).getId().equals(id)) {
                updated.setId(id);
                employees.set(i, updated);
                saveToFile(employees);
                return updated;
            }
        }
        return null;
    }

    public void deleteEmployee(Long id) {
        List<Employee> filtered = getAllEmployees().stream()
                .filter(e -> !e.getId().equals(id))
                .collect(Collectors.toList());
        saveToFile(filtered);
    }

    private void saveToFile(List<Employee> employees) {
        try {
            mapper.writeValue(new File(FILE_PATH), employees);
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}