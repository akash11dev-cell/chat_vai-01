"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaXmark } from "react-icons/fa6";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



  return (
    <div
      className={`fixed top-0 left-0 right-0 z-999 transition-all duration-400  ease-in-out ${scrolled ? "bg-[#1F2937] shadow-[0 2px 5px 0 rgba(0, 0, 0, .16), 0 2px 10px 0 rgba(0, 0, 0, .12)]" : "bg-transparent"
        }`}
    >
      <div className="container mx-auto py-2 px-5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          {/* <Image
            src='/logos/chat-logo.png'
            alt="logo"
            width={220}
            height={100}
            className="w-17 h-17 cursor-pointer rounded-full"
          /> */}
          <h2 className={`text-4xl font-semibold py-3 text-green-600`}>CahtVai</h2>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-[40px]">
          <ul className={`list-none flex gap-[30px] m-0 p-0 ${scrolled ? "text-white" : "text-gray-900"}`}>
            <li><Link href="/" className="text-[15px] font-medium relative transition-colors duration-300 hover:text-[#4caf50] after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:w-0 after:h-[1px] after:bg-[#4caf50] after:transition-all after:duration-300 hover:after:w-full">Home</Link></li>
            <li><Link href="/features" className="text-[15px] font-medium relative transition-colors duration-300 hover:text-[#4caf50] after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:w-0 after:h-[1px] after:bg-[#4caf50] after:transition-all after:duration-300 hover:after:w-full">Features</Link></li>
            <li><Link href="/privacy" className="text-[15px] font-medium relative transition-colors duration-300 hover:text-[#4caf50] after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:w-0 after:h-[1px] after:bg-[#4caf50] after:transition-all after:duration-300 hover:after:w-full">Privacy</Link></li>
            {/* <li><Link href="/courses">Courses</Link></li> */}
            <li><Link href="/about" className="text-[15px] font-medium relative transition-colors duration-300 hover:text-[#4caf50] after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:w-0 after:h-[1px] after:bg-[#4caf50] after:transition-all after:duration-300 hover:after:w-full">About Us</Link></li>
            <li><Link href="/contact" className="text-[15px] font-medium relative transition-colors duration-300 hover:text-[#4caf50] after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:w-0 after:h-[1px] after:bg-[#4caf50] after:transition-all after:duration-300 hover:after:w-full">Contact</Link></li>
          </ul>

          <Link href={'/users'} className="bg-[#4caf50] text-white border-none py-3.5 px-8 rounded-[30px] text-[14px] cursor-pointer transition-all duration-300 hover:bg-[#43a047] hover:-translate-y-[1px]" style={{ listStyle: 'none' }}>
            Login
          </Link>
        </div>

        {/* Mobile Button */}
        <div
          className={`block lg:hidden text-[26px] cursor-pointer ${scrolled ? 'text-primary' : 'text-primary'}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaXmark /> : '☰' }
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="bg-gray-900 flex flex-col items-center py-5 gap-3.75 lg:hidden">
          <Link href="/" onClick={() => setMenuOpen(false)} className="text-white text-[16px] no-underline">Home</Link>
          <Link href="/tracking" onClick={() => setMenuOpen(false)} className="text-white text-[16px] no-underline">Application Tracking</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="text-white text-[16px] no-underline">Contact</Link>

          <Link href="/users" className="bg-[#4caf50] text-white border-none py-2.5 px-7.5 rounded-[25px] mt-2.5">
            Login
          </Link>
        </div>
      )}
    </div>
  );
};

export default Navbar;