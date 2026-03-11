import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import { FaGithub, FaGlobe } from "react-icons/fa"; //
import React from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="w-full h-auto bg-bodyColor text-gray-300 px-4">
      <Navbar />
      
      {/* 1. Hero Section */}
      <section id="home" className="max-w-screen-xl mx-auto py-20 flex flex-col items-center text-center">
        <h1 className="text-5xl font-bold text-white mb-4">
          Hi, I'm <span className="text-designColor">Hamza Ishfaq</span>
        </h1>
        <h2 className="text-2xl font-bold text-white mb-6">Full Stack Developer</h2>
        <p className="max-w-2xl text-lg leading-relaxed">
          I build clean, efficient, and user-focused web applications. 
          Currently focused on building scalable MERN stack projects to solve real-world problems.
        </p>
      </section>

      {/* 2. Projects Section */}
        <section id="projects" className="max-w-screen-xl mx-auto py-20 border-t border-gray-700">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">My Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            
            {/* Project Card */}
            <div className="w-full p-6 bg-[#191b1e] rounded-lg flex flex-col gap-4 group overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/50 hover:scale-105 border border-transparent hover:border-blue-900/30 cursor-pointer">
    {/* Image Container with zoom effect */}
    <div className="w-full h-60 mb-2 overflow-hidden rounded-lg">
      <img 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        src="/Picture1.png" 
        alt="Multi-vendor Ecommerce Store" 
        style={{ imageRendering: 'high-quality' }}
      />
    </div>
    
    <h3 className="text-xl font-bold text-designColor">Multi-vendor Ecommerce Store</h3>
    <p className="text-sm text-gray-400">
      A full-stack project featuring real-time updates and seamless UI.
    </p>
    
    {/* Circular Icon Links */}
    <div className="flex gap-4 mt-auto">
      <a 
        href="https://github.com/HamzaIshfaq123/fullstack-ecommerce-site" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white hover:text-designColor transition-all duration-300 shadow-lg"
      >
        <FaGithub />
      </a>
      <a 
        href="https://fullstack-ecommerce-site-drab.vercel.app/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white hover:text-designColor transition-all duration-300 shadow-lg"
      >
        <FaGlobe />
      </a>
    </div>
  </div>

          {/* You can duplicate this div for more projects */}
          
        </div>
      </section>

      {/* 3. Footer / Contact */}
      <section id="contact" className="max-w-screen-xl mx-auto py-10 border-t border-gray-700 text-center">
        <p className="text-sm">Get in touch: hamzaishfaq472@gmail.com</p>
      </section>
    </div>
    </>
  )
}

export default App
