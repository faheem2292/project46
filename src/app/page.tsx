"use client";
import React from "react";


const Home = () => {
  return (
    <div className="min-h-screen bg-purple-50 flex flex-col items-center justify-start p-8">
      {/* Image Top */}
      <img
        src="ooo.jfif"
        alt="Art Gallery"
        width={500}
        height={350}
        className="rounded-lg shadow-lg mb-6"
      />

      {/* Text Bottom */}
      <h1 className="text-4xl font-bold text-purple-700 mb-4">Creative Art Gallery</h1>
      <p className="text-gray-700 max-w-xl text-center">
        Explore stunning artworks from around the world. A collection that
        inspires creativity and brings colors to life.
      </p>
    </div>
  );
};

export default Home;
