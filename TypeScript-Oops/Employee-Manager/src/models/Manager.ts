
import { Employee } from "./Employee";

export class Manager {

    constructor(
        public managerId: number,
        public managerName: string,
        public department: string,
        public team: Employee[] = []
    ) {}

    addTeamMember(employee: Employee): void {

        this.team.push(employee);

        console.log(
            `${employee.employeeName} assigned to Manager ${this.managerName}.`
        );
    }

    displayTeam(): void {

        console.log("\n========== MANAGER DETAILS ==========");

        console.log("Manager ID   :", this.managerId);
        console.log("Manager Name :", this.managerName);
        console.log("Department   :", this.department);

        console.log("\nTeam Members:");

        this.team.forEach(employee => {
            console.log(
                `${employee.employeeId} - ${employee.employeeName}`
            );
        });
    }
}

export default Manager;
