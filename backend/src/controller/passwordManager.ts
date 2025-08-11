import { Request, Response } from "express";
import Password from "../models/passwordModel";
import User from "../models/userModel";

interface AuthRequest extends Request {
    user?: { id: string };
}

export const getAllPassword = async (req: AuthRequest, res: Response) => {
    try {
        const passwords = await Password.find({ userId: req.user?.id }).select("-password");
        const masked = passwords.map(p => ({
            ...p.toObject(), password: "******"
        }));
        res.json(masked);
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};

export const viewPassword = async (req: AuthRequest, res: Response) => {
    const passwordId = req.params.id;
    try {
        const user = await User.findById(req.user?.id);
        const password = await Password.findOne({ _id: passwordId, userId: req.user?.id });
        if (!password) {
            return res.status(400).json({ message: "Password not found" });
        }
        res.json({website:password.website,username:password.username, password: password.password });
    } catch (error) {
        console.error("Error viewing password:", error);
        res.status(500).json({ message: "Server error" });
    }
}


export const createPassword = async (req: AuthRequest, res: Response) => {
    try {
        const { website, username, password } = req.body;
        if (!website || !username || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newPassword = await Password.create({
            userId: req.user?.id,
            website,
            username,
            password
        });

        res.status(201).json(newPassword);
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};

export const updatePassword = async (req: AuthRequest, res: Response) => {
    
    try {
        const user = await User.findById(req.user?.id);
        
        const { id } = req.params;
        const updated = await Password.findOneAndUpdate(
            { _id: id, userId: req.user?.id },
            req.body,
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Password not found" });
        }

        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};

export const deletePassword = async (req: AuthRequest, res: Response) => {

    try {
        const user = await User.findById(req.user?.id);
        

        const { id } = req.params;
        const deleted = await Password.findOneAndDelete({
            _id: id,
            userId: req.user?.id
        });

        if (!deleted) {
            return res.status(404).json({ message: "Password not found" });
        }

        res.json({ message: "Password deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};
