import React from "react";
import { Link } from "react-router-dom";

const Navigation = () => (
  <nav className="bg-white shadow-lg fixed w-full z-50">
    <div className="max-w-6xl mx-auto px-4">
      <div className="flex justify-between items-center h-16">
        <span className="text-2xl font-bold text-rose-500">PetPals</span>
        <div className="hidden md:flex space-x-8">
          <Link
            to="/"
            className="text-gray-600 hover:text-rose-500 transition-all"
          >
            Home
          </Link>
          <Link
            to="/adopt"
            className="text-gray-600 hover:text-rose-500 transition-all"
          >
            Adopt
          </Link>
          <Link
            to="/care-guide"
            className="text-gray-600 hover:text-rose-500 transition-all"
          >
            Care Guide
          </Link>
          <Link
            to="/events"
            className="text-gray-600 hover:text-rose-500 transition-all"
          >
            Events
          </Link>
          <Link
            to="/contact"
            className="text-gray-600 hover:text-rose-500 transition-all"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  </nav>
);

export default Navigation;
