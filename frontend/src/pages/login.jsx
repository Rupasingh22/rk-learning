import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData,
      );

      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert(res.data.message);

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-400 relative px-4 py-8">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 opacity-90"></div>

      <div className="relative bg-blue-800/80 backdrop-blur-md p-6 sm:p-10 rounded-xl shadow-2xl w-[90%] max-w-md text-center">
        <h2 className="text-2xl font-bold text-white mb-6">LOGIN</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-2 rounded bg-transparent border border-gray-300 text-white"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full mb-6 px-4 py-2 rounded bg-transparent border border-gray-300 text-white"
          />

          <button
            type="submit"
            className="w-full bg-yellow-400 text-blue-900 font-semibold py-2 rounded"
          >
            LOGIN
          </button>
        </form>

        <p className="text-gray-300 mt-4">
          Don’t have an account?{" "}
          <Link to="/register" className="text-yellow-300 hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
