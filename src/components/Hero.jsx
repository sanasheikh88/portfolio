import React from "react";

const Hero = () => (
  <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20">
    {/* LEFT SIDE TEXT */}
    <div>
      <h2 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400">
        FRONTEND DEVELOPER
      </h2>
      <p className="mt-4 text-lg">
        I am Sana - <span className="text-blue-400">web-developer</span> with a passion
        for creating beautiful and responsive websites.
      </p>
      <a href="#portfolio">
        <button className="mt-6 px-6 py-2 border border-blue-400 text-white rounded-full hover:bg-blue-500 transition-all">
          VIEW MY WORK
        </button>
      </a>
    </div>

    {/* RIGHT SIDE: IMAGE WITH BACKGROUND TEXT BEHIND IT */}
    <div className="relative w-72 h-auto mt-10 md:mt-0">
      {/* 🔹 Background text behind image */}
      <div className="absolute inset-0 text-purple-300 opacity-10 text-sm md:text-base leading-relaxed z-0 whitespace-pre-wrap p-2">
        {`<html>
.container {
  display: flex;
}
console.log("Hello World");
npm install
`}
      </div>

      {/* 🔹 Image in front */}
      <img
        src="../src/assets/img.png"
        alt="Sana"
        className="relative z-10 w-full h-auto"
      />
    </div>
  </section>
);

export default Hero;
