
// Multilevel Inheritance

class Proffisor {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    displayName(): void {
        console.log("Name:", this.name);
    }
}

class Ai extends Proffisor {
    rollNumber: number;

    constructor(name: string, rollNumber: number) {
        super(name);
        this.rollNumber = rollNumber;
    }

    displayRollNumber(): void {
        console.log("Roll Number:", this.rollNumber);
    }
}

class Result extends Student {
    marks: number;

    constructor(name: string, rollNumber: number, marks: number) {
        super(name, rollNumber);
        this.marks = marks;
    }

    displayResult(): void {
        
        console.log("Marks:", this.marks);
    }
}

const result1 = new Result("Phaneendra", 101, 90);

console.log("----- MULTILEVEL INHERITANCE -----");
result1.displayResult();
