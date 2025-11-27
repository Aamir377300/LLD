"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// --------------------------------------
// Step 2: Concrete Product Classes
// --------------------------------------
class Laptop {
    name;
    price;
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    getDescription() {
        return `Laptop: ${this.name}, Price: $${this.price}`;
    }
}
class Mobile {
    name;
    price;
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    getDescription() {
        return `Mobile: ${this.name}, Price: $${this.price}`;
    }
}
// --------------------------------------
// Step 3: Factory Class
// --------------------------------------
class ProductFactory {
    // Factory method to create products dynamically
    static createProduct(type, name, price) {
        if (type === "Laptop") {
            return new Laptop(name, price);
        }
        else if (type === "Mobile") {
            return new Mobile(name, price);
        }
        else {
            throw new Error("Invalid product type");
        }
    }
}
// --------------------------------------
// Step 4: Using the Factory
// --------------------------------------
const myLaptop = ProductFactory.createProduct("Laptop", "MacBook Pro", 2500);
const myMobile = ProductFactory.createProduct("Mobile", "iPhone 15", 1200);
console.log(myLaptop.getDescription()); // Laptop: MacBook Pro, Price: $2500
console.log(myMobile.getDescription()); // Mobile: iPhone 15, Price: $1200
