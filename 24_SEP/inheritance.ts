class Shape{
    name: string

        constructor(name: string){
            this.name = name
        }
}

class Circle extends Shape{
    radius: number

        // 👉
        constructor(name: string, radius: number){
            super(name)
            this.radius = radius
        }
        // 👈

        area():string{
            return `Shape ${this.name} with ${this.radius} has the area ${this.radius * this.radius *3.14}`
        }
}

class Square extends Shape{
    length: number

        constructor(name: string, length: number){
            super(name)
            this.length = length
        }

        area():string{
            return `The ${this.name} with the ${this.length} has the area of the ${this.length * this.length}`
        }
}

let circle1:Circle = new Circle("myCircle", 3) 
console.log(circle1.name)
console.log(circle1.area())

let square1:Square = new Square("r", 4)
console.log(square1.area()) 
