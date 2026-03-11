import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Simulate signup logic
    setTimeout(() => {
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
      } else {
        alert("Signup successful!");
      }
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-rose-50 to-rose-100 p-4 overflow-hidden">
      <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg max-w-md w-full animate-fadeIn">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-6 text-gray-800 animate-slideInDown">Sign Up</h2>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4 animate-slideInLeft">
            <label className="block text-gray-700 mb-2">Name</label>
            <div className="flex items-center border rounded-lg p-2">
              <FaUser className="text-rose-500 mr-2" />
              <input
                type="text"
                className="w-full focus:outline-none"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="mb-4 animate-slideInLeft">
            <label className="block text-gray-700 mb-2">Email</label>
            <div className="flex items-center border rounded-lg p-2">
              <FaEnvelope className="text-rose-500 mr-2" />
              <input
                type="email"
                className="w-full focus:outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="mb-4 animate-slideInRight">
            <label className="block text-gray-700 mb-2">Password</label>
            <div className="flex items-center border rounded-lg p-2">
              <FaLock className="text-rose-500 mr-2" />
              <input
                type="password"
                className="w-full focus:outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="mb-4 animate-slideInRight">
            <label className="block text-gray-700 mb-2">Confirm Password</label>
            <div className="flex items-center border rounded-lg p-2">
              <FaLock className="text-rose-500 mr-2" />
              <input
                type="password"
                className="w-full focus:outline-none"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className={`w-full bg-rose-500 text-white py-2 md:py-3 rounded-lg font-semibold ${isLoading ? "cursor-not-allowed opacity-50" : "hover:bg-rose-600 transition-transform transform hover:scale-105"}`}
            disabled={isLoading}
          >
            {isLoading ? "Signing up..." : "Sign Up"}
          </button>
        </form>
        <p className="mt-6 text-center text-gray-600 animate-fadeIn">
          Already have an account?{" "}
          <Link to="/login" className="text-rose-500 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
