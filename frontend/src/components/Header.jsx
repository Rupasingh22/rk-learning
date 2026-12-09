import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const [showCourses, setShowCourses] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const courseLinks = [
    { to: "/courses/computer", label: "Computer Courses" },
    { to: "/courses/science", label: "Science Courses" },
    { to: "/courses/mathematics", label: "Mathematics Courses" },
    { to: "/courses/art", label: "Art Courses" },
    { to: "/courses/commerce", label: "Commerce Courses" },
    { to: "/courses/engineering", label: "Engineering Courses" },
    { to: "/courses/medical", label: "Medical Courses" },
    { to: "/courses/competitive", label: "Competitive Courses" },
    { to: "/courses/school", label: "School Courses" },
    { to: "/courses/skill", label: "Skill Development Courses" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("user");
    setMobileMenuOpen(false);
    navigate("/login");
    window.location.reload();
  };

  const closeDropdown = () => {
    setShowCourses(false);
    setShowProfile(false);
    setMobileMenuOpen(false);
  };
  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-yellow-400 text-gray-900 px-4 py-4 lg:p-6 flex justify-between items-center shadow-lg">
      <h1 className="text-xl font-bold whitespace-nowrap">RK LEARNING</h1>

      <button
        type="button"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={mobileMenuOpen}
        className="lg:hidden bg-yellow-300 text-blue-900 px-3 py-2 rounded hover:bg-yellow-500 font-bold focus:outline-none"
      >
        {mobileMenuOpen ? "✕" : "☰"}
      </button>

      <nav className="hidden lg:flex lg:space-x-3 xl:space-x-4 relative items-center">
        <Link
          to="/"
          className="hover:underline font-semibold text-blue-900 whitespace-nowrap"
        >
          HOME
        </Link>

        <Link
          to="/services"
          className="hover:underline font-semibold text-blue-900 whitespace-nowrap"
        >
          SERVICES
        </Link>

        <div className="relative inline-block">
          <button
            onClick={() => setShowCourses(!showCourses)}
            className="bg-yellow-300 px-3 py-1 rounded hover:bg-yellow-500 font-medium whitespace-nowrap"
          >
            COURSES ▼
          </button>

          {showCourses && (
            <div className="absolute right-0 bg-white border border-gray-200 mt-2 rounded shadow-lg w-40 max-h-60 overflow-y-auto z-50">
              {" "}
              {courseLinks.map((course) => (
                <Link
                  key={course.to}
                  to={course.to}
                  onClick={closeDropdown}
                  className="block px-4 py-2 hover:bg-yellow-300 text-blue-900"
                >
                  {course.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          to="/testimonials"
          className="hover:underline font-semibold text-blue-900 whitespace-nowrap"
        >
          TESTIMONIALS
        </Link>

        <Link
          to="/contact"
          className="hover:underline font-semibold text-blue-900 whitespace-nowrap"
        >
          CONTACT US
        </Link>

        <Link
          to="/enroll-course"
          className="hover:underline font-semibold text-blue-900 whitespace-nowrap"
        >
          ENROLLCOURSE
        </Link>

        {!user ? (
          <>
            <Link
              to="/login"
              className="hover:underline font-semibold text-blue-900 whitespace-nowrap"
            >
              LOGIN
            </Link>

            <Link
              to="/register"
              className="hover:underline font-semibold text-blue-900 whitespace-nowrap"
            >
              REGISTER
            </Link>
          </>
        ) : (
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="bg-blue-900 text-white px-4 py-2 rounded whitespace-nowrap"
            >
              {user.name} ▼
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-2 bg-white rounded shadow-lg w-40 z-50">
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

      {mobileMenuOpen && (
        <nav className="lg:hidden absolute top-full left-0 w-full bg-yellow-400 border-t border-yellow-500 shadow-lg px-6 py-4 flex flex-col space-y-3 max-h-[calc(100vh-4.5rem)] overflow-y-auto z-50">
          <Link
            to="/"
            onClick={closeDropdown}
            className="hover:underline font-semibold text-blue-900 py-1"
          >
            HOME
          </Link>

          <Link
            to="/services"
            onClick={closeDropdown}
            className="hover:underline font-semibold text-blue-900 py-1"
          >
            SERVICES
          </Link>

          <div>
            <button
              type="button"
              onClick={() => setShowCourses(!showCourses)}
              className="w-full text-left bg-yellow-300 px-3 py-2 rounded hover:bg-yellow-500 font-medium text-gray-900 flex justify-between items-center"
            >
              <span>COURSES</span>
              <span>{showCourses ? "▲" : "▼"}</span>
            </button>

            {showCourses && (
              <div className="bg-white border border-gray-200 mt-2 rounded shadow-lg max-h-60 overflow-y-auto">
                {courseLinks.map((course) => (
                  <Link
                    key={course.to}
                    to={course.to}
                    onClick={closeDropdown}
                    className="block px-4 py-2 hover:bg-yellow-300 text-blue-900"
                  >
                    {course.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/testimonials"
            onClick={closeDropdown}
            className="hover:underline font-semibold text-blue-900 py-1"
          >
            TESTIMONIALS
          </Link>

          <Link
            to="/contact"
            onClick={closeDropdown}
            className="hover:underline font-semibold text-blue-900 py-1"
          >
            CONTACT US
          </Link>

          <Link
            to="/enroll-course"
            onClick={closeDropdown}
            className="hover:underline font-semibold text-blue-900 py-1"
          >
            ENROLLCOURSE
          </Link>

          {!user ? (
            <div className="flex flex-col space-y-3 pt-2 border-t border-yellow-500">
              <Link
                to="/login"
                onClick={closeDropdown}
                className="hover:underline font-semibold text-blue-900 py-1"
              >
                LOGIN
              </Link>

              <Link
                to="/register"
                onClick={closeDropdown}
                className="hover:underline font-semibold text-blue-900 py-1"
              >
                REGISTER
              </Link>
            </div>
          ) : (
            <div className="pt-2 border-t border-yellow-500">
              <button
                type="button"
                onClick={() => setShowProfile(!showProfile)}
                className="w-full text-left bg-blue-900 text-white px-4 py-2 rounded flex justify-between items-center"
              >
                <span>{user.name}</span>
                <span>{showProfile ? "▲" : "▼"}</span>
              </button>

              {showProfile && (
                <div className="mt-2 bg-white rounded shadow-lg">
                  <Link
                    to="/dashboard"
                    onClick={closeDropdown}
                    className="block px-4 py-2 hover:bg-yellow-300 text-blue-900"
                  >
                    Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-red-200 text-gray-900"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </nav>
      )}
    </header>
  );
}
