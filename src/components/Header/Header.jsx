import React, { useState } from "react";
import logo from "../../assets/logo/logo.png";
import { FiShoppingBag, FiMenu, FiX } from "react-icons/fi";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full px-4 md:px-10 py-3 bg-white">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <img src={logo} alt="Logo" className="w-24 md:w-32" />

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8 items-center font-inter text-gray-700 text-[16px]">
            <li><a href="#">Home</a></li>
            <li>
              <select name="category" className="outline-none bg-transparent">
                <option value="">Category</option>
              </select>
            </li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>

            {/* Shopping Bag Icon with Count */}
            <li className="relative border border-gray-400 rounded-full p-2 flex items-center justify-center">
              <a href="#">
                <FiShoppingBag size={20} />
              </a>
              <span className="absolute bottom-0 right-0 translate-x-1 translate-y-1 bg-red-500 text-white text-[10px] px-[4px] rounded-full font-bold">
                2
              </span>
            </li>

            <li>
              <button className="bg-gradient-to-b from-[#175DA9] to-[#2B83E2] rounded-xl px-6 py-1.5 text-white font-inter text-[16px]">
                Login
              </button>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-2xl text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-3">
          <ul className="flex flex-col gap-4 font-inter text-gray-700 text-[15px]">
            <li><a href="#">Home</a></li>
            <li>
              <select name="category" className="outline-none bg-transparent">
                <option value="">Category</option>
              </select>
            </li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>

            {/* Mobile Cart */}
            <li className="relative w-fit border mx-auto border-gray-400 rounded-full p-2 flex items-center justify-center">
              <a href="#">
                <FiShoppingBag size={18} />
              </a>
              <span className="absolute bottom-0 right-0 translate-x-1 translate-y-1 bg-red-500 text-white text-[9px] px-[4px] rounded-full font-bold">
                2
              </span>
            </li>

            <li>
              <button className="w-1/2 bg-gradient-to-b from-[#175DA9] to-[#2B83E2] rounded-xl px-6 py-2 text-white font-inter text-[16px]">
                Login
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
