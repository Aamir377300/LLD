"use strict";
// class ClassName {
//     // Properties or member variables
//     propertyName: type;
//     // Constructor to create the objects
//     constructor(parameter1: type, parameter2: type) {
//     // Initialize properties
//     this.propertyName = parameter1;
//     // more initialization...
//     }
//     // Method or member function
//     methodName(): returnType {
//     // method body
//     return value;
//     }
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    regNo;
    name;
    // this is carry context of the current objects
    constructor(regNo, name) {
        this.regNo = regNo;
        this.name = name;
    }
    details() {
        return `Student ${this.name} with registration ${this.regNo} is studying`;
    }
}
// object creation
// stud1 is object of the instance of the class Student
let stud1 = new Student("ms01", "ABC"); // new is first ask for memory, it also helps in the skleton making
console.log(stud1.name);
console.log(stud1.regNo);
console.log(stud1.details());
