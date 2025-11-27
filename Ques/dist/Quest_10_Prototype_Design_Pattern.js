"use strict";
// --------------------------
Object.defineProperty(exports, "__esModule", { value: true });
// Step 2: Soldier implements clone()
class Soldier {
    name;
    weapon;
    constructor(name, weapon) {
        this.name = name;
        this.weapon = weapon;
    }
    // Clones object without calling constructor again
    clone() {
        return Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    }
    display() {
        console.log(`Soldier: ${this.name}, Weapon: ${this.weapon}`);
    }
}
// Step 3: Usage
const baseSoldier = new Soldier("John", "Rifle"); // Only one creation
const soldier1 = baseSoldier.clone(); // No constructor call
soldier1.name = "Alex";
const soldier2 = baseSoldier.clone(); // Fast clone
soldier2.name = "Robert";
baseSoldier.display(); // Soldier: John, Weapon: Rifle
soldier1.display(); // Soldier: Alex, Weapon: Rifle
soldier2.display(); // Soldier: Robert, Weapon: Rifle
