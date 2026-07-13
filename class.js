// 1. Defining the class (the blueprint)
class User {
  
  // The constructor is a special method that runs automatically 
  // whenever you create a new User.
  constructor(name, age) {
    this.name = name; // 'this' refers to the specific object being created
    this.age = age;
  }

  // This is a regular method (behavior) that all users will share
  greet() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  }

  haveBirthday() {
    this.age += 1;
    console.log(`Happy birthday ${this.name}! You are now ${this.age}.`);
  }
}

// 2. Creating instances (actual objects built from the blueprint)
const user1 = new User("Alice", 28);
const user2 = new User("Bob", 34);

// 3. Using the objects
user1.greet(); 
// Output: Hello, my name is Alice and I am 28 years old.

user2.haveBirthday(); 
// Output: Happy birthday Bob! You are now 35.