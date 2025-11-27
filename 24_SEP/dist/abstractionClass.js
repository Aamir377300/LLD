"use strict";
// abstraction means hiding the unneccsary details 
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    start() {
        console.log("Car engine is started");
    }
}
class Tesla extends Car {
    accelerate() {
        console.log("Tesla speeds up using electric power!");
    }
    speed() {
        console.log("Tesla has max speed of 250 kmph");
    }
}
// BMW class
class BMW extends Car {
    accelerate() {
        console.log("BMW speeds up using petrol engine!");
    }
    speed() {
        console.log("BMW has the max speed of the 300kmph");
    }
}
const tesla = new Tesla();
tesla.accelerate();
tesla.speed();
const bmw = new BMW;
bmw.accelerate();
bmw.speed();
