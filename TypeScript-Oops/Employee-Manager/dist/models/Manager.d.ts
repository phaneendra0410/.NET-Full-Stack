import { Employee } from "./Employee";
export declare class Manager {
    managerId: number;
    managerName: string;
    department: string;
    team: Employee[];
    constructor(managerId: number, managerName: string, department: string, team?: Employee[]);
    addTeamMember(employee: Employee): void;
    displayTeam(): void;
}
export default Manager;
//# sourceMappingURL=Manager.d.ts.map