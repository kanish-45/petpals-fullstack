import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import axios from 'axios';
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response ? err.response.data.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-rose-50 to-rose-100 p-4 overflow-hidden">
      <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg max-w-md w-full animate-fadeIn">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-6 text-gray-800 animate-slideInDown">Login</h2>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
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
          <div className="mb-4 flex items-center animate-slideInLeft">
            <input
              type="checkbox"
              id="rememberMe"
              className="mr-2"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <label htmlFor="rememberMe" className="text-gray-700">Remember Me</label>
          </div>
          <button
            type="submit"
            className={`w-full bg-rose-500 text-white py-2 md:py-3 rounded-lg font-semibold ${isLoading ? "cursor-not-allowed opacity-50" : "hover:bg-rose-600 transition-transform transform hover:scale-105"}`}
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="mt-6 text-center text-gray-600 animate-fadeIn">
          Don't have an account?{" "}
          <Link to="/signup" className="text-rose-500 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
