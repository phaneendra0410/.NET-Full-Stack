
export class Department {

    constructor(
        public departmentId: number,
        public departmentName: string,
        public location: string,
        public employees: number = 0
    ) {}

    displayDepartment(): void {

        console.log("\n========== DEPARTMENT DETAILS ==========");

        console.log("Department ID   :", this.departmentId);
        console.log("Department Name :", this.departmentName);
        console.log("Location        :", this.location);
        console.log("Employees       :", this.employees);
    }
}

export default Department;
