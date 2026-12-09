import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-900 px-4 py-8">
      <div className="bg-white p-6 sm:p-8 rounded-xl shadow-xl w-[90%] max-w-[400px] text-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="profile"
          className="w-24 h-24 mx-auto mb-4"
        />

        <h1 className="text-2xl font-bold text-gray-800 break-words">
          {user?.name}
        </h1>

        <p className="text-gray-600 mt-2 break-words">
          {user?.email}
        </p>

        <button
          onClick={handleLogout}
          className="mt-6 bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}