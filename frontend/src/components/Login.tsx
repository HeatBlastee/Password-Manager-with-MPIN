import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface IFormData {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<IFormData>({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");



  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError("Please fill in all the fields");
      return;
    }
    setError("");
    try {
      const res = await axios.post("http://localhost:8000/auth/login", formData);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch {
      setError("Invalid email or password");
    }
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Login</h1>
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-sm">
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
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
