import React from "react";

const Features = () => (
  <div className="py-16 bg-white">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
        Why Choose PetPals?
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: "Verified Pets",
            description: "All our pets are health-checked and temperament-tested.",
            icon: "🏥",
          },
          {
            title: "Support System",
            description: "Get guidance from adoption to pet care.",
            icon: "💝",
          },
          {
            title: "Easy Process",
            description: "Simple and transparent adoption process.",
            icon: "📝",
          },
        ].map((feature, index) => (
          <div
            key={index}
            className="text-center p-6 rounded-xl bg-gradient-to-tr from-pink-50 to-purple-50 hover:shadow-xl transition-transform transform hover:scale-105 feature-card"
          >
            <div className="text-5xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Features;
