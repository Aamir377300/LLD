"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class method_overloading {
    add(a, b) {
        return a + b;
    }
}
const m = new method_overloading;
console.log(m.add(10, 8));
console.log(m.add("Aamir", " Belal"));
