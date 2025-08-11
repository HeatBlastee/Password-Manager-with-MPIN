import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes"
import verifyMpin from "./routes/verifyPin";
import passwordRoutes from "./routes/passwordRoutes";
import   { dbConnect }  from "./utils/db";
dotenv.config({});

const PORT = process.env.PORT || 8000;
const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/mpin', verifyMpin);
app.use('/manager', passwordRoutes);


app.listen(PORT, async () => {
    await dbConnect();
    console.log(`Server is running on PORT ${PORT}`);
});
