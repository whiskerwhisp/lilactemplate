"use client";
import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="px-6 sm:px-8 lg:px-16 xl:px-24 py-5 sm:py-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl sm:text-2xl font-semibold text-[#3d4a3a]  hover:opacity-80 transition-opacity">Lilac Template</h1>
        <div className="hidden lg:flex items-center gap-8 xl:gap-12">
          <a href="/blog" className="text-base xl:text-lg text-[#3d4a3a] hover:opacity-70 transition-opacity">Blog</a>
          <a href="/contact" className="text-base xl:text-lg text-[#3d4a3a] hover:opacity-70 transition-opacity">Contact</a>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
          aria-label="Toggle menu">
          <span 
            className={`block w-6 h-0.5 bg-[#3d4a3a] transition-all duration-300 ${
              isMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span 
            className={`block w-6 h-0.5 bg-[#3d4a3a] transition-all duration-300 ${
              isMenuOpen ? 'opacity-0' : ''
            }`}
          />
          <span 
            className={`block w-6 h-0.5 bg-[#3d4a3a] transition-all duration-300 ${
              isMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        
        </button>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden mt-4 pb-4 border-t border-[#e5e2dd] pt-4">
          <div className="flex flex-col gap-4 text-center pt-6">
            <a href="/blog" className="text-base text-[#3d4a3a] hover:opacity-70 transition-opacity "onClick={() => setIsMenuOpen(false)}>
              Blog
            </a>
            <a href="/contact" className="text-base text-[#3d4a3a] hover:opacity-70 transition-opacity"onClick={() => setIsMenuOpen(false)}>
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
