import { Router } from "express";
import { adminOnly } from "../middleware/adminMiddleware.js";
import { User } from "../models/User.js";


const userRouter = Router();

userRouter.get("/users", adminOnly, async (req, res) => {
    try{
        const users = await User.find();
        res.json(users);
    }catch(error){
        res.status(500).json(error.message);
    }
})

export {userRouter};