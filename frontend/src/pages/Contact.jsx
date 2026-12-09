import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="py-16 bg-white">
      {/* Heading */}
      <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900 mb-12 underline px-4">
        Contact Us
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-2 px-4 sm:px-6">
        
        {/* LEFT SIDE CONTACT INFO */}
        <div className="bg-blue-50 p-6 sm:p-8 rounded-xl shadow-md border border-blue-200">
          <h3 className="text-2xl font-bold text-blue-900 mb-6">
            Get In Touch
          </h3>

          <p className="text-gray-700 mb-6">
            If you have any questions about our courses or learning programs,
            feel free to contact us. Our team will respond to you as soon as
            possible.
          </p>

          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="bg-cyan-500 text-white p-4 rounded-md">
                <FaPhoneAlt />
              </div>
              <div>
                <h4 className="font-bold text-blue-900">Phone</h4>
                <p className="text-gray-600">+91 9153832633</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-cyan-500 text-white p-4 rounded-md">
                <FaEnvelope />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-blue-900">Email</h4>
                <p className="text-gray-600 break-all sm:break-normal">rupasingh10456@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-cyan-500 text-white p-4 rounded-md">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4 className="font-bold text-blue-900">Location</h4>
                <p className="text-gray-600">Pune, Maharashtra, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE CONTACT FORM */}
        <div className="bg-blue-50 p-6 sm:p-8 rounded-xl shadow-md border border-blue-200">
          <h3 className="text-2xl font-bold text-blue-900 mb-6">
            Send Us A Message
          </h3>

          <form
            action="https://formsubmit.co/yourmail@gmail.com"
            method="POST"
            className="space-y-5"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full p-3 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-yellow-500 text-blue-900 placeholder-blue-900"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full p-3 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-yellow-500 text-blue-900 placeholder-blue-900"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="w-full p-3 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-yellow-500 text-blue-900 placeholder-blue-900"
            />

            <textarea
              name="message"
              rows="4"
              placeholder="Your Message"
              required
              className="w-full p-3 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-yellow-500 text-blue-900 placeholder-blue-900"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-cyan-500 text-white py-3 rounded-md font-medium hover:bg-blue-900 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;