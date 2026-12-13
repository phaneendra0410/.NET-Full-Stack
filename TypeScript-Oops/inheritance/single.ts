
// Single Inheritance

class Professor {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayPerson(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

// Student inherits Person
class Students extends Professor {
    rollNumber: number;
    course: string;

    constructor(name: string, age: number, rollNumber: number, course: string) {
        super(name, age);

        this.rollNumber = rollNumber;
        this.course = course;
    }

    displayStudent(): void {
        this.displayPerson();
        console.log("Roll Number:", this.rollNumber);
        console.log("Course:", this.course);
    }
}

// Object creation
const student1 = new Students("Phaneendra", 21, 101, "AI & DS");

console.log("----- SINGLE INHERITANCE -----");
student1.displayStudent();
