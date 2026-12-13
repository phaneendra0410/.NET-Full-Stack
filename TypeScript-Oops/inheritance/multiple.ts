
// Multiple Inheritance using Interfaces

interface Academic {
    course: string;

    displayAcademic(): void;
}

interface Sports {
    sportName: string;

    displaySports(): void;
}

// One class implements two interfaces
class College implements Academic, Sports {
    name: string;
    course: string;
    sportName: string;

    constructor(name: string, course: string, sportName: string) {
        this.name = name;
        this.course = course;
        this.sportName = sportName;
    }
    displaySport(): void {
        throw new Error("Method not implemented.");
    }

    displayAcademic(): void {
        console.log("Course:", this.course);
    }

    displaySports(): void {
        console.log("Sport Name:", this.sportName);
    }

    displayStudent(): void {
        console.log("Student Name:", this.name);
        this.displayAcademic();
        this.displaySports();
    }
}

const collegeStudent = new College(
    "Phaneendra",
    "AI & DS",
    "Cricket"
);

console.log("----- MULTIPLE INHERITANCE -----");
collegeStudent.displayStudent();
