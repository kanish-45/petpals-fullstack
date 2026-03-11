import React from 'react';
import adoptionDriveImage from '../images/pet adoptin.jpeg'; // Import the image for Pet Adoption Drive
import petCareWorkshopImage from '../images/petcareworkshop.jpeg'; // Import the image for Pet Care Workshop
import charityWalkathonImage from '../images/haritywalkathon.jpeg'; // Import the image for Charity Walkathon

const events = [
  {
    title: "Pet Adoption Drive",
    date: "July 10, 2025",
    location: "Central Park",
    description: "Join us for a day of fun and find your perfect furry friend. Meet pets available for adoption and speak with our volunteers.",
    imgSrc: adoptionDriveImage // Use the imported image for Pet Adoption Drive
  },
  {
    title: "Pet Care Workshop",
    date: "August 15, 2025",
    location: "Community Center",
    description: "Learn about the best practices for pet care from our experts. This workshop covers nutrition, grooming, and health tips.",
    imgSrc: petCareWorkshopImage // Use the imported image for Pet Care Workshop
  },
  {
    title: "Charity Walkathon",
    date: "September 20, 2025",
    location: "City Square",
    description: "Walk with us to support pet shelters and raise awareness about pet adoption. All proceeds will go to local shelters.",
    imgSrc: charityWalkathonImage // Use the imported image for Charity Walkathon
  },
];

const Events = () => (
  <div className="min-h-screen bg-gray-50 overflow-hidden">
    <nav className="bg-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <span className="text-2xl font-bold text-rose-500">PetPals</span>
          <div className="hidden md:flex space-x-8">
            {['Home', 'Adopt', 'Events', 'Contact'].map(item => (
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
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 animate-slideIn">Upcoming Events</h1>
        <p className="text-xl text-gray-600 mb-8 animate-fadeIn">
          Join us for our upcoming events and help support our mission to find loving homes for pets in need.
        </p>
      </div>
    </div>

    <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {events.map((event, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-500 animate-cardSlide">
          <img src={event.imgSrc} alt={event.title} className="w-full h-64 object-cover rounded-lg mb-6" />
          <h2 className="text-3xl font-bold text-gray-800 mb-2 animate-float">{event.title}</h2>
          <p className="text-gray-600 mb-4">{event.date} | {event.location}</p>
          <p className="text-gray-600">{event.description}</p>
        </div>
      ))}
    </div>
  </div>
);

export default Events;
