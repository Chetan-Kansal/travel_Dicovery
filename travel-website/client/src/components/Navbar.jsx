import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center group">
          <h1 className={`text-2xl font-bold tracking-tight transition-colors ${scrolled ? 'text-black' : 'text-white'}`}>
            Travel
          </h1>
        </Link>

        {/* Center Links */}
        <ul className="hidden md:flex items-center space-x-10">
          {[
            { name: 'Home', path: '/' },
            { name: 'Destinations', path: '/explore' },
            { name: 'Blog', path: '/blog' },
            { name: 'About', path: '/about' }
          ].map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                className={`text-sm font-medium transition-colors ${scrolled
                  ? 'text-gray-600 hover:text-black'
                  : 'text-white/90 hover:text-white'
                  } ${location.pathname === item.path ? 'font-bold' : ''}`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Button */}
        <div className="hidden md:flex items-center">
          <Link
            to="/itinerary"
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${scrolled
              ? 'bg-black text-white hover:bg-gray-800'
              : 'bg-white text-black hover:bg-gray-100'
              }`}
          >
            Plan Trip
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className={`md:hidden ${scrolled ? 'text-black' : 'text-white'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;