"use strict";
// https://cdn-wl-assets.classplus.co/production/single/tlotqm/73466c0d-3edc-4f44-900e-352326fbcee9.pdf
Object.defineProperty(exports, "__esModule", { value: true });
// --------------------------------------
// Step 2 — Apple Products (Concrete Products)
// --------------------------------------
// Each product class implements the Product interface
class AppleLaptop {
    name;
    price;
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    getDescription() {
        return `Apple Laptop: ${this.name}, Price: $${this.price}`;
    }
}
class AppleMobile {
    name;
    price;
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    getDescription() {
        return `Apple Mobile: ${this.name}, Price: $${this.price}`;
    }
}
// --------------------------------------
// Step 3 — Samsung Products (Concrete Products)
// --------------------------------------
class SamsungLaptop {
    name;
    price;
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    getDescription() {
        return `Samsung Laptop: ${this.name}, Price: $${this.price}`;
    }
}
class SamsungMobile {
    name;
    price;
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    getDescription() {
        return `Samsung Mobile: ${this.name}, Price: $${this.price}`;
    }
}
// --------------------------------------
// Step 5 — Concrete Factories (Apple & Samsung)
// --------------------------------------
// These factories know how to create brand-specific products
class AppleFactory {
    createLaptop() {
        // Returns an Apple Laptop
        return new AppleLaptop("MacBook Pro", 2500);
    }
    createMobile() {
        // Returns an Apple Mobile
        return new AppleMobile("iPhone 15", 1200);
    }
}
class SamsungFactory {
    createLaptop() {
        // Returns a Samsung Laptop
        return new SamsungLaptop("Galaxy Book", 1800);
    }
    createMobile() {
        // Returns a Samsung Mobile
        return new SamsungMobile("Galaxy S23", 1000);
    }
}
// --------------------------------------
// Step 6 — Factory Provider
// --------------------------------------
// Acts as a factory of factories (chooses which brand factory to return)
class FactoryProvider {
    static getFactory(brand) {
        if (brand === "Apple")
            return new AppleFactory();
        if (brand === "Samsung")
            return new SamsungFactory();
        throw new Error("Invalid brand type");
    }
}
// --------------------------------------
// Step 7 — Client Code (Usage)
// --------------------------------------
// The client interacts only with the abstract factory and product interfaces
// — it never directly creates concrete classes.
const appleFactory = FactoryProvider.getFactory("Apple");
console.log(appleFactory.createLaptop().getDescription());
console.log(appleFactory.createMobile().getDescription());
const samsungFactory = FactoryProvider.getFactory("Samsung");
console.log(samsungFactory.createLaptop().getDescription());
console.log(samsungFactory.createMobile().getDescription());
// Create Apple products using AppleFactory directly
// const appleFactory = new AppleFactory();
// console.log(appleFactory.createLaptop().getDescription());
// console.log(appleFactory.createMobile().getDescription());
// // Create Samsung products using SamsungFactory directly
// const samsungFactory = new SamsungFactory();
// console.log(samsungFactory.createLaptop().getDescription());
// console.log(samsungFactory.createMobile().getDescription());
// --------------------------------------
// 🧾 OUTPUT:
// --------------------------------------
// Apple Laptop: MacBook Pro, Price: $2500
// Apple Mobile: iPhone 15, Price: $1200
// Samsung Laptop: Galaxy Book, Price: $1800
// Samsung Mobile: Galaxy S23, Price: $1000
