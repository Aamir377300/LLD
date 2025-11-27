
// Encapsulation means hiding the some data

//  public      protected       private
//  flexible    middlepath      rigid

class Person {

    name:string
    
    // lets a person but i does not want to shows its userID

    protected userId: string // as it is protected so it is access at the inheritance kuki middlepath pr hai

        constructor(name: string, userId: string) {
            this.name = name
            this.userId = userId
        }

        // internally private ko access kar sakte hai 
        intro():string{
            return `Hi, myself ${this.name} with the userID ${this.userId}`
        }
}

const p1 = new Person("Aamir", "pst01")

console.log(p1.name)
// console.log(p1.userID) // this is error shows due to, the userId is the private

console.log(p1.intro())


class Employee extends Person{
    abc(){
        return `there is the userId ${this.userId}`
    }
}

let e1:Employee = new Employee("ABC","pst02")
console.log(e1.abc())
