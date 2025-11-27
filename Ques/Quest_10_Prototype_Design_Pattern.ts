// --------------------------

// Without Prototype Pattern

// --------------------------

// class Soldier {
//     name: string;
//     weapon: string;
  
//     constructor(name: string, weapon: string) {
//       this.name = name;
//       this.weapon = weapon;
  
//       // Imagine this is VERY expensive setup:
//       console.log(`Creating Soldier: ${name} with ${weapon}`);
//     }
  
//     display() {
//       console.log(`Soldier: ${this.name}, Weapon: ${this.weapon}`);
//     }
//   }
  
//   const soldierA = new Soldier("John", "Rifle");
//   const soldierB = new Soldier("Alex", "Rifle");   // ❌ Same expensive setup runs again
  
//   soldierA.display();
//   soldierB.display();


// --------------------------

// --------------------------

// WITH PROTOTYPE PATTERN

// Step 1: Prototype interface
interface Clonable {
    clone(): this;
  }
  
  // Step 2: Soldier implements clone()
  class Soldier implements Clonable {
    name: string;
    weapon: string;
  
    constructor(name: string, weapon: string) {
      this.name = name;
      this.weapon = weapon;
    }
  
    // Clones object without calling constructor again
    clone(): this {
      return Object.assign(
        Object.create(Object.getPrototypeOf(this)),
        this
      );
    }
  
    display() {
      console.log(`Soldier: ${this.name}, Weapon: ${this.weapon}`);
    }
  }
  
  // Step 3: Usage
  const baseSoldier = new Soldier("John", "Rifle");  // Only one creation
  
  const soldier1 = baseSoldier.clone();  // No constructor call
  soldier1.name = "Alex";
  
  const soldier2 = baseSoldier.clone();  // Fast clone
  soldier2.name = "Robert";
  
  baseSoldier.display();  // Soldier: John, Weapon: Rifle
  soldier1.display();      // Soldier: Alex, Weapon: Rifle
  soldier2.display();      // Soldier: Robert, Weapon: Rifle