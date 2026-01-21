"use client";

import { useState, useEffect } from "react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-8 lg:px-16 xl:px-24 py-4 transition-all duration-300 ${
        isScrolled ? "bg-gray-50 shadow-md" : "bg-transparent"
      }`}
    >
      <nav className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <span
              className={`text-2xl transition-colors duration-300 ${isScrolled ? "text-gray-900" : "text-white"}`}
            >
              ☰
            </span>
            <span
              className={`text-xl font-semibold transition-colors duration-300 ${isScrolled ? "text-gray-900" : "text-white"}`}
            >
              Energy Max
            </span>
          </div>

          {/* Navigation Links */}
          <ul className="hidden md:flex items-center gap-6">
            <li>
              <a
                href="#solutions"
                className={`text-sm transition-colors ${isScrolled ? "text-gray-600 hover:text-gray-900" : "text-white/90 hover:text-white"}`}
              >
                Solutions
              </a>
            </li>
            <li>
              <a
                href="#about"
                className={`text-sm transition-colors ${isScrolled ? "text-gray-600 hover:text-gray-900" : "text-white/90 hover:text-white"}`}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#resources"
                className={`text-sm transition-colors ${isScrolled ? "text-gray-600 hover:text-gray-900" : "text-white/90 hover:text-white"}`}
              >
                Resources
              </a>
            </li>
          </ul>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-3">
          <button className="border border-blue-500 text-blue-500 bg-transparent hover:bg-blue-500 hover:text-white px-4 py-2 rounded text-sm font-medium transition-colors">
            Use for Free
          </button>
          <button className="bg-blue-500 hover:bg-gray-900 text-white px-4 py-2 rounded text-sm font-medium transition-all duration-300 ease-in-out">
            Contact Us
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
