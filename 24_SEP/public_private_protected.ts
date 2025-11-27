class Person {

    name: string
    protected userID: string
    private account: number

    constructor(name: string, userID: string, account:number) {
        this.name = name
        this.userID = userID
        this.account = account
    }
}

let p1 = new Person("Aamir", "PST01", 123)
console.log(p1.name)

// This is both get error due to the are the protected and private

// console.log(p1.userID)
// console.log(p1.account)


// inheritance

class Employee extends Person{

    abc():string{
        return`${this.userID}`
    }

// ❌❌
    // gfg():number{
    //     return `${this.account}`
    // }
//                                  ❌❌

}

let e1 = new Employee("Belal", "PST02", 456)
console.log(e1.name)

// directly na hi protected and private ko access kr sakte ho 
// ❌❌
// console.log(e1.userID)
// console.log(e1.account)
//                          ❌❌


// protected is access by making a function but not the private
// ✅ ✅ 
console.log(e1.abc())
//                      ✅ ✅ 

// ❌❌
// console.log(e1.gfg())
//                      ❌❌