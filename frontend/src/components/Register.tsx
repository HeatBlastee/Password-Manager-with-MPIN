import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface IFormData {
  username: string;
  email: string;
  password: string;
}

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<IFormData>({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.email || !formData.password || !formData.username) {
      return setError("Please Enter all the details");
    }
    setError("");
    try {
      const res = await axios.post("http://localhost:8000/auth/register", formData);
      localStorage.setItem("token", res.data.token); 
      navigate("/set-mpin");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-4 ">
      <h1 className="text-xl font-bold mb-4">Register</h1>
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-sm">
        <input
          type="text"
          name="username"
          value={formData.username}
          placeholder="Username"
          onChange={handleChange}
          className="border p-2"
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          placeholder="Email"
          onChange={handleChange}
          className="border p-2"
        />
        <input
          type="password"
          name="password"
          value={formData.password}
          placeholder="Password"
          onChange={handleChange}
          className="border p-2"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white p-2"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
