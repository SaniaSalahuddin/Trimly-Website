"use client"
import Image from "next/image";
import React, { useState } from "react";
import Link from "next/link";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-purple-800 text-white shadow-md z-50">
      <div className="flex justify-between items-center h-20 px-5">
        {/* Logo */}
        <div className="logo flex gap-4">
          <div className="img">
          <Image  className='w-[45px] h-[45px] invert-100' src="/data.png"></Image></div>
          <div className="head"><Link href="/">
            <h1 className="text-4xl font-bold hover:text-purple-200 font-sans">
            Trimly
            </h1>
          </Link></div>
        </div>

        {/* Hamburger button (mobile only) */}
        <button
          className="md:hidden flex flex-col space-y-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-5 items-center">
          <Link href="/" className="text-xl hover:text-pink-300 duration-150">
            Home
          </Link>
          <Link href="/about" className="text-xl hover:text-pink-300 duration-150">
            About
          </Link>
          <Link href="/shorten" className="text-xl hover:text-pink-300 duration-150">
            Shorten
          </Link>
          <Link href="/contact" className="text-xl hover:text-pink-300 duration-150">
            Contact Us
          </Link>
          <Link
            href="/shorten"
            className="text-xl hover:bg-purple-400 duration-150 cursor-pointer bg-purple-600 py-2 px-5 rounded-xl font-bold text-white"
          >
            Try Now
          </Link>
         <Link
  href="https://github.com/"
  className="text-xl hover:bg-purple-400 duration-150 cursor-pointer bg-purple-600 py-2 px-5 rounded-xl h-[50px] flex items-center justify-center gap-2"
>
  <lord-icon
    src="https://cdn.lordicon.com/jjxzcivr.json"
    trigger="hover"
    colors="primary:#ffffff,secondary:#ffffff"
    style={{ width: "50px", height: "50px", strokeWidth: "10" }}
  ></lord-icon>
  <span className="font-bold text-white">GitHub</span>
</Link>

        </ul>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="flex flex-col items-center gap-5 py-5 bg-purple-900 md:hidden">
          <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="/shorten" onClick={() => setIsOpen(false)}>Shorten</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link>
          <Link
            href="/shorten"
            className="bg-purple-600 py-2 px-5 rounded-xl"
            onClick={() => setIsOpen(false)}
          >
            Try Now
          </Link>
          <Link
            href="/github"
            className="bg-purple-600 py-2 px-5 rounded-xl flex items-center justify-center"
            onClick={() => setIsOpen(false)}
          >
            <span>
              <lord-icon
                src="https://cdn.lordicon.com/jjxzcivr.json"
                trigger="hover"
                colors="primary:#ffffff,secondary:#ffffff"
                style={{ width: "30px", height: "30px" }}
              ></lord-icon>
              <span className="ml-2">GitHub</span>
            </span>
          </Link>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
