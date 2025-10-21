import React from 'react';
const Hero = ({
  title,
  subtitle,
  buttonText,
  buttonLink
}) => {
  return <div className="relative bg-gray-900 overflow-hidden">
      {/* Background images with overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent opacity-80 z-10"></div>
        <div className="flex h-full">
          <div className="w-1/2 h-full">
            <img src="/Screenshot_2025-09-23_125944.png" alt="Solar panels on a sunny day" className="w-full h-full object-cover" />
          </div>
          <div className="w-1/2 h-full">
            <img src="/Screenshot_2025-09-23_130004.png" alt="Solar installation worker" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 text-xl text-gray-300">{subtitle}</p>
          <div className="mt-10">
            <a href={buttonLink} className="inline-block bg-sky-500 border border-transparent rounded-md py-3 px-8 text-base font-medium text-white hover:bg-sky-600 transition duration-300">
              {buttonText}
            </a>
          </div>
        </div>
      </div>
    </div>;
};
export default Hero;