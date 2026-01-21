"use client";

const Header = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-8 lg:px-16 xl:px-24 py-6">
      <nav className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-white text-2xl">☰</span>
            <span className="text-xl font-semibold text-white">Energy Max</span>
          </div>

          {/* Navigation Links */}
          <ul className="hidden md:flex items-center gap-6">
            <li>
              <a
                href="#solutions"
                className="text-white/90 hover:text-white text-sm transition-colors"
              >
                Solutions
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="text-white/90 hover:text-white text-sm transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#resources"
                className="text-white/90 hover:text-white text-sm transition-colors"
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
