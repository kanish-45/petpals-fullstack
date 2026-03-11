import React from "react";
import bannerImage from "../images/wp11841825.jpg"; // Adjusted the path

const Hero = () => {
  return (
    <div
      className="hero min-h-screen flex flex-col items-center justify-center text-center text-white"
      style={{
        backgroundImage: `url(${bannerImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1 className="text-5xl font-extrabold leading-tight">
        Find Your Perfect Companion
      </h1>
      <p className="text-lg mt-4">
        Give a loving home to pets in need. Browse our adorable pets waiting for their forever families.
      </p>
      <button className="button mt-6">Start Adopting</button>
    </div>
  );
};

export default Hero;
