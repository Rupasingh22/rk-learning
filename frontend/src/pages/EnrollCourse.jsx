import React, { useState } from "react";

const EnrollCourse = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    course: "",
    mode: "",
    qualification: "",
    city: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
<section className="py-16 bg-white min-h-screen">
  <div className="max-w-4xl mx-auto px-4 sm:px-6">

    <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline">
      Course Enrollment
    </h2>

    <div className="bg-blue-50 border border-blue-200 rounded-2xl shadow-lg overflow-hidden">

      {/* Top Banner */}
      <div className="bg-blue-900 text-white p-6 sm:p-8">
        <h3 className="text-2xl sm:text-3xl font-bold mb-2">
          Join Our Learning Program
        </h3>
        <p className="text-blue-100">
          Complete the enrollment form and start your journey today.
        </p>
      </div>

      {/* Form */}
      <form className="p-5 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 border-yellow-400 border-2">

        <div>
          <label className="block text-blue-900 font-semibold mb-2">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Enter Full Name"
            className="w-full p-3 rounded-md border border-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-blue-900"
          />
        </div>

        <div>
          <label className="block text-blue-900 font-semibold mb-2">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter Email"
            className="w-full p-3 rounded-md border border-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-blue-900"
          />
        </div>

        <div>
          <label className="block text-blue-900 font-semibold mb-2">
            Mobile Number
          </label>
          <input
            type="tel"
            placeholder="Enter Mobile Number"
            className="w-full p-3 rounded-md border border-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-blue-900"
          />
        </div>

        <div>
          <label className="block text-blue-900 font-semibold mb-2">
            Select Course
          </label>
          <select className="w-full p-3 rounded-md border border-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-blue-900">
            <option>Select Course</option>
            <option>React Development</option>
            <option>Full Stack Development</option>
            <option>Java Development</option>
            <option>Python Development</option>
            <option>Data Science</option>
          </select>
        </div>

        <div>
          <label className="block text-blue-900 font-semibold mb-2">
            Learning Mode
          </label>
          <select className="w-full p-3 rounded-md border border-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-blue-900">
            <option>Select Mode</option>
            <option>Online</option>
            <option>Offline</option>
            <option>Hybrid</option>
          </select>
        </div>

        <div>
          <label className="block text-blue-900 font-semibold mb-2">
            Qualification
          </label>
          <select className="w-full p-3 rounded-md border border-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-blue-900">
            <option>Select Qualification</option>
            <option>10th Pass</option>
            <option>12th Pass</option>
            <option>Diploma</option>
            <option>Graduate</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-blue-900 font-semibold mb-2">
            Address
          </label>
          <input
            type="text"
            placeholder="Enter Address"
            className="w-full p-3 rounded-md border border-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-blue-900"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-blue-900 font-semibold mb-2">
            Why do you want to join?
          </label>
          <textarea
            rows="5"
            placeholder="Write your message..."
            className="w-full p-3 rounded-md border border-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-blue-900"
          ></textarea>
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-yellow-400 text-white font-semibold py-3 rounded-md transition"
          >
            Enroll Now
          </button>
        </div>

      </form>
    </div>
  </div>
</section>
  );
};

export default EnrollCourse;