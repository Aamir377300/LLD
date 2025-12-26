// Decorator Pattern allows you to add extra features or behavior to an object without changing its original code.

// https://drive.google.com/file/d/1mQMoQgCN9L1hPaVbCxapf1jpr_neQuOz/view?usp=sharing

// https://cdn-wl-assets.classplus.co/production/single/tlotqm/096e3b24-bec2-4b45-89e5-9d15e3c13b41.pdf


// A pizza is your base object.
// Toppings like cheese, olives, or jalapeno are decorators.
// You can combine toppings dynamically and get the updated cost and description.

// Base Component: Margherita or Farmhouse Pizza (base cost and description).
// Customizations: Ingredients like Cheese, Olives, or Jalapeno.

// base 
interface Pizza{
    getDescription(): string
    getCost(): number
}

// Concrete Base
class Margherita implements Pizza{
    getDescription(): string {
        return "Margherita"
    }

    getCost(): number {
        return 200
    }
} 

// Concrete Base
class Farmhouse implements Pizza{
    getDescription(): string {
        return "Farmhouse"
    }

    getCost(): number {
        return 100
    }
}


// we have to make the abstract class for the topping due to we alredy make the interface class so

// Abstract Decorator
abstract class ToppingDecorator implements Pizza{
    pizza_p : Pizza
    constructor(pizza_p : Pizza){
        this.pizza_p = pizza_p
    }

    abstract getDescription(): string
    abstract getCost(): number
}

// Customizations: Ingredients likqe Cheese, Olives, or Jalapeno.
// Concrete Decorators
class Cheese extends ToppingDecorator{
    getDescription(): string {
        return this.pizza_p.getDescription() + " + Cheese"
    }

    getCost(): number {
        return this.pizza_p.getCost() + 50
    }
}

// Concrete Decorators
class Olives extends ToppingDecorator {
    getDescription(): string {
      return this.pizza_p.getDescription() + " + Olives";
    }
    getCost(): number {
      return this.pizza_p.getCost() + 30;
    }
  }
  
// Concrete Decorators
class Jalapeno extends ToppingDecorator {
    getDescription(): string {
      return this.pizza_p.getDescription() + " + Jalapeno";
    }
    getCost(): number {
      return this.pizza_p.getCost() + 25;
    }
  }

const basePizza_Margherita = new Margherita()
const pizza1 = new Cheese(basePizza_Margherita)

console.log(pizza1.getDescription()) // Margherita + cheese
console.log(pizza1.getCost())   

const basePizza_Farmhouse = new Farmhouse();
const pizza2 = new Jalapeno(new Cheese(basePizza_Farmhouse))

console.log(pizza2.getDescription()) // Margherita + cheese
console.log(pizza2.getCost()) 

// const pizza1 = new Cheese(new Margherita())
// console.log(pizza1.getDescription())
// console.log(pizza1.getCost())


// const pizza2 = new Olives(new Cheese(new Jalapeno(new Margherita)))
// console.log(pizza2.getDescription())
// console.log(pizza2.getCost())