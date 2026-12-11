import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
/* courses import */
import Computer from "./courses/Computer";
import Science from "./courses/Science";
import Mathematics from "./courses/Mathematics";
import Art from "./courses/Art";
import Commerce from "./courses/Commerce";
import Engineering from "./courses/Engineering";
import Medical from "./courses/Medical";
import Competitive from "./courses/Competitive";
import School from "./courses/School";
import Skill from "./courses/Skill";
import Login from "./pages/login";
import Register from "./pages/Register";
import Dashboard from "./pages/dashboard";
import EnrollCourse from "./pages/EnrollCourse";


function App() {
  return (
    <Router>
      <div className="min-h-screen w-full overflow-x-hidden flex flex-col">
        <Header />

        <main className="flex-grow pt-[72px] lg:pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />

            {/* courses routes */}
            <Route path="/courses/computer" element={<Computer />} />
            <Route path="/courses/science" element={<Science />} />
            <Route path="/courses/mathematics" element={<Mathematics />} />
            <Route path="/courses/art" element={<Art />} />
            <Route path="/courses/commerce" element={<Commerce />} />
            <Route path="/courses/engineering" element={<Engineering />} />
            <Route path="/courses/medical" element={<Medical />} />
            <Route path="/courses/competitive" element={<Competitive />} />
            <Route path="/courses/school" element={<School />} />
            <Route path="/courses/skill" element={<Skill />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/enroll-course" element={<EnrollCourse />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;