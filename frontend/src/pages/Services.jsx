import React, { useEffect, useState } from "react";
import {
  FaYoutube,
  FaTelegramPlane,
  FaDiscord,
  FaSchool,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import heroImg from "../assets/Images/5.jpg";
import instructor1 from "../assets/Images/4.jpg";
import instructor2 from "../assets/Images/5.jpg";
import instructor3 from "../assets/Images/6.jpg";
import instructor4 from "../assets/Images/7.jpg";
import instructor5 from "../assets/Images/8.jpg";
import instructor6 from "../assets/Images/9.jpg";
import instructor7 from "../assets/Images/1.jpg";
import instructor8 from "../assets/Images/2.jpg";

import certificateImg from "../assets/Images/8.jpg";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaEnvelope,
} from "react-icons/fa";

const Services = () => {
  const text = "These all services we offer";
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText((prev) => prev + text[index]);
      index++;
      if (index === text.length) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    AOS.init({ duration: 900, once: false });
    AOS.refresh();
  }, []);

  const courses = [
    {
      title: "HTML Complete Course",
      video: "https://www.youtube.com/embed/qz0aGYrrlhU",
    },
    {
      title: "CSS Full Course",
      video: "https://www.youtube.com/embed/1Rs2ND1ryYc",
    },
    {
      title: "JavaScript Beginner Course",
      video: "https://www.youtube.com/embed/W6NZfCO5SIk",
    },
    {
      title: "React JS Course",
      video: "https://www.youtube.com/embed/bMknfKXIFA8",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="w-full min-h-[55vh] sm:min-h-[65vh] md:h-[80vh] py-12 md:py-0 bg-cover bg-center relative flex items-center justify-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <h1 className="relative text-yellow-300 text-3xl sm:text-4xl md:text-6xl font-bold text-center px-4">
          {displayText}
        </h1>
      </section>

      {/* INTERACTIVE ONLINE COURSES */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline px-4">
          Interactive Online Courses
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
          {courses.map((course, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="bg-blue-50 rounded-lg overflow-hidden shadow-md border border-blue-300
              transition-all duration-500 transform hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
            >
              <div className="w-full h-48">
                <iframe
                  className="w-full h-full"
                  src={course.video}
                  title={course.title}
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              </div>

              <div className="p-5 text-center">
                <h3 className="text-lg font-bold text-blue-900 mb-4">
                  {course.title}
                </h3>

                <Link to="/">
                  <button className="bg-cyan-500 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-900 transition">
                    Join Course
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERT INSTRUCTOR GUIDANCE */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline px-4">
          Expert Instructor Guidance
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 lg:px-20">
          {[
            {
              img: instructor1,
              name: "John Smith",
              role: "Web Development Instructor",
            },
            {
              img: instructor2,
              name: "Sarah Johnson",
              role: "UI/UX Design Instructor",
            },
            {
              img: instructor3,
              name: "Michael Brown",
              role: "JavaScript Instructor",
            },
            {
              img: instructor4,
              name: "Emily Davis",
              role: "React Instructor",
            },
            {
              img: instructor5,
              name: "John Smith",
              role: "Web Development Instructor",
            },
            {
              img: instructor6,
              name: "John Smith",
              role: "Web Development Instructor",
            },
            {
              img: instructor7,
              name: "John Smith",
              role: "Web Development Instructor",
            },
            {
              img: instructor8,
              name: "John Smith",
              role: "Web Development Instructor",
            },
          ].map((inst, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="shadow-lg rounded-lg overflow-hidden bg-white hover:shadow-2xl transition"
            >
              <img
                src={inst.img}
                alt={inst.name}
                className="w-full h-70 object-cover"
              />

              {/* Social Icons */}
              <div className="flex justify-center space-x-4 bg-white -mt-6 py-3">
                <a
                  href="/"
                  className="bg-cyan-500 text-white p-3 rounded-md hover:bg-yellow-400"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="/"
                  className="bg-cyan-500 text-white p-3 rounded-md hover:bg-yellow-400"
                >
                  <FaTwitter />
                </a>

                <a
                  href="/"
                  className="bg-cyan-500 text-white p-3 rounded-md hover:bg-yellow-400"
                >
                  <FaInstagram />
                </a>

                <a
                  href="/"
                  className="bg-cyan-500 text-white p-3 rounded-md hover:bg-yellow-400"
                >
                  <FaEnvelope />
                </a>
              </div>

              <div className="text-center py-5">
                <h3 className="text-xl font-bold text-blue-900">{inst.name}</h3>
                <p className="text-gray-500">{inst.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* LEARN ANYTIME, ANYWHERE */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline px-4">
          Learn Anytime, Anywhere
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
          {/* YOUTUBE */}
          <div
            data-aos="fade-up"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-red-500 text-5xl mb-4 flex justify-center">
              <FaYoutube />
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">YouTube</h3>

            <p className="text-gray-600 mb-4">
              Watch our free tutorials and course videos anytime.
            </p>

            <a href="/" target="_blank">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                Visit Channel
              </button>
            </a>
          </div>

          {/* TELEGRAM */}
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-cyan-500 text-5xl mb-4 flex justify-center">
              <FaTelegramPlane />
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">Telegram</h3>

            <p className="text-gray-600 mb-4">
              Join our Telegram group for updates and discussions.
            </p>

            <a href="/" target="_blank">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                Join Group
              </button>
            </a>
          </div>

          {/* DISCORD */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-indigo-500 text-5xl mb-4 flex justify-center">
              <FaDiscord />
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">Discord</h3>

            <p className="text-gray-600 mb-4">
              Connect with our learning community and mentors.
            </p>

            <a href="/" target="_blank">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                Join Server
              </button>
            </a>
          </div>

          {/* OFFLINE CLASSES */}
          <div
            data-aos="fade-up"
            data-aos-delay="450"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-yellow-500 text-5xl mb-4 flex justify-center">
              <FaSchool />
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Offline Classes
            </h3>

            <p className="text-gray-600 mb-4">
              Visit our learning center in Pune for in-person training.
            </p>

            <a href="https://maps.google.com" target="_blank">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                View Location
              </button>
            </a>
          </div>
        </div>
      </section>
      {/* CERTIFICATION AFTER COURSE COMPLETION */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline px-4">
          Certification After Course Completion
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6 items-center">
          {/* Certificate Image */}
          <div
            data-aos="fade-right"
            className="bg-blue-50 p-6 rounded-xl shadow-md border border-blue-200
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <img
              src={certificateImg}
              alt="Certificate"
              className="w-full h-auto rounded-lg object-cover"
            />
          </div>

          {/* Certificate Content */}
          <div data-aos="fade-left">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">
              Get Certified After Completing Your Course
            </h3>

            <p className="text-gray-700 mb-4">
              After successfully completing our courses, you will receive a
              verified certificate that proves your knowledge and skills in the
              subject.
            </p>

            <p className="text-gray-700 mb-6">
              Our certificates help you improve your resume, build professional
              credibility, and stand out in job interviews and career
              opportunities.
            </p>

            <ul className="space-y-3 text-gray-700 mb-6">
              <li>✔ Industry Recognized Certificate</li>
              <li>✔ Downloadable Digital Certificate</li>
              <li>✔ Share on LinkedIn and Resume</li>
              <li>✔ Lifetime Valid Certification</li>
            </ul>

            <a href="/">
              <button className="bg-cyan-500 text-white px-8 py-3 rounded-md font-medium hover:bg-blue-900 transition">
                Start Learning
              </button>
            </a>
          </div>
        </div>
      </section>
      {/* COMMUNITY LEARNING & DISCUSSION */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline px-4">
          Community Learning & Discussion
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {/* Discussion Forum */}
          <div
            data-aos="fade-up"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl text-cyan-500 mb-4">💬</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Discussion Forum
            </h3>

            <p className="text-gray-600 mb-5">
              Ask questions, share ideas and solve problems together with other
              learners.
            </p>

            <Link to="/">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                Join Discussion
              </button>
            </Link>
          </div>

          {/* Student Community */}
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl text-cyan-500 mb-4">👨‍🎓</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Student Community
            </h3>

            <p className="text-gray-600 mb-5">
              Connect with thousands of learners and build a strong learning
              network.
            </p>

            <Link to="/">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                Join Community
              </button>
            </Link>
          </div>

          {/* Mentor Support */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl text-cyan-500 mb-4">🧑‍🏫</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Mentor Support
            </h3>

            <p className="text-gray-600 mb-5">
              Get guidance and support from mentors and experienced instructors.
            </p>

            <Link to="/">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                Ask Mentor
              </button>
            </Link>
          </div>
        </div>
      </section>
      {/* LIVE ONLINE CLASSES */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline px-4">
          Live Online Classes
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
          {/* Class 1 */}
          <div
            data-aos="fade-up"
            className="bg-blue-50 shadow-md rounded-xl overflow-hidden border border-blue-200
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="h-48">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/qz0aGYrrlhU"
                title="HTML Live Class"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>

            <div className="p-5 text-center">
              <h3 className="text-lg font-bold text-blue-900 mb-2">
                HTML Live Masterclass
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Learn HTML basics and build your first web page in a live
                session.
              </p>

              <Link to="/">
                <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                  Join Live Class
                </button>
              </Link>
            </div>
          </div>

          {/* Class 2 */}
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="bg-blue-50 shadow-md rounded-xl overflow-hidden border border-blue-200
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="h-48">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/1Rs2ND1ryYc"
                title="CSS Live Class"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>

            <div className="p-5 text-center">
              <h3 className="text-lg font-bold text-blue-900 mb-2">
                CSS Design Workshop
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Learn modern layouts, flexbox, grid and responsive design.
              </p>

              <Link to="/">
                <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                  Join Live Class
                </button>
              </Link>
            </div>
          </div>

          {/* Class 3 */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="bg-blue-50 shadow-md rounded-xl overflow-hidden border border-blue-200
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="h-48">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/W6NZfCO5SIk"
                title="JavaScript Live Class"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>

            <div className="p-5 text-center">
              <h3 className="text-lg font-bold text-blue-900 mb-2">
                JavaScript Bootcamp
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Understand JS fundamentals and build interactive websites.
              </p>

              <Link to="/">
                <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                  Join Live Class
                </button>
              </Link>
            </div>
          </div>

          {/* Class 4 */}
          <div
            data-aos="fade-up"
            data-aos-delay="450"
            className="bg-blue-50 shadow-md rounded-xl overflow-hidden border border-blue-200
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="h-48">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/bMknfKXIFA8"
                title="React Live Class"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>

            <div className="p-5 text-center">
              <h3 className="text-lg font-bold text-blue-900 mb-2">
                React Development Class
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Build modern web apps using React and component architecture.
              </p>

              <Link to="/">
                <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                  Join Live Class
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* STUDY NOTES & LEARNING MATERIALS */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline px-4">
          Study Notes & Learning Materials
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
          {/* PDF Notes */}
          <div
            data-aos="fade-up"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl text-cyan-500 mb-4">📄</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">PDF Notes</h3>

            <p className="text-gray-600 mb-5">
              Download structured and easy-to-understand notes created by expert
              instructors.
            </p>

            <Link to="/">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                Download Notes
              </button>
            </Link>
          </div>

          {/* E-Books */}
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl text-cyan-500 mb-4">📚</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">E-Books</h3>

            <p className="text-gray-600 mb-5">
              Access curated e-books and reference materials for deeper
              understanding.
            </p>

            <Link to="/">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                View Books
              </button>
            </Link>
          </div>

          {/* Practice Worksheets */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl text-cyan-500 mb-4">📝</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Practice Worksheets
            </h3>

            <p className="text-gray-600 mb-5">
              Improve your skills with topic-wise exercises and practice
              worksheets.
            </p>

            <Link to="/">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                Start Practice
              </button>
            </Link>
          </div>

          {/* Recorded Lectures */}
          <div
            data-aos="fade-up"
            data-aos-delay="450"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl text-cyan-500 mb-4">🎥</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Recorded Lectures
            </h3>

            <p className="text-gray-600 mb-5">
              Watch recorded classes anytime for revision and better
              understanding.
            </p>

            <Link to="/">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                Watch Videos
              </button>
            </Link>
          </div>
        </div>
      </section>
      {/* RECORDED LECTURES */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline px-4">
          Recorded Lectures
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {/* Lecture 1 */}
          <div
            data-aos="fade-up"
            className="bg-blue-50 shadow-md rounded-xl overflow-hidden border border-blue-200
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="h-52">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/qz0aGYrrlhU"
                title="HTML Recorded Lecture"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>

            <div className="p-5 text-center">
              <h3 className="text-lg font-bold text-blue-900 mb-2">
                HTML Basics Lecture
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Learn the fundamentals of HTML and start building web pages
                easily.
              </p>

              <Link to="/">
                <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                  Watch Lecture
                </button>
              </Link>
            </div>
          </div>

          {/* Lecture 2 */}
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="bg-blue-50 shadow-md rounded-xl overflow-hidden border border-blue-200
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="h-52">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/1Rs2ND1ryYc"
                title="CSS Recorded Lecture"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>

            <div className="p-5 text-center">
              <h3 className="text-lg font-bold text-blue-900 mb-2">
                CSS Complete Guide
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Master layouts, styling and responsive design with CSS.
              </p>

              <Link to="/">
                <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                  Watch Lecture
                </button>
              </Link>
            </div>
          </div>

          {/* Lecture 3 */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="bg-blue-50 shadow-md rounded-xl overflow-hidden border border-blue-200
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="h-52">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/W6NZfCO5SIk"
                title="JavaScript Recorded Lecture"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>

            <div className="p-5 text-center">
              <h3 className="text-lg font-bold text-blue-900 mb-2">
                JavaScript Fundamentals
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Understand JavaScript concepts and build interactive websites.
              </p>

              <Link to="/">
                <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                  Watch Lecture
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* SPECIAL COURSE OFFERS */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline px-4">
          Special Learning Offers
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {/* Offer 1 */}
          <div
            data-aos="fade-up"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl mb-4">🎁</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Free Starter Course
            </h3>

            <p className="text-gray-600 mb-4">
              Start your learning journey with our free beginner-friendly
              courses.
            </p>

            <span className="block text-lg font-semibold text-cyan-600 mb-4">
              100% Free
            </span>

            <Link to="/">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                Start Free
              </button>
            </Link>
          </div>

          {/* Offer 2 */}
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl mb-4">🔥</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">
              50% Discount on Courses
            </h3>

            <p className="text-gray-600 mb-4">
              Limited time offer on our premium programming courses.
            </p>

            <span className="block text-lg font-semibold text-cyan-600 mb-4">
              Save 50%
            </span>

            <Link to="/">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                Grab Offer
              </button>
            </Link>
          </div>

          {/* Offer 3 */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl mb-4">⭐</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Premium Bundle Access
            </h3>

            <p className="text-gray-600 mb-4">
              Get access to multiple courses with one premium membership.
            </p>

            <span className="block text-lg font-semibold text-cyan-600 mb-4">
              All-in-One Learning
            </span>

            <Link to="/">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                View Plans
              </button>
            </Link>
          </div>
        </div>
      </section>
      {/* PRIZES & ACHIEVEMENTS */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline px-4">
          Prizes & Achievements
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
          {/* Prize 1 */}
          <div
            data-aos="fade-up"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl mb-4">🏆</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Top Student Award
            </h3>

            <p className="text-gray-600 mb-4">
              Students who perform exceptionally in courses receive a special
              award.
            </p>

            <span className="text-cyan-600 font-semibold">
              Recognition of Excellence
            </span>
          </div>

          {/* Prize 2 */}
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl mb-4">🥇</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Coding Competition
            </h3>

            <p className="text-gray-600 mb-4">
              Participate in coding contests and win exciting rewards.
            </p>

            <span className="text-cyan-600 font-semibold">Exciting Prizes</span>
          </div>

          {/* Prize 3 */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl mb-4">🎖</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Skill Achievement Badge
            </h3>

            <p className="text-gray-600 mb-4">
              Earn achievement badges for completing milestones in courses.
            </p>

            <span className="text-cyan-600 font-semibold">
              Skill Recognition
            </span>
          </div>

          {/* Prize 4 */}
          <div
            data-aos="fade-up"
            data-aos-delay="450"
            className="bg-blue-50 shadow-md rounded-xl p-8 border border-blue-200 text-center
      transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
          >
            <div className="text-5xl mb-4">🎁</div>

            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Surprise Rewards
            </h3>

            <p className="text-gray-600 mb-4">
              Active learners and community contributors get surprise rewards.
            </p>

            <span className="text-cyan-600 font-semibold">Special Gifts</span>
          </div>
        </div>

        {/* View Winners Link */}
        <div className="text-center mt-12" data-aos="fade-up">
          <p className="text-gray-600 mb-4">Want to see our prize winners?</p>

          <Link to="/winners">
            <button className="bg-cyan-500 text-white px-8 py-3 rounded-md font-medium hover:bg-blue-900 transition">
              View Prize Winners
            </button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Services;
