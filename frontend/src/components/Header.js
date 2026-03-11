// src/components/Header.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../images/Petpal_Logo_1200x1200.webp";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser, logout } = useAuth();

  return (
    <header className="bg-white shadow-lg fixed w-full top-0 left-0 z-50">
      <nav className="container mx-auto flex justify-between items-center py-4 px-6">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="PetPals Logo" className="h-10 w-10 mr-2" />
          <span className="text-3xl font-extrabold text-primary">PetPals</span>
        </Link>

        <div className="hidden md:flex space-x-8 items-center">
          <Link to="/" className="hover:text-primary transition">Home</Link>
          <Link to="/adoption" className="hover:text-primary transition">Adopt</Link>
          <Link to="/care" className="hover:text-primary transition">Care Guide</Link>
          <Link to="/contact" className="hover:text-primary transition">Contact</Link>
          <Link to="/events" className="hover:text-primary transition">Events</Link>
          {currentUser ? (
            <>
              <Link to="/dashboard" className="hover:text-primary transition">Dashboard</Link>
              <button onClick={logout} className="hover:text-primary transition">Logout</button>
            </>
          ) : (
            <Link to="/login" className="hover:text-primary transition">Login</Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden focus:outline-none" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-16 left-0 w-full bg-white shadow-lg z-50">
            <nav className="flex flex-col space-y-4 px-6 py-4">
              <Link to="/" className="hover:text-primary transition">Home</Link>
              <Link to="/adoption" className="hover:text-primary transition">Adopt</Link>
              <Link to="/care" className="hover:text-primary transition">Care Guide</Link>
              <Link to="/contact" className="hover:text-primary transition">Contact</Link>
              <Link to="/events" className="hover:text-primary transition">Events</Link>
              {currentUser ? (
                <>
                  <Link to="/dashboard" className="hover:text-primary transition">Dashboard</Link>
                  <button onClick={logout} className="hover:text-primary transition">Logout</button>
                </>
              ) : (
                <Link to="/login" className="hover:text-primary transition">Login</Link>
              )}
            </nav>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
