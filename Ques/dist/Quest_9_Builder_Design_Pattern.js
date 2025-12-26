"use strict";
// The Builder Design Pattern is needed when creating objects with many parameters(there are some parameter which is sometime use or sometime not) becomes messy and confusing using normal constructors that become the unreable and they are hard to maintain. Without it, we end up with long, hard-to-read constructors or many overloaded versions. The Builder Pattern fixes this by allowing us to construct objects step-by-step using clear methods, making the code readable, flexible, and less error-prone. It cleanly separates object creation from the object’s logic and avoids the problem of telescoping constructors.
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    name;
    age;
    address;
    phone;
    email;
    isAdmin = false;
}
class UserBuilder {
    user;
    constructor() {
        this.user = new User();
    }
    setName(name) {
        this.user.name = name;
        return this;
    }
    setAge(age) {
        this.user.age = age;
        return this;
    }
    setAddress(address) {
        this.user.address = address;
        return this;
    }
    setPhone(phone) {
        this.user.phone = phone;
        return this;
    }
    setEmail(email) {
        this.user.email = email;
        return this;
    }
    setAdmin(isAdmin) {
        this.user.isAdmin = isAdmin;
        return this;
    }
    build() {
        return this.user;
    }
}
// ✅ Usage
const user = new UserBuilder()
    .setName("Aamir")
    .setAge(20)
    .setEmail("aamir@gmail.com")
    .setAdmin(true)
    .build();
console.log(user);
