import React from "react";

const Contact = () => (
  <section id="contact" className="px-10 py-20 bg-[#0C0E13]">
    <div className="md:flex justify-between items-start">
      <div className="md:w-1/2">
        <h4 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-400 mb-4">
          DO YOU HAVE A PROJECT TO DISCUSS?
        </h4>
        <p className="text-xl mb-4">GET IN TOUCH</p>
        <p>CONTACT</p>
        <a href="mailto:web.smm.zty@gmail.com" className="text-blue-400">sanasheikh98600@gmail.com</a>
        <div className="flex gap-4 mt-2 text-xl">
          <i className="fab fa-linkedin"></i>
          <i className="fab fa-facebook"></i>
          <i className="fab fa-instagram"></i>
          <i className="fab fa-whatsapp"></i>
          <i className="fab fa-telegram"></i>
        </div>
      </div>
      <form className="md:w-1/2 space-y-4 mt-10 md:mt-0">
        <div>
          <label>Name</label>
          <input type="text" className="w-full bg-transparent border border-gray-600 p-2 rounded-md" />
        </div>
        <div>
          <label>Email</label>
          <input type="email" className="w-full bg-transparent border border-gray-600 p-2 rounded-md" />
        </div>
        <div>
          <label>Message</label>
          <textarea rows="4" className="w-full bg-transparent border border-gray-600 p-2 rounded-md" />
        </div>
        <button className="bg-gradient-to-r from-blue-500 to-pink-500 px-6 py-2 rounded-md text-white hover:opacity-80 transition-all">
          SEND
        </button>
      </form>
    </div>
  </section>
);

export default Contact;