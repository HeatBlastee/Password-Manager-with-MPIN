import { Router } from "express";
import { auth } from "../middleware/authMiddleware";
import {
    getAllPassword,
    createPassword,
    updatePassword,
    deletePassword,
    viewPassword
} from "../controller/passwordManager";

const router = Router();

router.get("/", auth, getAllPassword);
router.get("/:id", auth, viewPassword);
router.post("/", auth, createPassword);
router.put("/update/:id", auth, updatePassword);
router.delete("/:id", auth, deletePassword);

export default router;
