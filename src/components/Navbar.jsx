import React from "react";

const Navbar = () => (
  <nav className="p-4 flex justify-between items-center">
    <h1 className="text-lg font-bold">SANA SHEIKH</h1>
    <div className="space-x-4">
      <a href="#services" className="text-blue-400">SERVICES</a>
      <a href="#technologies">TECHNOLOGIES</a>
      <a href="#portfolio">PROJECT</a>
    </div>
  </nav>
);

export default Navbar;