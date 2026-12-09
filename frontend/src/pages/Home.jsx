import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaYoutube,
  FaTelegramPlane,
  FaDiscord,
  FaSchool,
} from "react-icons/fa";

// Images
import bgImg from "../assets/Images/5.jpg";
import img1 from "../assets/Images/4.jpg";
import img2 from "../assets/Images/9.jpg";
import img3 from "../assets/Images/3.jpg";
import img4 from "../assets/Images/4.jpg";
import img5 from "../assets/Images/5.jpg";
import img6 from "../assets/Images/6.jpg";
import instructor1 from "../assets/Images/4.jpg";
import instructor2 from "../assets/Images/5.jpg";
import instructor3 from "../assets/Images/6.jpg";
import instructor4 from "../assets/Images/7.jpg";
import instructor5 from "../assets/Images/8.jpg";
import instructor6 from "../assets/Images/3.jpg";
import instructor7 from "../assets/Images/9.jpg";
import instructor8 from "../assets/Images/3.jpg";

import AboutImage from "../assets/Images/8.jpg";

// Icons
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaEnvelope,
  FaUserGraduate,
  FaGlobe,
  FaHome,
  FaBook,
  FaStar,
} from "react-icons/fa";

// AOS Animation
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  const text =
    "Welcome to our E-Learning platform where modern education meets creativity and helps you grow with confidence.";

  const [displayText, setDisplayText] = useState("");

  // Typing Effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText((prev) => prev + text[index]);
      index++;
      if (index === text.length) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, []);

  // Initialize + Refresh AOS
  useEffect(() => {
    AOS.init({ duration: 300, once: false });
    AOS.refresh();
  }, []);

  // FEATURES
  const features = [
    {
      icon: <FaUserGraduate size={55} className="text-cyan-500" />,
      title: "Skilled Instructors",
      desc: "Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam",
    },
    {
      icon: <FaGlobe size={55} className="text-cyan-500" />,
      title: "Online Classes",
      desc: "Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam",
    },
    {
      icon: <FaHome size={55} className="text-cyan-500" />,
      title: "Home Projects",
      desc: "Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam",
    },
    {
      icon: <FaBook size={55} className="text-cyan-500" />,
      title: "Book Library",
      desc: "Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam",
    },
    {
      icon: <FaUserGraduate size={55} className="text-cyan-500" />,
      title: "Interactive Online Courses",
      desc: "Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam",
    },
    {
      icon: <FaGlobe size={55} className="text-cyan-500" />,
      title: "Doubt Solving Support",
      desc: "Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam",
    },
    {
      icon: <FaHome size={55} className="text-cyan-500" />,
      title: "Certification After Course Completion",
      desc: "Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam",
    },
    {
      icon: <FaBook size={55} className="text-cyan-500" />,
      title: "Learn Anytime, Anywhere",
      desc: "Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam",
    },
  ];

  // COURSES
  const courses = [
    {
      id: 1,
      image: img1,
      price: "$149.00",
      rating: 5,
      reviews: 123,
      title: "Web Design & Development Course for Beginners",
    },
    {
      id: 2,
      image: img2,
      price: "$149.00",
      rating: 5,
      reviews: 123,
      title: "Web Design & Development Course for Beginners",
    },
    {
      id: 3,
      image: img3,
      price: "$149.00",
      rating: 5,
      reviews: 123,
      title: "Web Design & Development Course for Beginners",
    },
    {
      id: 4,
      image: img4,
      price: "$149.00",
      rating: 5,
      reviews: 123,
      title: "Web Design & Development Course for Beginners",
    },
    {
      id: 5,
      image: img5,
      price: "$149.00",
      rating: 5,
      reviews: 123,
      title: "Web Design & Development Course for Beginners",
    },
    {
      id: 6,
      image: img6,
      price: "$149.00",
      rating: 5,
      reviews: 123,
      title: "Web Design & Development Course for Beginners",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="w-full min-h-[55vh] sm:min-h-[65vh] md:h-[80vh] py-12 md:py-0 bg-cover bg-center relative flex items-center justify-center"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <p className="relative text-yellow-300 text-2xl sm:text-4xl md:text-6xl max-w-4xl text-center px-4 font-bold leading-relaxed">
          {displayText}
        </p>
      </section>
      {/* ABOUT US SECTION */}
      <section className="py-16 bg-white" id="about">
        <div className="max-w-6xl mx-auto px-6 md:flex md:items-center md:gap-12">
          <div className="md:w-1/2 mb-8 md:mb-0" data-aos="fade-right">
            <img
              src={AboutImage}
              alt="About Us"
              className="w-full h-auto rounded-lg object-cover shadow-lg"
            />
          </div>

          {/* Text Content */}
          <div className="md:w-1/2" data-aos="fade-left">
            <p className="text-cyan-500 font-semibold tracking-widest mb-2">
              ABOUT US
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6 underline">
              Welcome to eLEARNING
            </h2>

            <p className="text-gray-700 mb-4">
              Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu
              diam amet diam et eos. Clita erat ipsum et lorem et sit.
            </p>
            <p className="text-gray-700 mb-6">
              Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu
              diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet
              lorem sit clita duo justo magna dolore erat amet
            </p>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <p className="flex items-center text-gray-700">
                <span className="text-cyan-500 mr-2 text-xl">→</span> Skilled
                Instructors
              </p>
              <p className="flex items-center text-gray-700">
                <span className="text-cyan-500 mr-2 text-xl">→</span> Online
                Classes
              </p>
              <p className="flex items-center text-gray-700">
                <span className="text-cyan-500 mr-2 text-xl">→</span>{" "}
                International Certificate
              </p>
              <p className="flex items-center text-gray-700">
                <span className="text-cyan-500 mr-2 text-xl">→</span> Skilled
                Instructors
              </p>
              <p className="flex items-center text-gray-700">
                <span className="text-cyan-500 mr-2 text-xl">→</span> Online
                Classes
              </p>
              <p className="flex items-center text-gray-700">
                <span className="text-cyan-500 mr-2 text-xl">→</span>{" "}
                International Certificate
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR FACILITIES */}
      <section className="w-full py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline px-4">
          Our Facilities
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
          {features.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 200} // Staggered animation
              className="bg-blue-50 rounded-lg p-6 sm:p-8 lg:p-10 text-center shadow-md border border-blue-400
                   transition-transform duration-200 ease-out transform hover:scale-105 hover:bg-yellow-400 hover:shadow-xl"
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">{item.icon}</div>

              {/* Title */}
              <h3 className="text-blue-700 font-bold text-xl mb-3">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed text-[15px]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
      {/* POPULAR COURSES */}
      <section className="w-full py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline px-4">
          Our Popular Courses
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 px-4">
          {courses.map((course, index) => (
            <div
              key={course.id}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="bg-blue-50 shadow-md rounded-lg overflow-hidden border border-blue-100 transition-all duration-500 transform hover:scale-[1.05] hover:bg-yellow-300 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={course.image}
                  className="w-full h-56 object-cover"
                  alt="course"
                />
                {/* Buttons */}
                <div className="absolute bottom-3 left-0 w-full px-3 flex justify-center gap-2 sm:gap-3">
                  <Link to="/courses">
                    <button className="bg-cyan-500 text-white px-4 sm:px-5 lg:px-8 py-2 rounded-md font-medium hover:bg-yellow-400 transition whitespace-nowrap">
                      Read More
                    </button>
                  </Link>

                  <Link to="/courses">
                    <button className="bg-cyan-500 text-white px-4 sm:px-5 lg:px-8 py-2 rounded-md font-medium hover:bg-yellow-400 transition whitespace-nowrap">
                      Join Now
                    </button>
                  </Link>
                </div>{" "}
              </div>

              {/* Content */}
              <div className="text-center py-6 px-5 bg-white">
                <h3 className="text-3xl font-bold text-gray-900">
                  {course.price}
                </h3>

                <div className="flex justify-center items-center mt-2">
                  {[...Array(course.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-lg" />
                  ))}
                  <span className="text-gray-600 ml-2">({course.reviews})</span>
                </div>

                <p className="text-[18px] text-blue-900 font-semibold mt-4 leading-snug">
                  {course.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INSTRUCTORS */}
      <section className="py-16 bg-white" id="instructors">
        <div className="text-center mb-12 px-4" data-aos="fade-up">
          <h3 className="text-yellow-500 font-semibold tracking-widest">
            INSTRUCTORS
          </h3>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 underline">
            Expert Instructors
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 lg:px-20">
          {[
            instructor1,
            instructor2,
            instructor3,
            instructor4,
            instructor5,
            instructor6,
            instructor7,
            instructor8,
          ].map((image, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={(index + 1) * 150}
              className="shadow-lg rounded-lg overflow-hidden bg-white hover:shadow-2xl transition"
            >
              <img src={image} alt="" className="w-full h-72 object-cover" />

              {/* Social Icons */}
              <div className="flex justify-center space-x-3 sm:space-x-4 bg-white -mt-6 py-3">
                <a
                  href="https://facebook.com/yourprofile"
                  target="_blank"
                  className="bg-cyan-500 text-white p-3 rounded-md hover:bg-yellow-400"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="https://twitter.com/yourprofile"
                  target="_blank"
                  className="bg-cyan-500 text-white p-3 rounded-md hover:bg-yellow-400"
                >
                  <FaTwitter />
                </a>

                <a
                  href="https://instagram.com/yourprofile"
                  target="_blank"
                  className="bg-cyan-500 text-white p-3 rounded-md hover:bg-yellow-400"
                >
                  <FaInstagram />
                </a>

                <a
                  href="mailto:youremail@gmail.com"
                  className="bg-cyan-500 text-white p-3 rounded-md hover:bg-yellow-400"
                >
                  <FaEnvelope />
                </a>
              </div>

              <div className="text-center py-5">
                <h3 className="text-xl font-bold text-blue-900">
                  Instructor Name
                </h3>
                <p className="text-gray-500">Designation</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* COURSE CATEGORY SECTION */}
      <section className="py-16 bg-white" id="categories">
        <div className="text-center mb-12 px-4" data-aos="fade-up">
          <h3 className="text-yellow-500 font-semibold tracking-widest">
            CATEGORIES
          </h3>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 underline">
            Top Course Categories
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6">
          {[
            { title: "COMUPTER COURSES", count: "25 COURSES" },
            { title: "SCIENCE COURSES", count: "25 COURSES" },
            { title: "MATHEMETICS COURSES", count: "25 COURSES" },
            { title: "ARTS / HUMANITIES COURSES", count: "25 COURSES" },
            { title: "COMMERECE COURSES", count: "35 COURSES" },
            { title: "LANGUAGE COURSES", count: "12 COURSES" },
            { title: "ENGINEERING COURSES", count: "10 COURSES" },
            { title: "MEDICAL & HEALTH COURSES", count: "15 COURSES" },
            { title: "COMPETITIVE EXAM COURSES", count: "15 COURSES" },
            { title: "SCHOOL COURSES", count: "15 COURSES" },
            { title: "SKILL DEVELOPMENT COURSES", count: "15 COURSES" },
            { title: "CREATIVE & DESIGN COURSES", count: "15 COURSES" },
          ].map((cat, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="bg-blue-50 shadow-md rounded-xl p-6 sm:p-8 border border-blue-100 text-center transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl cursor-pointer"
            >
              <div className="w-20 h-20 mx-auto bg-cyan-500 text-white rounded-full flex items-center justify-center text-3xl font-bold shadow-md">
                {cat.title.charAt(0)}
              </div>

              <h3 className="text-xl font-bold text-blue-900 mt-4 break-words">
                {cat.title}
              </h3>
              <p className="text-gray-600 mt-1">{cat.count}</p>
            </div>
          ))}
        </div>
      </section>
      {/* OUR PLATFORM SECTION */}
      <section className="py-16 bg-white" id="platforms">
        <div className="text-center mb-12 px-4" data-aos="fade-up">
          <h3 className="text-yellow-500 font-semibold tracking-widest">
            OUR PLATFORM
          </h3>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 underline">
            Learn Anywhere, Anytime
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10 px-6 ">
          {/* YouTube */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="flex flex-col items-center bg-blue-50 rounded-xl p-8 shadow-md hover:scale-105 hover:bg-yellow-300 transition-all duration-500 "
          >
            <div className="text-red-500 text-6xl mb-4">
              <FaYoutube />
              <i className="fab fa-youtube"></i>
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">YOUTUBE</h3>
            <p className="text-gray-600 text-center mb-4">
              WATCH OUR FREE TUTORIALS AND COURSES.
            </p>
            <a href="YOUR_YOUTUBE_LINK" target="_blank">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                VISIT YOUTUBE
              </button>
            </a>
          </div>

          {/* Telegram */}
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="flex flex-col items-center bg-blue-50 rounded-xl p-8 shadow-md hover:scale-105 hover:bg-yellow-300 transition-all duration-500"
          >
            <div className="text-cyan-500 text-6xl mb-4">
              <FaTelegramPlane />
              <i className="fab fa-telegram"></i>
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">TELEGRAM</h3>
            <p className="text-gray-600 text-center mb-4">
              JOIN OUR TELEGRAM GROUP FOR UPDATES.
            </p>
            <a href="YOUR_TELEGRAM_LINK" target="_blank">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                JOIN TELEGRAM
              </button>
            </a>
          </div>

          {/* Offline Classes */}
          <div
            data-aos="fade-up"
            data-aos-delay="200"
            className="flex flex-col items-center bg-blue-50 rounded-xl p-8 shadow-md hover:scale-105 hover:bg-yellow-300 transition-all duration-500"
          >
            <div className="text-yellow-500 text-6xl mb-4">
              <FaSchool />
              <i className="fas fa-school"></i>
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">
              OFFLINE CLASSES
            </h3>
            <p className="text-gray-600 text-center mb-4">
              ATTEND OUR COURSES IN-PERSON AT OUR LEARNING CENTRE.
            </p>
            <a href="YOUR_LOCATION_LINK" target="_blank">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                VIEW LOCATION
              </button>
            </a>
          </div>

          {/* Discord */}
          <div
            data-aos="fade-up"
            data-aos-delay="250"
            className="flex flex-col items-center bg-blue-50 rounded-xl p-8 shadow-md hover:scale-105 hover:bg-yellow-300 transition-all duration-500"
          >
            <div className="text-indigo-500 text-6xl mb-4">
              <FaDiscord />
              <i className="fab fa-discord"></i>
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">DISCORD</h3>
            <p className="text-gray-600 text-center mb-4">
              CONNECT WITH OUR LEARNING COMMUNITY.
            </p>
            <a href="YOUR_DISCORD_LINK" target="_blank">
              <button className="bg-cyan-500 text-white px-6 py-2 rounded-md hover:bg-blue-900 transition">
                JOIN DISCORD
              </button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
