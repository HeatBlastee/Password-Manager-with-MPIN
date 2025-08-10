import mongoose from "mongoose";

interface IUser {
    username: string;
    email: string;
    password: string;
    mpin: string;
}

const userSchema = new mongoose.Schema<IUser>({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {type: String},
    mpin: { type: String, required: true },
    
}, {timestamps : true}
);

const User = mongoose.model<IUser>("User", userSchema);

export default User;