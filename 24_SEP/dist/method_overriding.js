"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class animal {
    sound() {
        console.log("animal sound");
    }
}
class dog extends animal {
    sound() {
        console.log("woof woof!");
    }
}
const d = new dog();
d.sound();
