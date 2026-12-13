
// Hierarchical Inheritance

class Employee {
    name: string;
    employeeId: number;

    constructor(name: string, employeeId: number) {
        this.name = name;
        this.employeeId = employeeId;
    }

    displayEmployee(): void {
        console.log("Employee Name:", this.name);
        console.log("Employee ID:", this.employeeId);
    }
}

// First child class
class Developer extends Employee {
    programmingLanguage: string;

    constructor(name: string, employeeId: number, programmingLanguage: string) {
        super(name, employeeId);
        this.programmingLanguage = programmingLanguage;
    }

    displayDeveloper(): void {
        this.displayEmployee();
        console.log("Programming Language:", this.programmingLanguage);
    }
}

// Second child class
class Manager extends Employee {
    teamSize: number;

    constructor(name: string, employeeId: number, teamSize: number) {
        super(name, employeeId);
        this.teamSize = teamSize;
    }

    displayManager(): void {
        this.displayEmployee();
        console.log("Team Size:", this.teamSize);
    }
}

console.log("----- HIERARCHICAL INHERITANCE -----");

const developer = new Developer("Rahul", 201, "Java");
developer.displayDeveloper();

console.log("------------------------");

const manager = new Manager("Priya", 202, 10);
manager.displayManager();
