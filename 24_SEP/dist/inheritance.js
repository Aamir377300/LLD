"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    name;
    constructor(name) {
        this.name = name;
    }
}
class Circle extends Shape {
    radius;
    // 👉
    constructor(name, radius) {
        super(name);
        this.radius = radius;
    }
    // 👈
    area() {
        return `Shape ${this.name} with ${this.radius} has the area ${this.radius * this.radius * 3.14}`;
    }
}
class Square extends Shape {
    length;
    constructor(name, length) {
        super(name);
        this.length = length;
    }
    area() {
        return `The ${this.name} with the ${this.length} has the area of the ${this.length * this.length}`;
    }
}
let circle1 = new Circle("myCircle", 3);
console.log(circle1.name);
console.log(circle1.area());
let square1 = new Square("r", 4);
console.log(square1.area());
