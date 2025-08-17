// Prototypal Inheritance 
//This refers to inheriting from existing objects directly, without the need for constructor functions or class
const animal = {
    eats: true,
    walk() {
      console.log("Animal walks");
    }
  };
  
  const rabbit = Object.create(animal);
  rabbit.jumps = true;
  
  console.log(rabbit.eats);  // true (from prototype)
  rabbit.walk();             // Animal walks
  


//   Prototype inheritance in JavaScript allows objects to inherit properties and methods from other objects. 
//   Each object in JavaScript has an internal link to another object called its prototype.
//    This chain of prototypes forms the prototype chain.
// const parent = {
//     greet: function () {
//       console.log("Hello from the parent object!");
//     }
// };

// const child = Object.create(parent);

// child.sayHi = function () {
//     console.log("Hi from the child object!");
// };

// child.greet();
// child.sayHi();

// Hello from the parent object!
// Hi from the child object!

// function Animal(name) {
//     this.name = name;
// }

// Animal.prototype.speak = function () {
//     console.log(`${this.name} makes a sound.`);
// };

// const dog = new Animal("Buddy");

// console.log(dog.name);
// dog.speak();

// Buddy
// Buddy makes a sound.


// Using Object.setPrototypeOf() Method
// In this approach, we will use the new JavaScript methods to implement JavaScript Prototype Inheritance,
//  Here we will use Object.setPrototypeOf() method takes two parameters first one is the object which is to 
//  have its prototype set and the second one is the object’s new prototype. Thereafter we have declared two 
//  objects and using those two objects, we will set one of the objects as the prototype object for another object.

// let rabbit = {
//     rabbitJumps: true,
// };
// let animal = {
//     animalEats: true,
// };
// Object.setPrototypeOf(rabbit, animal);
// console.log(rabbit.animalEats);
// console.log(rabbit.rabbitJumps);
// true
// true



// What is Prototypal Inheritance?
// Prototypal inheritance is a feature in JavaScript where objects can inherit directly from other objects.

// How it Works:
// Every object in JavaScript has an internal link to another object called its prototype.

// This prototype object may also have a prototype, forming a prototype chain.

// When you access a property or method on an object, JavaScript will look:

// On the object itself

// If not found, on its prototype

// And so on… until it reaches null

// 🧪 Example Using Object.create()
// const animal = {
//     speak: function () {
//       console.log(`${this.name} makes a sound.`);
//     }
//   };
  
//   // Create a new object that inherits from animal
//   const dog = Object.create(animal);
//   dog.name = "Buddy";
  
//   dog.speak(); // Buddy makes a sound.
//   What’s happening:
//   dog doesn't have its own speak method.
  
//   JavaScript looks up the prototype chain to animal and finds speak.
  
//   The this inside speak still refers to dog, so it logs correctly.
  
//   Example: Inheritance Chain


// const animal = {
//     eats: true,
//     walk() {
//       console.log("Animal walks");
//     }
//   };
  
//   const rabbit = Object.create(animal);
//   rabbit.hops = true;
  
//   const babyRabbit = Object.create(rabbit);
//   babyRabbit.name = "Fluffy";
  
//   console.log(babyRabbit.eats); // true → inherited from animal
//   console.log(babyRabbit.hops); // true → inherited from rabbit
//   babyRabbit.walk();            // "Animal walks" → inherited from animal
  
// How to Explain in an Interview:
// In JavaScript, prototypal inheritance means objects can inherit from other objects directly, typically using Object.create(). 
// This model is more flexible than class-based inheritance and supports features like dynamic delegation and memory
//  sharing. It enables us to design objects that reuse behavior without classes or deep hierarchies.