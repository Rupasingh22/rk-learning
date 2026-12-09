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

export default function Engineering() {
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
          Learn Engineering Courses
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
          Explore the world of engineering through comprehensive courses
          designed to build technical expertise and practical problem-solving
          skills. Learn core engineering principles, modern technologies, and
          industry-relevant concepts that prepare you for innovation, research,
          and successful engineering careers.{" "}
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "Computer Engineering",
              img: programmingImg,
              desc: "Learn computer engineering fundamentals and modern development skills.",
            },
            {
              name: "Mechanical Engineering",
              img: webDevImg,
              desc: "Study mechanical systems, design, and manufacturing processes.",
            },
            {
              name: "Civil Engineering",
              img: mobileDevImg,
              desc: "Learn about infrastructure design, construction, and maintenance.",
            },
            {
              name: "Electrical Engineering",
              img: dsaImg,
              desc: "Learn electrical circuits, power systems, and electronic devices.",
            },
            {
              name: "Electronics Engineering",
              img: osImg,
              desc: "Learn electronics principles and how operating systems manage hardware and processes.",
            },
            {
              name: "Electronics & Telecommunication Engineering",
              img: networksImg,
              desc: "Learn electronics and telecommunication systems.",
            },
            {
              name: "Information Technology (IT)",
              img: seImg,
              desc: "Learnt about software design, development processes, and project management.",
            },
            {
              name: "Chemical Engineering",
              img: dbmsImg,
              desc: "Learn about chemical engineering principles and processes.",
            },
            {
              name: "Aerospace Engineering",
              img: dataScienceImg,
              desc: "Analyze and interpret complex data to gain insights.",
            },
            {
              name: "Automobile Engineering",
              img: bigDataImg,
              desc: "Work with large-scale data processing technologies and systems.",
            },
            {
              name: "Biomedical Engineering",
              img: aiImg,
              desc: "Build systems capable of intelligent decision making.",
            },
            {
              name: "Artificial Intelligence & Data Science",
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
    </>
  );
}
