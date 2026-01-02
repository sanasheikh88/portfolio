import React from "react";
import html from '../assets/html.png';
import css from '../assets/css.png';
import js from '../assets/js.png';
import tailwind from '../assets/tailwind.png';
import npm from '../assets/npm.png';
import git from '../assets/git.png';

const skills = [
  { src: html, name: 'HTML' },
  { src: css, name: 'CSS' },
  { src: js, name: 'JavaScript' },
  { src: tailwind, name: 'Tailwind CSS' },
  { src: npm, name: 'NPM' },
  { src: git, name: 'Git' },
];

const Skills = () => (
  <section id="technologies" className="px-10 py-10 text-center">
   <h3 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-400 mb-4">
  SKILLS
</h3>
    <p className="text-lg mb-6">The skills, tools and technologies I use:</p>
    <div className="flex flex-wrap justify-center gap-8 text-4xl">
      {skills.map(({ src, name }) => (
        <img key={name} src={src} alt={name} className="h-12" />
      ))}
    </div>
  </section>
);

export default Skills;
