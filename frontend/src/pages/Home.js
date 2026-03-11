import React from "react";
import { Link } from "react-router-dom";
import icon1 from "../images/icon1.jpg"; // Import the icon image for Feature 1
import icon2 from "../images/icon2.png"; // Import the icon image for Feature 2
import icon3 from "../images/icon3.png"; // Import the icon image for Feature 3
import johnDoe from "../images/john doe.jpeg"; // Import the image for John Doe
import janeSmith from "../images/2nd image.jpeg"; // Import the new image for Jane Smith
import emilyBrown from "../images/brown.jpg"; // Import the new image for Emily Brown

const testimonials = [
  {
    quote: "PetPals helped me find my best friend!",
    name: "John Doe",
    img: johnDoe, // Use the imported image for John Doe
    link: "https://www.example.com/johndoe" // Add link for John Doe
  },
  {
    quote: "The adoption process was so easy and transparent.",
    name: "Jane Smith",
    img: janeSmith, // Use the new imported image for Jane Smith
    link: "https://www.example.com/janesmith" // Add link for Jane Smith
  },
  {
    quote: "I highly recommend PetPals to anyone looking to adopt a pet.",
    name: "Emily Brown",
    img: emilyBrown, // Use the new imported image for Emily Brown
    link: "https://www.example.com/emilybrown" // Add link for Emily Brown
  },
];

const Home = () => (
  <div>
    {/* Hero Section */}
    <div className="hero min-h-screen flex items-center justify-center text-center bg-hero-pattern bg-cover bg-center">
      <div className="bg-black bg-opacity-50 p-8 rounded-lg">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight animate-fadeInDown">
          Find Your Perfect Companion
        </h1>
        <p className="text-base md:text-lg text-white mt-4 animate-fadeInUp">
          Give a loving home to pets in need. Browse our adorable pets waiting for their forever families.
        </p>
        <Link to="/adoption" className="mt-6 inline-block bg-rose-500 text-white py-2 md:py-3 px-4 md:px-6 rounded-lg hover:bg-rose-600 transition transform hover:scale-105">
          Start Adopting
        </Link>
      </div>
    </div>

    {/* Features Section */}
    <div className="py-16 bg-gradient-to-r from-rose-50 to-rose-100">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-8 text-gray-800 animate-slideInDown">
          Why Choose PetPals?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 animate-fadeIn">
            {/* Icon Image for Feature 1 */}
            <img src={icon1} alt="Icon1" className="w-12 md:w-16 h-12 md:h-16 mx-auto mb-4"/>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">Easy Adoption Process</h3>
            <p className="text-gray-600">Our streamlined process makes adopting a pet simple and hassle-free.</p>
          </div>
          {/* Feature 2 */}
          <div className="bg-white p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 animate-fadeIn">
            {/* Icon Image for Feature 2 */}
            <img src={icon2} alt="Icon2" className="w-12 md:w-16 h-12 md:h-16 mx-auto mb-4"/>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">Trusted by Thousands</h3>
            <p className="text-gray-600">We have helped thousands of pets find their forever homes.</p>
          </div>
          {/* Feature 3 */}
          <div className="bg-white p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 animate-fadeIn">
            {/* Icon Image for Feature 3 */}
            <img src={icon3} alt="Icon3" className="w-12 md:w-16 h-12 md:h-16 mx-auto mb-4"/>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">Comprehensive Care Guide</h3>
            <p className="text-gray-600">Our care guide provides all the information you need to take care of your new pet.</p>
          </div>
        </div>
      </div>
    </div>

    {/* Testimonials Section */}
    <div className="bg-gradient-to-r from-rose-50 to-rose-100 py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-8 text-gray-800 animate-slideInDown">What Our Users Say</h2>
        <div className="flex overflow-x-scroll pb-10 hide-scroll-bar">
          <div className="flex flex-nowrap space-x-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="inline-block px-3">
                <div className="w-56 md:w-64 h-72 md:h-80 max-w-xs overflow-hidden rounded-lg shadow-lg bg-white p-6 animate-fadeIn">
                  <div className="mb-4">
                    <a href={testimonial.link} target="_blank" rel="noopener noreferrer"> {/* Add link to image */}
                      <img
                        src={testimonial.img}
                        alt={testimonial.name}
                        className="w-12 md:w-16 h-12 md:h-16 rounded-full mx-auto"
                      />
                    </a>
                  </div>
                  <p className="italic text-gray-600">"{testimonial.quote}"</p>
                  <p className="mt-4 text-gray-800 font-semibold">{testimonial.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Call-to-Action Section */}
    <div className="bg-gradient-to-r from-rose-50 to-rose-100 py-12 text-center text-gray-800">
      <h2 className="text-2xl md:text-3xl font-extrabold mb-4">Join the PetPals Community</h2>
      <p className="mb-8">Ready to find your new best friend? Start the adoption process now!</p>
      <Link to="/adoption" className="bg-white text-rose-500 font-bold py-2 md:py-3 px-4 md:px-6 rounded-lg hover:bg-gray-100 transition transform hover:scale-105">
        Start Adopting
      </Link>
    </div>
  </div>
);

export default Home;
