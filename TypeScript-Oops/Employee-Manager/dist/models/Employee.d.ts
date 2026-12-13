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
export declare class Employee {
    employeeId: number;
    employeeName: string;
    email: string;
    salary: number;
    department: string;
    status: EmployeeStatus;
    skills: string[];
    details?: EmployeeDetails;
    constructor(employeeId: number, employeeName: string, email: string, salary: number, department: string, status?: EmployeeStatus, skills?: string[]);
    displayEmployee(): void;
    updateSalary(newSalary: number): void;
    updateStatus(newStatus: EmployeeStatus): void;
}
//# sourceMappingURL=Employee.d.ts.map