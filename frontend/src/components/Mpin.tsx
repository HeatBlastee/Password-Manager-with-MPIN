import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Mpin = () => {
  const [pin, setPin] = useState("");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPin(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:8000/mpin/set-mpin",
        { mpin: pin },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(res.data);
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Set Your MPIN
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            name="mpin"
            value={pin}
            onChange={handleChange}
            placeholder="Enter MPIN"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
          >
            Set MPIN
          </button>
        </form>
      </div>
    </div>
  );
};

export default Mpin;
