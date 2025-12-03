import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  // const [showOrderLinks, setShowOrderLinks] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#192436] shadow-sm z-50 px-4 md:px-8 lg:px-20 py-3 flex justify-between items-center border-b border-gray-200">
      {/* Logo */}
      <div className="text-3xl font-extrabold tracking-widest text-[#948979] cursor-pointer select-none">
        <img
          src="./logo2.webp"
          className="h-10 md:h-15"
          style={{ filter: "brightness(12)" }}
          alt="Logo"
        />
      </div>

      {/* Hamburger Menu (mobile) */}
      <div
        className="md:hidden text-[#DFD0B8] text-3xl cursor-pointer transition-colors duration-300 hover:text-[#948979]"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        ☰
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex space-x-15 font-medium text-lg md:text-xl text-white items-center">
        <a href="#home" className="hover:text-[#948979] transition-colors duration-300">
          Home
        </a>
        <a href="#menu" className="hover:text-[#948979] transition-colors duration-300">
          Menu
        </a>
        <a href="#gallery" className="hover:text-[#948979] transition-colors duration-300">
          Gallery
        </a>
        <a href="#about" className="hover:text-[#948979] transition-colors duration-300">
          About Us
        </a>
        {/* <a href="#contact" className="hover:text-[#948979] transition-colors duration-300">
          Contact
        </a> */}

        {/* Order Now Button */}
        {/* <div className="relative">
          <button
            onClick={() => setShowOrderLinks(!showOrderLinks)}
            className="bg-[#DFD0B8] text-[#222831] px-4 py-1.5 rounded-full font-semibold shadow-lg hover:bg-[#948979] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#ad8618]"
          >
            Order Now
          </button>
          {showOrderLinks && (
            <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-lg text-[#213555] font-medium w-28 ring-1 ring-black ring-opacity-5">
              <a
                href="https://www.swiggy.com"
                target="_blank"
                rel="noreferrer"
                className="block px-3 py-2 hover:bg-[#f9f5e7] rounded-t-lg text-sm"
              >
                Swiggy
              </a>
              <a
                href="https://www.zomato.com"
                target="_blank"
                rel="noreferrer"
                className="block px-3 py-2 hover:bg-[#f9f5e7] rounded-b-lg text-sm"
              >
                Zomato
              </a>
            </div>
          )}
        </div> */}
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-14 left-0 w-full bg-white flex flex-col items-center space-y-3 py-4 md:hidden text-[#6B5B4B] font-semibold text-base shadow-lg border-t border-gray-200">
          <a
            href="#home"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#ad8618] transition-colors duration-300 w-full text-center"
          >
            Home
          </a>
          <a
            href="#menu"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#ad8618] transition-colors duration-300 w-full text-center"
          >
            Menu
          </a>
          <a
            href="#gallery"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#ad8618] transition-colors duration-300 w-full text-center"
          >
            Gallery
          </a>
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#ad8618] transition-colors duration-300 w-full text-center"
          >
            About Us
          </a>
          {/* <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#ad8618] transition-colors duration-300 w-full text-center"
          >
            Contact
          </a> */}

          {/* Mobile Order Now */}
          {/* <div className="flex flex-col items-center space-y-2 w-full px-8">
            <button
              onClick={() => setShowOrderLinks(!showOrderLinks)}
              className="bg-[#ad8618] w-full max-w-xs text-white py-2 rounded-full font-semibold shadow-md hover:bg-[#c19c26] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#ad8618]"
            >
              Order Now
            </button>
            {showOrderLinks && (
              <div className="space-y-2 w-full max-w-xs">
                <a
                  href="https://www.swiggy.com"
                  target="_blank"
                  rel="noreferrer"
                  className="block bg-[#f9f5e7] text-[#213555] px-4 py-2 rounded-lg text-center font-medium hover:bg-[#f1e6b4] transition-colors duration-300"
                >
                  Swiggy
                </a>
                <a
                  href="https://www.zomato.com"
                  target="_blank"
                  rel="noreferrer"
                  className="block bg-[#f9f5e7] text-[#213555] px-4 py-2 rounded-lg text-center font-medium hover:bg-[#f1e6b4] transition-colors duration-300"
                >
                  Zomato
                </a>
              </div>
            )}
          </div> */}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

