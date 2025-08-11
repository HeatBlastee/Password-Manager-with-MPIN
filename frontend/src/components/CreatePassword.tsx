import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

interface PasswordEntry {
    website: string;
    username: string;
    password: string;
}

const CreatePassword = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const [formData, setFormData] = useState<PasswordEntry>({
        website: "",
        username: "",
        password: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            console.log("Token:", token);

            const res = await axios.post("http://localhost:8000/manager/", formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                }
            );
            console.log(res);
            navigate("/");
        } catch  {
            console.log("Not able to create Passowrd");
        }
        console.log("Saving password:", formData);
    };

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h1 className="text-xl font-bold mb-4">Create Password</h1>
            <form
                onSubmit={handleSubmit}
                className="bg-white p-4 rounded-lg shadow-md flex flex-col gap-3 max-w-md"
            >
                <input
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="Website"
                    className="border p-2 rounded"
                />
                <input
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Username"
                    className="border p-2 rounded"
                />
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    className="border p-2 rounded"
                />
                <button
                    type="submit"
                    className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
                >
                    Save
                </button>
            </form>
        </div>
    );
};

export default CreatePassword;
