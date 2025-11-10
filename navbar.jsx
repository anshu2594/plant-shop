import React from "react";
import Logo from '../../assets/logo.png'
import { ShoppingCart, User, Search } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <header className="flex items-center justify-between bg-[#D7FFCD] shadow-md px-6 py-3 sticky top-0 z-50">
        {/* LOGO SECTION */}
        <div className="flex items-center gap-3">
          <img
            src={Logo}
            alt="logo"
            className="w-12 h-12 object-contain rounded-full hover:scale-105 transition-transform duration-300"
          />
         
        </div>

        {/* NAV LINKS */}
        <nav className="hidden md:flex gap-8 text-gray-800 font-medium">
          <Link
            to="/"
            className="hover:text-green-700 transition-colors duration-300"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="hover:text-green-700 transition-colors duration-300"
          >
            About Us
          </Link>
          <Link
            to="/services"
            className="hover:text-green-700 transition-colors duration-300"
          >
            Services
          </Link>
          <Link
            to="/contact"
            className="hover:text-green-700 transition-colors duration-300"
          >
            Contact Us
          </Link>
          <Link
            to="/plants"
            className="hover:text-green-700 transition-colors duration-300"
          >
            Plants
          </Link>
        </nav>

        {/* ICONS + BUTTONS */}
        <div className="flex items-center gap-4">
          <div className="flex gap-3 text-gray-700">
            <Link to="/profile"
             className="hover:text-green-700 transition-colors duration-300">
            <User className="hover:text-green-700 cursor-pointer transition-transform hover:scale-110" /> </Link>
            <Link to="/addtocart">
            <ShoppingCart className="hover:text-green-700 cursor-pointer transition-transform hover:scale-110" />
            </Link>
            <Search className="hover:text-green-700 cursor-pointer transition-transform hover:scale-110" />
          </div>

          <Link to="/login">
            <button className="ml-3 px-4 py-1.5 bg-[#3eea05] hover:bg-[#3c9e1c] text-black font-semibold rounded-3xl transition-all duration-300 transform hover:scale-105 shadow-sm">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="px-4 py-1.5 bg-transparent border-2 border-[#3eea05] hover:bg-[#3eea05] hover:text-black font-semibold rounded-3xl transition-all duration-300 transform hover:scale-105 shadow-sm">
              Register
            </button>
          </Link>
        </div>
      </header>

      {/* MOBILE MENU (optional for future) */}
      <div className="flex md:hidden justify-center bg-[#D7FFCD] text-gray-700 font-medium py-2">
        <p className="text-sm">Menu coming soon 🍃</p>
      </div>
    </>
  )
}

export default Navbar
