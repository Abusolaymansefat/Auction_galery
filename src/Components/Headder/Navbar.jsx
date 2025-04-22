import React from 'react';
import { NavLink } from 'react-router'; 
import navimage from "../../assets/logo.png";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50">
      
      <div className="navbar-start">
        <img className="w-10 h-10 mr-2" src={navimage} alt="Logo" />
        <span className="text-3xl font-bold text-gray-800">Law.BD</span>
      </div>

      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-4 text-2xl ">
            <li>
                <NavLink to="/" className={({ isActive }) =>
                    isActive ? "text-blue-600 font-semibold  hover:underline " : "text-gray-600"
                }> Home </NavLink>
            </li>
            <li>
                <NavLink to="/lawyers" className={({ isActive }) =>
                  isActive ? "text-blue-600 font-semibold hover:underline" : "text-gray-600"
                }>
                  Lawyers
                </NavLink>
             </li>
          <li>
            <NavLink to="/blogs" className={({ isActive }) =>
                isActive ? "text-blue-600 font-semibold hover:underline" : "text-gray-600"
              }>Blogs </NavLink>
          </li>
          <li>
            <NavLink to="/contact Us" className={({ isActive }) =>
              isActive ? "text-blue-600 font-semibold hover:underline" : "text-gray-600" }> Contact Us
            </NavLink>
          </li>
        </ul>
      </div>

      
    </div>
  );
};

export default Navbar;

