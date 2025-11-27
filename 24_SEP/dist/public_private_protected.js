"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    name;
    userID;
    account;
    constructor(name, userID, account) {
        this.name = name;
        this.userID = userID;
        this.account = account;
    }
}
let p1 = new Person("Aamir", "PST01", 123);
console.log(p1.name);
// This is both get error due to the are the protected and private
// console.log(p1.userID)
// console.log(p1.account)
// inheritance
class Employee extends Person {
    abc() {
        return `${this.userID}`;
    }
}
let e1 = new Employee("Belal", "PST02", 456);
console.log(e1.name);
// directly na hi protected and private ko access kr sakte ho 
// ❌❌
// console.log(e1.userID)
// console.log(e1.account)
//                          ❌❌
// protected is access by making a function but not the private
// ✅ ✅ 
console.log(e1.abc());
//                      ✅ ✅ 
// ❌❌
// console.log(e1.gfg())
//                      ❌❌
