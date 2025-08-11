import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface PasswordEntry {
  _id: string;
  website: string;
  username: string;
  password: string;
}

const ShowPasswords = () => {
  const [passwords, setPasswords] = useState<PasswordEntry[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [mpin, setMpin] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [actionType, setActionType] = useState<"delete" | "update" | "view" | null>(null);
  const [viewData, setViewData] = useState<PasswordEntry | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const getPasswords = async () => {
    try {
      const res = await axios.get<PasswordEntry[]>("http://localhost:8000/manager/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setPasswords(res.data);
    } catch (error) {
      console.log("Can't get passwords", error);
    }
  };

  const verifyMpin = async (mpin: string) => {
    try {
      const res = await axios.post(
        "http://localhost:8000/mpin/verify",
        { mpin },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data.valid;
    } catch (error) {
      console.log("MPIN verification failed", error);
      return false;
    }
  };

  const handleAction = async () => {
    if (!selectedId || !actionType) return;

    const isValid = await verifyMpin(mpin);
    if (!isValid) {
      alert("Invalid MPIN");
      return;
    }

    if (actionType === "delete") {
      try {
        await axios.delete(`http://localhost:8000/manager/${selectedId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setPasswords(passwords.filter((p) => p._id !== selectedId));
      } catch (error) {
        console.log("Error deleting password", error);
      }
    } else if (actionType === "update") {
      navigate(`/update/${selectedId}`);
    } else if (actionType === "view") {
      try {
        const res = await axios.get<PasswordEntry>(`http://localhost:8000/manager/${selectedId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setViewData(res.data);
      } catch (error) {
        console.log("Error fetching password", error);
      }
    }

    setShowModal(false);
    setMpin("");
  };

  useEffect(() => {
    getPasswords();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Saved Passwords</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {passwords.map((p) => (
          <div
            key={p._id}
            className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow"
          >
            <h2 className="text-lg font-semibold text-gray-700 mb-2">{p.website}</h2>
            <p className="text-gray-600">
              <span className="font-medium">Username:</span> {p.username}
            </p>
            <p className="text-gray-600 mb-3">
              <span className="font-medium">Password:</span> ••••••••
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setSelectedId(p._id);
                  setActionType("view");
                  setShowModal(true);
                }}
                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
              >
                View
              </button>
              <button
                onClick={() => {
                  setSelectedId(p._id);
                  setActionType("update");
                  setShowModal(true);
                }}
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
              >
                Update
              </button>
              <button
                onClick={() => {
                  setSelectedId(p._id);
                  setActionType("delete");
                  setShowModal(true);
                }}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MPIN Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg p-6 w-80 shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Enter MPIN</h2>
            <input
              type="password"
              value={mpin}
              onChange={(e) => setMpin(e.target.value)}
              placeholder="Enter MPIN"
              className="border p-2 w-full rounded mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleAction}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Password Modal */}
      {viewData && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Password Details</h2>
            <p className="mb-2"><span className="font-medium">Website:</span> {viewData.website}</p>
            <p className="mb-2"><span className="font-medium">Username:</span> {viewData.username}</p>
            <p className="mb-4">
              <span className="font-medium">Password:</span>{" "}
              {showPassword ? viewData.password : "••••••••"}
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="ml-3 text-blue-500 hover:underline text-sm"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => setViewData(null)}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShowPasswords;
