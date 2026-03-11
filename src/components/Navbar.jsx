import React, { useState } from 'react';
import { Link } from "react-scroll";
import { FiMenu } from "react-icons/fi";
import { MdClose } from "react-icons/md";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  // Reusable list to keep code DRY (Don't Repeat Yourself)
  const navItems = [
    { title: "Home", link: "home" },
    { title: "Projects", link: "projects" },
    // { title: "Resume", link: "resume" },
    // { title: "Contact", link: "contact" },
  ];

  return (
    <div className="w-full h-24 sticky top-0 z-50 bg-bodyColor mx-auto flex justify-between items-center font-titleFont border-b-[1px] border-b-gray-600 px-4">
      {/* Logo Placeholder */}
      <div className="text-white font-bold text-xl">
        MyPortfolio
      </div>

      {/* Desktop Navigation */}
    <ul className="hidden md:inline-flex items-center gap-6 lg:gap-10">
    {navItems.map((item) => (
        <li key={item.title} className="text-base font-normal text-gray-400 tracking-wide cursor-pointer hover:text-designColor duration-300">
        <Link activeClass="active" to={item.link} spy={true} smooth={true} offset={-70} duration={500}>
            {item.title}
        </Link>
        </li>
    ))}
    </ul>

      {/* Mobile Menu Icon */}
      <span
        onClick={() => setShowMenu(!showMenu)}
        className="text-xl md:hidden bg-black w-10 h-10 inline-flex items-center justify-center rounded-full text-designColor cursor-pointer"
      >
        <FiMenu />
      </span>

      {/* Mobile Menu Sidebar */}
      {showMenu && (
        <div className="w-[80%] h-screen absolute top-0 left-0 bg-gray-900 p-8 z-50">
          <div className="flex flex-col gap-8 py-2 relative">
            <h2 className="text-white font-titleFont mt-4 text-xl">Menu</h2>
            <ul className="flex flex-col gap-6">
              {navItems.map((item) => (
                <li key={item.title} className="text-base font-normal text-gray-400 tracking-wide cursor-pointer hover:text-designColor duration-300">
                  <Link 
                    onClick={() => setShowMenu(false)} 
                    activeClass="active" 
                    to={item.link} 
                    spy={true} 
                    smooth={true} 
                    offset={-70} 
                    duration={500}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
            <span
              onClick={() => setShowMenu(false)}
              className="absolute top-4 right-0 text-gray-400 hover:text-designColor duration-300 text-2xl cursor-pointer"
            >
              <MdClose />
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;