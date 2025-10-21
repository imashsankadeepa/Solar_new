import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MenuIcon, XIcon } from 'lucide-react';
import design3 from '../assets/design.webp'; 
import vista1 from '../assets/vista.png'

// Importing the company logo

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="w-full bg-white shadow-md">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 sm:h-20">
          {/* Left side: mobile menu button + logo */}
          <div className="flex items-center">
            {/* Mobile menu button on the left */}
            <div className="md:hidden mr-3 flex items-center">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-sky-500 focus:outline-none"
              >
                {isOpen ? (
                  <XIcon className="block h-6 w-6 sm:h-8 sm:w-8" />
                ) : (
                  <MenuIcon className="block h-6 w-6 sm:h-8 sm:w-8" />
                )}
              </button>
            </div>

<Link to="/" className="flex items-center">
 <div style={{ display: 'flex', alignItems: 'center', gap: '0px', padding: '0.5rem', backgroundColor: '#ffffffff' }}>
  <img
    src={design3} // Replace with vistaSolarLogo if using the uploaded image
    alt="Vista Solar Energy Logo"
    style={{ width: '64px', height: 'auto', objectFit: 'contain', margin: '0', padding: '0' }}
  />
  <p style={{ fontSize: '1.125rem', fontWeight: 600, color: '#004ab1ff', margin: '0', padding: '0' }}>VISTA SOLAR ENERGY</p>
</div>
</Link>
          </div>

          {/* Desktop menu (right side) */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            <Link
              to="/"
              className="px-3 py-2 rounded-md text-sm lg:text-base font-medium text-gray-700 hover:text-sky-500"
            >
              Home
            </Link>
            <Link
              to="/projects"
              className="px-3 py-2 rounded-md text-sm lg:text-base font-medium text-gray-700 hover:text-sky-500"
            >
              Projects
            </Link>
            <Link
              to="/services"
              className="px-3 py-2 rounded-md text-sm lg:text-base font-medium text-gray-700 hover:text-sky-500"
            >
              Services
            </Link>
            <Link
              to="/about"
              className="px-3 py-2 rounded-md text-sm lg:text-base font-medium text-gray-700 hover:text-sky-500"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="px-3 py-2 rounded-md text-sm lg:text-base font-medium text-gray-700 hover:text-sky-500"
            >
              Contact Us
            </Link>
            <Link
              to="/admin"
              className="ml-4 px-4 py-2 rounded-md text-sm lg:text-base font-medium bg-sky-500 text-white hover:bg-sky-600"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className="block px-3 py-2 rounded-md text-base sm:text-lg font-medium text-gray-700 hover:text-sky-500"
            >
              Home
            </Link>
            <Link
              to="/projects"
              className="block px-3 py-2 rounded-md text-base sm:text-lg font-medium text-gray-700 hover:text-sky-500"
            >
              Projects
            </Link>
            <Link
              to="/services"
              className="block px-3 py-2 rounded-md text-base sm:text-lg font-medium text-gray-700 hover:text-sky-500"
            >
              Services
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2 rounded-md text-base sm:text-lg font-medium text-gray-700 hover:text-sky-500"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2 rounded-md text-base sm:text-lg font-medium text-gray-700 hover:text-sky-500"
            >
              Contact Us
            </Link>
            <Link
              to="/admin"
              className="block px-3 py-2 rounded-md text-base sm:text-lg font-medium bg-sky-500 text-white hover:bg-sky-600"
            >
              Admin
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;