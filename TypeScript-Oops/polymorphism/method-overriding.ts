
// Runtime Polymorphism - Method Overriding

class Animal {
    sound(): void {
        console.log("Animals make different sounds.");
    }
}

class Dog extends Animal {
    // Overriding parent method
    override sound(): void {
        console.log("Dog barks: Woof Woof!");
    }
}

class Cat extends Animal {
    // Overriding parent method
    override sound(): void {
        console.log("Cat meows: Meow Meow!");
    }
}

class Cow extends Animal {
    // Overriding parent method
    override sound(): void {
        console.log("Cow makes sound: Moo Moo!");
    }
}

// Parent class reference with child class objects
const animals: Animal[] = [
    new Dog(),
    new Cat(),
    new Cow()
];

console.log("----- RUNTIME POLYMORPHISM -----");

animals.forEach((animal) => {
    animal.sound();
});
