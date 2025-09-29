import React from 'react';
import Image from 'next/image';

interface NavbarProps {
  onNavigate?: (page: string) => void;
}

const Navbar = ({ onNavigate }: NavbarProps) => {
  return (
    <nav className="bg-blue-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
        
          <div className="flex-shrink-0 flex items-center">
            <div className="text-white font-bold text-xl flex items-center space-x-3">
              <Image
                src="/download (4).jpeg"
                alt="Logo"
                width={40}
                height={40}
                className="rounded-full object-cover"
              />
              <span className="bg-blue-800 px-3 py-1 rounded-md">SELEKSI ASPRAK</span>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button
                onClick={() => onNavigate && onNavigate('home')}
                className="text-white hover:bg-blue-700 hover:text-blue-100 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
              >
                Home
              </button>
              <button
                onClick={() => onNavigate && onNavigate('about')}
                className="text-white hover:bg-blue-700 hover:text-blue-100 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
              >
                About
              </button>
              <button
                onClick={() => onNavigate && onNavigate('contact')}
                className="text-white hover:bg-blue-700 hover:text-blue-100 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
              >
                Contact
              </button>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-4 flex items-center space-x-3">
              <button className="text-blue-600 bg-white hover:bg-blue-50 px-4 py-2 rounded-md text-sm font-medium transition duration-300 border border-white">
                Login
              </button>
              <button className="bg-blue-800 hover:bg-blue-900 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-300">
                Sign Up
              </button>
            </div>
          </div>


          <div className="md:hidden">
            <button
              type="button"
              className="text-white hover:text-blue-200 hover:bg-blue-700 p-2 rounded-md"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

    
    </nav>
  );
};

export default Navbar;