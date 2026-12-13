"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Manager = void 0;
class Manager {
    constructor(managerId, managerName, department, team = []) {
        this.managerId = managerId;
        this.managerName = managerName;
        this.department = department;
        this.team = team;
    }
    addTeamMember(employee) {
        this.team.push(employee);
        console.log(`${employee.employeeName} assigned to Manager ${this.managerName}.`);
    }
    displayTeam() {
        console.log("\n========== MANAGER DETAILS ==========");
        console.log("Manager ID   :", this.managerId);
        console.log("Manager Name :", this.managerName);
        console.log("Department   :", this.department);
        console.log("\nTeam Members:");
        this.team.forEach(employee => {
            console.log(`${employee.employeeId} - ${employee.employeeName}`);
        });
    }
}
exports.Manager = Manager;
exports.default = Manager;
//# sourceMappingURL=Manager.js.map