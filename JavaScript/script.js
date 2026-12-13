
// =====================================================
// 1. JAVASCRIPT INTRODUCTION AND TOKENS
// =====================================================

console.log("========== JAVASCRIPT TOKENS ==========");

// Identifier: studentName
// Keyword: let
// Literal: "Phaneendra"
// Operator: =
// Separators: ; , ( ) { }

// Variable declaration
let studentName = "Phaneendra";
let studentAge = 21;
let studentMarks = 85;

// Operators
let totalMarks = studentMarks + 10;

// Comments: single-line and multi-line comments

/*
   This is a multi-line comment.
   It explains the purpose of the code.
*/

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);
console.log("Student Marks:", studentMarks);
console.log("Marks after adding 10:", totalMarks);


// =====================================================
// 2. VARIABLES: var, let AND const
// =====================================================

console.log("\n========== VARIABLES ==========");

// var: can be redeclared and reassigned
var college = "Gudlavalleru College";
var college = "GCET"; // Redeclaration allowed
college = "Gudlavalleru College of Engineering"; // Reassignment

console.log("var college:", college);

// let: cannot be redeclared in the same scope,
// but can be reassigned
let course = "Computer Science";
course = "Artificial Intelligence and Data Science";

console.log("let course:", course);

// const: cannot be redeclared or reassigned
const rollNumber = "23A91A1234";

console.log("const rollNumber:", rollNumber);

// Uncommenting the following lines causes errors:

// let course = "Java";       // SyntaxError: redeclaration
// rollNumber = "12345";      // TypeError: reassignment


// =====================================================
// 3. HOISTING
// =====================================================

console.log("\n========== HOISTING ==========");

// Example 1: var hoisting
console.log("var before declaration:", studentCount);

var studentCount = 50;

console.log("var after declaration:", studentCount);

// JavaScript treats the above approximately like:
// var studentCount;
// console.log(studentCount); // undefined
// studentCount = 50;


// Example 2: let hoisting
try {
    console.log(studentTotal);
    let studentTotal = 100;
} catch (error) {
    console.log("let hoisting error:", error.message);
}

// let is hoisted but cannot be accessed before initialization.
// This period is called the Temporal Dead Zone (TDZ).


// Example 3: const hoisting
try {
    console.log(academicYear);
    const academicYear = "2023-2027";
} catch (error) {
    console.log("const hoisting error:", error.message);
}

// const also has a Temporal Dead Zone.


// =====================================================
// 4. JAVASCRIPT DATA TYPES
// =====================================================

console.log("\n========== DATA TYPES ==========");

let marks = 90;                         // Number
let name = "Phaneendra";                // String
let isPassed = true;                    // Boolean
let address;                            // Undefined
let previousCollege = null;             // Null
let largeNumber = 12345678901234567890n; // BigInt
let uniqueId = Symbol("studentId");     // Symbol

let student = {                         // Object
    name: "Phaneendra",
    age: 21,
    course: "AI & DS",
    college: "GCET"
};

// Display values and their types
console.log("Number:", marks, typeof marks);
console.log("String:", name, typeof name);
console.log("Boolean:", isPassed, typeof isPassed);
console.log("Undefined:", address, typeof address);
console.log("Null:", previousCollege, typeof previousCollege);
console.log("BigInt:", largeNumber, typeof largeNumber);
console.log("Symbol:", uniqueId, typeof uniqueId);
console.log("Object:", student, typeof student);

// Important:
// typeof null returns "object" because of a historical
// JavaScript behavior. Null is its own primitive type.


// =====================================================
// 5. ARRAYS AND BUILT-IN ARRAY METHODS
// =====================================================

console.log("\n========== ARRAY METHODS ==========");

// Original array containing 10 student names
let students = [
    "Phaneendra",
    "Rahul",
    "Priya",
    "Suresh",
    "Kiran",
    "Anjali",
    "Ravi",
    "Sneha",
    "Arjun",
    "Divya"
];

console.log("Original Array:", students);


// 1. push() - Adds an element at the end
let pushArray = [...students];
pushArray.push("Vijay");

console.log("push():", pushArray);


// 2. pop() - Removes the last element
let popArray = [...students];
popArray.pop();

console.log("pop():", popArray);


// 3. shift() - Removes the first element
let shiftArray = [...students];
shiftArray.shift();

console.log("shift():", shiftArray);


// 4. unshift() - Adds an element at the beginning
let unshiftArray = [...students];
unshiftArray.unshift("Manoj");

console.log("unshift():", unshiftArray);


// 5. slice() - Returns a selected portion without
// modifying the original array
let slicedStudents = students.slice(1, 5);

console.log("slice(1, 5):", slicedStudents);
console.log("Original after slice():", students);


// 6. splice() - Adds or removes array elements
let spliceArray = [...students];

spliceArray.splice(2, 1, "Pavan");

console.log("splice(2, 1, 'Pavan'):", spliceArray);


// 7. indexOf() - Returns the index of an element
console.log("indexOf('Priya'):", students.indexOf("Priya"));


// 8. includes() - Checks whether an element exists
console.log("includes('Rahul'):", students.includes("Rahul"));


// 9. join() - Converts array elements into a string
console.log("join():", students.join(", "));


// 10. concat() - Combines two arrays
let newStudents = ["Manoj", "Pavan"];

let combinedStudents = students.concat(newStudents);

console.log("concat():", combinedStudents);


// 11. reverse() - Reverses array order
let reverseArray = [...students];

reverseArray.reverse();

console.log("reverse():", reverseArray);


// 12. sort() - Sorts elements alphabetically
let sortArray = [...students];

sortArray.sort();

console.log("sort():", sortArray);


// 13. forEach() - Executes a function for every element
console.log("forEach():");

students.forEach(function(student, index) {
    console.log(index + 1, student);
});


// 14. map() - Creates a new array by transforming elements
let uppercaseStudents = students.map(function(student) {
    return student.toUpperCase();
});

console.log("map():", uppercaseStudents);


// 15. filter() - Returns elements that satisfy a condition
let studentsWithA = students.filter(function(student) {
    return student.toLowerCase().includes("a");
});

console.log("filter():", studentsWithA);


// 16. find() - Returns the first matching element
let foundStudent = students.find(function(student) {
    return student.startsWith("S");
});

console.log("find():", foundStudent);


// =====================================================
// 6. DISPLAY DATA ON THE HTML PAGE
// =====================================================

// Display student information
document.getElementById("studentInfo").innerHTML = `
    <p><strong>Name:</strong> ${student.name}</p>
    <p><strong>Age:</strong> ${student.age}</p>
    <p><strong>Course:</strong> ${student.course}</p>
    <p><strong>College:</strong> ${student.college}</p>
    <p><strong>Roll Number:</strong> ${rollNumber}</p>
`;

// Display data types
document.getElementById("dataTypes").innerHTML = `
    <p>Number: ${typeof marks}</p>
    <p>String: ${typeof name}</p>
    <p>Boolean: ${typeof isPassed}</p>
    <p>Undefined: ${typeof address}</p>
    <p>Null: ${typeof previousCollege}</p>
    <p>BigInt: ${typeof largeNumber}</p>
    <p>Symbol: ${typeof uniqueId}</p>
    <p>Object: ${typeof student}</p>
`;

// Display original student names
function showStudentNames() {
    let output = "<ol>";

    students.forEach(function(student) {
        output += `<li>${student}</li>`;
    });

    output += "</ol>";

    document.getElementById("studentNames").innerHTML = output;
}

// Display names when page loads
showStudentNames();

console.log("\n========== APPLICATION COMPLETED ==========");
