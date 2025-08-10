import { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/userModel";

export const registerFunction =async (req: Request, res: Response) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        res.status(400).json({ message: "Please enter all the details" });
    }

    try {
        const user = await User.findOne({ email: email });
        if (user) {
            res.status(400).json({ message: "User already registered" });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            username, email, password: hashedPassword,
        });

        await newUser.save();
        res.status(201).json({ message: "User registered successfully", user: newUser });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });

    }

}