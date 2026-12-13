
import { Employee } from "./models/Employee.js";
import Department from "./models/Department.js";
import Manager from "./models/Manager.js";
import EmployeeService from "./services/EmployeeService";

// Create Employee Service
const employeeService = new EmployeeService();

console.log("\n======================================");
console.log("       EMPLOYEE MANAGEMENT SYSTEM");
console.log("======================================");

// Create Employees
const employee1 = new Employee(
    101,
    "Rahul Sharma",
    "rahul@company.com",
    45000,
    "IT",
    "Active",
    ["TypeScript", "JavaScript", "Node.js"]
);

const employee2 = new Employee(
    102,
    "Priya Reddy",
    "priya@company.com",
    55000,
    "HR",
    "Active",
    ["Recruitment", "Communication"]
);

const employee3 = new Employee(
    103,
    "Arjun Kumar",
    "arjun@company.com",
    60000,
    "IT",
    "On Leave",
    ["Java", "SQL", "TypeScript"]
);

// Add Employees
console.log("\n--- ADD EMPLOYEES ---");

employeeService.addEmployee(employee1);
employeeService.addEmployee(employee2);
employeeService.addEmployee(employee3);

// Display All Employees
employeeService.displayAllEmployees();

// Search Employee
console.log("\n--- SEARCH EMPLOYEE ---");

const searchedEmployee = employeeService.searchEmployee(102);

if (searchedEmployee) {
    console.log("Employee Found:");
    searchedEmployee.displayEmployee();
} else {
    console.log("Employee not found.");
}

// Update Salary
console.log("\n--- UPDATE SALARY ---");

employeeService.updateSalary(101, 50000);

// Update Employee Status
console.log("\n--- UPDATE STATUS ---");

employeeService.updateEmployeeStatus(103, "Active");

// Department Management
console.log("\n--- DEPARTMENT MANAGEMENT ---");

const itDepartment = new Department(
    1,
    "Information Technology",
    "Hyderabad",
    2
);

const hrDepartment = new Department(
    2,
    "Human Resources",
    "Bengaluru",
    1
);

itDepartment.displayDepartment();
hrDepartment.displayDepartment();

// Manager Management
console.log("\n--- MANAGER MANAGEMENT ---");

const manager = new Manager(
    501,
    "Suresh Kumar",
    "Information Technology"
);

manager.addTeamMember(employee1);
manager.addTeamMember(employee3);

manager.displayTeam();

// Remove Employee
console.log("\n--- REMOVE EMPLOYEE ---");

employeeService.removeEmployee(102);

// Final Employee Count
console.log("\n--- FINAL SUMMARY ---");

employeeService.displayAllEmployees();

console.log(
    "\nTotal Employees:",
    employeeService.getTotalEmployees()
);

console.log("\nEmployee Management Application Completed.");
