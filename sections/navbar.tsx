"use client";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMenuOpen]);

  return (
    <nav className="px-6 sm:px-8 lg:px-16 xl:px-24 py-5 sm:py-6 relative z-50 bg-[#fcf9f4] font-libre">
      <div className="flex justify-between items-center">
        {/* Mobile: Hamburger (Left) */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="lg:hidden flex flex-col justify-center items-start gap-1.5 w-8 h-8 group"
          aria-label="Open menu"
        >
          <span className="block w-8 h-[1.5px] bg-[#1a2e1a] transition-all duration-300 group-hover:w-6" />
          <span className="block w-8 h-[1.5px] bg-[#1a2e1a] transition-all duration-300" />
        </button>

        {/* Desktop: Logo (Left) */}
        <a href="/" className="hidden lg:block text-2xl font-semibold text-[#364841] tracking-tight hover:opacity-80 transition-opacity">
         Dr. Maya Reynolds
        </a>

        {/* Mobile: Logo (Right) */}
        <a href="/" className="lg:hidden text-xl sm:text-2xl font-semibold text-[#364841] tracking-tight">
          Dr. Maya Reynolds
        </a>

        {/* Desktop: Links (Right) */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-12">
          <a href="/blog" className="text-base xl:text-lg text-[#364841] hover:opacity-70 transition-opacity">
            Blog
          </a>
          <a href="/contact" className="text-base xl:text-lg text-[#364841] hover:opacity-70 transition-opacity">
            Contact
          </a>
        </div>
      </div>

      {/* Full Screen Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-[#f9f7f2] z-50 flex flex-col transition-all duration-500 ease-in-out ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
      >
        {/* Overlay Header */}
        <div className="px-6 sm:px-8 py-5 sm:py-6 flex justify-between items-center">
          {/* Close Button (Left) */}
          <button
            onClick={() => setIsMenuOpen(false)}
            className="flex flex-col justify-center items-center w-8 h-8"
            aria-label="Close menu"
          >
            {/* Thin X Icon */}
            <div className="relative w-6 h-6">
              <span className="absolute top-1/2 left-0 w-full h-[1px] bg-[#364841] -translate-y-1/2 rotate-45 transform" />
              <span className="absolute top-1/2 left-0 w-full h-[1px] bg-[#364841] -translate-y-1/2 -rotate-45 transform" />
            </div>
          </button>

          {/* Logo (Right) */}
          <a href="/" onClick={() => setIsMenuOpen(false)} className="text-xl sm:text-2xl font-semibold text-[#364841] tracking-tight">
        Dr. Maya Reynolds
          </a>
        </div>

        {/* Overlay Content */}
        <div className="flex-1 flex flex-col justify-center items-center gap-6">
          <a
            href="/blog"
            onClick={() => setIsMenuOpen(false)}
            className="text-4xl text-[#1a2e1a] font-medium hover:opacity-70 transition-opacity"
          >
            Blog
          </a>
          <a
            href="/contact"
            onClick={() => setIsMenuOpen(false)}
            className="text-4xl text-[#364841] font-medium hover:opacity-70 transition-opacity"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;