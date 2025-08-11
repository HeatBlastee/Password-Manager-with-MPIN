import { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/userModel";
import jwt from "jsonwebtoken";

interface AuthRequest extends Request{
    user?: { id: string };
}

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
        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET as string, { expiresIn: "1d" });

        res.status(201).json({ message: "User registered successfully", user: newUser,token });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });

    }

}

export const setMpin = async (req: AuthRequest, res: Response) => {
    try {
        const { mpin } = req.body;
        const userId = req.user?.id;

        if (!mpin) {
            return res.status(400).json({ message: "MPIN is required" });
        }
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        

        const user = await User.findByIdAndUpdate(
            userId,
            { mpin: mpin },
            { new: true }
        );

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({ message: "MPIN set successfully" });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
}