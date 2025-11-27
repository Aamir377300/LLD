interface Vehicle {
    accelerate(): void;
    speed(): void;
}

class BMW implements Vehicle {
    accelerate(): void {
        console.log("BMW speeds up using petrol engine!");
    }
    speed(): void {
        console.log("BMW max speed: 300 kmph");
    }
}

const bmw = new BMW();
bmw.accelerate(); 
bmw.speed();     
