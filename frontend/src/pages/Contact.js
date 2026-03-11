import React from 'react';

const Contact = () => (
  <div className="min-h-screen bg-gray-50 overflow-hidden">
    <nav className="bg-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <span className="text-2xl font-bold text-rose-500">PetPals</span>
          <div className="hidden md:flex space-x-8">
            {['Home', 'Adopt', 'Care Guide', 'Contact'].map(item => (
              <button key={item} className="text-gray-600 hover:text-rose-500 transition-all">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
    <div className="bg-gradient-to-r from-rose-50 to-rose-100 py-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 animate-slideInDown">Get in Touch</h1>
        <p className="text-xl text-gray-600 mb-8 animate-slideInUp">
          Have questions? We're here to help! Contact us today.
        </p>
      </div>
    </div>

    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="bg-white p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 animate-fadeIn">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 animate-slideInLeft">Contact Form</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-gray-600">Name</label>
            <input type="text" className="w-full p-2 border rounded-lg" placeholder="Your Name" />
          </div>
          <div>
            <label className="block text-gray-600">Email</label>
            <input type="email" className="w-full p-2 border rounded-lg" placeholder="Your Email" />
          </div>
          <div>
            <label className="block text-gray-600">Message</label>
            <textarea className="w-full p-2 border rounded-lg" rows="4" placeholder="Your Message"></textarea>
          </div>
          <button className="bg-rose-500 text-white py-3 px-6 rounded-lg hover:bg-rose-600 transition">
            Send Message
          </button>
        </form>
      </div>

      <div className="mt-12 grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 animate-fadeIn">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 animate-slideInLeft">Contact Information</h2>
          <p className="text-gray-600"><strong>Address:</strong> 123 PetPals Lane, Pollachi, Tamil Nadu</p>
          <p className="text-gray-600"><strong>Phone:</strong> +91 98765 43210</p>
          <p className="text-gray-600"><strong>Email:</strong> contact@petpals.com</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 animate-fadeIn">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 animate-slideInLeft">Our Location</h2>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.1641112288313!2d77.00203431464475!3d10.658811092387816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba85729c12b73fd%3A0xe2c0de3dd82a8c99!2sPollachi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1614854241924!5m2!1sen!2sin"
            width="100%"
            height="250"
            allowFullScreen=""
            loading="lazy"
            title="PetPals Location"
            className="rounded-lg"
          ></iframe>
        </div>
      </div>
    </div>
  </div>
);

export default Contact;
