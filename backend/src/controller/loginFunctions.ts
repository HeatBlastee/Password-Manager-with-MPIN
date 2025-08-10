import { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/userModel";
import jwt from "jsonwebtoken";

export const loginFunction = async (req:Request,res:Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Please enter all details" });
    }

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({message: "Invaild email or password"})
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            res.status(400).json({ message: "Invalid email or Password" });

        }

        const token = jwt.sign({ id: user._id },process.env.JWT_SECRET || "jwtsecret", { expiresIn: "1h" });
        res.status(200).json({ message: "Login successful", token });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error" });

    }

}