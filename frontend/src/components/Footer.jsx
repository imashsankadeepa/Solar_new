import React from 'react';
import { Link } from 'react-router-dom';
import { SunIcon, PhoneIcon, MailIcon, MapPinIcon } from 'lucide-react';
const Footer = () => {
  return <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center">
              <SunIcon className="h-8 w-8 text-sky-500" />
              <span className="ml-2 text-xl font-bold">Vista Solar</span>
            </div>
            <p className="mt-4 text-sm text-gray-300">
              Providing clean energy solutions for a sustainable future. We're
              committed to harnessing the power of the sun to create a greener
              planet.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-gray-300 hover:text-white">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2">
              <li className="text-gray-300">Residential Solar Panels</li>
              <li className="text-gray-300">Commercial Solar Solutions</li>
              <li className="text-gray-300">Solar System Maintenance</li>
              <li className="text-gray-300">Energy Consultation</li>
              <li className="text-gray-300">Battery Storage Solutions</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-2">
              <li className="flex items-center text-gray-300">
                <PhoneIcon className="h-5 w-5 mr-2 text-sky-500" />
                <span>+94 0701057956</span>
              </li>
              <li className="flex items-center text-gray-300">
                <MailIcon className="h-5 w-5 mr-2 text-sky-500" />
                <span>info@vistasolar.com</span>
              </li>
              <li className="flex items-center text-gray-300">
                <MapPinIcon className="h-5 w-5 mr-2 text-sky-500" />
                <span>121/1 St Joseph's St, Negombo </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8">
          <p className="text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Vista Solar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;