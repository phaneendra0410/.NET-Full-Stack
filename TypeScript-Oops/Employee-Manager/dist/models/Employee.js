"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
const LogClass_1 = require("../decorators/LogClass");
const LogMethod_1 = require("../decorators/LogMethod");
const Required_1 = require("../decorators/Required");
let Employee = class Employee {
    constructor(employeeId, employeeName, email, salary, department, status = "Active", skills = []) {
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.email = email;
        this.salary = salary;
        this.department = department;
        this.status = status;
        this.skills = skills;
        (0, Required_1.validateRequired)(this);
    }
    displayEmployee() {
        console.log("\n========== EMPLOYEE DETAILS ==========");
        console.log("Employee ID :", this.employeeId);
        console.log("Name        :", this.employeeName);
        console.log("Email       :", this.email);
        console.log("Salary      :", this.salary);
        console.log("Department  :", this.department);
        console.log("Status      :", this.status);
        console.log("Skills      :", this.skills.join(", "));
    }
    updateSalary(newSalary) {
        if (newSalary <= 0) {
            throw new Error("Salary must be greater than zero.");
        }
        this.salary = newSalary;
        console.log(`Salary updated successfully for ${this.employeeName}.`);
    }
    updateStatus(newStatus) {
        this.status = newStatus;
        console.log(`Employee status updated to ${newStatus}.`);
    }
};
exports.Employee = Employee;
__decorate([
    Required_1.Required
], Employee.prototype, "employeeId", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "employeeName", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "email", void 0);
__decorate([
    LogMethod_1.LogMethod
], Employee.prototype, "displayEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], Employee.prototype, "updateSalary", null);
__decorate([
    LogMethod_1.LogMethod
], Employee.prototype, "updateStatus", null);
exports.Employee = Employee = __decorate([
    LogClass_1.LogClass
], Employee);
//# sourceMappingURL=Employee.js.map