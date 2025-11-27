// https://cdn-wl-assets.classplus.co/production/single/tlotqm/73466c0d-3edc-4f44-900e-352326fbcee9.pdf

// we have the multiple brands(Apple, Samsung) and also its different products categories(Laptop, Mobile) then its specific products dynamically(Apple Laptop, Samsung Mobile)

// --------------------------------------
// Step 1 — Product Interface (Abstract Product)
// --------------------------------------
// Common interface that all products (Laptop, Mobile, etc.) will follow
interface Product {
    name: string;
    price: number;
    getDescription(): string;
}

// --------------------------------------
// Step 2 — Apple Products (Concrete Products)
// --------------------------------------
// Each product class implements the Product interface

class AppleLaptop implements Product {
    constructor(public name: string, public price: number) {}
    getDescription(): string {
        return `Apple Laptop: ${this.name}, Price: $${this.price}`;
    }
}

class AppleMobile implements Product {
    constructor(public name: string, public price: number) {}
    getDescription(): string {
        return `Apple Mobile: ${this.name}, Price: $${this.price}`;
    }
}

// --------------------------------------
// Step 3 — Samsung Products (Concrete Products)
// --------------------------------------

class SamsungLaptop implements Product {
    constructor(public name: string, public price: number) {}
    getDescription(): string {
        return `Samsung Laptop: ${this.name}, Price: $${this.price}`;
    }
}

class SamsungMobile implements Product {
    constructor(public name: string, public price: number) {}
    getDescription(): string {
        return `Samsung Mobile: ${this.name}, Price: $${this.price}`;
    }
}

// --------------------------------------
// Step 4 — Abstract Factory Interface
// --------------------------------------
// Defines the methods that all concrete factories must implement

interface ProductFactory {
    createLaptop(): Product;
    createMobile(): Product;
}

// --------------------------------------
// Step 5 — Concrete Factories (Apple & Samsung)
// --------------------------------------
// These factories know how to create brand-specific products

class AppleFactory implements ProductFactory {
    createLaptop(): Product {
        // Returns an Apple Laptop
        return new AppleLaptop("MacBook Pro", 2500);
    }

    createMobile(): Product {
        // Returns an Apple Mobile
        return new AppleMobile("iPhone 15", 1200);
    }
}

class SamsungFactory implements ProductFactory {
    createLaptop(): Product {
        // Returns a Samsung Laptop
        return new SamsungLaptop("Galaxy Book", 1800);
    }

    createMobile(): Product {
        // Returns a Samsung Mobile
        return new SamsungMobile("Galaxy S23", 1000);
    }
}

// --------------------------------------
// Step 6 — Factory Provider
// --------------------------------------
// Acts as a factory of factories (chooses which brand factory to return)

class FactoryProvider {
    static getFactory(brand: string): ProductFactory {
        if (brand === "Apple") return new AppleFactory();
        if (brand === "Samsung") return new SamsungFactory();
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