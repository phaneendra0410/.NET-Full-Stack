"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_js_1 = require("./models/Employee.js");
const Department_js_1 = __importDefault(require("./models/Department.js"));
const Manager_js_1 = __importDefault(require("./models/Manager.js"));
const EmployeeService_1 = __importDefault(require("./services/EmployeeService"));
// Create Employee Service
const employeeService = new EmployeeService_1.default();
console.log("\n======================================");
console.log("       EMPLOYEE MANAGEMENT SYSTEM");
console.log("======================================");
// Create Employees
const employee1 = new Employee_js_1.Employee(101, "Rahul Sharma", "rahul@company.com", 45000, "IT", "Active", ["TypeScript", "JavaScript", "Node.js"]);
const employee2 = new Employee_js_1.Employee(102, "Priya Reddy", "priya@company.com", 55000, "HR", "Active", ["Recruitment", "Communication"]);
const employee3 = new Employee_js_1.Employee(103, "Arjun Kumar", "arjun@company.com", 60000, "IT", "On Leave", ["Java", "SQL", "TypeScript"]);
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
}
else {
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
const itDepartment = new Department_js_1.default(1, "Information Technology", "Hyderabad", 2);
const hrDepartment = new Department_js_1.default(2, "Human Resources", "Bengaluru", 1);
itDepartment.displayDepartment();
hrDepartment.displayDepartment();
// Manager Management
console.log("\n--- MANAGER MANAGEMENT ---");
const manager = new Manager_js_1.default(501, "Suresh Kumar", "Information Technology");
manager.addTeamMember(employee1);
manager.addTeamMember(employee3);
manager.displayTeam();
// Remove Employee
console.log("\n--- REMOVE EMPLOYEE ---");
employeeService.removeEmployee(102);
// Final Employee Count
console.log("\n--- FINAL SUMMARY ---");
employeeService.displayAllEmployees();
console.log("\nTotal Employees:", employeeService.getTotalEmployees());
console.log("\nEmployee Management Application Completed.");
//# sourceMappingURL=main.js.map