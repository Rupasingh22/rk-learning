import React from "react";
import { motion } from "framer-motion";

import t1 from "../assets/Images/1.jpg";
import t2 from "../assets/Images/2.jpg";
import t3 from "../assets/Images/3.jpg";
import t4 from "../assets/Images/4.jpg";
import t5 from "../assets/Images/5.jpg";
import heroImg from "../assets/Images/5.jpg";

// Testimonial data
const testimonials = [
  {
    name: "Gabrielle Williams",
    role: "CEO and Co-founder of ABC Company",
    text: "Creative geniuses who listen, understand, and craft captivating visuals - an agency that truly understands our needs.",
    img: t1,
  },
  {
    name: "Samantha Johnson",
    role: "CEO and Co-founder of ABC Company",
    text: "Exceeded our expectations with innovative designs that brought our vision to life - a truly remarkable creative agency.",
    img: t2,
  },
  {
    name: "Natalie Martinez",
    role: "CEO and Co-founder of ABC Company",
    text: "From concept to execution, their creativity knows no bounds - a game-changer for our brand’s success.",
    img: t3,
  },
  {
    name: "Victoria Thompson",
    role: "CEO and Co-founder of ABC Company",
    text: "A refreshing and imaginative agency that consistently delivers exceptional results - highly recommended for any project.",
    img: t4,
  },
  {
    name: "John Peter",
    role: "CEO and Co-founder of ABC Company",
    text: "Their team’s artistic flair and strategic approach resulted in remarkable campaigns - a reliable creative partner.",
    img: t5,
  },
];

const Testimonials = () => {

  const continuousTestimonials = [...testimonials, ...testimonials];

  return (
    <>
      {/* TESTIMONIAL SECTION */}
      <section className="py-16 bg-white overflow-hidden">
        <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 text-center mb-12 underline px-4">
          What Our Students Say
        </h2>
      {/* First Row: Right to Left */}
      <div className="overflow-hidden">
        <motion.div
          className="flex space-x-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        >
          {continuousTestimonials.map((t, i) => (
            <div
              key={`r1-${i}`}
              className="min-w-[260px] sm:min-w-[300px] bg-blue-50 rounded-lg p-6 shadow-md border border-blue-200"
            >
              <p className="text-gray-800 mb-4">“{t.text}”</p>
              <div className="flex items-center space-x-3">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-blue-900 font-bold">{t.name}</h4>
                  <p className="text-gray-500 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Second Row: Left to Right */}
      <div className="overflow-hidden mt-8">
        <motion.div
          className="flex space-x-6"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
        >
          {continuousTestimonials.map((t, i) => (
            <div
              key={`r2-${i}`}
              className="min-w-[260px] sm:min-w-[300px] bg-blue-50 rounded-lg p-6 shadow-md border border-blue-200"
            >
              <p className="text-gray-800 mb-4">“{t.text}”</p>
              <div className="flex items-center space-x-3">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-blue-900 font-bold">{t.name}</h4>
                  <p className="text-gray-500 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
    </>
  );
};

export default Testimonials;