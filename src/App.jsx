import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";

function App() {
  return (
    <div className="bg-[#0F1117] text-white min-h-screen font-sans">
      <Navbar />
      <Hero />
      <hr className="border-t border-gray-600 w-5/5 mx-auto my-8" />
      <Skills />
      <hr className="border-t border-gray-600 w-5/5 mx-auto my-8" />
      <Projects />
    </div>
  );
}

export default App;