// databse
// sql, mongb
// reguster user in a 

interface Database {
    save(data: string): void;
}

class MySQLDatabase implements Database {
    save(data: string) {
        console.log("Saving to MySQL:", data);
    }
}

class MongoDB implements Database {
    save(data: string) {
        console.log("Saving to MongoDB:", data);
    }
}

class UserService {
    constructor(private db: Database) {}

    registerUser(user_data: string) {
        this.db.save(user_data);
    }
}

// Example usage
const sql = new MySQLDatabase()
const mysqlService = new UserService(sql);
mysqlService.registerUser("John Doe");

const mongodb = new MongoDB()
const mongoService = new UserService(mongodb);
mongoService.registerUser("Jane Smith");
