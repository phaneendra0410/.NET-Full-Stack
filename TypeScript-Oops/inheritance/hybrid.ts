
// Hybrid Inheritance

class Person {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    displayPerson(): void {
        console.log("Name:", this.name);
    }
}

// Hierarchical inheritance
class Student extends Person {
    rollNumber: number;

    constructor(name: string, rollNumber: number) {
        super(name);
        this.rollNumber = rollNumber;
    }

    displayStudent(): void {
        this.displayPerson();
        console.log("Roll Number:", this.rollNumber);
    }
}

class Teacher extends Person {
    subject: string;

    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }

    displayTeacher(): void {
        this.displayPerson();
        console.log("Subject:", this.subject);
    }
}

// Interface for sports activity
interface Sports {
    sportName: string;
    displaySport(): void;
}

// Student inherits Student class and implements Sports interface
class SportsStudent extends Student implements Sports {
    sportName: string;

    constructor(name: string, rollNumber: number, sportName: string) {
        super(name, rollNumber);
        this.sportName = sportName;
    }
    displaySports(): void {
        throw new Error("Method not implemented.");
    }

    displaySport(): void {
        console.log("Sport:", this.sportName);
    }

    displayDetails(): void {
        this.displayStudent();
        this.displaySport();
    }
}

console.log("----- HYBRID INHERITANCE -----");

const sportsStudent = new SportsStudent(
    "Phaneendra",
    101,
    "Cricket"
);

sportsStudent.displayDetails();

console.log("------------------------");

const teacher = new Teacher("Ramesh", "Java");
teacher.displayTeacher();
