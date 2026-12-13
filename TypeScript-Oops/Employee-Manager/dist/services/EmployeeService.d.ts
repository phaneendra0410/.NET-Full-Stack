import { Employee, EmployeeStatus } from "../models/Employee.js";
export declare class EmployeeService {
    private employees;
    addEmployee(employee: Employee): void;
    displayAllEmployees(): void;
    searchEmployee(employeeId: number): Employee | undefined;
    updateSalary(employeeId: number, salary: number): void;
    updateEmployeeStatus(employeeId: number, status: EmployeeStatus): void;
    removeEmployee(employeeId: number): void;
    getTotalEmployees(): number;
}
export default EmployeeService;
//# sourceMappingURL=EmployeeService.d.ts.map