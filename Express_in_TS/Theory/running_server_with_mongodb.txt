// src/index.ts
import express, { Request, Response } from "express";
import mongoose from "mongoose";

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// MongoDB connection string
const MONGO_URI = "mongodb://127.0.0.1:27017/express_ts_demo";

// Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });

// Create a simple Mongoose Schema and Model
interface IUser extends mongoose.Document {
  name: string;
  email: string;
}

const userSchema = new mongoose.Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
});

const User = mongoose.model<IUser>("User", userSchema);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from Express + TypeScript + MongoDB!");
});

// Route to create a user
app.post("/users", async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;
    const user = new User({ name, email });
    await user.save();
    res.status(201).json({ message: "User created", user });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Route to get all users
app.get("/users", async (req: Request, res: Response) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});