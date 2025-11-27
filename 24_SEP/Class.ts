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

class Student{
    regNo: string
    name: string

    // this is carry context of the current objects
        constructor(regNo:string, name: string){ // contructor done the declaration or intialize of the values
            this.regNo = regNo
            this.name = name

        }

        details():string{
            return `Student ${this.name} with registration ${this.regNo} is studying`
        }
}

// object creation

// stud1 is object of the instance of the class Student
let stud1:Student = new Student("ms01", "ABC") // new is first ask for memory, it also helps in the skleton making
console.log(stud1.name)
console.log(stud1.regNo)
console.log(stud1.details())