import React from 'react';
import nutritionImage from '../images/Petpal_Logo_1200x1200.webp'; // Import the image for Nutrition
import exerciseImage from '../images/exercise.png'; // Import the image for Exercise
import healthImage from '../images/animal health.jpeg'; // Import the image for Health
import groomingImage from '../images/animal grooming.jpeg'; // Import the image for Grooming

const sections = [
  {
    title: "Nutrition",
    description: "A balanced diet is essential for your pet's health. Ensure they have a mix of proteins, fats, and carbohydrates.",
    imgSrc: nutritionImage // Use the imported image for Nutrition
  },
  {
    title: "Exercise",
    description: "Regular exercise keeps your pet fit and happy. Take them for daily walks and play sessions.",
    imgSrc: exerciseImage // Use the imported image for Exercise
  },
  {
    title: "Health",
    description: "Regular vet check-ups are important. Keep an eye on their vaccinations and overall health.",
    imgSrc: healthImage // Use the imported image for Health
  },
  {
    title: "Grooming",
    description: "Proper grooming helps prevent matting and reduces shedding. Brush your pet regularly and maintain their hygiene.",
    imgSrc: groomingImage // Use the imported image for Grooming
  },
];

const CareGuide = () => (
  <div className="min-h-screen bg-gray-50 overflow-hidden"> {/* Added overflow-hidden */}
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
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 animate-slideIn">Pet Care Guide</h1>
        <p className="text-xl text-gray-600 mb-8 animate-fadeIn">
          Learn the best practices for taking care of your furry friends.
        </p>
      </div>
    </div>

    <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-2">
      {sections.map((section, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-500 animate-cardSlide">
          <img src={section.imgSrc} alt={section.title} className="w-full h-64 object-cover rounded-lg mb-6" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4 animate-float">{section.title}</h2>
          <p className="text-gray-600">{section.description}</p>
        </div>
      ))}
    </div>
  </div>
);

export default CareGuide;
