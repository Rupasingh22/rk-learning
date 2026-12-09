import React, { useEffect, useState } from "react";
import heroImg from "../assets/Images/5.jpg";

import historyImg from "../assets/Images/1.jpg";
import geographyImg from "../assets/Images/2.jpg";
import politicalImg from "../assets/Images/3.jpg";
import sociologyImg from "../assets/Images/4.jpg";
import psychologyImg from "../assets/Images/5.jpg";
import economicsImg from "../assets/Images/6.jpg";
import DevelopmentImg from "../assets/Images/7.jpg";
import psychology from "../assets/Images/8.jpg";
import philosophyImg from "../assets/Images/9.jpg";
import englishLitImg from "../assets/Images/1.jpg";
import hindiLitImg from "../assets/Images/2.jpg";
import otherImg from "../assets/Images/3.jpg";
import fineArtsImg from "../assets/Images/4.jpg";
import musicImg from "../assets/Images/5.jpg";
import danceImg from "../assets/Images/6.jpg";
import theatreImg from "../assets/Images/7.jpg";
import journalismImg from "../assets/Images/8.jpg";
import archaeologyImg from "../assets/Images/9.jpg";

export default function Art() {
  const text = "IN ARTS WE PROVIDE THAT COURSES";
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

  const subjects = [
    {
      name: "History",
      img: historyImg,
      desc: "Learn past civilizations, cultures, wars, revolutions, and historical events worldwide.",
    },
    {
      name: "Geography",
      img: geographyImg,
      desc: "Study earth landscapes, climate patterns, environment, and human geographical activities.",
    },
    {
      name: "Political Science",
      img: politicalImg,
      desc: "Understand governments, political systems, constitutions, global politics, and policies.",
    },
    {
      name: "Sociology",
      img: sociologyImg,
      desc: "Explore society, culture, relationships, communities, and human social behavior patterns.",
    },
    {
      name: "Psychology",
      img: psychologyImg,
      desc: "Study human mind, emotions, personality development, and behavioral psychology concepts.",
    },
  ];

  const addToCart = (course) => {
    setCart([...cart, course]);
    alert(course + " added to cart");
  };

  const joinCourse = (course) => {
    alert("You joined " + course + " course");
  };

  return (
    <>
      {/* SOCIAL SCIENCES */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-4 underline px-4">
          Social Sciences
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
          Explore social science subjects to understand society, history,
          culture, governance, geography, and human behavior deeply.
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {subjects.map((subject, index) => (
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
      {/* ECONOMICS & SOCIETY */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-4 underline px-4">
          Economics & Society
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
          Learn how economic systems and social structures work together to
          shape modern societies and global development.
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "Economics",
              img: economicsImg,
              desc: "Study markets, trade, resources, finance systems, and economic growth.",
            },
            {
              name: "Development Studies",
              img: DevelopmentImg,
              desc: "Explore society, culture, relationships, communities, and social behavior.",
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
      {/* PSYCHOLOGY & PHILOSOPHY */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-4 underline px-4">
          Psychology & Philosophy
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
          Understand human thinking, emotions, behavior, and explore deep
          questions about life, knowledge, and human existence.
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "Psychology",
              img: psychology,
              desc: "Study human mind, emotions, personality, behavior, and mental processes.",
            },
            {
              name: "Philosophy",
              img: philosophyImg,
              desc: "Explore ideas about life, ethics, knowledge, reasoning, and existence.",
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
      {/* LANGUAGES & LITERATURE */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-4 underline px-4">
          Languages & Literature
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
          Explore language, storytelling, poetry, and classic literary works
          that shaped cultures, creativity, and human expression across
          generations.
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "English Literature",
              img: englishLitImg,
              desc: "Study classic novels, poetry, drama, and influential English literary works.",
            },
            {
              name: "Hindi Literature",
              img: hindiLitImg,
              desc: "Explore Hindi poetry, novels, stories, and rich Indian literary traditions.",
            },
            {
              name: "Other Literature",
              img: otherImg,
              desc: "Explore Hindi poetry, novels, stories, and rich Indian literary traditions.",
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
      {/* CREATIVE & PERFORMING ARTS */}
      <section className="py-16 bg-white">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-4 underline px-4">
          Creative & Performing Arts
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 px-6">
          Discover creativity through visual arts, music, performance, media,
          cultural heritage, and communication studies.
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {[
            {
              name: "Fine Arts",
              img: fineArtsImg,
              desc: "Explore painting, drawing, sculpture, and creative visual expression.",
            },
            {
              name: "Music",
              img: musicImg,
              desc: "Learn vocal and instrumental music, rhythm, melody, and performance.",
            },
            {
              name: "Dance",
              img: danceImg,
              desc: "Study classical and modern dance styles and artistic movement.",
            },
            {
              name: "Theatre",
              img: theatreImg,
              desc: "Understand acting, stage performance, storytelling, and drama production.",
            },
            {
              name: "Journalism & Mass Communication",
              img: journalismImg,
              desc: "Learn media reporting, broadcasting, communication, and journalism skills.",
            },
            {
              name: "Archaeology",
              img: archaeologyImg,
              desc: "Study ancient civilizations, artifacts, excavation, and historical discoveries.",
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
