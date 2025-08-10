import {Router} from "express";
import { loginFunction } from "../controller/loginFunctions";
import { registerFunction } from "../controller/registerFunctions";
import { auth } from "../middleware/authMiddleware";

const router = Router();


router.post('/login', loginFunction);
router.post('/register', registerFunction);

export default router;
