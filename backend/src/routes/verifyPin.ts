import { Request, Response, Router } from "express";
import User from "../models/userModel";
import { auth } from "../middleware/authMiddleware";
import { setMpin } from "../controller/registerFunctions";
interface AuthRequest extends Request {
    user?: { id: string };
}
const router = Router();

router.post('/set-mpin', auth, setMpin);

router.post('/verify', auth, async (req: AuthRequest, res: Response) => {
    const { mpin } = req.body;
    if (!mpin) {
        return res.status(400).json({ message: "Mpin is required" });
    }
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const user = await User.findOne({ _id: userId });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (user.mpin !== mpin) {
            return res.status(401).json({ message: "Invalid MPIN" });
        }

        res.json({ valid: true, message: "MPIN verified successfully" });
    } catch (error) {
        console.error("MPIN verification error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

export default router;