"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Method-1 : Without classes : just using variables
let name1 = "Harshit";
let interest1 = "Backend";
let name2 = "Dinkar";
let interest2 = "Data Analysis";
let name3 = "Rohit";
let interest3 = "Data Structure";
// Limitation : This method is okay for a small amount of data,
// but as your app grows, it becomes cumbersome and inefficient.
// making of teh objects
let person1 = {
    name: "Aamir",
    interest: "Software Development",
    introduce() {
        return `hi, myself ${this.name} and my interset is ${this.interest}`;
    }
};
// ---or ---
let person2 = {
    name: "Harshit",
    interest: "Backend",
    introduce: function () {
        console.log(`Hi, I'm ${this.name} and I like ${this.interest}.`);
    },
};
console.log(person1.introduce());
person2.introduce();
