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

export default function Mathematics() {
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
          Learn Mathematics with Us
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
          Master the fundamentals of mathematics and develop strong
          problem-solving skills through structured learning and practical
          exercises. Explore key concepts, logical reasoning, and real-world
          applications that build confidence and support success in academics,
          technology, and everyday life.{" "}
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "Arithmetic",
              img: programmingImg,
              desc: "Learn about fundamental mathematical operations and principles.",
            },
            {
              name: "Algebra",
              img: webDevImg,
              desc: "Study algebraic expressions, equations, and functions.",
            },
            {
              name: "Geometry",
              img: mobileDevImg,
              desc: "Explore shapes, sizes, and properties of space.",
            },
            {
              name: "Trigonometry",
              img: dsaImg,
              desc: "Learn trigonometric functions and their applications.",
            },
            {
              name: "Mensuration",
              img: osImg,
              desc: "Understand the measurement of geometric figures and their properties.",
            },
            {
              name: "Coordinate Geometry",
              img: networksImg,
              desc: "Learn coordinate systems and their applications in geometry.",
            },
            {
              name: "Calculus",
              img: seImg,
              desc: "Study calculus and its applications in various fields.",
            },
            {
              name: "Probability",
              img: dbmsImg,
              desc: "Learn about probability theory and its applications.",
            },
            {
              name: "Statistics",
              img: dataScienceImg,
              desc: "Learn about statistical methods and their applications.",
            },
            {
              name: "Number System",
              img: bigDataImg,
              desc: "Learn about different number systems and their applications.",
            },
            {
              name: "Linear Algebra",
              img: cyberImg,
              desc: "Learn linear algebra and its applications in various fields.",
            },
            {
              name: "Differential Equations",
              img: cloudImg,
              desc: "Learn differential equations and their applications in various fields.",
            },
            {
              name: "Matrices",
              img: iotImg,
              desc: "Learn about matrices and their applications in various fields.",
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
