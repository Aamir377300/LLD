"use strict";
// Decorator Pattern allows you to add extra features or behavior to an object without changing its original code.
Object.defineProperty(exports, "__esModule", { value: true });
// Concrete Base
class Margherita {
    getDescription() {
        return "Margherita";
    }
    getCost() {
        return 200;
    }
}
// Concrete Base
class Farmhouse {
    getDescription() {
        return "Farmhouse";
    }
    getCost() {
        return 100;
    }
}
// we have to make the abstract class for the topping due to we alredy make the interface class so
// Abstract Decorator
class ToppingDecorator {
    pizza_p;
    constructor(pizza_p) {
        this.pizza_p = pizza_p;
    }
}
// Customizations: Ingredients likqe Cheese, Olives, or Jalapeno.
// Concrete Decorators
class Cheese extends ToppingDecorator {
    getDescription() {
        return this.pizza_p.getDescription() + " + Cheese";
    }
    getCost() {
        return this.pizza_p.getCost() + 50;
    }
}
// Concrete Decorators
class Olives extends ToppingDecorator {
    getDescription() {
        return this.pizza_p.getDescription() + " + Olives";
    }
    getCost() {
        return this.pizza_p.getCost() + 30;
    }
}
// Concrete Decorators
class Jalapeno extends ToppingDecorator {
    getDescription() {
        return this.pizza_p.getDescription() + " + Jalapeno";
    }
    getCost() {
        return this.pizza_p.getCost() + 25;
    }
}
const basePizza_Margherita = new Margherita();
const pizza1 = new Cheese(basePizza_Margherita);
console.log(pizza1.getDescription()); // Margherita + cheese
console.log(pizza1.getCost());
const basePizza_Farmhouse = new Farmhouse();
const pizza2 = new Jalapeno(new Cheese(basePizza_Farmhouse));
console.log(pizza2.getDescription()); // Margherita + cheese
console.log(pizza2.getCost());
// const pizza1 = new Cheese(new Margherita())
// console.log(pizza1.getDescription())
// console.log(pizza1.getCost())
// const pizza2 = new Olives(new Cheese(new Jalapeno(new Margherita)))
// console.log(pizza2.getDescription())
// console.log(pizza2.getCost())
