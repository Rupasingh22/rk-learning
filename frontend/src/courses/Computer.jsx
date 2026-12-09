import React, { useEffect, useState } from "react";
import heroImg from "../assets/Images/5.jpg";
import programmingImg from "../assets/Images/1.jpg";
import webDevImg from "../assets/Images/2.jpg";
import mobileDevImg from "../assets/Images/3.jpg";
import dsaImg from "../assets/Images/4.jpg";
import osImg from "../assets/Images/5.jpg";
import networksImg from "../assets/Images/6.jpg";
import seImg from "../assets/Images/7.jpg";
import dbmsImg from "../assets/Images/8.jpg";
import dataScienceImg from "../assets/Images/9.jpg";
import bigDataImg from "../assets/Images/1.jpg";
import aiImg from "../assets/Images/2.jpg";
import mlImg from "../assets/Images/3.jpg";
import cyberImg from "../assets/Images/4.jpg";
import cloudImg from "../assets/Images/5.jpg";
import iotImg from "../assets/Images/6.jpg";
import graphicsImg from "../assets/Images/7.jpg";

export default function Computer() {
  const text = "IN COMPUTER SCIENCE WE PROVIDE THESE COURSES";
  const [displayText, setDisplayText] = useState("");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText((prev) => prev + text[index]);
      index++;
      if (index === text.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const addToCart = (course) => {
    setCart([...cart, course]);
    alert(course + " added to cart");
  };

  const joinCourse = (course) => {
    alert("You joined " + course + " course");
  };

  return (
    <>
      {/* Programming & Development */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-4 underline px-4">
          Programming & Development
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
Build a strong foundation in computer science by mastering the fundamental concepts that drive modern software, applications, and computing systems. Learn how computers process information, solve complex problems, and power the technologies that shape our digital world.        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "Programming (C, Java, Python, JavaScript)",
              img: programmingImg,
              desc: "Learn core programming languages used in modern software development.",
            },
            {
              name: "Web Development",
              img: webDevImg,
              desc: "Build responsive websites using HTML, CSS, JavaScript, and frameworks.",
            },
            {
              name: "Mobile App Development",
              img: mobileDevImg,
              desc: "Create Android and iOS apps using modern development tools.",
            },
          ].map((subject, index) => (
            <div
              key={index}
              className="bg-blue-50 rounded-xl shadow-md border border-blue-200 overflow-hidden
              transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
            >
              <img
                src={subject.img}
                alt={subject.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  {subject.name}
                </h3>

                <p className="text-gray-600 text-sm mb-5">{subject.desc}</p>

                <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                  <button
                    onClick={() => joinCourse(subject.name)}
                    className="bg-cyan-500 text-white px-5 py-2 rounded-md hover:bg-blue-900 transition"
                  >
                    Join
                  </button>

                  <button
                    onClick={() => addToCart(subject.name)}
                    className="bg-yellow-500 text-white px-5 py-2 rounded-md hover:bg-blue-900 transition"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Computer Science */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-4 underline px-4">
          Core Computer Science
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
          Understand the core concepts of computer science that power modern
          computing systems and software.
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "Data Structures & Algorithms",
              img: dsaImg,
              desc: "Learn efficient problem solving using data structures and algorithms.",
            },
            {
              name: "Operating System",
              img: osImg,
              desc: "Understand how operating systems manage hardware and processes.",
            },
            {
              name: "Computer Networks",
              img: networksImg,
              desc: "Learn communication systems and internet networking concepts.",
            },
            {
              name: "Software Engineering",
              img: seImg,
              desc: "Study software design, development processes, and project management.",
            },
          ].map((subject, index) => (
            <div
              key={index}
              className="bg-blue-50 rounded-xl shadow-md border border-blue-200 overflow-hidden
              transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
            >
              <img
                src={subject.img}
                alt={subject.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  {subject.name}
                </h3>

                <p className="text-gray-600 text-sm mb-5">{subject.desc}</p>

                <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                  <button
                    onClick={() => joinCourse(subject.name)}
                    className="bg-cyan-500 text-white px-5 py-2 rounded-md hover:bg-blue-900 transition"
                  >
                    Join
                  </button>

                  <button
                    onClick={() => addToCart(subject.name)}
                    className="bg-yellow-500 text-white px-5 py-2 rounded-md hover:bg-blue-900 transition"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Data & Databases */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-4 underline px-4">
          Data & Databases
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
          Learn how data is stored, managed, analyzed, and transformed into
          meaningful insights.
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "Database Management System (DBMS)",
              img: dbmsImg,
              desc: "Learn how databases store, manage, and retrieve information.",
            },
            {
              name: "Data Science",
              img: dataScienceImg,
              desc: "Analyze and interpret complex data to gain insights.",
            },
            {
              name: "Big Data",
              img: bigDataImg,
              desc: "Work with large-scale data processing technologies and systems.",
            },
          ].map((subject, index) => (
            <div
              key={index}
              className="bg-blue-50 rounded-xl shadow-md border border-blue-200 overflow-hidden
              transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
            >
              <img
                src={subject.img}
                alt={subject.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  {subject.name}
                </h3>

                <p className="text-gray-600 text-sm mb-5">{subject.desc}</p>

                <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                  <button
                    onClick={() => joinCourse(subject.name)}
                    className="bg-cyan-500 text-white px-5 py-2 rounded-md hover:bg-blue-900 transition"
                  >
                    Join
                  </button>

                  <button
                    onClick={() => addToCart(subject.name)}
                    className="bg-yellow-500 text-white px-5 py-2 rounded-md hover:bg-blue-900 transition"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Artificial Intelligence */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-4 underline px-4">
          Artificial Intelligence
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
          Explore intelligent systems that simulate human learning and
          decision-making abilities.
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "Artificial Intelligence",
              img: aiImg,
              desc: "Build systems capable of intelligent decision making.",
            },
            {
              name: "Machine Learning",
              img: mlImg,
              desc: "Teach computers to learn patterns and predictions from data.",
            },
          ].map((subject, index) => (
            <div
              key={index}
              className="bg-blue-50 rounded-xl shadow-md border border-blue-200 overflow-hidden
              transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
            >
              <img
                src={subject.img}
                alt={subject.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  {subject.name}
                </h3>

                <p className="text-gray-600 text-sm mb-5">{subject.desc}</p>

                <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                  <button
                    onClick={() => joinCourse(subject.name)}
                    className="bg-cyan-500 text-white px-5 py-2 rounded-md hover:bg-blue-900 transition"
                  >
                    Join
                  </button>

                  <button
                    onClick={() => addToCart(subject.name)}
                    className="bg-yellow-500 text-white px-5 py-2 rounded-md hover:bg-blue-900 transition"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modern Technologies */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-4 underline px-4">
          Modern Technologies
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
          Discover advanced technologies shaping the future of computing and
          digital innovation.
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "Cyber Security",
              img: cyberImg,
              desc: "Protect systems and data from cyber threats and attacks.",
            },
            {
              name: "Cloud Computing",
              img: cloudImg,
              desc: "Learn cloud infrastructure, storage, and distributed computing.",
            },
            {
              name: "Internet of Things (IoT)",
              img: iotImg,
              desc: "Connect smart devices and build intelligent IoT systems.",
            },
            {
              name: "Computer Graphics",
              img: graphicsImg,
              desc: "Create visual effects, 3D graphics, and digital images.",
            },
          ].map((subject, index) => (
            <div
              key={index}
              className="bg-blue-50 rounded-xl shadow-md border border-blue-200 overflow-hidden
              transition-all duration-500 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
            >
              <img
                src={subject.img}
                alt={subject.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  {subject.name}
                </h3>

                <p className="text-gray-600 text-sm mb-5">{subject.desc}</p>

                <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                  <button
                    onClick={() => joinCourse(subject.name)}
                    className="bg-cyan-500 text-white px-5 py-2 rounded-md hover:bg-blue-900 transition"
                  >
                    Join
                  </button>

                  <button
                    onClick={() => addToCart(subject.name)}
                    className="bg-yellow-500 text-white px-5 py-2 rounded-md hover:bg-blue-900 transition"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
