// abstraction means hiding the unneccsary details 

abstract class Car{
    abstract accelerate(): void
    abstract speed(): void

    start(): void{ // we do not abstract the start due to in each car there is the same start engine process
        console.log("Car engine is started")
    }
}

class Tesla extends Car {
    accelerate(): void {
        console.log("Tesla speeds up using electric power!");
    }

    speed(): void {
        console.log("Tesla has max speed of 250 kmph");
    }
}

// BMW class
class BMW extends Car {
    accelerate(): void {
        console.log("BMW speeds up using petrol engine!");
    }

    speed(): void {
        console.log("BMW has the max speed of the 300kmph");
    }
}

const tesla: Car = new Tesla()
tesla.accelerate()
tesla.speed()

const bmw: Car = new BMW
bmw.accelerate()
bmw.speed()