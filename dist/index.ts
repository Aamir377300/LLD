console.log("Typescript Session")

let value2: number = 20
let value: string = "abc"
let value3: boolean = true
let value4: number[] = [1,2,3]


function mult(a:number, b: number, c:number):void{
    // return a*b
    console.log(a*b*c)
}

mult(1,2,3)
// console.log(mult(1,2,3))
// console.log(mult(1,"two"))


let userId: number | string = "msu01"

console.log(userId)


// ----------------

// for multiple sum

function sum(...nums: number[]){
    return nums.reduce((a,b)=> a+b, 0)

}

console.log(sum(1,2,3,4,5,6))

