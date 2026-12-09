import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }
      );

      alert(response.data.message);

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      navigate("/login");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Registration Failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-900 relative px-4 py-8">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 opacity-90"></div>

      <div className="relative bg-blue-800/80 backdrop-blur-md p-6 sm:p-10 rounded-xl shadow-2xl w-[90%] max-w-md text-center">
        <h2 className="text-3xl font-bold text-yellow-300 mb-6">
          Sign Up
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Username"
            value={formData.name}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-2 rounded bg-transparent border border-gray-300 text-white placeholder-gray-300 focus:outline-none focus:border-yellow-400"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-2 rounded bg-transparent border border-gray-300 text-white placeholder-gray-300 focus:outline-none focus:border-yellow-400"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-2 rounded bg-transparent border border-gray-300 text-white placeholder-gray-300 focus:outline-none focus:border-yellow-400"
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Retype Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full mb-6 px-4 py-2 rounded bg-transparent border border-gray-300 text-white placeholder-gray-300 focus:outline-none focus:border-yellow-400"
            required
          />

          <button
            type="submit"
            className="w-full bg-yellow-400 text-blue-900 font-semibold py-2 rounded hover:bg-yellow-500 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-gray-300 mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-yellow-300 hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}