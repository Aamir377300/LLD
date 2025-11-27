// Method-1 : Without classes : just using variables
let name1:string = "Harshit";
let interest1:string = "Backend";

let name2:string = "Dinkar";
let interest2:string = "Data Analysis";

let name3:string = "Rohit";
let interest3:string = "Data Structure";

// Limitation : This method is okay for a small amount of data,
// but as your app grows, it becomes cumbersome and inefficient.

// making of teh objects
let person1:{name : string, interest: string, introduce: ()=> string} = {
    name: "Aamir",
    interest: "Software Development",
    introduce() {
        return `hi, myself ${this.name} and my interset is ${this.interest}`
    }
}

// ---or ---
let person2 = {
    name: "Harshit",
    interest: "Backend",
    introduce: function () {
    console.log(`Hi, I'm ${this.name} and I like ${this.interest}.`);
    },
    };

console.log(person1.introduce())

person2.introduce()