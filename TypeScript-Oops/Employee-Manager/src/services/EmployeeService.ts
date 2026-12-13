
import { Employee, EmployeeStatus } from "../models/Employee.js";
import { LogMethod } from "../decorators/LogMethod.js";

export class EmployeeService {

    private employees: Employee[] = [];

    @LogMethod
    addEmployee(employee: Employee): void {

        const exists = this.employees.some(
            emp => emp.employeeId === employee.employeeId
        );

        if (exists) {
            throw new Error("Employee ID already exists.");
        }

        this.employees.push(employee);

        console.log(
            `Employee ${employee.employeeName} added successfully.`
        );
    }

    @LogMethod
    displayAllEmployees(): void {

        console.log("\n========== ALL EMPLOYEES ==========");

        if (this.employees.length === 0) {
            console.log("No employees available.");
            return;
        }

        this.employees.forEach(employee => {
            employee.displayEmployee();
        });
    }

    @LogMethod
    searchEmployee(employeeId: number): Employee | undefined {

        return this.employees.find(
            employee => employee.employeeId === employeeId
        );
    }

    @LogMethod
    updateSalary(employeeId: number, salary: number): void {

        const employee = this.searchEmployee(employeeId);

        if (!employee) {
            throw new Error("Employee not found.");
        }

        employee.updateSalary(salary);
    }

    @LogMethod
    updateEmployeeStatus(
        employeeId: number,
        status: EmployeeStatus
    ): void {

        const employee = this.searchEmployee(employeeId);

        if (!employee) {
            throw new Error("Employee not found.");
        }

        employee.updateStatus(status);
    }

    @LogMethod
    removeEmployee(employeeId: number): void {

        const index = this.employees.findIndex(
            employee => employee.employeeId === employeeId
        );

        if (index === -1) {
            throw new Error("Employee not found.");
        }

        const removed = this.employees.splice(index, 1);

        console.log(
            `Employee ${removed[0]!.employeeName} removed successfully.`
        );
    }

    getTotalEmployees(): number {
        return this.employees.length;
    }
}

export default EmployeeService;
