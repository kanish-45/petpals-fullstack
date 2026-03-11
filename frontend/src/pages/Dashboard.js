import React from "react";
import { FaUser, FaHeart, FaBell, FaClipboardList } from "react-icons/fa";

const Dashboard = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-rose-50 to-rose-100 p-4 overflow-hidden">
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg max-w-4xl w-full animate-fadeIn">
      <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-6 text-gray-800 animate-slideInDown">User Dashboard</h2>
      
      {/* Profile Section */}
      <div className="mb-6 p-4 bg-gray-100 rounded-lg shadow-md animate-slideInLeft">
        <div className="flex items-center">
          <FaUser className="text-rose-500 text-3xl mr-4" />
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Profile</h3>
            <p className="text-gray-600">Name: John Doe</p>
            <p className="text-gray-600">Email: john.doe@example.com</p>
          </div>
        </div>
      </div>

      {/* Favorite Pets Section */}
      <div className="mb-6 p-4 bg-gray-100 rounded-lg shadow-md animate-slideInRight">
        <div className="flex items-center">
          <FaHeart className="text-rose-500 text-3xl mr-4" />
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Favorite Pets</h3>
            <ul className="list-disc list-inside text-gray-600">
              <li>Buddy</li>
              <li>Mittens</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="mb-6 p-4 bg-gray-100 rounded-lg shadow-md animate-slideInLeft">
        <div className="flex items-center">
          <FaBell className="text-rose-500 text-3xl mr-4" />
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Notifications</h3>
            <ul className="list-disc list-inside text-gray-600">
              <li>New pet available for adoption: Snowball</li>
              <li>Upcoming event: Pet Care Workshop</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Adoption Status Section */}
      <div className="p-4 bg-gray-100 rounded-lg shadow-md animate-slideInRight">
        <div className="flex items-center">
          <FaClipboardList className="text-rose-500 text-3xl mr-4" />
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Adoption Status</h3>
            <p className="text-gray-600">Application for Rex: Under Review</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Dashboard;
