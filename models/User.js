import mongoose from "mongoose";

const useeSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ["volunteer", "intern", "admin"],
        default: "volunteer"
    },
    password: {
        type: String,
        required: true
    }
});

const User = mongoose.model("User", useeSchema);

export {User};