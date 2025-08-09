import express from "express";
import { router } from "./routes/auth.js";
import { userRouter } from "./routes/userRoute.js";
import mongoose from "mongoose";
import { User } from "./models/User.js";
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", router);
app.use("/api", userRouter);

mongoose
  .connect(process.env.MONGO_URI)
  .then(async() => {
    console.log("MongoDB connected");

    const adminExists = await User.findOne({ role: "admin" });
    if (!adminExists) {
      const hashed = bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
      await User.create({
        name: "Admin",
        email: process.env.ADMIN_EMAIL,
        password: hashed,
        role: "admin",
      });
      console.log("Default admin created");
    }
  })
  .catch((err) => console.error(err));

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
