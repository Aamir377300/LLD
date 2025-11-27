"use strict";
// https://cdn-wl-assets.classplus.co/production/single/tlotqm/6339e667-e8c8-4ec6-8379-7d2b7aad8d2a.pdf
Object.defineProperty(exports, "__esModule", { value: true });
// Singleton Design Pattern is a creational pattern that ensures a class has only one instance and provides a global point of access to that instance.
class Singleton {
    // Holds the single instance of the class
    static instance;
    // Private constructor prevents direct instantiation using `new`
    constructor() {
        console.log(`New instance Created!`);
    }
    // Static method to get the single instance
    static getInstance() {
        // If no instance exists, create one
        if (!Singleton.instance) {
            Singleton.instance = new Singleton();
        }
        // Return the existing instance
        return Singleton.instance;
    }
    // Example method to show functionality
    showMessage() {
        console.log(`Hello from Singleton!`);
    }
}
// Trying to get instances
const s1 = Singleton.getInstance(); // Creates new instance
const s2 = Singleton.getInstance(); // Returns the same instance as s1
// Check if both variables point to the same instance
console.log(s1 == s2); // true
// Calling method on the instance
s1.showMessage(); // Hello from Singleton!
s2.showMessage(); // Hello from Singleton!
