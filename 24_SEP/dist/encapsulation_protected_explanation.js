"use strict";
// Encapsulation means hiding the some data
Object.defineProperty(exports, "__esModule", { value: true });
//  public      protected       private
//  flexible    middlepath      rigid
class Person {
    name;
    // lets a person but i does not want to shows its userID
    userId; // as it is protected so it is access at the inheritance kuki middlepath pr hai
    constructor(name, userId) {
        this.name = name;
        this.userId = userId;
    }
    // internally private ko access kar sakte hai 
    intro() {
        return `Hi, myself ${this.name} with the userID ${this.userId}`;
    }
}
const p1 = new Person("Aamir", "pst01");
console.log(p1.name);
// console.log(p1.userID) // this is error shows due to, the userId is the private
console.log(p1.intro());
class Employee extends Person {
    abc() {
        return `there is the userId ${this.userId}`;
    }
}
let e1 = new Employee("ABC", "pst02");
console.log(e1.abc());
