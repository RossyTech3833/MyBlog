import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg w-full">
      {/* Logo & Toggle */}
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-4">
        
        {/* Logo */}
        <div>
          <h1 className="text-black font-serif text-4xl sm:text-6xl">
            <span className="text-red-700 italic">R</span>OSSY
          </h1>
          <p className="text-blue-500 italic text-sm sm:text-base">MyBlog</p>
        </div>

        {/* Hamburger Button (Mobile) */}
        <button
          className="md:hidden text-3xl text-black"
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Slogan */}
      <p className="text-red-700 text-sm uppercase text-center px-4">
        latest Nigeria news headline-breaking news today
      </p>

      <hr className="w-[200px] sm:w-[400px] mx-auto opacity-20 mt-2" />

      {/* Desktop Menu */}
      <div className="hidden md:flex justify-center bg-black text-white gap-6 p-3 text-xs sm:text-sm uppercase mt-4">
        <Link to="/" className="hover:text-red-400">Home</Link>
        <Link to="/category/Entertainment" className="hover:text-red-400">Entertainment</Link>
        <Link to="/category/News" className="hover:text-red-400">News</Link>
        <Link to="/category/Extra" className="hover:text-red-400">Extra</Link>
        <Link to="/category/DailyTravel" className="hover:text-red-400">Daily Travel & Scholarship Tips</Link>
        <Link to="/category/Religion" className="hover:text-red-400">Religion</Link>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black text-white flex flex-col gap-4 p-4 text-sm uppercase mt-3">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/category/Entertainment" onClick={() => setOpen(false)}>Entertainment</Link>
          <Link to="/category/News" onClick={() => setOpen(false)}>News</Link>
          <Link to="/category/Extra" onClick={() => setOpen(false)}>Extra</Link>
          <Link to="/category/DailyTravel" onClick={() => setOpen(false)}>Daily Travel & Scholarship Tips</Link>
          <Link to="/category/Religion" onClick={() => setOpen(false)}>Religion</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
