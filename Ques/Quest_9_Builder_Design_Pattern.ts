// The Builder Design Pattern is needed when creating objects with many parameters(there are some parameter which is sometime use or sometime not) becomes messy and confusing using normal constructors that become the unreable and they are hard to maintain. Without it, we end up with long, hard-to-read constructors or many overloaded versions. The Builder Pattern fixes this by allowing us to construct objects step-by-step using clear methods, making the code readable, flexible, and less error-prone. It cleanly separates object creation from the object’s logic and avoids the problem of telescoping constructors.


class User {
    name!: string;
    age!: number;
    address?: string;
    phone?: string;
    email?: string;
    isAdmin: boolean = false;
  }
  
  class UserBuilder {
    private user: User;
  
    constructor() {
      this.user = new User();
    }
  
    setName(name: string): UserBuilder {
      this.user.name = name;
      return this;
    }
  
    setAge(age: number): UserBuilder {
      this.user.age = age;
      return this;
    }
  
    setAddress(address: string): UserBuilder {
      this.user.address = address;
      return this;
    }
  
    setPhone(phone: string): UserBuilder {
      this.user.phone = phone;
      return this;
    }
  
    setEmail(email: string): UserBuilder {
      this.user.email = email;
      return this;
    }
  
    setAdmin(isAdmin: boolean): UserBuilder {
      this.user.isAdmin = isAdmin;
      return this;
    }
  
    build(): User {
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