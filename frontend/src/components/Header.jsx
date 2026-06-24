import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const [showCourses, setShowCourses] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload();
  };

  const closeDropdown = () => {
    setShowCourses(false);
    setShowProfile(false);
  };
  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-yellow-400 text-gray-900 p-6 flex justify-between items-center shadow-lg">
      <h1 className="text-xl font-bold">RK LEARNING</h1>

      <nav className="space-x-4 relative flex items-center">
        <Link to="/" className="hover:underline font-semibold text-blue-900">
          HOME
        </Link>

        <Link
          to="/services"
          className="hover:underline font-semibold text-blue-900"
        >
          SERVICES
        </Link>

        <div className="relative inline-block">
          <button
            onClick={() => setShowCourses(!showCourses)}
            className="bg-yellow-300 px-3 py-1 rounded hover:bg-yellow-500 font-medium"
          >
            COURSES ▼
          </button>

          {showCourses && (
            <div className="absolute right-0 bg-white border border-gray-200 mt-2 rounded shadow-lg w-40 max-h-60 overflow-y-auto">
              {" "}
              <Link
                to="/courses/computer"
                onClick={closeDropdown}
                className="block px-4 py-2 hover:bg-yellow-300 text-blue-900"
              >
                Computer Courses
              </Link>
              <Link
                to="/courses/science"
                onClick={closeDropdown}
                className="block px-4 py-2 hover:bg-yellow-300 text-blue-900"
              >
                Science Courses
              </Link>
              <Link
                to="/courses/mathematics"
                onClick={closeDropdown}
                className="block px-4 py-2 hover:bg-yellow-300 text-blue-900"
              >
                Mathematics Courses
              </Link>
              <Link
                to="/courses/art"
                onClick={closeDropdown}
                className="block px-4 py-2 hover:bg-yellow-300 text-blue-900"
              >
                Art Courses
              </Link>
              <Link
                to="/courses/commerce"
                onClick={closeDropdown}
                className="block px-4 py-2 hover:bg-yellow-300 text-blue-900"
              >
                Commerce Courses
              </Link>
              <Link
                to="/courses/engineering"
                onClick={closeDropdown}
                className="block px-4 py-2 hover:bg-yellow-300 text-blue-900"
              >
                Engineering Courses
              </Link>
              <Link
                to="/courses/medical"
                onClick={closeDropdown}
                className="block px-4 py-2 hover:bg-yellow-300 text-blue-900"
              >
                Medical Courses
              </Link>
              <Link
                to="/courses/competitive"
                onClick={closeDropdown}
                className="block px-4 py-2 hover:bg-yellow-300 text-blue-900"
              >
                Competitive Courses
              </Link>
              <Link
                to="/courses/school"
                onClick={closeDropdown}
                className="block px-4 py-2 hover:bg-yellow-300 text-blue-900"
              >
                School Courses
              </Link>
              <Link
                to="/courses/skill"
                onClick={closeDropdown}
                className="block px-4 py-2 hover:bg-yellow-300 text-blue-900"
              >
                Skill Development Courses
              </Link>
            </div>
          )}
        </div>

        <Link
          to="/testimonials"
          className="hover:underline font-semibold text-blue-900"
        >
          TESTIMONIALS
        </Link>

        <Link
          to="/contact"
          className="hover:underline font-semibold text-blue-900"
        >
          CONTACT US
        </Link>

        <Link
          to="/enroll-course"
          className="hover:underline font-semibold text-blue-900"
        >
          ENROLLCOURSE
        </Link>

        {!user ? (
          <>
            <Link
              to="/login"
              className="hover:underline font-semibold text-blue-900"
            >
              LOGIN
            </Link>

            <Link
              to="/register"
              className="hover:underline font-semibold text-blue-900"
            >
              REGISTER
            </Link>
          </>
        ) : (
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="bg-blue-900 text-white px-4 py-2 rounded"
            >
              {user.name} ▼
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-2 bg-white rounded shadow-lg w-40">
                <Link
                  to="/dashboard"
                  onClick={closeDropdown}
                  className="block px-4 py-2 hover:bg-yellow-300"
                >
                  Profile
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-red-200"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
