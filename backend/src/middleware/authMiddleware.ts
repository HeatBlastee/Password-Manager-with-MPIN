import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";

interface AuthRequest extends Request {
    user?: any; 
}
export const auth = (req:AuthRequest, res:Response,next:NextFunction) => {
    const token = req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
        return res.status(401).json({ message: "No token, authorization denied" });

    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
        req.user = decoded;

        next();
    } catch (error) {
        return res.status(401).json({ message: "Token is not valid" });

    }
}