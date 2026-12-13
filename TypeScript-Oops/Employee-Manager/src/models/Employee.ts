
import { LogClass } from "../decorators/LogClass";
import { LogMethod } from "../decorators/LogMethod";
import { Required, validateRequired } from "../decorators/Required";

export type EmployeeStatus = "Active" | "Inactive" | "On Leave";

export interface EmployeeDetails {
    address: string;
    phone: string;
}

export interface EmployeeData {
    employeeId: number;
    employeeName: string;
    email: string;
    salary: number;
    department: string;
}

@LogClass
export class Employee {

    @Required
    employeeId: number;

    @Required
    employeeName: string;

    @Required
    email: string;

    salary: number;
    department: string;

    status: EmployeeStatus;

    skills: string[];

    details?: EmployeeDetails;

    constructor(
        employeeId: number,
        employeeName: string,
        email: string,
        salary: number,
        department: string,
        status: EmployeeStatus = "Active",
        skills: string[] = []
    ) {

        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.email = email;
        this.salary = salary;
        this.department = department;
        this.status = status;
        this.skills = skills;

        validateRequired(this);
    }

    @LogMethod
    displayEmployee(): void {

        console.log("\n========== EMPLOYEE DETAILS ==========");

        console.log("Employee ID :", this.employeeId);
        console.log("Name        :", this.employeeName);
        console.log("Email       :", this.email);
        console.log("Salary      :", this.salary);
        console.log("Department  :", this.department);
        console.log("Status      :", this.status);
        console.log("Skills      :", this.skills.join(", "));
    }

    @LogMethod
    updateSalary(newSalary: number): void {

        if (newSalary <= 0) {
            throw new Error("Salary must be greater than zero.");
        }

        this.salary = newSalary;

        console.log(
            `Salary updated successfully for ${this.employeeName}.`
        );
    }

    @LogMethod
    updateStatus(newStatus: EmployeeStatus): void {

        this.status = newStatus;

        console.log(`Employee status updated to ${newStatus}.`);
    }
}
