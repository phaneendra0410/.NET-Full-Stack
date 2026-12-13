"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
class Department {
    constructor(departmentId, departmentName, location, employees = 0) {
        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.location = location;
        this.employees = employees;
    }
    displayDepartment() {
        console.log("\n========== DEPARTMENT DETAILS ==========");
        console.log("Department ID   :", this.departmentId);
        console.log("Department Name :", this.departmentName);
        console.log("Location        :", this.location);
        console.log("Employees       :", this.employees);
    }
}
exports.Department = Department;
exports.default = Department;
//# sourceMappingURL=Department.js.map