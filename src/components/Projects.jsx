// src/components/Projects.jsx
import React from "react";

const projects = [
  {
    title: "AI Copilot Powered Chatbot",
    description:
      "Built a functional chatbot using vanilla JavaScript, HTML, and CSS. Integrated OpenAI GPT-3.5-turbo using Fetch API to simulate real-time conversations with error handling and a responsive UI.",
    tags: ["HTML", "CSS", "JavaScript", "OpenAI API", "Fetch API"]
  },
  {
    title: "Listify Homes",
    description:
      "JWT-based login & registration with property listings. Authenticated users can book, add, or manage properties using a secure RESTful backend with Node, Express, and MongoDB.",
    tags: ["Node.js", "Express.js", "MongoDB", "REST API", "JWT", "HTML", "CSS", "JS"]
  }
];

const Projects = () => (
  <section id="portfolio" className="px-6 md:px-10 py-20 text-center bg-[#0F1117]">
    <h3 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-400 mb-15">
      PROJECTS
    </h3>

    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
      {projects.map((proj, idx) => (
        <div
          key={idx}
          className="bg-[#1a1c23] p-6 rounded-xl text-left shadow-lg border border-gray-700 hover:shadow-xl transition-transform hover:scale-[1.03]"
        >
          <h4 className="text-2xl font-bold text-white mb-2">{proj.title}</h4>
          <p className="text-gray-400 mb-4">{proj.description}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {proj.tags.map((tag, i) => (
              <span
                key={i}
                className="bg-gradient-to-r from-purple-600 to-blue-500 text-white text-xs px-3 py-1 rounded-full font-medium shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
