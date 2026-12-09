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

export default function Competitive() {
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
          Learn School Courses
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
          Develop essential knowledge and critical thinking skills through a
          well-structured curriculum covering Mathematics, Science, English,
          Social Studies, and other core subjects. Our courses help students
          strengthen fundamentals, improve problem-solving abilities, and
          prepare confidently for higher education.{" "}
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "Middle School",
              img: programmingImg,
              desc: "Learn All subjects of middle school curriculum.",
            },
            {
              name: "High School",
              img: webDevImg,
              desc: "Learn All subjects of high school curriculum.",
            },
            {
              name: "Secondary Education",
              img: mobileDevImg,
              desc: "Learn All subjects of secondary education curriculum.",
            },
            {
              name: "Higher Secondary Science",
              img: dsaImg,
              desc: "Learn all subjects of higher secondary science curriculum.",
            },
            {
              name: "Higher Secondary Commerce",
              img: osImg,
              desc: "Learn all subjects of higher secondary commerce curriculum.",
            },
            {
              name: "Higher Secondary Arts",
              img: networksImg,
              desc: "Learn all subjects of higher secondary arts curriculum.",
            },
            {
              name: "Mathematics",
              img: seImg,
              desc: "Learn all subjects of mathematics curriculum.",
            },
            {
              name: "Science",
              img: dbmsImg,
              desc: "Learn all subjects of science curriculum.",
            },
            {
              name: "Social Studies",
              img: dataScienceImg,
              desc: "Learn all subjects of social studies curriculum.",
            },
            {
              name: "English Language",
              img: bigDataImg,
              desc: "Learn all subjects of English language curriculum.",
            },
            {
              name: "Computer Education",
              img: aiImg,
              desc: "Learn all subjects of computer education curriculum.",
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
