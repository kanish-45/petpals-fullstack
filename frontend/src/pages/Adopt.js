import React from "react";
import { FaPaw, FaHeart, FaInfoCircle } from "react-icons/fa";
import goldenRetriever from "../images/Golden Retriever.jpeg"; // Import the image for the Golden Retriever
import maineCoon from "../images/maine coon.jpeg"; // Import the image for the Maine Coon
import germanShepherd from "../images/German Shepherd.jpeg"; // Import the image for the German Shepherd

const pets = [
  {
    name: "Buddy",
    breed: "Golden Retriever",
    age: "2 years",
    img: goldenRetriever, // Use the imported image for the Golden Retriever
    description: "Buddy is a playful and friendly Golden Retriever looking for a loving home."
  },
  {
    name: "Mittens",
    breed: "Maine Coon",
    age: "3 years",
    img: maineCoon, // Use the imported image for the Maine Coon
    description: "Mittens is a calm and affectionate Maine Coon who enjoys cozy naps."
  },
  {
    name: "Max",
    breed: "German Shepherd",
    age: "1 year",
    img: germanShepherd, // Use the imported image for the German Shepherd
    description: "Max is an energetic and loyal German Shepherd ready to be your best friend."
  },
  // Add more pets as needed
];

const Adopt = () => (
  <div className="py-16 bg-gradient-to-r from-rose-50 to-rose-100">
    <div className="max-w-6xl mx-auto px-8 text-center mt-8">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-10 text-gray-800 leading-tight animate-slideInDown">
        Adopt a Pet
      </h2>
      <p className="text-base md:text-lg text-gray-700 mt-4 animate-fadeInUp">
        Give a loving home to pets in need. Browse our adorable pets waiting for their forever families.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10">
        {pets.map((pet, index) => (
          <div key={index} className="bg-white p-5 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 animate-fadeIn">
            <img src={pet.img} alt={pet.name} className="w-full h-40 object-cover rounded-t-lg mb-4"/>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">{pet.name}</h3>
              <FaHeart className="text-rose-500 text-xl cursor-pointer hover:scale-125 transition-transform duration-300" title="Add to Favorites"/>
            </div>
            <p className="text-gray-600 mb-2"><FaPaw className="inline-block mr-2 text-rose-500"/>Breed: {pet.breed}</p>
            <p className="text-gray-600 mb-4"><FaInfoCircle className="inline-block mr-2 text-rose-500"/>Age: {pet.age}</p>
            <p className="text-gray-600">{pet.description}</p>
            <button className="mt-4 bg-rose-500 text-white py-2 px-6 rounded-lg hover:bg-rose-600 transition-transform transform hover:scale-105">
              Adopt Me
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Adopt;
