import React from "react";
import { Book, Home, Info, Phone } from "lucide-react";

const Navbar = ({ setPage }) => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-rose-600 to-pink-500 shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div
          className="flex items-center gap-2 text-white font-bold text-xl cursor-pointer"
          onClick={() => setPage("home")}
        >
          <Book size={28} /> Digital Notes
        </div>

        {/* Links */}
        <div className="flex gap-6 text-white font-medium">
          <button
            onClick={() => setPage("home")}
            className="hover:text-yellow-300 flex items-center gap-1"
          >
            <Home size={18} /> Home
          </button>
          <button
            onClick={() => setPage("about")}
            className="hover:text-yellow-300 flex items-center gap-1"
          >
            <Info size={18} /> About
          </button>
          <button
            onClick={() => setPage("contact")}
            className="hover:text-yellow-300 flex items-center gap-1"
          >
            <Phone size={18} /> Contact
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
