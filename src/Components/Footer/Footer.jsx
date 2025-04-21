import React from 'react';
import { Link } from 'react-router';
import navimage from "../../assets/logo.png";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black text-white text-center py-10 mt-10 shadow-inner">
      {/* Logo */}
      <div className="flex justify-center mb-4">
        <img src={navimage} alt="Logo" className="h-12 w-12" />
        <span className="text-3xl font-bold text-gray-800">Law.BD</span>
      </div>

      {/* Navigation Menu */}
      <div className="flex justify-center gap-6 mb-4">
        <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
        <Link to="/my-bookings" className="text-gray-700 hover:text-blue-600">My-Bookings</Link>
        <Link to="/blogs" className="text-gray-700 hover:text-blue-600">Blogs</Link>
        <Link to="/contact Us" className="text-gray-700 hover:text-blue-600">Contact Us</Link>
      </div>

      {/* Social Icons */}
      <div className="flex justify-center gap-4 mt-4 text-gray-600 text-xl">
        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
          <FaFacebookF />
        </a>
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>
        <a href="https://www.linkedin.com/feed/" target="_blank" rel="noreferrer">
          <FaLinkedinIn />
        </a>
        <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
        <FaYoutube />
        </a>
      </div>

      {/* Copyright */}
      <p className="mt-6 text-sm text-gray-500">© 2025 Law.BD. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
