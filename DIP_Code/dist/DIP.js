"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MySQLDatabase {
    save(data) {
        console.log("Saving to MySQL:", data);
    }
}
class MongoDB {
    save(data) {
        console.log("Saving to MongoDB:", data);
    }
}
class UserService {
    db;
    constructor(db) {
        this.db = db;
    }
    registerUser(user_data) {
        this.db.save(user_data);
    }
}
// Example usage
const sql = new MySQLDatabase();
const mysqlService = new UserService(sql);
mysqlService.registerUser("John Doe");
const mongodb = new MongoDB();
const mongoService = new UserService(mongodb);
mongoService.registerUser("Jane Smith");
