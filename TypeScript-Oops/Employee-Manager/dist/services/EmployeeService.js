"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const LogMethod_js_1 = require("../decorators/LogMethod.js");
class EmployeeService {
    constructor() {
        this.employees = [];
    }
    addEmployee(employee) {
        const exists = this.employees.some(emp => emp.employeeId === employee.employeeId);
        if (exists) {
            throw new Error("Employee ID already exists.");
        }
        this.employees.push(employee);
        console.log(`Employee ${employee.employeeName} added successfully.`);
    }
    displayAllEmployees() {
        console.log("\n========== ALL EMPLOYEES ==========");
        if (this.employees.length === 0) {
            console.log("No employees available.");
            return;
        }
        this.employees.forEach(employee => {
            employee.displayEmployee();
        });
    }
    searchEmployee(employeeId) {
        return this.employees.find(employee => employee.employeeId === employeeId);
    }
    updateSalary(employeeId, salary) {
        const employee = this.searchEmployee(employeeId);
        if (!employee) {
            throw new Error("Employee not found.");
        }
        employee.updateSalary(salary);
    }
    updateEmployeeStatus(employeeId, status) {
        const employee = this.searchEmployee(employeeId);
        if (!employee) {
            throw new Error("Employee not found.");
        }
        employee.updateStatus(status);
    }
    removeEmployee(employeeId) {
        const index = this.employees.findIndex(employee => employee.employeeId === employeeId);
        if (index === -1) {
            throw new Error("Employee not found.");
        }
        const removed = this.employees.splice(index, 1);
        console.log(`Employee ${removed[0].employeeName} removed successfully.`);
    }
    getTotalEmployees() {
        return this.employees.length;
    }
}
exports.EmployeeService = EmployeeService;
__decorate([
    LogMethod_js_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_js_1.LogMethod
], EmployeeService.prototype, "displayAllEmployees", null);
__decorate([
    LogMethod_js_1.LogMethod
], EmployeeService.prototype, "searchEmployee", null);
__decorate([
    LogMethod_js_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
__decorate([
    LogMethod_js_1.LogMethod
], EmployeeService.prototype, "updateEmployeeStatus", null);
__decorate([
    LogMethod_js_1.LogMethod
], EmployeeService.prototype, "removeEmployee", null);
exports.default = EmployeeService;
//# sourceMappingURL=EmployeeService.js.map