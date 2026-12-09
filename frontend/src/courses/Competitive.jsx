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
          Learn Competitive Courses
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
          Prepare for competitive exams with expertly designed courses that
          focus on conceptual understanding, problem-solving techniques, and
          exam-oriented strategies. Strengthen your knowledge, improve your
          performance, and build the confidence needed to achieve success in
          various national and professional examinations.{" "}
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "UPSC",
              img: programmingImg,
              desc: "Learn about UPSC exam preparation and core principles.",
            },
            {
              name: "SSC",
              img: webDevImg,
              desc: "Learn about SSC exam preparation and core principles.",
            },
            {
              name: "Banking Exams (IBPS, SBI, RBI)",
              img: mobileDevImg,
              desc: "Learn about banking exam preparation and core principles.",
            },
            {
              name: "Railway Exams (RRB)",
              img: dsaImg,
              desc: "Learn about Railway exam preparation and core principles.",
            },
            {
              name: "Defence Exams (NDA, CDS, AFCAT)",
              img: osImg,
              desc: "Learn about Defence exam preparation and core principles.",
            },
            {
              name: "State PSC Exams",
              img: networksImg,
              desc: "Learn about State PSC exam preparation and core principles.",
            },
            {
              name: "Teaching Exams (CTET, TET)",
              img: seImg,
              desc: "Learn about teaching exam preparation and core principles.",
            },
            {
              name: "Police Recruitment Exams",
              img: dbmsImg,
              desc: "Learn about police recruitment exam preparation and core principles.",
            },
            {
              name: "NEET",
              img: dataScienceImg,
              desc: "Learn about NEET exam preparation and core principles.",
            },
            {
              name: "JEE",
              img: bigDataImg,
              desc: "Learn about JEE exam preparation and core principles.",
            },
            {
              name: "CLAT",
              img: aiImg,
              desc: "Learn about CLAT exam preparation and core principles.",
            },
            {
              name: "CUET",
              img: mlImg,
              desc: "Learn about CUET exam preparation and core principles.",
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
