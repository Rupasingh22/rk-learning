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
          Develope Your Skills
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
        Enhance your knowledge and unlock your potential with industry-relevant skills designed for today's evolving world. From technical expertise to problem-solving and critical thinking, our courses help you build confidence, gain practical experience, and achieve your personal and professional goals.        </p>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "Communication Skills",
              img: programmingImg,
              desc: "Enhance your communication abilities through effective verbal and written expression.",
            },
            {
              name: "Personality Development",
              img: webDevImg,
              desc: "Develop a strong and confident personality through self-awareness and personal growth.",
            },
            {
              name: "Leadership Skills",
              img: mobileDevImg,
              desc: "Cultivate leadership abilities and team management skills for professional success.",
            },
            {
              name: "Public Speaking",
              img: dsaImg,
              desc: "Learn to communicate effectively in front of an audience.",
            },
            {
              name: "Time Management",
              img: osImg,
              desc: "Learn Time management techniques for improved productivity.",
            },
            {
              name: "Digital Marketing",
              img: networksImg,
              desc: "Learn digital marketing strategies and techniques.",
            },
            {
              name: "Graphic Designing",
              img: seImg,
              desc: "Learn graphic design principles and techniques for creating visually appealing content.",
            },
            {
              name: "Content Writing",
              img: dbmsImg,
              desc: "Learn about Content Writing.",
            },
            {
              name: "Video Editing",
              img: dataScienceImg,
              desc: "Learn video editing techniques and software for creating engaging content.",
            },
            {
              name: "Web Development",
              img: bigDataImg,
              desc: "Learn web development technologies and frameworks for building modern websites.",
            },
            {
              name: "Data Analytics",
              img: aiImg,
              desc: "Learn to analyze and interpret complex data to gain insights.",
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
